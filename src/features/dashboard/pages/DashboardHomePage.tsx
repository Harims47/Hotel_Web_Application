import React from 'react';
import { useCartStore } from '../../pos/store/cartStore';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { useInventoryStore } from '../../inventory/store/inventoryStore';
import { DashboardStatsGrid } from '../components/DashboardStatsGrid';
import { LiveKitchenMonitor } from '../components/LiveKitchenMonitor';
import { WeatherWidget } from '../components/WeatherWidget';
import { BusinessDateBar } from '../components/BusinessDateBar';

export const DashboardHomePage: React.FC = () => {
  const { recentOrders } = useCartStore();
  const { tables } = useRestaurantStore();
  const { items: inventoryItems } = useInventoryStore();

  // Filter for today's orders
  const todayStr = new Date().toISOString().split('T')[0];
  const todaysOrders = recentOrders.filter(order => order.timestamp.startsWith(todayStr));
  
  const revenue = todaysOrders.reduce((sum, order) => sum + order.total, 0);
  const orderCount = todaysOrders.length;
  
  const allTables = Object.values(tables).flat();
  const occupiedTables = allTables.filter(t => t.status === 'occupied').length;
  const totalTables = allTables.length;
  
  const lowStockCount = inventoryItems.filter(item => item.currentStock < item.minStock).length;
  
  // Fake customers served calculation - we should derive from pax or orders
  const customersServed = todaysOrders.reduce((sum, order) => sum + (order.guests || 1), 0);
  
  const avgBill = orderCount > 0 ? Math.round(revenue / orderCount) : 0;

  const kpis = {
    sales: revenue,
    orders: orderCount,
    customers: customersServed,
    avgBill: avgBill,
    occupiedTables,
    totalTables,
    lowStockCount
  };

  return (
    <div className="flex flex-col gap-6 min-h-screen bg-[#FFF8F2] p-6 text-slate-800 animate-fadeIn">
      {/* 1. Header & Business Date Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl font-black uppercase tracking-wider text-textColor leading-none">
            Grand Command Center
          </h1>
          <p className="text-[10px] text-textColor-light font-bold mt-1 uppercase tracking-wide">
            Sri Annapoorna Central Intelligence Dashboard
          </p>
        </div>
        
        <BusinessDateBar />
      </div>

      <WeatherWidget />

      <DashboardStatsGrid kpis={kpis} />
      

      
      <div className="grid grid-cols-1 gap-6">
        <LiveKitchenMonitor />
      </div>
    </div>
  );
};
