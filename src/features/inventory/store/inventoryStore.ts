import { create } from 'zustand';
import { 
  InventoryItem, 
  GRNInvoice, 
  Supplier, 
  StockAdjustment, 
  StockTransfer, 
  WasteEntry, 
  StockAudit, 
  TimelineActivity 
} from '../types/inventory';
import { toast } from 'sonner';

interface InventoryState {
  items: InventoryItem[];
  purchases: GRNInvoice[];
  suppliers: Supplier[];
  adjustments: StockAdjustment[];
  transfers: StockTransfer[];
  wasteLogs: WasteEntry[];
  audits: StockAudit[];
  timeline: TimelineActivity[];
  
  // Tab control
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // Actions
  receivePurchase: (invoice: GRNInvoice) => void;
  adjustStock: (adjustment: Omit<StockAdjustment, 'id' | 'date'>) => void;
  transferStock: (transfer: Omit<StockTransfer, 'id' | 'date'>) => void;
  logWaste: (waste: Omit<WasteEntry, 'id' | 'date'>) => void;
  commitAudit: (audit: Omit<StockAudit, 'id' | 'date' | 'variancePct'>) => void;
  deductIngredientsForOrder: (itemName: string, quantity: number) => void;
  addSupplier: (supplier: Omit<Supplier, 'id' | 'outstandingAmount' | 'lateDeliveriesCount' | 'avgDeliveryHrs'>) => void;
}

// Seed Initial Tamil Nadu Suppliers
const DEFAULT_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-1',
    name: 'Coimbatore Agro Farms',
    contact: '9843011223',
    gstNumber: '33AABCC1234F1Z1',
    outstandingAmount: 18500,
    lastPurchaseDate: '2026-07-25',
    rating: { delivery: 5, price: 4, quality: 5 },
    lateDeliveriesCount: 1,
    avgDeliveryHrs: 18
  },
  {
    id: 'sup-2',
    name: 'Sri Ganapathy Dairy & Ghee',
    contact: '9443588990',
    gstNumber: '33AAESG9012K2Z0',
    outstandingAmount: 6200,
    lastPurchaseDate: '2026-07-28',
    rating: { delivery: 4, price: 5, quality: 4 },
    lateDeliveriesCount: 0,
    avgDeliveryHrs: 12
  },
  {
    id: 'sup-3',
    name: 'Annapoorna Spices & Provision Store',
    contact: '8124012345',
    gstNumber: '33AAMNP5678B1Z9',
    outstandingAmount: 24000,
    lastPurchaseDate: '2026-07-26',
    rating: { delivery: 5, price: 4, quality: 5 },
    lateDeliveriesCount: 2,
    avgDeliveryHrs: 24
  }
];

// Seed Initial Stock items
const DEFAULT_ITEMS: InventoryItem[] = [
  {
    id: 'item-1',
    sku: 'SKU-PONNI-RICE',
    barcode: '8901234001',
    name: 'Ponni Rice (Super Grade)',
    category: 'Rice',
    unit: 'kg',
    currentStock: 120,
    minStock: 50,
    averageCost: 52,
    sellingCost: 0,
    dailyUsageRate: 18,
    status: 'healthy',
    supplierId: 'sup-1',
    expirationDate: '2027-06-30'
  },
  {
    id: 'item-2',
    sku: 'SKU-SEERAGA-SAMBA',
    barcode: '8901234002',
    name: 'Seeraga Samba Biryani Rice',
    category: 'Rice',
    unit: 'kg',
    currentStock: 45,
    minStock: 30,
    averageCost: 110,
    dailyUsageRate: 8,
    status: 'healthy',
    supplierId: 'sup-1',
    expirationDate: '2027-05-15'
  },
  {
    id: 'item-3',
    sku: 'SKU-GHEE-GOLD',
    barcode: '8901234003',
    name: 'Annapoorna Special Pure Ghee',
    category: 'Oils',
    unit: 'ltr',
    currentStock: 15,
    minStock: 25,
    averageCost: 650,
    dailyUsageRate: 3.5,
    status: 'low',
    supplierId: 'sup-2',
    expirationDate: '2026-12-25'
  },
  {
    id: 'item-4',
    sku: 'SKU-COFFEE-ANNAPOORNA',
    barcode: '8901234004',
    name: 'Filter Coffee Powder Premium Blend',
    category: 'Beverages',
    unit: 'kg',
    currentStock: 8,
    minStock: 15,
    averageCost: 380,
    dailyUsageRate: 1.8,
    status: 'critical',
    supplierId: 'sup-3',
    expirationDate: '2026-10-30'
  },
  {
    id: 'item-5',
    sku: 'SKU-MILK-SHREE',
    barcode: '8901234005',
    name: 'Full Cream Milk (Aavin Standard)',
    category: 'Dairy',
    unit: 'ltr',
    currentStock: 80,
    minStock: 30,
    averageCost: 48,
    dailyUsageRate: 45,
    status: 'healthy',
    supplierId: 'sup-2',
    expirationDate: '2026-07-31'
  },
  {
    id: 'item-6',
    sku: 'SKU-TOMATO-LOCAL',
    barcode: '8901234006',
    name: 'Fresh Coimbatore Tomatoes',
    category: 'Vegetables',
    unit: 'kg',
    currentStock: 12,
    minStock: 20,
    averageCost: 35,
    dailyUsageRate: 15,
    status: 'critical',
    supplierId: 'sup-1',
    expirationDate: '2026-08-03'
  },
  {
    id: 'item-7',
    sku: 'SKU-DRUMSTICK-TN',
    barcode: '8901234007',
    name: 'Drumsticks (Sambar Premium)',
    category: 'Vegetables',
    unit: 'piece',
    currentStock: 0,
    minStock: 50,
    averageCost: 4,
    dailyUsageRate: 20,
    status: 'out-of-stock',
    supplierId: 'sup-1',
    expirationDate: '2026-08-01'
  },
  {
    id: 'item-8',
    sku: 'SKU-PANEER-FRESH',
    barcode: '8901234008',
    name: 'Premium Malai Paneer Cubes',
    category: 'Dairy',
    unit: 'kg',
    currentStock: 5,
    minStock: 10,
    averageCost: 320,
    dailyUsageRate: 4,
    status: 'low',
    supplierId: 'sup-2',
    expirationDate: '2026-08-02'
  },
  {
    id: 'item-9',
    sku: 'SKU-CHICKEN-BROILER',
    barcode: '8901234009',
    name: 'Fresh Halal Broiler Chicken',
    category: 'Non-Veg',
    unit: 'kg',
    currentStock: 22,
    minStock: 15,
    averageCost: 160,
    dailyUsageRate: 12,
    status: 'healthy',
    supplierId: 'sup-1',
    expirationDate: '2026-07-31'
  },
  {
    id: 'item-10',
    sku: 'SKU-BANANA-LEAF',
    barcode: '8901234010',
    name: 'Premium Banana Leaves (Meals Cut)',
    category: 'Disposables',
    unit: 'piece',
    currentStock: 300,
    minStock: 200,
    averageCost: 3,
    dailyUsageRate: 180,
    status: 'healthy',
    supplierId: 'sup-1',
    expirationDate: '2026-08-01'
  }
];

const DEFAULT_TIMELINE: TimelineActivity[] = [
  {
    id: 'act-1',
    itemId: 'item-1',
    type: 'purchase',
    qty: 200,
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Purchased GRN Coimbatore Agro Farms'
  },
  {
    id: 'act-2',
    itemId: 'item-1',
    type: 'consumption',
    qty: -18,
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    description: 'Dosa/Meals Kitchen consumption'
  },
  {
    id: 'act-3',
    itemId: 'item-3',
    type: 'transfer',
    qty: -5,
    date: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    description: 'Transferred Store Room to Kitchen'
  },
  {
    id: 'act-4',
    itemId: 'item-8',
    type: 'waste',
    qty: -1,
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    description: 'Spoilage logged: Expired in storage'
  }
];

const getLocalStorageData = <T>(key: string, fallback: T): T => {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
};

const saveLocalStorageData = <T>(key: string, data: T) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save to localStorage', err);
  }
};

export const useInventoryStore = create<InventoryState>((set, get) => {
  const savedItems = getLocalStorageData<InventoryItem[]>('dineflow_inventory_items', DEFAULT_ITEMS);
  const savedPurchases = getLocalStorageData<GRNInvoice[]>('dineflow_inventory_purchases', []);
  const savedSuppliers = getLocalStorageData<Supplier[]>('dineflow_inventory_suppliers', DEFAULT_SUPPLIERS);
  const savedAdjustments = getLocalStorageData<StockAdjustment[]>('dineflow_inventory_adjustments', []);
  const savedTransfers = getLocalStorageData<StockTransfer[]>('dineflow_inventory_transfers', []);
  const savedWaste = getLocalStorageData<WasteEntry[]>('dineflow_inventory_waste', []);
  const savedAudits = getLocalStorageData<StockAudit[]>('dineflow_inventory_audits', []);
  const savedTimeline = getLocalStorageData<TimelineActivity[]>('dineflow_inventory_timeline', DEFAULT_TIMELINE);

  const resolveItemStatus = (current: number, min: number): InventoryItem['status'] => {
    if (current <= 0) return 'out-of-stock';
    if (current <= min * 0.4) return 'critical';
    if (current <= min) return 'low';
    return 'healthy';
  };

  return {
    items: savedItems,
    purchases: savedPurchases,
    suppliers: savedSuppliers,
    adjustments: savedAdjustments,
    transfers: savedTransfers,
    wasteLogs: savedWaste,
    audits: savedAudits,
    timeline: savedTimeline,
    activeTab: 'overview',
    
    setActiveTab: (activeTab) => set({ activeTab }),

    receivePurchase: (invoice) => {
      // Calculate new stocks
      const updatedItems = get().items.map((item) => {
        const matchingGRN = invoice.items.find((gi) => gi.itemId === item.id);
        if (matchingGRN) {
          const newStock = item.currentStock + matchingGRN.quantity;
          
          // Log timeline activity
          const activity: TimelineActivity = {
            id: `act-${Date.now()}-${item.id}`,
            itemId: item.id,
            type: 'purchase',
            qty: matchingGRN.quantity,
            date: new Date().toISOString(),
            description: `Received purchase invoice #${invoice.invoiceNumber}`
          };
          
          // Add to local timeline queue
          const updatedTimeline = [...get().timeline, activity];
          set({ timeline: updatedTimeline });
          saveLocalStorageData('dineflow_inventory_timeline', updatedTimeline);

          return {
            ...item,
            currentStock: newStock,
            averageCost: Math.round(((item.averageCost * item.currentStock) + (matchingGRN.rate * matchingGRN.quantity)) / newStock),
            status: resolveItemStatus(newStock, item.minStock)
          };
        }
        return item;
      });

      const updatedPurchases = [...get().purchases, { ...invoice, status: 'received' as const }];
      
      // Update supplier outstanding amount
      const updatedSuppliers = get().suppliers.map((sup) => {
        if (sup.id === invoice.supplierId) {
          return {
            ...sup,
            outstandingAmount: sup.outstandingAmount + invoice.totalAmount,
            lastPurchaseDate: new Date().toISOString().split('T')[0]
          };
        }
        return sup;
      });

      set({ 
        items: updatedItems, 
        purchases: updatedPurchases,
        suppliers: updatedSuppliers
      });

      saveLocalStorageData('dineflow_inventory_items', updatedItems);
      saveLocalStorageData('dineflow_inventory_purchases', updatedPurchases);
      saveLocalStorageData('dineflow_inventory_suppliers', updatedSuppliers);

      toast.success(`GRN Stock Receipt logged successfully! Total Value: ₹${invoice.totalAmount.toLocaleString()}`);
    },

    adjustStock: (adjustment) => {
      const updatedItems = get().items.map((item) => {
        if (item.id === adjustment.itemId) {
          let nextStock = item.currentStock;
          if (adjustment.type === 'increase' || adjustment.type === 'correction' && adjustment.qty > 0) {
            nextStock += Math.abs(adjustment.qty);
          } else {
            nextStock -= Math.abs(adjustment.qty);
          }

          nextStock = Math.max(0, nextStock);

          // Log timeline activity
          const activity: TimelineActivity = {
            id: `act-${Date.now()}`,
            itemId: item.id,
            type: 'adjustment',
            qty: adjustment.type === 'increase' ? adjustment.qty : -adjustment.qty,
            date: new Date().toISOString(),
            description: `Stock adjusted: ${adjustment.reason}`
          };

          const updatedTimeline = [...get().timeline, activity];
          set({ timeline: updatedTimeline });
          saveLocalStorageData('dineflow_inventory_timeline', updatedTimeline);

          return {
            ...item,
            currentStock: nextStock,
            status: resolveItemStatus(nextStock, item.minStock)
          };
        }
        return item;
      });

      const newAdjustment: StockAdjustment = {
        ...adjustment,
        id: `adj-${Date.now()}`,
        date: new Date().toISOString().split('T')[0]
      };

      const updatedAdjustments = [...get().adjustments, newAdjustment];
      set({ items: updatedItems, adjustments: updatedAdjustments });

      saveLocalStorageData('dineflow_inventory_items', updatedItems);
      saveLocalStorageData('dineflow_inventory_adjustments', updatedAdjustments);

      toast.success('Inventory stock level adjusted.');
    },

    transferStock: (transfer) => {
      const updatedItems = get().items.map((item) => {
        if (item.id === transfer.itemId) {
          // Internal movement logs
          const activity: TimelineActivity = {
            id: `act-${Date.now()}`,
            itemId: item.id,
            type: 'transfer',
            qty: -transfer.qty,
            date: new Date().toISOString(),
            description: `Transferred ${transfer.qty} units from ${transfer.source} to ${transfer.target}`
          };

          const updatedTimeline = [...get().timeline, activity];
          set({ timeline: updatedTimeline });
          saveLocalStorageData('dineflow_inventory_timeline', updatedTimeline);
        }
        return item;
      });

      const newTransfer: StockTransfer = {
        ...transfer,
        id: `trn-${Date.now()}`,
        date: new Date().toISOString().split('T')[0]
      };

      const updatedTransfers = [...get().transfers, newTransfer];
      set({ items: updatedItems, transfers: updatedTransfers });

      saveLocalStorageData('dineflow_inventory_items', updatedItems);
      saveLocalStorageData('dineflow_inventory_transfers', updatedTransfers);

      toast.success(`Inventory transferred from ${transfer.source} to ${transfer.target}.`);
    },

    logWaste: (waste) => {
      const updatedItems = get().items.map((item) => {
        if (item.id === waste.itemId) {
          const nextStock = Math.max(0, item.currentStock - waste.qty);
          
          // Log timeline activity
          const activity: TimelineActivity = {
            id: `act-${Date.now()}`,
            itemId: item.id,
            type: 'waste',
            qty: -waste.qty,
            date: new Date().toISOString(),
            description: `Wasted: ${waste.reason} (Cost Impact: ₹${waste.costImpact})`
          };

          const updatedTimeline = [...get().timeline, activity];
          set({ timeline: updatedTimeline });
          saveLocalStorageData('dineflow_inventory_timeline', updatedTimeline);

          return {
            ...item,
            currentStock: nextStock,
            status: resolveItemStatus(nextStock, item.minStock)
          };
        }
        return item;
      });

      const newWaste: WasteEntry = {
        ...waste,
        id: `wst-${Date.now()}`,
        date: new Date().toISOString().split('T')[0]
      };

      const updatedWaste = [...get().wasteLogs, newWaste];
      set({ items: updatedItems, wasteLogs: updatedWaste });

      saveLocalStorageData('dineflow_inventory_items', updatedItems);
      saveLocalStorageData('dineflow_inventory_waste', updatedWaste);

      toast.error(`Wastage logged! Cost impact: ₹${waste.costImpact}`);
    },

    commitAudit: (audit) => {
      const variance = audit.physicalCount - audit.systemCount;
      const pct = audit.systemCount > 0 ? (variance / audit.systemCount) * 100 : 0;

      const updatedItems = get().items.map((item) => {
        if (item.id === audit.itemId) {
          // Log timeline activity
          const activity: TimelineActivity = {
            id: `act-${Date.now()}`,
            itemId: item.id,
            type: 'adjustment',
            qty: variance,
            date: new Date().toISOString(),
            description: `Stock Audit correction: Physical: ${audit.physicalCount}, System: ${audit.systemCount}`
          };

          const updatedTimeline = [...get().timeline, activity];
          set({ timeline: updatedTimeline });
          saveLocalStorageData('dineflow_inventory_timeline', updatedTimeline);

          return {
            ...item,
            currentStock: audit.physicalCount,
            status: resolveItemStatus(audit.physicalCount, item.minStock)
          };
        }
        return item;
      });

      const newAudit: StockAudit = {
        ...audit,
        id: `aud-${Date.now()}`,
        variancePct: pct,
        date: new Date().toISOString().split('T')[0]
      };

      const updatedAudits = [...get().audits, newAudit];
      set({ items: updatedItems, audits: updatedAudits });

      saveLocalStorageData('dineflow_inventory_items', updatedItems);
      saveLocalStorageData('dineflow_inventory_audits', updatedAudits);

      toast.success(`Stock physical audit committed. Variance: ${pct.toFixed(1)}%`);
    },

    deductIngredientsForOrder: (itemName, quantity) => {
      // simulated recipe map: menu item -> ingredient id deductions
      const recipes: { [menuItemName: string]: { itemId: string; amount: number }[] } = {
        'Masala Dosa': [
          { itemId: 'item-1', amount: 0.2 }, // Ponni Rice (kg)
          { itemId: 'item-3', amount: 0.015 }, // Ghee (ltr)
          { itemId: 'item-6', amount: 0.02 }, // Tomato (kg)
        ],
        'Idli': [
          { itemId: 'item-1', amount: 0.15 },
        ],
        'Filter Coffee': [
          { itemId: 'item-4', amount: 0.02 }, // Coffee powder
          { itemId: 'item-5', amount: 0.15 } // Milk
        ],
        'Mini Meals': [
          { itemId: 'item-1', amount: 0.25 },
          { itemId: 'item-6', amount: 0.05 },
          { itemId: 'item-7', amount: 1 } // Drumstick
        ],
        'Paneer Butter Masala': [
          { itemId: 'item-8', amount: 0.25 }, // Paneer
          { itemId: 'item-5', amount: 0.05 } // Cream/Milk
        ]
      };

      const ingredients = recipes[itemName];
      if (!ingredients) return;

      const updatedItems = get().items.map((item) => {
        const matchingIngredient = ingredients.find((i) => i.itemId === item.id);
        if (matchingIngredient) {
          const reduction = matchingIngredient.amount * quantity;
          const nextStock = Math.max(0, item.currentStock - reduction);

          // Log timeline activity
          const activity: TimelineActivity = {
            id: `act-${Date.now()}-${item.id}`,
            itemId: item.id,
            type: 'consumption',
            qty: -reduction,
            date: new Date().toISOString(),
            description: `POS Checkout deduction for ${quantity}x ${itemName}`
          };

          const updatedTimeline = [...get().timeline, activity];
          set({ timeline: updatedTimeline });
          saveLocalStorageData('dineflow_inventory_timeline', updatedTimeline);

          return {
            ...item,
            currentStock: nextStock,
            status: resolveItemStatus(nextStock, item.minStock)
          };
        }
        return item;
      });

      set({ items: updatedItems });
      saveLocalStorageData('dineflow_inventory_items', updatedItems);
    },

    addSupplier: (supplier) => {
      const newSup: Supplier = {
        ...supplier,
        id: `sup-${Date.now()}`,
        outstandingAmount: 0,
        lateDeliveriesCount: 0,
        avgDeliveryHrs: 24
      };

      const updated = [...get().suppliers, newSup];
      set({ suppliers: updated });
      saveLocalStorageData('dineflow_inventory_suppliers', updated);
      toast.success(`Supplier ${supplier.name} added to database.`);
    }
  };
});
