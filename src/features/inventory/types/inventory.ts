export interface InventoryItem {
  id: string;
  sku: string;
  barcode: string;
  name: string;
  category: 'Vegetables' | 'Spices' | 'Rice' | 'Oils' | 'Dairy' | 'Non-Veg' | 'Beverages' | 'Disposables';
  unit: 'kg' | 'ltr' | 'packet' | 'piece' | 'box';
  currentStock: number;
  minStock: number;
  averageCost: number;
  sellingCost?: number;
  expirationDate?: string; // YYYY-MM-DD
  dailyUsageRate: number; // Daily usage in units
  status: 'healthy' | 'low' | 'critical' | 'out-of-stock';
  supplierId: string;
}

export interface GRNInvoice {
  id: string;
  supplierId: string;
  invoiceNumber: string;
  date: string; // YYYY-MM-DD
  items: GRNInvoiceItem[];
  totalAmount: number;
  status: 'draft' | 'reviewed' | 'received';
}

export interface GRNInvoiceItem {
  itemId: string;
  quantity: number;
  rate: number;
  gstPct: number; // e.g. 5, 12, 18
  discount: number; // Flat discount
  total: number;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  gstNumber: string;
  outstandingAmount: number;
  lastPurchaseDate?: string;
  rating: {
    delivery: number; // Stars (1-5)
    price: number;
    quality: number;
  };
  lateDeliveriesCount: number;
  avgDeliveryHrs: number;
}

export interface StockAdjustment {
  id: string;
  itemId: string;
  type: 'increase' | 'decrease' | 'damage' | 'spoilage' | 'correction';
  qty: number;
  reason: string;
  approvedBy: string;
  date: string; // YYYY-MM-DD
  remarks?: string;
}

export interface StockTransfer {
  id: string;
  itemId: string;
  qty: number;
  source: 'Store Room' | 'Kitchen' | 'Bakery' | 'Beverage Counter';
  target: 'Store Room' | 'Kitchen' | 'Bakery' | 'Beverage Counter';
  status: 'pending' | 'completed' | 'cancelled';
  date: string; // YYYY-MM-DD
}

export interface WasteEntry {
  id: string;
  itemId: string;
  qty: number;
  costImpact: number;
  reason: 'expired' | 'damaged' | 'spoilage' | 'dropped';
  date: string; // YYYY-MM-DD
}

export interface StockAudit {
  id: string;
  itemId: string;
  systemCount: number;
  physicalCount: number;
  variancePct: number;
  date: string; // YYYY-MM-DD
}

export interface TimelineActivity {
  id: string;
  itemId: string;
  type: 'purchase' | 'consumption' | 'waste' | 'transfer' | 'adjustment';
  qty: number;
  date: string; // ISO datetime
  description: string;
}
