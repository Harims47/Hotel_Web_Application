export interface Modifier {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  id: string;
  name: string;
  price: number; // base price
  quantity: number;
  category: string;
  image: string;
  veg: boolean;
  prepTime: number;
  selectedModifiers: Modifier[];
  notes: string;
  isKOTPlaced: boolean; // true if sent to kitchen
}

export interface HeldCart {
  id: string;
  label: string;
  items: CartItem[];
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
  timestamp: string;
}

export interface POSOrder {
  id: string;
  type: 'dine-in' | 'takeaway' | 'delivery';
  tableId: string | null;
  tableName?: string;
  items: CartItem[];
  subtotal: number;
  cgst: number;
  sgst: number;
  serviceCharge: number;
  discount: number;
  total: number;
  status: 'kot_placed' | 'billed' | 'completed';
  timestamp: string;
  paymentMethod?: string;      // Original UI method: 'UPI' | 'PhonePe' | 'GPay' | 'Paytm' | 'Cash' | 'Card'
  financeChannel?: 'cash' | 'upi' | 'card'; // Normalized Finance channel (PhonePe/GPay/Paytm → 'upi')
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
}
