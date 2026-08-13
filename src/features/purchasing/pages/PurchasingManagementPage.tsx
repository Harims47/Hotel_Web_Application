import React from 'react';
import { usePurchasingStore } from '../store/purchasingStore';
import { PurchaseOrders } from '../components/PurchaseOrders';
import { GoodsReceipt } from '../components/GoodsReceipt';
import { SuppliersDirectory } from '../components/SuppliersDirectory';
import { MapPin, Calendar, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export const PurchasingManagementPage: React.FC = () => {
  const {
    activeBranch,
    activeTab,
    setActiveBranch,
    setActiveTab,
    purchaseRequests,
    purchaseOrders
  } = usePurchasingStore();



  const tabs = [
    { id: 'orders', label: 'Purchase Orders' },
    { id: 'grn', label: 'Goods Receipt (GRN)' },
    { id: 'suppliers', label: 'Suppliers' }
  ];

  const handleRefresh = () => {
    toast.success('Procurement records and supplier delivery schedules synced.');
  };

  return (
    <div className="flex flex-col gap-6 min-h-screen bg-[#FFF8F2] p-6 text-slate-800">
      
      {/* Header action bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none">
        <div>
          <h1 className="text-xl font-black uppercase tracking-wider text-textColor leading-none">
            Purchasing & Procurement
          </h1>
          <p className="text-[10px] text-textColor-light font-bold mt-1 uppercase tracking-wide">
            Sri Annapoorna Complete Purchase Lifecycle & Supplier ledgers
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Branch selector */}
          <div className="flex items-center gap-1.5 px-3 py-2 bg-white border border-primary/10 rounded-xl shadow-sm text-xs font-bold text-textColor">
            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
            <select
              value={activeBranch}
              onChange={(e) => setActiveBranch(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer pr-4 font-black"
            >
              <option value="Gandhipuram">Gandhipuram, CBE</option>
              <option value="T. Nagar">T. Nagar, CHN</option>
              <option value="K.K. Nagar">K.K. Nagar, MDU</option>
            </select>
          </div>

          <button
            onClick={handleRefresh}
            className="w-10 h-10 bg-white border border-primary/10 hover:bg-slate-50 flex items-center justify-center rounded-xl shadow-sm outline-none shrink-0"
            title="Refresh Roster Logs"
          >
            <RefreshCw className="w-4 h-4 text-textColor-muted" />
          </button>
        </div>
      </div>


      {/* Tabs */}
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

      {/* Tab contents */}
      <div className="flex-1">
        {activeTab === 'orders' && <PurchaseOrders />}
        {activeTab === 'grn' && <GoodsReceipt />}
        {activeTab === 'suppliers' && <SuppliersDirectory />}
      </div>

    </div>
  );
};
