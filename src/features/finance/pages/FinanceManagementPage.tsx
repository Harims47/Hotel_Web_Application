import React from 'react';
import { useFinanceStore } from '../store/financeStore';
import { FinanceOverview } from '../components/FinanceOverview';
import { CashManagement } from '../components/CashManagement';
import { SalesReconciliation } from '../components/SalesReconciliation';
import { ExpensesLedger } from '../components/ExpensesLedger';
import { SupplierPayments } from '../components/SupplierPayments';
import { PayrollLedger } from '../components/PayrollLedger';
import { TaxesGST } from '../components/TaxesGST';
import { ProfitLoss } from '../components/ProfitLoss';
import { FinanceReports } from '../components/FinanceReports';
import { MapPin, Calendar, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export const FinanceManagementPage: React.FC = () => {
  const {
    activeBranch,
    activeTab,
    dateRange,
    setActiveBranch,
    setActiveTab,
    setDateRange,
    supplierInvoices
  } = useFinanceStore();

  const unpaidCount = supplierInvoices.filter(i => i.status !== 'Paid').length;
  const overdueCount = supplierInvoices.filter(i => i.status === 'Overdue').length;

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'cash', label: 'Cash Drawer' },
    { id: 'reconciliation', label: 'Reconciliation' },
    { id: 'expenses', label: 'Expenses' },
    { id: 'suppliers', label: 'Supplier Dues' },
    { id: 'payroll', label: 'Payroll Summaries' },
    { id: 'taxes', label: 'GST Tax' },
    { id: 'profitloss', label: 'P&L Waterfall' },
    { id: 'reports', label: 'Reports' }
  ];

  const handleSync = () => {
    toast.success('Finance ledgers and bank transfers synchronized.');
  };

  return (
    <div className="flex flex-col gap-6 min-h-screen bg-[#FFF8F2] p-6 text-slate-800">
      
      {/* Header action bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none">
        <div>
          <h1 className="text-xl font-black uppercase tracking-wider text-textColor leading-none">
            Finance & Cash Center
          </h1>
          <p className="text-[10px] text-textColor-light font-bold mt-1 uppercase tracking-wide">
            Sri Annapoorna Daily Cash Drawer Shifts, Payables & Margins
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Branch selector */}
          <div className="flex items-center gap-1.5 px-3 py-2 bg-white border border-primary/10 rounded-xl shadow-sm text-xs font-bold text-textColor">
            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
            <select
              value={activeBranch}
              onChange={(e) => setActiveBranch(e.target.value as any)}
              className="bg-transparent focus:outline-none cursor-pointer pr-4 font-black"
            >
              <option value="Gandhipuram">Gandhipuram, CBE</option>
              <option value="T. Nagar">T. Nagar, CHN</option>
              <option value="K.K. Nagar">K.K. Nagar, MDU</option>
            </select>
          </div>

          {/* Date range filter */}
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
            </select>
          </div>

          <button
            onClick={handleSync}
            className="w-10 h-10 bg-white border border-primary/10 hover:bg-slate-50 flex items-center justify-center rounded-xl shadow-sm outline-none shrink-0"
            title="Sync Accounts"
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
            ₹69,150 Cash in Drawer
          </span>
        </div>
        <div className="flex items-center gap-2 border-r border-slate-100 last:border-none py-1 pl-2">
          <span className="w-2.5 h-2.5 rounded-full bg-danger animate-pulse shrink-0" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            {overdueCount} Invoices Overdue
          </span>
        </div>
        <div className="flex items-center gap-2 border-r border-slate-100 last:border-none py-1 pl-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            {unpaidCount} Pending supplier bills
          </span>
        </div>
        <div className="flex items-center gap-2 last:border-none py-1 pl-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            ₹3,21,000 Payroll disburse targets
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
        {activeTab === 'overview' && <FinanceOverview />}
        {activeTab === 'cash' && <CashManagement />}
        {activeTab === 'reconciliation' && <SalesReconciliation />}
        {activeTab === 'expenses' && <ExpensesLedger />}
        {activeTab === 'suppliers' && <SupplierPayments />}
        {activeTab === 'payroll' && <PayrollLedger />}
        {activeTab === 'taxes' && <TaxesGST />}
        {activeTab === 'profitloss' && <ProfitLoss />}
        {activeTab === 'reports' && <FinanceReports />}
      </div>

    </div>
  );
};
