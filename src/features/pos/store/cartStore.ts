import { create } from 'zustand';
import { CartItem, HeldCart, Modifier, POSOrder } from '../types/pos';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { dashboardDataService } from '../../../services/mock/dashboard.data';
import { localStorageService } from '../../../services/mock/localStorage';
import { toast } from 'sonner';
import { useMenuStore } from '../../menu/store/menuStore';
import { useInventoryStore } from '../../inventory/store/inventoryStore';
import { useCRMStore } from '../../crm/store/crmStore';
import { useFinanceStore } from '../../finance/store/financeStore';
import { useKitchenStore } from '../../kitchen/store/kitchenStore';

interface CartState {
  cartItems: CartItem[];
  orderType: 'dine-in' | 'takeaway' | 'delivery';
  selectedTableId: string | null;
  customerInfo: {
    type: 'walk-in' | 'existing' | 'new';
    name: string;
    phone: string;
    address?: string;
    deliveryCharge?: number;
    deliveryPartner?: string;
    estTime?: number;
    pickupTime?: string;
  };
  heldCarts: HeldCart[];
  recentOrders: POSOrder[];

  // Cart actions
  addItem: (item: any) => void;
  removeItem: (itemId: string, selectedModifiersKey: string) => void;
  updateQty: (itemId: string, selectedModifiersKey: string, qty: number) => void;
  updateItemModifiers: (itemId: string, originalKey: string, modifiers: Modifier[], notes: string) => void;
  
  // Settings Actions
  setSelectedTableId: (tableId: string | null) => void;
  setOrderType: (type: 'dine-in' | 'takeaway' | 'delivery') => void;
  setCustomerInfo: (info: Partial<CartState['customerInfo']>) => void;
  
  // Operations Actions
  holdCart: () => void;
  resumeCart: (heldId: string) => void;
  deleteHeldCart: (heldId: string) => void;
  clearCart: () => void;
  
  // Billing Operations
  placeKOT: () => POSOrder | null;
  completePayment: (paymentMethod: string, discountPercent?: number) => POSOrder | null;
}

const HELD_KEY = 'dineflow_held_carts';
const RECENT_ORDERS_KEY = 'dineflow_recent_orders';

// ── Payment method normalizer ─────────────────────────────────────────────────
// SINGLE canonical point: all UPI-family methods (PhonePe, GPay, Paytm, UPI)
// map to the 'upi' finance channel. Cash → 'cash'. Card → 'card'.
// Finance, Reconciliation, and Reports MUST use financeChannel, not raw paymentMethod.
export const normalizePaymentChannel = (method: string): 'cash' | 'upi' | 'card' => {
  const m = method.toLowerCase();
  if (m === 'cash') return 'cash';
  if (m === 'card') return 'card';
  // UPI family: 'upi', 'phonePe', 'gpay', 'paytm', 'phonepe', etc.
  return 'upi';
};

// Helper to calculate modifiers key unique mapping
export const getModifiersKey = (modifiers: Modifier[], notes: string) => {
  const modIds = modifiers.map((m) => m.id).sort().join(',');
  return `${modIds}-${notes.trim()}`;
};

const getInitialState = () => {
  return {
    cartItems: [],
    orderType: 'dine-in' as const,
    selectedTableId: null,
    customerInfo: {
      type: 'walk-in' as const,
      name: 'Walk-In Guest',
      phone: '',
    },
    heldCarts: localStorageService.get<HeldCart[]>(HELD_KEY, []),
    recentOrders: localStorageService.get<POSOrder[]>(RECENT_ORDERS_KEY, []),
  };
};

export const useCartStore = create<CartState>((set, get) => {
  const initial = getInitialState();

  return {
    ...initial,

    addItem: (menuItem) => {
      set((state) => {
        // Find if item with same modifiers and notes already exists in cart
        const existingIdx = state.cartItems.findIndex(
          (c) => c.id === menuItem.id && c.selectedModifiers.length === 0 && c.notes === ''
        );

        let nextCart = [...state.cartItems];
        if (existingIdx > -1) {
          nextCart[existingIdx] = {
            ...nextCart[existingIdx],
            quantity: nextCart[existingIdx].quantity + 1,
          };
        } else {
          nextCart.push({
            id: menuItem.id,
            name: menuItem.name,
            price: menuItem.price,
            quantity: 1,
            category: menuItem.category,
            image: menuItem.image,
            veg: menuItem.veg,
            prepTime: menuItem.prepTime,
            selectedModifiers: [],
            notes: '',
            isKOTPlaced: false,
          });
        }
        toast.success(`Added ${menuItem.name} to cart`);
        return { cartItems: nextCart };
      });
    },

    removeItem: (itemId, modifiersKey) => {
      set((state) => {
        const nextCart = state.cartItems.filter(
          (c) => !(c.id === itemId && getModifiersKey(c.selectedModifiers, c.notes) === modifiersKey)
        );
        return { cartItems: nextCart };
      });
    },

    updateQty: (itemId, modifiersKey, qty) => {
      set((state) => {
        if (qty <= 0) {
          const nextCart = state.cartItems.filter(
            (c) => !(c.id === itemId && getModifiersKey(c.selectedModifiers, c.notes) === modifiersKey)
          );
          return { cartItems: nextCart };
        }

        const nextCart = state.cartItems.map((c) => {
          if (c.id === itemId && getModifiersKey(c.selectedModifiers, c.notes) === modifiersKey) {
            return { ...c, quantity: qty };
          }
          return c;
        });
        return { cartItems: nextCart };
      });
    },

    updateItemModifiers: (itemId, originalKey, modifiers, notes) => {
      set((state) => {
        const nextCart = state.cartItems.map((c) => {
          if (c.id === itemId && getModifiersKey(c.selectedModifiers, c.notes) === originalKey) {
            return {
              ...c,
              selectedModifiers: modifiers,
              notes: notes.trim(),
            };
          }
          return c;
        });
        return { cartItems: nextCart };
      });
    },

    setSelectedTableId: (tableId) => {
      set((state) => {
        // Save current cartItems for the old table
        const oldTableId = state.selectedTableId;
        const currentCart = state.cartItems;
        
        const storedCarts = JSON.parse(localStorage.getItem('dineflow_table_carts') || '{}');
        if (oldTableId && state.orderType === 'dine-in') {
          storedCarts[oldTableId] = currentCart;
          localStorage.setItem('dineflow_table_carts', JSON.stringify(storedCarts));
        }

        // Now, load the cart for the new tableId
        let nextCart: CartItem[] = [];
        let isExistingTable = false;
        if (tableId) {
          if (storedCarts[tableId]) {
            nextCart = storedCarts[tableId];
            isExistingTable = true;
          } else {
            // Check if occupied in the store
            const tablesStore = useRestaurantStore.getState().tables;
            let boundTable = null;
            for (const tbls of Object.values(tablesStore)) {
              const found = tbls.find((t) => t.id === tableId);
              if (found) {
                boundTable = found;
                break;
              }
            }

            if (boundTable && boundTable.status === 'occupied') {
              // Load from kitchen queue (dineflow_kitchen_orders)
              const existingTickets = JSON.parse(localStorage.getItem('dineflow_kitchen_orders') || '[]');
              const activeTickets = existingTickets.filter((t: any) => t.tableName === boundTable?.number && t.status !== 'completed' && t.status !== 'cancelled');
              
              if (activeTickets.length > 0) {
                const foodItems = useMenuStore.getState().foodItems;
                const tempCart: CartItem[] = [];
                
                activeTickets.forEach((ticket: any) => {
                  ticket.items.forEach((it: any, idx: number) => {
                    const menuItem = foodItems.find(f => f.name.toLowerCase() === it.name.toLowerCase());
                    tempCart.push({
                      id: menuItem ? menuItem.id : `kot-item-${idx}-${Math.random()}`,
                      name: it.name,
                      price: menuItem ? menuItem.price : 100,
                      quantity: it.quantity,
                      category: menuItem ? menuItem.category : 'Meals',
                      image: menuItem ? menuItem.image : 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=150&h=100&q=80',
                      veg: menuItem ? menuItem.veg : true,
                      prepTime: menuItem ? menuItem.prepTime : 10,
                      selectedModifiers: (it.modifiers || []).map((mName: string) => {
                        if (menuItem) {
                          const mObj = menuItem.modifiers.find(m => m.name.toLowerCase() === mName.toLowerCase());
                          if (mObj) return mObj;
                        }
                        return { id: `mod-${idx}`, name: mName, price: 0 };
                      }),
                      notes: it.notes || '',
                      isKOTPlaced: true,
                    });
                  });
                });
                
                nextCart = tempCart;
                isExistingTable = true;
              }
            }
          }
        }

        return {
          selectedTableId: tableId,
          cartItems: nextCart,
          customerInfo: isExistingTable
            ? { type: 'walk-in', name: 'Existing Table Guest', phone: '' }
            : { type: 'walk-in', name: 'Walk-In Guest', phone: '' }
        };
      });
    },

    setOrderType: (type) => {
      set((state) => {
        // Save current cart if switching away from dine-in table
        const oldTableId = state.selectedTableId;
        if (oldTableId && state.orderType === 'dine-in') {
          const storedCarts = JSON.parse(localStorage.getItem('dineflow_table_carts') || '{}');
          storedCarts[oldTableId] = state.cartItems;
          localStorage.setItem('dineflow_table_carts', JSON.stringify(storedCarts));
        }

        return {
          orderType: type,
          selectedTableId: null,
          cartItems: [], // clear active cart on order type switch
          customerInfo: type === 'dine-in'
            ? { type: 'walk-in', name: 'Walk-In Guest', phone: '' }
            : { type: 'existing', name: '', phone: '' },
        };
      });
    },

    setCustomerInfo: (info) => {
      set((state) => ({
        customerInfo: { ...state.customerInfo, ...info },
      }));
    },

    holdCart: () => {
      const state = get();
      if (state.cartItems.length === 0) {
        toast.error('Cart is empty, cannot park order');
        return;
      }

      const nextHeld: HeldCart = {
        id: `held-${Math.random().toString(36).substr(2, 9)}`,
        label: state.selectedTableId
          ? `Table ${state.selectedTableId}`
          : state.customerInfo.name || `Takeaway ${new Date().toLocaleTimeString()}`,
        items: state.cartItems,
        orderType: state.orderType,
        selectedTableId: state.selectedTableId,
        customerInfo: state.customerInfo,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      };

      const updated = [nextHeld, ...state.heldCarts];
      set({ heldCarts: updated });
      localStorageService.set(HELD_KEY, updated);
      
      // Clear Cart
      set({
        cartItems: [],
        selectedTableId: null,
        customerInfo: { type: 'walk-in', name: 'Walk-In Guest', phone: '' },
      });
      toast.success('Order parked/held successfully');
    },

    resumeCart: (heldId) => {
      const state = get();
      const target = state.heldCarts.find((h) => h.id === heldId);
      if (target) {
        set({
          cartItems: target.items,
          orderType: target.orderType,
          selectedTableId: target.selectedTableId,
          customerInfo: target.customerInfo,
          heldCarts: state.heldCarts.filter((h) => h.id !== heldId),
        });
        localStorageService.set(HELD_KEY, state.heldCarts.filter((h) => h.id !== heldId));
        toast.success(`Resumed order: ${target.label}`);
      }
    },

    deleteHeldCart: (heldId) => {
      set((state) => {
        const next = state.heldCarts.filter((h) => h.id !== heldId);
        localStorageService.set(HELD_KEY, next);
        return { heldCarts: next };
      });
      toast.info('Parked cart cleared');
    },

    clearCart: () => {
      set((state) => {
        if (state.selectedTableId) {
          const storedCarts = JSON.parse(localStorage.getItem('dineflow_table_carts') || '{}');
          delete storedCarts[state.selectedTableId];
          localStorage.setItem('dineflow_table_carts', JSON.stringify(storedCarts));
        }
        return {
          cartItems: [],
          selectedTableId: null,
          customerInfo: { type: 'walk-in', name: 'Walk-In Guest', phone: '' },
        };
      });
    },

    placeKOT: () => {
      const state = get();
      if (state.cartItems.length === 0) {
        toast.error('Cart is empty, cannot generate KOT');
        return null;
      }

      // Filter only new items that have not been sent to KOT yet
      const newItems = state.cartItems.filter((c) => !c.isKOTPlaced);
      if (newItems.length === 0) {
        toast.error('No new items to send to Kitchen');
        return null;
      }

      const taxConfig = useRestaurantStore.getState().taxConfig;
      
      // Calculate subtotals
      const subtotal = state.cartItems.reduce(
        (sum, item) =>
          sum + (item.price + item.selectedModifiers.reduce((s, m) => s + m.price, 0)) * item.quantity,
        0
      );
      
      const cgst = subtotal * (taxConfig.cgst / 100);
      const sgst = subtotal * (taxConfig.sgst / 100);
      const serviceCharge = taxConfig.enableServiceCharge ? subtotal * (taxConfig.serviceChargePercent / 100) : 0;
      const total = subtotal + cgst + sgst + serviceCharge;

      const orderId = `KOT-${Math.floor(Math.random() * 9000) + 1000}`;
      
      let tableName = 'Takeaway Counter';
      if (state.orderType === 'dine-in' && state.selectedTableId) {
        const tablesStore = useRestaurantStore.getState().tables;
        for (const tbls of Object.values(tablesStore)) {
          const found = tbls.find((t) => t.id === state.selectedTableId);
          if (found) {
            tableName = found.number;
            break;
          }
        }
      }

      const orderData: POSOrder = {
        id: orderId,
        type: state.orderType,
        tableId: state.selectedTableId,
        tableName,
        items: newItems,
        subtotal,
        cgst,
        sgst,
        serviceCharge,
        discount: 0,
        total,
        status: 'kot_placed',
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        customerInfo: state.customerInfo,
      };

      // 1. Mark KOT placed on all cart items
      const updatedCart = state.cartItems.map((c) => ({ ...c, isKOTPlaced: true }));
      set({ cartItems: updatedCart });

      // 2. Add to KDS (Kitchen Queue)
      const existingKDSOrders = JSON.parse(localStorage.getItem('dineflow_kitchen_orders') || '[]');
      
      const mapCategoryToStation = (catName: string): 'main-kitchen' | 'tandoor' | 'beverages' | 'bakery' | 'desserts' => {
        const cat = catName.toLowerCase();
        if (cat.includes('beverage') || cat.includes('coffee') || cat.includes('tea')) return 'beverages';
        if (cat.includes('dessert') || cat.includes('kesari') || cat.includes('payasam')) return 'desserts';
        if (cat.includes('dinner') || cat.includes('parotta') || cat.includes('roti') || cat.includes('burger') || cat.includes('pizza')) return 'tandoor';
        return 'main-kitchen';
      };

      const ticketItems = newItems.map((item: any) => ({
        name: item.name,
        quantity: item.quantity,
        modifiers: (item.selectedModifiers || []).map((m: any) => m.name),
        notes: item.notes || '',
        station: mapCategoryToStation(item.category || '')
      }));

      const maxPrep = Math.max(...newItems.map((i: any) => i.prepTime || 8), 8);

      let priority: 'normal' | 'high' | 'vip' | 'rush' = 'normal';
      const isVip = state.customerInfo?.name?.toLowerCase().includes('vip') || false;
      if (isVip) priority = 'vip';
      else if (state.orderType === 'delivery') priority = 'high';
      else if (newItems.length > 4) priority = 'rush';

      const specialFlags: string[] = [];
      if (isVip) specialFlags.push('VIP Customer');
      if (newItems.some((i: any) => i.name.toLowerCase().includes('dosa') || i.name.toLowerCase().includes('meals'))) {
        specialFlags.push("Today's Special");
      }
      if (state.orderType === 'delivery') {
        specialFlags.push('Rush Order');
      }

      const newKitchenTicket = {
        id: orderId,
        orderNumber: orderId.replace('KOT-', ''),
        tableName: tableName,
        orderType: state.orderType,
        customerName: state.customerInfo?.name || 'Walk-in Guest',
        captain: 'Hari',
        branch: 'Gandhipuram HQ',
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        elapsedSeconds: 0,
        priority,
        estimatedPrepMinutes: maxPrep,
        status: 'pending',
        specialFlags,
        items: ticketItems
      };

      const nextKDSOrders = [newKitchenTicket, ...existingKDSOrders];
      localStorage.setItem('dineflow_kitchen_orders', JSON.stringify(nextKDSOrders));

      // Sync with mock dashboard queue
      const rawQueue = dashboardDataService.getKitchenQueue();
      const newKDSOrder = {
        id: orderId,
        tableNumber: tableName,
        items: newItems.map((c) => ({
          name: c.name + (c.selectedModifiers.length > 0 ? ` (${c.selectedModifiers.map(m => m.name).join(', ')})` : ''),
          quantity: c.quantity,
        })),
        status: 'pending' as const,
        priority: state.orderType === 'delivery' ? 'high' as const : 'medium' as const,
        progress: 0,
        elapsedTime: 0,
        estimatedTime: maxPrep,
        paymentMethod: 'UPI' as const,
        chefName: 'Chef Muthvel S.',
        chefAvatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=60&h=60&q=80',
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        type: state.orderType,
        totalAmount: total,
      };
      dashboardDataService.updateKitchenQueue([newKDSOrder, ...rawQueue]);

      // 3. Mark Table as occupied in useRestaurantStore!
      if (state.orderType === 'dine-in' && state.selectedTableId) {
        // find floor
        const tablesStore = useRestaurantStore.getState().tables;
        let floorIdFound = '';
        for (const [fid, tbls] of Object.entries(tablesStore)) {
          if (tbls.some((t) => t.id === state.selectedTableId)) {
            floorIdFound = fid;
            break;
          }
        }
        if (floorIdFound) {
          useRestaurantStore.getState().updateTable(floorIdFound, state.selectedTableId, { status: 'occupied' });
        }
      }

      // 4. Log kitchen activity
      dashboardDataService.addActivityLog({
        type: 'kitchen',
        message: `KOT ${orderId} sent to kitchen for ${tableName}`,
        status: 'info',
      });

      return orderData;
    },

    completePayment: (paymentMethod, discountPercent = 0) => {
      const state = get();
      if (state.cartItems.length === 0) {
        toast.error('Cannot bill an empty cart');
        return null;
      }

      const taxConfig = useRestaurantStore.getState().taxConfig;
      
      // Calculate subtotals
      const subtotal = state.cartItems.reduce(
        (sum, item) =>
          sum + (item.price + item.selectedModifiers.reduce((s, m) => s + m.price, 0)) * item.quantity,
        0
      );

      const discount = subtotal * (discountPercent / 100);
      const billableAmount = subtotal - discount;
      const cgst = billableAmount * (taxConfig.cgst / 100);
      const sgst = billableAmount * (taxConfig.sgst / 100);
      const serviceCharge = taxConfig.enableServiceCharge ? billableAmount * (taxConfig.serviceChargePercent / 100) : 0;
      const total = billableAmount + cgst + sgst + serviceCharge;

      const orderId = `INV-${Math.floor(Math.random() * 90000) + 10000}`;
      let tableName = 'Takeaway';
      if (state.orderType === 'dine-in' && state.selectedTableId) {
        const tablesStore = useRestaurantStore.getState().tables;
        for (const tbls of Object.values(tablesStore)) {
          const found = tbls.find((t) => t.id === state.selectedTableId);
          if (found) {
            tableName = found.number;
            break;
          }
        }
      }

      const completedOrder: POSOrder = {
        id: orderId,
        type: state.orderType,
        tableId: state.selectedTableId,
        tableName,
        items: state.cartItems,
        subtotal,
        cgst,
        sgst,
        serviceCharge,
        discount,
        total,
        status: 'completed',
        paymentMethod: paymentMethod,                          // Original UI selection (e.g. 'PhonePe')
        financeChannel: normalizePaymentChannel(paymentMethod), // Normalized channel ('upi' / 'cash' / 'card')
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        customerInfo: state.customerInfo,
      };

      // 1. Add to recent orders database
      const nextRecent = [completedOrder, ...state.recentOrders].slice(0, 50);
      set({ recentOrders: nextRecent });
      localStorageService.set(RECENT_ORDERS_KEY, nextRecent);

      // 2. Update dashboard gross sales & KOT counts in localStorage
      const activeBranch = useRestaurantStore.getState().activeBranchCode;
      const rawDashboard = localStorage.getItem('dineflow_dashboard_mock_db');
      if (rawDashboard) {
        try {
          const parsed = JSON.parse(rawDashboard);
          const activeKPI = parsed.kpis[activeBranch] || parsed.kpis.CBE_GP;
          
          activeKPI.sales += total;
          activeKPI.orders += 1;
          activeKPI.customers += state.orderType === 'dine-in' ? 2 : 1; // estimate guests
          
          localStorage.setItem('dineflow_dashboard_mock_db', JSON.stringify(parsed));
        } catch (e) {}
      }

      // 3. Mark KDS kitchen tickets ready/completed for this table (remove from active cooking)
      const rawQueue = dashboardDataService.getKitchenQueue();
      const filteredQueue = rawQueue.filter((o) => !(o.tableNumber === tableName));
      dashboardDataService.updateKitchenQueue(filteredQueue);

      // Sync KDS kitchen tickets status to completed upon payment (to close the table session)
      try {
        const existingKDSOrders = JSON.parse(localStorage.getItem('dineflow_kitchen_orders') || '[]');
        const updatedKDSOrders = existingKDSOrders.map((t: any) => {
          if (t.tableName === tableName && t.status !== 'completed' && t.status !== 'cancelled') {
            return { ...t, status: 'completed' as const };
          }
          return t;
        });
        localStorage.setItem('dineflow_kitchen_orders', JSON.stringify(updatedKDSOrders));
        useKitchenStore.setState({ tickets: updatedKDSOrders });
      } catch (err) {
        console.error('Error closing KDS tickets on payment:', err);
      }

      // 5. Update CRM Customer profile (if attached)
      if (state.customerInfo && state.customerInfo.phone) {
        try {
          const customersStr = localStorage.getItem('sri_crm_customers') || '[]';
          const customers = JSON.parse(customersStr);
          const matchedCust = customers.find((c: any) => c.phone === state.customerInfo.phone);
          if (matchedCust) {
            const updatedCustomers = customers.map((c: any) => {
              if (c.phone === state.customerInfo.phone) {
                const nextVisits = (c.totalVisits || 0) + 1;
                const nextLtv = (c.lifetimeValue || 0) + total;
                const nextAvg = Math.round(nextLtv / nextVisits);
                return {
                  ...c,
                  totalVisits: nextVisits,
                  lifetimeValue: nextLtv,
                  avgSpend: nextAvg,
                  lastVisit: new Date().toISOString().split('T')[0]
                };
              }
              return c;
            });
            localStorage.setItem('sri_crm_customers', JSON.stringify(updatedCustomers));
            useCRMStore.setState({ customers: updatedCustomers });
          } else {
            // Customer doesn't exist, create them
            const newCust = {
              id: `CST-${Math.floor(Math.random() * 90000) + 10000}`,
              name: state.customerInfo.name || 'Walk-in',
              phone: state.customerInfo.phone,
              email: '',
              photo: '',
              tier: 'Silver',
              points: 0,
              totalVisits: 1,
              avgSpend: total,
              lifetimeValue: total,
              preferredTable: tableName,
              favoriteDish: '',
              lastVisit: new Date().toISOString().split('T')[0]
            };
            const updatedCustomers = [...customers, newCust];
            localStorage.setItem('sri_crm_customers', JSON.stringify(updatedCustomers));
            useCRMStore.setState({ customers: updatedCustomers });
          }
        } catch (err) {
          console.error('Error updating CRM customer details:', err);
        }
      }

      // 6. Update finance store active shift drawer — use financeChannel (normalized)
      try {
        const normalizedChannel = normalizePaymentChannel(paymentMethod);
        const drawersStr = localStorage.getItem('sri_finance_drawers') || '[]';
        const drawers = JSON.parse(drawersStr);
        const updatedDrawers = drawers.map((d: any) => {
          if (d.status === 'Open') {
            const nextCash = normalizedChannel === 'cash' ? (d.cashReceived || 0) + total : (d.cashReceived || 0);
            const nextUpi  = normalizedChannel === 'upi'  ? (d.upiReceived  || 0) + total : (d.upiReceived  || 0);
            const nextCard = normalizedChannel === 'card' ? (d.cardReceived || 0) + total : (d.cardReceived || 0);
            return {
              ...d,
              cashReceived: nextCash,
              upiReceived:  nextUpi,
              cardReceived: nextCard,
              expectedClosing: d.openingBalance + nextCash - (d.cashPaid || 0)
            };
          }
          return d;
        });
        localStorage.setItem('sri_finance_drawers', JSON.stringify(updatedDrawers));
        useFinanceStore.setState({ drawerShifts: updatedDrawers });
      } catch (err) {
        console.error('Error updating finance drawer shift:', err);
      }

      // 7. Mark Table as cleaning in useRestaurantStore
      if (state.orderType === 'dine-in' && state.selectedTableId) {
        const tablesStore = useRestaurantStore.getState().tables;
        let floorIdFound = '';
        for (const [fid, tbls] of Object.entries(tablesStore)) {
          if (tbls.some((t) => t.id === state.selectedTableId)) {
            floorIdFound = fid;
            break;
          }
        }
        if (floorIdFound) {
          // Transition to available
          useRestaurantStore.getState().updateTable(floorIdFound, state.selectedTableId, { status: 'available' });
        }
        
        // Clear saved cart draft for this table
        const storedCarts = JSON.parse(localStorage.getItem('dineflow_table_carts') || '{}');
        delete storedCarts[state.selectedTableId];
        localStorage.setItem('dineflow_table_carts', JSON.stringify(storedCarts));
      }

      // 5. Add dashboard activity logs
      dashboardDataService.addActivityLog({
        type: 'payment',
        message: `Invoice ${orderId} billed ₹${Math.round(total)} via ${paymentMethod}`,
        status: 'success',
      });

      // Clear current cart state
      set({
        cartItems: [],
        selectedTableId: null,
        customerInfo: { type: 'walk-in', name: 'Walk-In Guest', phone: '' },
      });

      return completedOrder;
    },
  };
});
