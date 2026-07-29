export type KitchenTicketStatus = 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';
export type PriorityLevel = 'normal' | 'high' | 'vip' | 'rush';
export type KitchenStation = 'main-kitchen' | 'tandoor' | 'beverages' | 'bakery' | 'desserts';

export interface KitchenTicketItem {
  name: string;
  quantity: number;
  modifiers: string[];
  notes: string;
  station: KitchenStation;
}

export interface KitchenTicket {
  id: string; // binds to POS Order ID
  orderNumber: string;
  tableName: string;
  orderType: 'dine-in' | 'takeaway' | 'delivery';
  customerName: string;
  captain: string;
  branch: string;
  timestamp: string; // ISO String
  elapsedSeconds: number;
  priority: PriorityLevel;
  estimatedPrepMinutes: number;
  status: KitchenTicketStatus;
  specialFlags: string[];
  items: KitchenTicketItem[];
}

export interface TimelineEvent {
  id: string;
  ticketId: string;
  orderNumber: string;
  time: string;
  message: string;
  type: 'received' | 'preparing' | 'ready' | 'completed' | 'cancelled';
}

export interface ChefPerformance {
  name: string;
  completedOrders: number;
  averagePrepMinutes: number;
  onTimePercent: number; // on-time delivery percentage
  rating: number; // out of 5 stars
  avatar: string;
}
