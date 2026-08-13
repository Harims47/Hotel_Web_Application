import { create } from 'zustand';
import { useInventoryStore } from '../../inventory/store/inventoryStore';

export interface PurchaseRequest {
  id: string;
  item: string;
  quantity: number;
  unit: string;
  requestedBy: string;
  department: string;
  priority: 'Urgent' | 'High' | 'Medium' | 'Low';
  status: 'Draft' | 'Submitted' | 'Approved' | 'Rejected' | 'Converted to PO';
  date: string;
}

export interface PurchaseOrder {
  id: string;
  supplierName: string;
  item: string;
  quantity: number;
  rate: number;
  gst: number; // %
  discount: number; // %
  total: number;
  expectedDelivery: string;
  status: 'Draft' | 'Approved' | 'Sent' | 'Partially Received' | 'Completed' | 'Cancelled';
  date: string;
}

export interface GoodsReceipt {
  id: string;
  poId: string;
  supplierName: string;
  item: string;
  orderedQty: number;
  receivedQty: number;
  rejectedQty: number;
  damagedQty: number;
  damageReason: string;
  batchNumber: string;
  date: string;
}

export interface Supplier {
  id: string;
  name: string;
  phone: string;
  gstin: string;
  paymentTerms: string;
  balance: number;
  rating: number; // 1-5
  onTimePct: number;
  qualityScore: number;
  priceStability: number;
}

export interface PurchasingState {
  purchaseRequests: PurchaseRequest[];
  purchaseOrders: PurchaseOrder[];
  goodsReceipts: GoodsReceipt[];
  suppliers: Supplier[];
  
  activeBranch: string;
  activeTab: string;
  
  // Actions
  setActiveBranch: (branch: string) => void;
  setActiveTab: (tab: string) => void;
  
  createPurchaseRequest: (req: Omit<PurchaseRequest, 'id' | 'status' | 'date'>) => void;
  approvePurchaseRequest: (id: string) => void;
  rejectPurchaseRequest: (id: string) => void;
  
  createPurchaseOrder: (po: Omit<PurchaseOrder, 'id' | 'status' | 'date' | 'total'>) => void;
  approvePurchaseOrder: (id: string) => void;
  
  receiveGoods: (grn: Omit<GoodsReceipt, 'id' | 'date'>) => void;
}

const SEED_REQUESTS: PurchaseRequest[] = [
  { id: 'PRQ-201', item: 'Ponni Rice', quantity: 100, unit: 'kg', requestedBy: 'Chef Saravanan M.', department: 'Kitchen', priority: 'High', status: 'Submitted', date: '2026-07-29' },
  { id: 'PRQ-202', item: 'Tomatoes', quantity: 50, unit: 'kg', requestedBy: 'Sous Chef Vignesh', department: 'Kitchen', priority: 'Urgent', status: 'Approved', date: '2026-07-30' },
  { id: 'PRQ-203', item: 'Parcel Boxes', quantity: 200, unit: 'pcs', requestedBy: 'Steward Selvan', department: 'Service', priority: 'Medium', status: 'Submitted', date: '2026-07-30' }
];

const SEED_POS: PurchaseOrder[] = [
  { id: 'PO-301', supplierName: 'ABC Dairy', item: 'Milk', quantity: 50, rate: 45, gst: 5, discount: 0, total: 2362.5, expectedDelivery: '2026-07-31', status: 'Approved', date: '2026-07-29' },
  { id: 'PO-302', supplierName: 'Fresh Farms', item: 'Tomatoes', quantity: 80, rate: 30, gst: 0, discount: 0, total: 2400, expectedDelivery: '2026-07-30', status: 'Sent', date: '2026-07-30' }
];

const SEED_GRNS: GoodsReceipt[] = [
  { id: 'GRN-501', poId: 'PO-302', supplierName: 'Fresh Farms', item: 'Tomatoes', orderedQty: 80, receivedQty: 77, rejectedQty: 3, damagedQty: 3, damageReason: 'Slightly squashed during transit', batchNumber: 'BAT-TOM-801', date: '2026-07-30' }
];

const SEED_SUPPLIERS: Supplier[] = [
  { id: 'SUP-701', name: 'ABC Dairy', phone: '9840912345', gstin: '33AAAAA1111A1Z1', paymentTerms: 'Net 15', balance: 12000, rating: 4.8, onTimePct: 98, qualityScore: 97, priceStability: 4.5 },
  { id: 'SUP-702', name: 'Fresh Farms', phone: '9840923456', gstin: '33BBBBB2222B2Z2', paymentTerms: 'Net 30', balance: 18500, rating: 4.6, onTimePct: 96, qualityScore: 95, priceStability: 4.2 },
  { id: 'SUP-703', name: 'Metro Vegetables', phone: '9840934567', gstin: '33CCCCC3333C3Z3', paymentTerms: 'Cash on Delivery', balance: 0, rating: 4.3, onTimePct: 92, qualityScore: 90, priceStability: 4.0 },
  { id: 'SUP-704', name: 'Annapoorna Traders', phone: '9840945678', gstin: '33DDDDD4444D4Z4', paymentTerms: 'Net 15', balance: 9500, rating: 4.7, onTimePct: 97, qualityScore: 96, priceStability: 4.6 }
];

export const usePurchasingStore = create<PurchasingState>((set, get) => {
  // Sync state with local storage
  if (!localStorage.getItem('sri_purchasing_requests')) {
    localStorage.setItem('sri_purchasing_requests', JSON.stringify(SEED_REQUESTS));
  }
  if (!localStorage.getItem('sri_purchasing_orders')) {
    localStorage.setItem('sri_purchasing_orders', JSON.stringify(SEED_POS));
  }
  if (!localStorage.getItem('sri_purchasing_grns')) {
    localStorage.setItem('sri_purchasing_grns', JSON.stringify(SEED_GRNS));
  }
  if (!localStorage.getItem('sri_purchasing_suppliers')) {
    localStorage.setItem('sri_purchasing_suppliers', JSON.stringify(SEED_SUPPLIERS));
  }

  const loadedRequests = JSON.parse(localStorage.getItem('sri_purchasing_requests') || '[]');
  const loadedOrders = JSON.parse(localStorage.getItem('sri_purchasing_orders') || '[]');
  const loadedGrns = JSON.parse(localStorage.getItem('sri_purchasing_grns') || '[]');
  const loadedSuppliers = JSON.parse(localStorage.getItem('sri_purchasing_suppliers') || '[]');

  return {
    purchaseRequests: loadedRequests,
    purchaseOrders: loadedOrders,
    goodsReceipts: loadedGrns,
    suppliers: loadedSuppliers,
    
    activeBranch: 'Gandhipuram',
    activeTab: 'overview',

    setActiveBranch: (branch) => set({ activeBranch: branch }),
    setActiveTab: (tab) => set({ activeTab: tab }),

    createPurchaseRequest: (req) => {
      const newReq: PurchaseRequest = {
        ...req,
        id: `PRQ-${Math.round(Math.random() * 900 + 100)}`,
        status: 'Submitted',
        date: new Date().toISOString().split('T')[0]
      };
      const updated = [...get().purchaseRequests, newReq];
      localStorage.setItem('sri_purchasing_requests', JSON.stringify(updated));
      set({ purchaseRequests: updated });
    },

    approvePurchaseRequest: (id) => {
      const updated = get().purchaseRequests.map(r => {
        if (r.id === id) {
          // Auto create matching PO
          const newPo: PurchaseOrder = {
            id: `PO-${Math.round(Math.random() * 900 + 100)}`,
            supplierName: 'Annapoorna Traders',
            item: r.item,
            quantity: r.quantity,
            rate: 35,
            gst: 5,
            discount: 0,
            total: r.quantity * 35 * 1.05,
            expectedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'Approved',
            date: new Date().toISOString().split('T')[0]
          };
          const orders = [...get().purchaseOrders, newPo];
          localStorage.setItem('sri_purchasing_orders', JSON.stringify(orders));
          setTimeout(() => {
            set({ purchaseOrders: orders });
          }, 0);
          return { ...r, status: 'Converted to PO' as const };
        }
        return r;
      });
      localStorage.setItem('sri_purchasing_requests', JSON.stringify(updated));
      set({ purchaseRequests: updated });
    },

    rejectPurchaseRequest: (id) => {
      const updated = get().purchaseRequests.map(r => {
        if (r.id === id) {
          return { ...r, status: 'Rejected' as const };
        }
        return r;
      });
      localStorage.setItem('sri_purchasing_requests', JSON.stringify(updated));
      set({ purchaseRequests: updated });
    },

    createPurchaseOrder: (po) => {
      const totalWithoutTax = po.quantity * po.rate * (1 - po.discount / 100);
      const total = Math.round(totalWithoutTax * (1 + po.gst / 100));
      const newPo: PurchaseOrder = {
        ...po,
        id: `PO-${Math.round(Math.random() * 900 + 100)}`,
        total,
        status: 'Sent',
        date: new Date().toISOString().split('T')[0]
      };
      const updated = [...get().purchaseOrders, newPo];
      localStorage.setItem('sri_purchasing_orders', JSON.stringify(updated));
      set({ purchaseOrders: updated });
    },

    approvePurchaseOrder: (id) => {
      const updated = get().purchaseOrders.map(o => {
        if (o.id === id) {
          return { ...o, status: 'Sent' as const };
        }
        return o;
      });
      localStorage.setItem('sri_purchasing_orders', JSON.stringify(updated));
      set({ purchaseOrders: updated });
    },

    receiveGoods: (grn) => {
      const newGrn: GoodsReceipt = {
        ...grn,
        id: `GRN-${Math.round(Math.random() * 900 + 100)}`,
        date: new Date().toISOString().split('T')[0]
      };
      const grns = [...get().goodsReceipts, newGrn];
      localStorage.setItem('sri_purchasing_grns', JSON.stringify(grns));
      
      // Mark PO as Completed
      const orders = get().purchaseOrders.map(o => {
        if (o.id === grn.poId) {
          return { ...o, status: 'Completed' as const };
        }
        return o;
      });
      localStorage.setItem('sri_purchasing_orders', JSON.stringify(orders));

      // Connected Workflow 1: Increment inventory items quantity
      // Read from the shared dineflow_inventory_items key (established in Phase 1)
      const invItemsStr = localStorage.getItem('dineflow_inventory_items') || '[]';
      try {
        const items = JSON.parse(invItemsStr);
        const resolveItemStatus = (current: number, min: number) => {
          if (current <= 0) return 'out-of-stock';
          if (current <= min * 0.4) return 'critical';
          if (current <= min) return 'low';
          return 'healthy';
        };
        const updatedItems = items.map((item: any) => {
          // Match by name substring (case-insensitive) — e.g. PO item "Tomatoes" matches inventory "Fresh Coimbatore Tomatoes"
          if (item.name.toLowerCase().includes(grn.item.toLowerCase()) ||
              grn.item.toLowerCase().includes(item.name.toLowerCase())) {
            const currentStockNum = parseFloat(item.currentStock) || 0;
            const nextStock = currentStockNum + grn.receivedQty;
            return {
              ...item,
              currentStock: nextStock,
              status: resolveItemStatus(nextStock, item.minStock || 0)
            };
          }
          return item;
        });
        // Persist to shared localStorage key
        localStorage.setItem('dineflow_inventory_items', JSON.stringify(updatedItems));
        // Force-sync the live Zustand inventory store so the Inventory UI updates immediately
        useInventoryStore.setState({ items: updatedItems });
      } catch (err) {
        console.error('Error auto updating inventory stock:', err);
      }

      // Connected Workflow 2: Add outstanding invoice to Finance store
      const poObj = get().purchaseOrders.find(o => o.id === grn.poId);
      const invoiceAmt = poObj ? poObj.total : grn.receivedQty * 35;
      const finInvoicesStr = localStorage.getItem('sri_finance_invoices') || '[]';
      try {
        const invoices = JSON.parse(finInvoicesStr);
        const newInvoice = {
          id: `INV-${Math.round(Math.random() * 900 + 100)}`,
          supplierName: grn.supplierName,
          amount: invoiceAmt,
          dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: 'Unpaid',
          category: 'Procurement supplies'
        };
        localStorage.setItem('sri_finance_invoices', JSON.stringify([...invoices, newInvoice]));
      } catch (err) {
        console.error('Error auto creating finance invoices logs:', err);
      }

      set({ goodsReceipts: grns, purchaseOrders: orders });
    }
  };
});
