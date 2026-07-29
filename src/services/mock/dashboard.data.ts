import { localStorageService } from './localStorage';

export interface BranchConfig {
  name: string;
  code: string;
  weather: {
    temp: number;
    condition: string;
    icon: string;
    footfallImpact: string;
  };
}

export interface OrderItem {
  name: string;
  quantity: number;
}

export interface KitchenOrder {
  id: string;
  tableNumber: string;
  items: OrderItem[];
  status: 'pending' | 'preparing' | 'ready';
  priority: 'low' | 'medium' | 'high';
  progress: number;
  elapsedTime: number;
  estimatedTime: number;
  paymentMethod: 'UPI' | 'PhonePe' | 'GPay' | 'Paytm' | 'Cash' | 'Card';
  chefName: string;
  chefAvatar: string;
  timestamp: string;
  type: 'dine-in' | 'takeaway' | 'delivery';
  totalAmount: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  stock: number;
  unit: string;
  minStock: number;
  category: 'Groceries' | 'Dairy' | 'Beverages' | 'Vegetables';
}

export interface ActivityLog {
  id: string;
  type: 'order' | 'payment' | 'reservation' | 'kitchen' | 'inventory';
  message: string;
  time: string;
  status: 'success' | 'warning' | 'info';
}

export interface DashboardData {
  activeBranch: string;
  businessDate: string;
  activeShift: 'Lunch' | 'Dinner';
  kpis: {
    [branchCode: string]: {
      sales: number;
      orders: number;
      customers: number;
      avgBill: number;
      occupiedTables: number;
      totalTables: number;
    };
  };
  kitchenQueue: {
    [branchCode: string]: KitchenOrder[];
  };
  inventory: InventoryItem[];
  activities: {
    [branchCode: string]: ActivityLog[];
  };
  charts: {
    [branchCode: string]: {
      hourlySales: { hour: string; sales: number; orders: number }[];
      weeklySales: { day: string; revenue: number; expenses: number }[];
      categorySales: { category: string; value: number; percentage: number; color: string }[];
    };
  };
}

const BRANCHES: BranchConfig[] = [
  {
    name: 'Coimbatore - Gandhipuram',
    code: 'CBE_GP',
    weather: { temp: 31, condition: 'Sunny', icon: '☀️', footfallImpact: 'Optimal footfall conditions' },
  },
  {
    name: 'Chennai - T. Nagar',
    code: 'CHN_TN',
    weather: { temp: 34, condition: 'Humid/Cloudy', icon: '☁️', footfallImpact: 'Slightly slow footfall expected' },
  },
  {
    name: 'Madurai - K.K. Nagar',
    code: 'MDU_KK',
    weather: { temp: 36, condition: 'Hot', icon: '☀️', footfallImpact: 'High dine-in during evening' },
  },
  {
    name: 'Trichy - Cantonment',
    code: 'TRY_CT',
    weather: { temp: 33, condition: 'Overcast', icon: '☁️', footfallImpact: 'Steady walk-in patterns' },
  },
  {
    name: 'Salem - Junction',
    code: 'SLM_JN',
    weather: { temp: 29, condition: 'Light Rain', icon: '🌧️', footfallImpact: 'High delivery volume' },
  },
];

const DEFAULT_INVENTORY: InventoryItem[] = [
  { id: 'inv-1', name: 'Paneer Block', stock: 4, unit: 'kg', minStock: 10, category: 'Dairy' },
  { id: 'inv-2', name: 'Basmati Rice', stock: 120, unit: 'kg', minStock: 50, category: 'Groceries' },
  { id: 'inv-3', name: 'Filter Coffee Decoction', stock: 2, unit: 'L', minStock: 5, category: 'Beverages' },
  { id: 'inv-4', name: 'Cooking Sunflower Oil', stock: 90, unit: 'L', minStock: 40, category: 'Groceries' },
  { id: 'inv-5', name: 'Fresh Ooty Carrots', stock: 3, unit: 'kg', minStock: 8, category: 'Vegetables' },
  { id: 'inv-6', name: 'Premium Cardamom', stock: 1.5, unit: 'kg', minStock: 1.0, category: 'Groceries' },
];

const getInitialData = (): DashboardData => {
  const data: DashboardData = {
    activeBranch: 'Coimbatore - Gandhipuram',
    businessDate: '29 July 2026',
    activeShift: 'Lunch',
    kpis: {
      CBE_GP: { sales: 124850, orders: 154, customers: 382, avgBill: 810, occupiedTables: 22, totalTables: 28 },
      CHN_TN: { sales: 210500, orders: 232, customers: 580, avgBill: 907, occupiedTables: 38, totalTables: 45 },
      MDU_KK: { sales: 98400, orders: 124, customers: 310, avgBill: 793, occupiedTables: 18, totalTables: 25 },
      TRY_CT: { sales: 84300, orders: 108, customers: 270, avgBill: 780, occupiedTables: 14, totalTables: 20 },
      SLM_JN: { sales: 76200, orders: 96, customers: 240, avgBill: 793, occupiedTables: 11, totalTables: 18 },
    },
    kitchenQueue: {
      CBE_GP: [
        {
          id: 'ORD-1294',
          tableNumber: 'Table 4',
          items: [{ name: 'Ghee Roast Dosa', quantity: 2 }, { name: 'Medu Vada', quantity: 1 }, { name: 'Filter Coffee', quantity: 2 }],
          status: 'preparing',
          priority: 'medium',
          progress: 45,
          elapsedTime: 8,
          estimatedTime: 12,
          paymentMethod: 'PhonePe',
          chefName: 'Chef Muthvel S.',
          chefAvatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=60&h=60&q=80',
          timestamp: '12:42 PM',
          type: 'dine-in',
          totalAmount: 360,
        },
        {
          id: 'ORD-1293',
          tableNumber: 'Zomato Delivery',
          items: [{ name: 'Chettinad Chicken Biryani', quantity: 1 }, { name: 'Ceylon Egg Parotta', quantity: 2 }, { name: 'Rose Milk', quantity: 1 }],
          status: 'preparing',
          priority: 'high',
          progress: 85,
          elapsedTime: 11,
          estimatedTime: 4,
          paymentMethod: 'UPI',
          chefName: 'Chef Ananth K.',
          chefAvatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=60&h=60&q=80',
          timestamp: '12:45 PM',
          type: 'delivery',
          totalAmount: 580,
        },
        {
          id: 'ORD-1290',
          tableNumber: 'Takeaway',
          items: [{ name: 'South Indian Meals', quantity: 2 }, { name: 'Curd Rice', quantity: 1 }, { name: 'Ginger Tea', quantity: 2 }],
          status: 'ready',
          priority: 'low',
          progress: 100,
          elapsedTime: 15,
          estimatedTime: 0,
          paymentMethod: 'Cash',
          chefName: 'Chef Priya R.',
          chefAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=60&h=60&q=80',
          timestamp: '12:35 PM',
          type: 'takeaway',
          totalAmount: 340,
        },
      ],
      CHN_TN: [
        {
          id: 'ORD-1301',
          tableNumber: 'Table 12',
          items: [{ name: 'Veg Biryani', quantity: 2 }, { name: 'Gobi Manchurian', quantity: 1 }],
          status: 'preparing',
          priority: 'high',
          progress: 30,
          elapsedTime: 5,
          estimatedTime: 15,
          paymentMethod: 'GPay',
          chefName: 'Chef Ananth K.',
          chefAvatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=60&h=60&q=80',
          timestamp: '01:05 PM',
          type: 'dine-in',
          totalAmount: 480,
        }
      ],
      MDU_KK: [],
      TRY_CT: [],
      SLM_JN: [],
    },
    inventory: DEFAULT_INVENTORY,
    activities: {
      CBE_GP: [
        { id: 'act-1', type: 'order', message: 'New Online Order #1294 received via Swiggy', time: '2 mins ago', status: 'success' },
        { id: 'act-2', type: 'payment', message: 'Payment ₹340 received via Cash for Order #1290', time: '8 mins ago', status: 'success' },
        { id: 'act-3', type: 'inventory', message: 'Alert: Stock level for "Paneer Block" dropped below threshold (4kg)', time: '1 hour ago', status: 'warning' },
        { id: 'act-4', type: 'reservation', message: 'Table 8 reserved for Karthik R. at 7:30 PM (4 Pax)', time: '2 hours ago', status: 'info' },
      ],
      CHN_TN: [
        { id: 'act-5', type: 'order', message: 'New Dine-in Order #1301 on Table 12', time: '5 mins ago', status: 'success' },
      ],
      MDU_KK: [],
      TRY_CT: [],
      SLM_JN: [],
    },
    charts: {
      CBE_GP: {
        hourlySales: [
          { hour: '08:00 AM', sales: 12000, orders: 15 },
          { hour: '10:00 AM', sales: 18400, orders: 25 },
          { hour: '12:00 PM', sales: 32000, orders: 42 },
          { hour: '02:00 PM', sales: 41250, orders: 50 },
          { hour: '04:00 PM', sales: 11200, orders: 18 },
          { hour: '06:00 PM', sales: 25000, orders: 35 },
          { hour: '08:00 PM', sales: 48250, orders: 60 },
          { hour: '10:00 PM', sales: 15000, orders: 22 },
        ],
        weeklySales: [
          { day: 'Mon', revenue: 98000, expenses: 62000 },
          { day: 'Tue', revenue: 104000, expenses: 65000 },
          { day: 'Wed', revenue: 112000, expenses: 68000 },
          { day: 'Thu', revenue: 109000, expenses: 64000 },
          { day: 'Fri', revenue: 132000, expenses: 78000 },
          { day: 'Sat', revenue: 168000, expenses: 92000 },
          { day: 'Sun', revenue: 184000, expenses: 95000 },
        ],
        categorySales: [
          { category: 'South Indian Veg', value: 45000, percentage: 36, color: '#FC8019' },
          { category: 'Chettinad Special', value: 38000, percentage: 30, color: '#FF9F43' },
          { category: 'Beverages', value: 25000, percentage: 20, color: '#22C55E' },
          { category: 'Desserts & Sweets', value: 16850, percentage: 14, color: '#EF4444' },
        ],
      },
      CHN_TN: {
        hourlySales: [
          { hour: '08:00 AM', sales: 22000, orders: 25 },
          { hour: '12:00 PM', sales: 55000, orders: 68 },
          { hour: '04:00 PM', sales: 21000, orders: 30 },
          { hour: '08:00 PM', sales: 88500, orders: 95 },
        ],
        weeklySales: [
          { day: 'Mon', revenue: 180000, expenses: 98000 },
          { day: 'Tue', revenue: 195000, expenses: 102000 },
          { day: 'Wed', revenue: 210000, expenses: 115000 },
          { day: 'Thu', revenue: 205000, expenses: 108000 },
          { day: 'Fri', revenue: 245000, expenses: 130000 },
          { day: 'Sat', revenue: 290000, expenses: 155000 },
          { day: 'Sun', revenue: 310000, expenses: 160000 },
        ],
        categorySales: [
          { category: 'South Indian Veg', value: 85000, percentage: 40, color: '#FC8019' },
          { category: 'Chettinad Special', value: 65000, percentage: 31, color: '#FF9F43' },
          { category: 'Beverages', value: 38000, percentage: 18, color: '#22C55E' },
          { category: 'Desserts & Sweets', value: 22500, percentage: 11, color: '#EF4444' },
        ],
      },
      MDU_KK: {
        hourlySales: [],
        weeklySales: [],
        categorySales: [],
      },
      TRY_CT: {
        hourlySales: [],
        weeklySales: [],
        categorySales: [],
      },
      SLM_JN: {
        hourlySales: [],
        weeklySales: [],
        categorySales: [],
      },
    },
  };

  // Populate missing data defaults for empty branches so UI doesn't break
  BRANCHES.forEach((b) => {
    if (!data.kpis[b.code]) {
      data.kpis[b.code] = { sales: 50000, orders: 60, customers: 150, avgBill: 750, occupiedTables: 5, totalTables: 15 };
    }
    if (!data.kitchenQueue[b.code]) {
      data.kitchenQueue[b.code] = [];
    }
    if (!data.activities[b.code]) {
      data.activities[b.code] = [];
    }
    if (!data.charts[b.code] || data.charts[b.code].hourlySales.length === 0) {
      data.charts[b.code] = {
        hourlySales: [
          { hour: '08:00 AM', sales: 5000, orders: 8 },
          { hour: '12:00 PM', sales: 15000, orders: 20 },
          { hour: '04:00 PM', sales: 8000, orders: 12 },
          { hour: '08:00 PM', sales: 22000, orders: 30 },
        ],
        weeklySales: [
          { day: 'Mon', revenue: 45000, expenses: 30000 },
          { day: 'Tue', revenue: 48000, expenses: 32000 },
          { day: 'Wed', revenue: 52000, expenses: 35000 },
          { day: 'Thu', revenue: 49000, expenses: 31000 },
          { day: 'Fri', revenue: 60000, expenses: 40000 },
          { day: 'Sat', revenue: 75000, expenses: 48000 },
          { day: 'Sun', revenue: 80000, expenses: 50000 },
        ],
        categorySales: [
          { category: 'South Indian Veg', value: 25000, percentage: 45, color: '#FC8019' },
          { category: 'Chettinad Special', value: 15000, percentage: 27, color: '#FF9F43' },
          { category: 'Beverages', value: 10000, percentage: 18, color: '#22C55E' },
          { category: 'Desserts & Sweets', value: 5000, percentage: 10, color: '#EF4444' },
        ],
      };
    }
  });

  return data;
};

const DB_KEY = 'dineflow_dashboard_mock_db';

export const dashboardDataService = {
  getRawData(): DashboardData {
    return localStorageService.get<DashboardData>(DB_KEY, getInitialData());
  },

  saveRawData(data: DashboardData): void {
    localStorageService.set(DB_KEY, data);
  },

  getBranches(): BranchConfig[] {
    return BRANCHES;
  },

  getActiveBranchConfig(): BranchConfig {
    const raw = this.getRawData();
    return BRANCHES.find((b) => b.name === raw.activeBranch) || BRANCHES[0];
  },

  updateActiveBranch(branchName: string): void {
    const raw = this.getRawData();
    raw.activeBranch = branchName;
    this.saveRawData(raw);
  },

  getBusinessDateInfo(): { date: string; shift: 'Lunch' | 'Dinner' } {
    const raw = this.getRawData();
    return {
      date: raw.businessDate,
      shift: raw.activeShift,
    };
  },

  updateShift(shift: 'Lunch' | 'Dinner'): void {
    const raw = this.getRawData();
    raw.activeShift = shift;
    this.saveRawData(raw);
  },

  getKPIs() {
    const raw = this.getRawData();
    const active = this.getActiveBranchConfig();
    return raw.kpis[active.code];
  },

  getKitchenQueue(): KitchenOrder[] {
    const raw = this.getRawData();
    const active = this.getActiveBranchConfig();
    return raw.kitchenQueue[active.code] || [];
  },

  updateKitchenQueue(orders: KitchenOrder[]): void {
    const raw = this.getRawData();
    const active = this.getActiveBranchConfig();
    raw.kitchenQueue[active.code] = orders;
    this.saveRawData(raw);
  },

  getInventoryAlerts(): InventoryItem[] {
    const raw = this.getRawData();
    return raw.inventory.filter((item) => item.stock < item.minStock);
  },

  getRawInventory(): InventoryItem[] {
    const raw = this.getRawData();
    return raw.inventory;
  },

  updateInventory(items: InventoryItem[]): void {
    const raw = this.getRawData();
    raw.inventory = items;
    this.saveRawData(raw);
  },

  getRecentActivity(): ActivityLog[] {
    const raw = this.getRawData();
    const active = this.getActiveBranchConfig();
    return raw.activities[active.code] || [];
  },

  addActivityLog(log: Omit<ActivityLog, 'id' | 'time'>): void {
    const raw = this.getRawData();
    const active = this.getActiveBranchConfig();
    const newLog: ActivityLog = {
      ...log,
      id: `act-${Math.random().toString(36).substr(2, 9)}`,
      time: 'Just now',
    };
    raw.activities[active.code] = [newLog, ...(raw.activities[active.code] || [])].slice(0, 10);
    this.saveRawData(raw);
  },

  getCharts() {
    const raw = this.getRawData();
    const active = this.getActiveBranchConfig();
    return raw.charts[active.code];
  },

  // Simulates a background tick of prep progress for cooking kitchen items
  tickQueueSimulation(): boolean {
    let changed = false;
    const raw = this.getRawData();
    const active = this.getActiveBranchConfig();
    const list = raw.kitchenQueue[active.code] || [];

    const updatedList = list.map((order) => {
      if (order.status === 'preparing') {
        const nextProgress = Math.min(order.progress + Math.floor(Math.random() * 8) + 2, 100);
        const nextEstimated = Math.max(order.estimatedTime - 1, 0);
        const nextStatus = nextProgress === 100 ? 'ready' : 'preparing';
        
        changed = true;
        
        if (nextProgress === 100) {
          // Log an activity for completion
          const activeLogs = raw.activities[active.code] || [];
          const newLog: ActivityLog = {
            id: `act-${Math.random().toString(36).substr(2, 9)}`,
            type: 'kitchen',
            message: `Order ${order.id} is Ready for pickup/table delivery`,
            time: 'Just now',
            status: 'success',
          };
          raw.activities[active.code] = [newLog, ...activeLogs].slice(0, 10);
        }

        return {
          ...order,
          progress: nextProgress,
          estimatedTime: nextEstimated,
          status: nextStatus,
        };
      }
      return order;
    });

    if (changed) {
      raw.kitchenQueue[active.code] = updatedList;
      this.saveRawData(raw);
    }
    return changed;
  },

  getTopSellingItems() {
    return [
      {
        name: 'Masala Dosa',
        category: 'South Indian Veg',
        price: 110,
        orders: 74,
        image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=80&h=80&q=80',
      },
      {
        name: 'Chettinad Chicken Biryani',
        category: 'Chettinad',
        price: 240,
        orders: 62,
        image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=80&h=80&q=80',
      },
      {
        name: 'Ceylon Egg Parotta',
        category: 'Specialties',
        price: 140,
        orders: 48,
        image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=80&h=80&q=80',
      },
      {
        name: 'Filter Coffee',
        category: 'Beverages',
        price: 40,
        orders: 120,
        image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=80&h=80&q=80',
      },
      {
        name: 'Ghee Pongal',
        category: 'South Indian Veg',
        price: 95,
        orders: 55,
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=80&h=80&q=80',
      },
      {
        name: 'Mini Meals Special',
        category: 'South Indian Veg',
        price: 150,
        orders: 36,
        image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=80&h=80&q=80',
      },
    ];
  },
};
