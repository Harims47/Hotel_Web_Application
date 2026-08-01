import React from 'react';
import { useCRMStore } from '../store/crmStore';
import { CRMOverview } from '../components/CRMOverview';
import { CustomersDirectory } from '../components/CustomersDirectory';
import { CustomerProfileDetails } from '../components/CustomerProfileDetails';
import { LoyaltyProgram } from '../components/LoyaltyProgram';
import { RewardsCoupons } from '../components/RewardsCoupons';
import { ReservationsHistory } from '../components/ReservationsHistory';
import { OrdersHistory } from '../components/OrdersHistory';
import { CustomerFeedback } from '../components/CustomerFeedback';
import { MarketingCampaigns } from '../components/MarketingCampaigns';
import { CRMAnalytics } from '../components/CRMAnalytics';
import { CRMReports } from '../components/CRMReports';
import { MapPin, Calendar, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export const CRMManagementPage: React.FC = () => {
  const {
    activeBranch,
    activeTab,
    setActiveBranch,
    setActiveTab,
    customers,
    coupons
  } = useCRMStore();

  const goldAndUpCount = customers.filter(c => c.tier === 'Gold' || c.tier === 'Platinum' || c.tier === 'Diamond').length;

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'customers', label: 'Customers' },
    { id: 'profile', label: 'Customer Profile' },
    { id: 'loyalty', label: 'Loyalty Program' },
    { id: 'coupons', label: 'Rewards & Coupons' },
    { id: 'reservations', label: 'Reservations History' },
    { id: 'orders', label: 'Order History' },
    { id: 'feedback', label: 'Feedback & Ratings' },
    { id: 'campaigns', label: 'Campaigns' },
    { id: 'analytics', label: 'Customer Analytics' },
    { id: 'reports', label: 'Reports' }
  ];

  const handleSync = () => {
    toast.success('CRM loyalty tiers and active coupon databases synchronized.');
  };

  return (
    <div className="flex flex-col gap-6 min-h-screen bg-[#FFF8F2] p-6 text-slate-805">
      
      {/* Header action bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none">
        <div>
          <h1 className="text-xl font-black uppercase tracking-wider text-textColor leading-none">
            Customer CRM & Loyalty Center
          </h1>
          <p className="text-[10px] text-textColor-light font-bold mt-1 uppercase tracking-wide">
            Sri Annapoorna Guests Relationship Management & Points Programs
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
            onClick={handleSync}
            className="w-10 h-10 bg-white border border-primary/10 hover:bg-slate-50 flex items-center justify-center rounded-xl shadow-sm outline-none shrink-0"
            title="Sync CRM Databases"
          >
            <RefreshCw className="w-4 h-4 text-textColor-muted" />
          </button>
        </div>
      </div>

      {/* Live Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white border border-primary/10 rounded-2xl px-5 py-3 shadow-sm select-none">
        <div className="flex items-center gap-2 border-r border-slate-100 last:border-none py-1">
          <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse shrink-0" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            91% Guest Retention
          </span>
        </div>
        <div className="flex items-center gap-2 border-r border-slate-100 last:border-none py-1 pl-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            {goldAndUpCount} VIP Loyalty Members
          </span>
        </div>
        <div className="flex items-center gap-2 border-r border-slate-100 last:border-none py-1 pl-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            4.8 satisfaction index
          </span>
        </div>
        <div className="flex items-center gap-2 last:border-none py-1 pl-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0 animate-pulse" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            {coupons.filter(c => c.status === 'Active').length} Active Coupons Vouchers
          </span>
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
        {activeTab === 'overview' && <CRMOverview />}
        {activeTab === 'customers' && <CustomersDirectory />}
        {activeTab === 'profile' && <CustomerProfileDetails />}
        {activeTab === 'loyalty' && <LoyaltyProgram />}
        {activeTab === 'coupons' && <RewardsCoupons />}
        {activeTab === 'reservations' && <ReservationsHistory />}
        {activeTab === 'orders' && <OrdersHistory />}
        {activeTab === 'feedback' && <CustomerFeedback />}
        {activeTab === 'campaigns' && <MarketingCampaigns />}
        {activeTab === 'analytics' && <CRMAnalytics />}
        {activeTab === 'reports' && <CRMReports />}
      </div>

    </div>
  );
};
