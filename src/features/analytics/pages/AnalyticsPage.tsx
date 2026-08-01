import React, { useEffect } from 'react';
import { useAnalyticsStore } from '../store/analyticsStore';
import { AnalyticsOverview } from '../components/AnalyticsOverview';
import { SalesAnalytics } from '../components/SalesAnalytics';
import { MenuAnalytics } from '../components/MenuAnalytics';
import { KitchenAnalytics } from '../components/KitchenAnalytics';
import { TableAnalytics } from '../components/TableAnalytics';
import { CustomerAnalytics } from '../components/CustomerAnalytics';
import { InventoryAnalytics } from '../components/InventoryAnalytics';
import { FinanceAnalytics } from '../components/FinanceAnalytics';
import { BranchComparison } from '../components/BranchComparison';
import { ReportsCenter } from '../components/ReportsCenter';
import { RefreshCw, MapPin, Calendar, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

export const AnalyticsPage: React.FC = () => {
  const {
    activeBranchCode,
    dateRange,
    activeTab,
    branchMetrics,
    setActiveBranch,
    setDateRange,
    setActiveTab,
    triggerMockUpdate
  } = useAnalyticsStore();

  const metrics = branchMetrics[activeBranchCode];

  // Set up periodic mock data simulation updates
  useEffect(() => {
    const timer = setInterval(() => {
      triggerMockUpdate();
    }, 12000);
    return () => clearInterval(timer);
  }, [triggerMockUpdate]);

  const handleManualRefresh = () => {
    triggerMockUpdate();
    toast.success('Executive analytics data synced successfully.');
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'sales', label: 'Sales' },
    { id: 'menu', label: 'Menu Analytics' },
    { id: 'kitchen', label: 'Kitchen Analytics' },
    { id: 'table', label: 'Table Analytics' },
    { id: 'customer', label: 'Customer Analytics' },
    { id: 'inventory', label: 'Inventory Analytics' },
    { id: 'finance', label: 'Finance' },
    { id: 'branches', label: 'Branch Compare' },
    { id: 'reports', label: 'Reports Center' }
  ];

  return (
    <div className="flex flex-col gap-6 min-h-screen bg-[#FFF8F2] p-6 text-slate-800">
      
      {/* Upper header action row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none">
        <div>
          <h1 className="text-xl font-black uppercase tracking-wider text-textColor leading-none">
            Executive Control Center
          </h1>
          <p className="text-[10px] text-textColor-light font-bold mt-1 uppercase tracking-wide">
            Sri Annapoorna Restaurant Chain Business Intelligence
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Branch Selector */}
          <div className="flex items-center gap-1.5 px-3 py-2 bg-white border border-primary/10 rounded-xl shadow-sm text-xs font-bold text-textColor">
            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
            <select
              value={activeBranchCode}
              onChange={(e) => setActiveBranch(e.target.value as any)}
              className="bg-transparent focus:outline-none cursor-pointer pr-4 font-black"
            >
              <option value="CBE_GP">Gandhipuram, CBE</option>
              <option value="CHN_TN">T. Nagar, CHN</option>
              <option value="MDU_KK">K.K. Nagar, MDU</option>
            </select>
          </div>

          {/* Date range selection filter */}
          <div className="flex items-center gap-1.5 px-3 py-2 bg-white border border-primary/10 rounded-xl shadow-sm text-xs font-bold text-textColor">
            <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as any)}
              className="bg-transparent focus:outline-none cursor-pointer pr-4 font-black"
            >
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="ytd">Year to Date</option>
            </select>
          </div>

          <button
            onClick={handleManualRefresh}
            className="w-10 h-10 bg-white border border-primary/10 hover:bg-slate-50 flex items-center justify-center rounded-xl shadow-sm outline-none shrink-0"
            title="Refresh Live Metrics"
          >
            <RefreshCw className="w-4 h-4 text-textColor-muted" />
          </button>
        </div>
      </div>

      {/* Live Status Ribbon */}
      {metrics && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white border border-primary/10 rounded-2xl px-5 py-3 shadow-sm select-none">
          <div className="flex items-center gap-2 border-r border-slate-100 last:border-none py-1">
            <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse shrink-0" />
            <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
              {metrics.activeTables} Active Tables
            </span>
          </div>
          <div className="flex items-center gap-2 border-r border-slate-100 last:border-none py-1 pl-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
            <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
              {metrics.activeKitchenOrders} Kitchen Orders
            </span>
          </div>
          <div className="flex items-center gap-2 border-r border-slate-100 last:border-none py-1 pl-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6] shrink-0" />
            <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
              {metrics.todayReservations} Reservations
            </span>
          </div>
          <div className="flex items-center gap-2 last:border-none py-1 pl-2">
            <span className="w-2.5 h-2.5 rounded-full bg-danger animate-pulse shrink-0" />
            <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
              {metrics.lowStockItemsCount} Low Stock items
            </span>
          </div>
        </div>
      )}

      {/* Boardroom Navigation tabs scroll ribbon */}
      <div className="flex overflow-x-auto gap-2 border-b border-primary/10 pb-1 scrollbar-none select-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all outline-none shrink-0 ${
              activeTab === tab.id
                ? 'bg-primary text-white shadow-premium'
                : 'bg-white border border-primary/10 text-textColor-muted hover:text-textColor'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tabs active components rendering container */}
      <div className="flex-1">
        {activeTab === 'overview' && <AnalyticsOverview />}
        {activeTab === 'sales' && <SalesAnalytics />}
        {activeTab === 'menu' && <MenuAnalytics />}
        {activeTab === 'kitchen' && <KitchenAnalytics />}
        {activeTab === 'table' && <TableAnalytics />}
        {activeTab === 'customer' && <CustomerAnalytics />}
        {activeTab === 'inventory' && <InventoryAnalytics />}
        {activeTab === 'finance' && <FinanceAnalytics />}
        {activeTab === 'branches' && <BranchComparison />}
        {activeTab === 'reports' && <ReportsCenter />}
      </div>

    </div>
  );
};
