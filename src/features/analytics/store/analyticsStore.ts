import { create } from 'zustand';

export interface AIInsight {
  id: string;
  type: 'success' | 'warning' | 'info' | 'primary';
  title: string;
  description: string;
}

export interface BranchMetrics {
  revenueToday: number;
  revenueYesterday: number;
  revenueWeekly: number;
  revenueMonthly: number;
  ordersToday: number;
  guestsToday: number;
  avgBillValue: number;
  tableTurnover: number;
  foodCostPercent: number;
  profitMarginPercent: number;
  kitchenSLA: number;
  customerSatisfaction: number;
  
  // Live counts for the top ribbon
  activeTables: number;
  activeKitchenOrders: number;
  todayReservations: number;
  lowStockItemsCount: number;
  
  // Lists and Charts
  insights: AIInsight[];
  hourlySales: { hour: string; sales: number; orders: number }[];
  dailySales: { date: string; revenue: number; profit: number }[];
  weeklyRevenue: { week: string; revenue: number; expenses: number }[];
  monthlyRevenue: { month: string; revenue: number; profit: number }[];
  paymentDistribution: { method: string; amount: number; percentage: number; color: string }[];
  categorySales: { category: string; value: number; margin: number; color: string }[];
  dishPerformance: { name: string; category: string; sold: number; revenue: number; marginPercent: number; avgPrepTime: number }[];
  kitchenPerformance: { station: string; prepTime: number; slaPercent: number; delayedCount: number; chef: string; rating: number }[];
  tableOccupancy: { section: string; occupied: number; total: number; duration: number; rating: number }[];
  customerMetrics: { segment: string; count: number; spend: number };
  topCustomers: { name: string; visits: number; spend: number; rating: number; tag: string }[];
  inventoryConsumption: { item: string; value: number; dailyUsage: string; daysRemaining: number; wasteCost: number }[];
  financials: { item: string; cbeVal: number; chnVal: number; mduVal: number; category: string }[];
}

export interface AnalyticsState {
  activeBranchCode: 'CBE_GP' | 'CHN_TN' | 'MDU_KK';
  dateRange: 'today' | 'yesterday' | '7days' | '30days' | 'ytd';
  activeTab: string;
  branchMetrics: Record<string, BranchMetrics>;
  setActiveBranch: (code: 'CBE_GP' | 'CHN_TN' | 'MDU_KK') => void;
  setDateRange: (range: 'today' | 'yesterday' | '7days' | '30days' | 'ytd') => void;
  setActiveTab: (tab: string) => void;
  getExecutiveHealthScore: (code: string) => number;
  triggerMockUpdate: () => void;
}

const SEED_DATA: Record<string, BranchMetrics> = {
  CBE_GP: {
    revenueToday: 124850,
    revenueYesterday: 109200,
    revenueWeekly: 812000,
    revenueMonthly: 3450000,
    ordersToday: 286,
    guestsToday: 411,
    avgBillValue: 436,
    tableTurnover: 4.2,
    foodCostPercent: 28.5,
    profitMarginPercent: 21.8,
    kitchenSLA: 94.5,
    customerSatisfaction: 4.7,
    activeTables: 18,
    activeKitchenOrders: 4,
    todayReservations: 12,
    lowStockItemsCount: 3,
    insights: [
      { id: 'in-1', type: 'success', title: 'Revenue Increased 14%', description: 'Strong evening dine-in traffic pushed revenues 14% higher than yesterday.' },
      { id: 'in-2', type: 'primary', title: 'Masala Dosa is Best Selling', description: 'Sri Annapoorna Special Masala Dosa recorded 94 orders, contributing 16% of today\'s total food sales.' },
      { id: 'in-3', type: 'warning', title: 'Onion Stock Warning', description: 'Ponni Onion inventory levels are projected to fall below minimum thresholds within 36 hours.' },
      { id: 'in-4', type: 'info', title: 'Filter Coffee High Margin', description: 'Filter Coffee achieved a 74% gross margin today, generating ₹11,200 in pure profit.' },
      { id: 'in-5', type: 'success', title: 'Chef Muthuvel Performance', description: 'Station Cook Chef Muthuvel achieved an average preparation time of 9.2 minutes today.' }
    ],
    hourlySales: [
      { hour: '8 AM', sales: 9800, orders: 32 },
      { hour: '10 AM', sales: 14200, orders: 48 },
      { hour: '12 PM', sales: 28500, orders: 72 },
      { hour: '2 PM', sales: 22400, orders: 54 },
      { hour: '4 PM', sales: 8600, orders: 28 },
      { hour: '6 PM', sales: 18900, orders: 45 },
      { hour: '8 PM', sales: 32500, orders: 85 },
      { hour: '10 PM', sales: 11000, orders: 30 }
    ],
    dailySales: [
      { date: '24 Jul', revenue: 98400, profit: 21450 },
      { date: '25 Jul', revenue: 104200, profit: 22700 },
      { date: '26 Jul', revenue: 112000, profit: 24400 },
      { date: '27 Jul', revenue: 109000, profit: 23800 },
      { date: '28 Jul', revenue: 132000, profit: 28800 },
      { date: '29 Jul', revenue: 145000, profit: 31600 },
      { date: '30 Jul', revenue: 124850, profit: 27200 }
    ],
    weeklyRevenue: [
      { week: 'Week 26', revenue: 760000, expenses: 590000 },
      { week: 'Week 27', revenue: 790000, expenses: 610000 },
      { week: 'Week 28', revenue: 812000, expenses: 630000 },
      { week: 'Week 29', revenue: 845000, expenses: 650000 }
    ],
    monthlyRevenue: [
      { month: 'Feb', revenue: 2900000, profit: 630000 },
      { month: 'Mar', revenue: 3100000, profit: 680000 },
      { month: 'Apr', revenue: 3050000, profit: 660000 },
      { month: 'May', revenue: 3250000, profit: 710000 },
      { month: 'Jun', revenue: 3380000, profit: 730000 },
      { month: 'Jul', revenue: 3450000, profit: 752000 }
    ],
    paymentDistribution: [
      { method: 'UPI Pay', amount: 62425, percentage: 50, color: '#DC2626' },
      { method: 'Cash', amount: 37455, percentage: 30, color: '#F59E0B' },
      { method: 'Cards', amount: 18727, percentage: 15, color: '#22C55E' },
      { method: 'Wallets', amount: 6243, percentage: 5, color: '#EF4444' }
    ],
    categorySales: [
      { category: 'Breakfast Veg', value: 45000, margin: 68, color: '#DC2626' },
      { category: 'Lunch Meals', value: 38000, margin: 55, color: '#F59E0B' },
      { category: 'Dinner Specials', value: 25000, margin: 58, color: '#22C55E' },
      { category: 'Beverages', value: 16850, margin: 74, color: '#EF4444' }
    ],
    dishPerformance: [
      { name: 'Masala Dosa', category: 'Breakfast Veg', sold: 198, revenue: 17820, marginPercent: 70, avgPrepTime: 6.2 },
      { name: 'Ghee Pongal', category: 'Breakfast Veg', sold: 142, revenue: 12780, marginPercent: 65, avgPrepTime: 5.5 },
      { name: 'Mini Meals', category: 'Lunch Meals', sold: 110, revenue: 19800, marginPercent: 55, avgPrepTime: 8.0 },
      { name: 'Chicken Biryani', category: 'Dinner Specials', sold: 95, revenue: 20900, marginPercent: 48, avgPrepTime: 12.4 },
      { name: 'Ceylon Parotta', category: 'Dinner Specials', sold: 82, revenue: 9840, marginPercent: 52, avgPrepTime: 9.8 },
      { name: 'Filter Coffee', category: 'Beverages', sold: 340, revenue: 10200, marginPercent: 74, avgPrepTime: 3.0 },
      { name: 'Curd Rice', category: 'Lunch Meals', sold: 45, revenue: 3150, marginPercent: 60, avgPrepTime: 4.2 }
    ],
    kitchenPerformance: [
      { station: 'Main Hot Kitchen', prepTime: 10.5, slaPercent: 95.8, delayedCount: 3, chef: 'Chef Saravanan', rating: 4.8 },
      { station: 'Tandoor Grill', prepTime: 14.2, slaPercent: 88.5, delayedCount: 6, chef: 'Chef Kumar K.', rating: 4.2 },
      { station: 'Beverage & Coffee Bar', prepTime: 3.2, slaPercent: 98.2, delayedCount: 1, chef: 'Chef Vignesh M.', rating: 4.9 },
      { station: 'Desserts & Sweets', prepTime: 4.5, slaPercent: 96.0, delayedCount: 2, chef: 'Chef Priya R.', rating: 4.5 }
    ],
    tableOccupancy: [
      { section: 'Ground Floor Veg', occupied: 12, total: 14, duration: 38, rating: 4.6 },
      { section: 'AC Hall Premium', occupied: 8, total: 10, duration: 52, rating: 4.8 },
      { section: 'Family Dining Suite', occupied: 6, total: 8, duration: 68, rating: 4.7 },
      { section: 'Outdoor Garden Cafe', occupied: 4, total: 6, duration: 45, rating: 4.3 }
    ],
    customerMetrics: { segment: 'New: 35%, Returning: 65%', count: 411, spend: 303 },
    topCustomers: [
      { name: 'Karthik Raja', visits: 18, spend: 8400, rating: 5, tag: '🏆 VIP Guest' },
      { name: 'Meenakshi Sundaram', visits: 14, spend: 6120, rating: 4.8, tag: '💍 Anniversary Today' },
      { name: 'Ganesh Kumar', visits: 12, spend: 5400, rating: 5, tag: '🏆 VIP Guest' },
      { name: 'Revathy S.', visits: 9, spend: 4100, rating: 4.6, tag: '🎂 Birthday Tomorrow' }
    ],
    inventoryConsumption: [
      { item: 'Ponni Rice (Super)', value: 18200, dailyUsage: '18kg/day', daysRemaining: 6.5, wasteCost: 180 },
      { item: 'Annapoorna Ghee', value: 12400, dailyUsage: '8ltr/day', daysRemaining: 4.2, wasteCost: 90 },
      { item: 'Coimbatore Tomatoes', value: 3400, dailyUsage: '12kg/day', daysRemaining: 1.2, wasteCost: 210 },
      { item: 'Aavin Full Cream Milk', value: 6800, dailyUsage: '45ltr/day', daysRemaining: 3.5, wasteCost: 150 }
    ],
    financials: [
      { item: 'Dine-In Net Sales', cbeVal: 98500, chnVal: 154000, mduVal: 72000, category: 'Revenue' },
      { item: 'Delivery Commissions', cbeVal: 18200, chnVal: 38200, mduVal: 18400, category: 'Revenue' },
      { item: 'Raw Materials Purchasing', cbeVal: 28200, chnVal: 42000, mduVal: 22400, category: 'Expense' },
      { item: 'Staff Salaries & Benefits', cbeVal: 15000, chnVal: 22000, mduVal: 12000, category: 'Expense' },
      { item: 'SGST Collected (9%)', cbeVal: 11236, chnVal: 18945, mduVal: 8856, category: 'Tax' },
      { item: 'CGST Collected (9%)', cbeVal: 11236, chnVal: 18945, mduVal: 8856, category: 'Tax' }
    ]
  },
  CHN_TN: {
    revenueToday: 210500,
    revenueYesterday: 188000,
    revenueWeekly: 1350000,
    revenueMonthly: 5800000,
    ordersToday: 412,
    guestsToday: 620,
    avgBillValue: 510,
    tableTurnover: 5.1,
    foodCostPercent: 26.8,
    profitMarginPercent: 23.4,
    kitchenSLA: 92.2,
    customerSatisfaction: 4.6,
    activeTables: 32,
    activeKitchenOrders: 7,
    todayReservations: 24,
    lowStockItemsCount: 1,
    insights: [
      { id: 'in-6', type: 'success', title: 'Revenue Reaches ₹2.1L', description: 'T. Nagar weekend crowd drove record lunch revenues, up 12% from yesterday.' },
      { id: 'in-7', type: 'primary', title: 'Mutton Biryani High Margin', description: 'Chettinad Mutton Biryani led dinner sales, adding ₹28,400 to today\'s margins.' },
      { id: 'in-8', type: 'warning', title: 'Delayed Prep Warning', description: 'Tandoori station prep times exceeded SLAs by 4 mins during 8-9 PM rush.' },
      { id: 'in-9', type: 'success', title: 'Loyalty Visits Peak', description: 'Returning customer spends accounted for 71% of today\'s total receipts.' }
    ],
    hourlySales: [
      { hour: '8 AM', sales: 14000, orders: 45 },
      { hour: '10 AM', sales: 22000, orders: 60 },
      { hour: '12 PM', sales: 48000, orders: 98 },
      { hour: '2 PM', sales: 38000, orders: 75 },
      { hour: '4 PM', sales: 12000, orders: 35 },
      { hour: '6 PM', sales: 28000, orders: 58 },
      { hour: '8 PM', sales: 56000, orders: 110 },
      { hour: '10 PM', sales: 18000, orders: 40 }
    ],
    dailySales: [
      { date: '24 Jul', revenue: 165000, profit: 38600 },
      { date: '25 Jul', revenue: 182000, profit: 42500 },
      { date: '26 Jul', revenue: 195000, profit: 45600 },
      { date: '27 Jul', revenue: 189000, profit: 44200 },
      { date: '28 Jul', revenue: 215000, profit: 50300 },
      { date: '29 Jul', revenue: 228000, profit: 53300 },
      { date: '30 Jul', revenue: 210500, profit: 49200 }
    ],
    weeklyRevenue: [
      { week: 'Week 26', weekIndex: 26, revenue: 1220000, expenses: 890000 },
      { week: 'Week 27', weekIndex: 27, revenue: 1280000, expenses: 940000 },
      { week: 'Week 28', weekIndex: 28, revenue: 1350000, expenses: 990000 },
      { week: 'Week 29', weekIndex: 29, revenue: 1410000, expenses: 1020000 }
    ],
    monthlyRevenue: [
      { month: 'Feb', revenue: 5100000, profit: 1190000 },
      { month: 'Mar', revenue: 5300000, profit: 1240000 },
      { month: 'Apr', revenue: 5200000, profit: 1210000 },
      { month: 'May', revenue: 5600000, profit: 1310000 },
      { month: 'Jun', revenue: 5750000, profit: 1340000 },
      { month: 'Jul', revenue: 5800000, profit: 1357000 }
    ],
    paymentDistribution: [
      { method: 'UPI Pay', amount: 115775, percentage: 55, color: '#DC2626' },
      { method: 'Cash', amount: 42100, percentage: 20, color: '#F59E0B' },
      { method: 'Cards', amount: 42100, percentage: 20, color: '#22C55E' },
      { method: 'Wallets', amount: 10525, percentage: 5, color: '#EF4444' }
    ],
    categorySales: [
      { category: 'Breakfast Veg', value: 65000, margin: 70, color: '#DC2626' },
      { category: 'Lunch Meals', value: 72000, margin: 58, color: '#F59E0B' },
      { category: 'Dinner Specials', value: 48000, margin: 60, color: '#22C55E' },
      { category: 'Beverages', value: 25500, margin: 76, color: '#EF4444' }
    ],
    dishPerformance: [
      { name: 'Masala Dosa', category: 'Breakfast Veg', sold: 280, revenue: 25200, marginPercent: 71, avgPrepTime: 6.5 },
      { name: 'Chicken Biryani', category: 'Dinner Specials', sold: 185, revenue: 40700, marginPercent: 49, avgPrepTime: 13.2 },
      { name: 'Mini Meals', category: 'Lunch Meals', sold: 190, revenue: 34200, marginPercent: 57, avgPrepTime: 8.5 },
      { name: 'Ceylon Parotta', category: 'Dinner Specials', sold: 140, revenue: 16800, marginPercent: 53, avgPrepTime: 10.4 },
      { name: 'Filter Coffee', category: 'Beverages', sold: 580, revenue: 17400, marginPercent: 76, avgPrepTime: 3.1 }
    ],
    kitchenPerformance: [
      { station: 'Main Hot Kitchen', prepTime: 11.2, slaPercent: 93.5, delayedCount: 5, chef: 'Chef Arulmani', rating: 4.7 },
      { station: 'Tandoor Grill', prepTime: 15.6, slaPercent: 84.2, delayedCount: 9, chef: 'Chef Selvan S.', rating: 4.0 },
      { station: 'Beverage & Coffee Bar', prepTime: 3.5, slaPercent: 97.5, delayedCount: 2, chef: 'Chef Muthu K.', rating: 4.8 }
    ],
    tableOccupancy: [
      { section: 'Ground Floor Veg', occupied: 14, total: 16, duration: 40, rating: 4.5 },
      { section: 'AC Hall Premium', occupied: 12, total: 15, duration: 56, rating: 4.7 },
      { section: 'Family Dining Suite', occupied: 6, total: 8, duration: 72, rating: 4.8 }
    ],
    customerMetrics: { segment: 'New: 29%, Returning: 71%', count: 620, spend: 340 },
    topCustomers: [
      { name: 'Sundar Pichai (Corp)', visits: 24, spend: 18500, rating: 5, tag: '🏆 VIP Guest' },
      { name: 'Venkatesh R.', visits: 15, spend: 7200, rating: 4.7, tag: '🏆 VIP Guest' }
    ],
    inventoryConsumption: [
      { item: 'Basmati Rice', value: 24000, dailyUsage: '35kg/day', daysRemaining: 8.0, wasteCost: 280 },
      { item: 'Annapoorna Ghee', value: 18000, dailyUsage: '12ltr/day', daysRemaining: 3.1, wasteCost: 110 }
    ],
    financials: [
      { item: 'Dine-In Net Sales', cbeVal: 154000, chnVal: 154000, mduVal: 72000, category: 'Revenue' },
      { item: 'Raw Materials Purchasing', cbeVal: 42000, chnVal: 42000, mduVal: 22400, category: 'Expense' }
    ]
  },
  MDU_KK: {
    revenueToday: 98400,
    revenueYesterday: 86000,
    revenueWeekly: 640000,
    revenueMonthly: 2800000,
    ordersToday: 215,
    guestsToday: 320,
    avgBillValue: 457,
    tableTurnover: 3.8,
    foodCostPercent: 29.2,
    profitMarginPercent: 20.5,
    kitchenSLA: 96.2,
    customerSatisfaction: 4.8,
    activeTables: 14,
    activeKitchenOrders: 2,
    todayReservations: 8,
    lowStockItemsCount: 2,
    insights: [
      { id: 'in-10', type: 'success', title: 'Revenue Exceeds ₹98K', description: 'Madurai local temple festival drove robust dinner orders, up 14% vs yesterday.' },
      { id: 'in-11', type: 'primary', title: 'Ceylon Parotta Performance', description: 'Mutton Ceylon Parotta orders spiked by 42% tonight, maintaining 52% margin.' },
      { id: 'in-12', type: 'success', title: 'Zero Food Waste Today', description: 'Kitchen waste values held below ₹80 total today, representing an operational record.' }
    ],
    hourlySales: [
      { hour: '8 AM', sales: 6500, orders: 20 },
      { hour: '10 AM', sales: 11000, orders: 35 },
      { hour: '12 PM', sales: 21000, orders: 50 },
      { hour: '2 PM', sales: 18000, orders: 40 },
      { hour: '4 PM', sales: 5000, orders: 15 },
      { hour: '6 PM', sales: 14000, orders: 32 },
      { hour: '8 PM', sales: 26000, orders: 65 },
      { hour: '10 PM', sales: 7000, orders: 18 }
    ],
    dailySales: [
      { date: '24 Jul', revenue: 78000, profit: 16000 },
      { date: '25 Jul', revenue: 84000, profit: 17200 },
      { date: '26 Jul', revenue: 89000, profit: 18200 },
      { date: '27 Jul', revenue: 82000, profit: 16800 },
      { date: '28 Jul', revenue: 95000, profit: 19500 },
      { date: '29 Jul', revenue: 104000, profit: 21300 },
      { date: '30 Jul', revenue: 98400, profit: 20100 }
    ],
    weeklyRevenue: [
      { week: 'Week 26', revenue: 590000, expenses: 460000 },
      { week: 'Week 27', revenue: 610000, expenses: 480000 },
      { week: 'Week 28', revenue: 640000, expenses: 510000 },
      { week: 'Week 29', revenue: 660000, expenses: 520000 }
    ],
    monthlyRevenue: [
      { month: 'Feb', revenue: 2400000, profit: 490000 },
      { month: 'Mar', revenue: 2600000, profit: 530000 },
      { month: 'Apr', revenue: 2500000, profit: 510000 },
      { month: 'May', revenue: 2700000, profit: 550000 },
      { month: 'Jun', revenue: 2750000, profit: 560000 },
      { month: 'Jul', revenue: 2800000, profit: 574000 }
    ],
    paymentDistribution: [
      { method: 'UPI Pay', amount: 44280, percentage: 45, color: '#DC2626' },
      { method: 'Cash', amount: 39360, percentage: 40, color: '#F59E0B' },
      { method: 'Cards', amount: 9840, percentage: 10, color: '#22C55E' },
      { method: 'Wallets', amount: 4920, percentage: 5, color: '#EF4444' }
    ],
    categorySales: [
      { category: 'Breakfast Veg', value: 32000, margin: 66, color: '#DC2626' },
      { category: 'Lunch Meals', value: 34000, margin: 54, color: '#F59E0B' },
      { category: 'Dinner Specials', value: 22000, margin: 56, color: '#22C55E' },
      { category: 'Beverages', value: 10400, margin: 72, color: '#EF4444' }
    ],
    dishPerformance: [
      { name: 'Masala Dosa', category: 'Breakfast Veg', sold: 130, revenue: 11700, marginPercent: 68, avgPrepTime: 6.0 },
      { name: 'Ghee Pongal', category: 'Breakfast Veg', sold: 90, revenue: 8100, marginPercent: 64, avgPrepTime: 5.2 },
      { name: 'Mini Meals', category: 'Lunch Meals', sold: 85, revenue: 15300, marginPercent: 54, avgPrepTime: 8.2 },
      { name: 'Ceylon Parotta', category: 'Dinner Specials', sold: 120, revenue: 14400, marginPercent: 52, avgPrepTime: 10.0 },
      { name: 'Filter Coffee', category: 'Beverages', sold: 280, revenue: 8400, marginPercent: 72, avgPrepTime: 2.8 }
    ],
    kitchenPerformance: [
      { station: 'Main Hot Kitchen', prepTime: 9.8, slaPercent: 96.5, delayedCount: 2, chef: 'Chef Kumar K.', rating: 4.8 },
      { station: 'Tandoor Grill', prepTime: 13.8, slaPercent: 91.0, delayedCount: 3, chef: 'Chef Selvan S.', rating: 4.4 },
      { station: 'Beverage & Coffee Bar', prepTime: 2.8, slaPercent: 99.0, delayedCount: 0, chef: 'Chef Vignesh M.', rating: 4.9 }
    ],
    tableOccupancy: [
      { section: 'Ground Floor Veg', occupied: 10, total: 12, duration: 35, rating: 4.7 },
      { section: 'AC Hall Premium', occupied: 4, total: 8, duration: 48, rating: 4.8 }
    ],
    customerMetrics: { segment: 'New: 32%, Returning: 68%', count: 320, spend: 307 },
    topCustomers: [
      { name: 'Raja Raja Cholan', visits: 16, spend: 6900, rating: 4.9, tag: '🏆 VIP Guest' }
    ],
    inventoryConsumption: [
      { item: 'Ponni Rice (Super)', value: 12000, dailyUsage: '14kg/day', daysRemaining: 7.2, wasteCost: 110 }
    ],
    financials: [
      { item: 'Dine-In Net Sales', cbeVal: 72000, chnVal: 154000, mduVal: 72000, category: 'Revenue' }
    ]
  }
};

export const useAnalyticsStore = create<AnalyticsState>((set, get) => {
  // Load initial values from localStorage if available
  const storedBranch = localStorage.getItem('sri_active_branch_code');
  const storedRange = localStorage.getItem('sri_analytics_date_range');
  const storedTab = localStorage.getItem('sri_analytics_active_tab');
  
  const initialBranch = (storedBranch as any) || 'CBE_GP';
  const initialRange = (storedRange as any) || 'today';
  const initialTab = storedTab || 'overview';
  
  // Seed metric data into local storage if not present
  if (!localStorage.getItem('sri_analytics_data')) {
    localStorage.setItem('sri_analytics_data', JSON.stringify(SEED_DATA));
  }
  
  const loadedMetrics: Record<string, BranchMetrics> = JSON.parse(
    localStorage.getItem('sri_analytics_data') || JSON.stringify(SEED_DATA)
  );

  return {
    activeBranchCode: initialBranch,
    dateRange: initialRange,
    activeTab: initialTab,
    branchMetrics: loadedMetrics,

    setActiveBranch: (code) => {
      localStorage.setItem('sri_active_branch_code', code);
      set({ activeBranchCode: code });
    },

    setDateRange: (range) => {
      localStorage.setItem('sri_analytics_date_range', range);
      set({ dateRange: range });
    },

    setActiveTab: (tab) => {
      localStorage.setItem('sri_analytics_active_tab', tab);
      set({ activeTab: tab });
    },

    getExecutiveHealthScore: (code) => {
      const metrics = get().branchMetrics[code];
      if (!metrics) return 0;
      
      // Health Score Calculation based on weighted metrics:
      // SLA (90% to 100% -> up to 30 points)
      // Customer rating (4.0 to 5.0 -> up to 30 points)
      // Profit Margin (15% to 25% -> up to 20 points)
      // Table Turnover (3.0 to 5.0 -> up to 20 points)
      const slaContribution = Math.min(((metrics.kitchenSLA - 80) / 20) * 30, 30);
      const ratingContribution = Math.min(((metrics.customerSatisfaction - 3.5) / 1.5) * 30, 30);
      const profitContribution = Math.min(((metrics.profitMarginPercent - 10) / 15) * 20, 20);
      const turnContribution = Math.min(((metrics.tableTurnover - 2) / 3.5) * 20, 20);
      
      const totalScore = slaContribution + ratingContribution + profitContribution + turnContribution;
      return Math.round(Math.max(10, Math.min(100, totalScore)));
    },

    triggerMockUpdate: () => {
      // Simulate POS checks adding sales slightly to trigger dynamic dashboard counters updates
      const current = { ...get().branchMetrics };
      const active = get().activeBranchCode;
      
      if (current[active]) {
        current[active].revenueToday += Math.round(Math.random() * 850 + 150);
        current[active].ordersToday += 1;
        current[active].guestsToday += Math.round(Math.random() * 2 + 1);
        
        // Slightly update active counts
        if (Math.random() > 0.6) {
          current[active].activeTables = Math.min(28, current[active].activeTables + (Math.random() > 0.5 ? 1 : -1));
          current[active].activeKitchenOrders = Math.min(15, current[active].activeKitchenOrders + (Math.random() > 0.5 ? 1 : -1));
        }

        localStorage.setItem('sri_analytics_data', JSON.stringify(current));
        set({ branchMetrics: current });
      }
    }
  };
});
