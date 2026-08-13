import React from 'react';
import { useFinanceStore } from '../store/financeStore';
import { Calendar, Users, Award, ShieldAlert, Clock, Star, Landmark, DollarSign, ArrowUpRight, TrendingUp, Sun, Target } from 'lucide-react';

export const FinanceOverview: React.FC = () => {
  const { expenses, supplierInvoices, drawerShifts, setActiveTab } = useFinanceStore();

  // ── Live POS transaction aggregation ──────────────────────────────────────
  // Read all completed POS orders from the shared localStorage key.
  // This is the single source of truth — no manual re-entry, no mock numbers.
  const recentOrders: any[] = (() => {
    try {
      return JSON.parse(localStorage.getItem('dineflow_recent_orders') || '[]');
    } catch { return []; }
  })();

  // Only completed (paid) orders count as revenue
  const completedOrders = recentOrders.filter((o: any) => o.status === 'completed');

  const revenue = completedOrders.reduce((sum: number, o: any) => sum + (o.total || 0), 0);
  const cashSales = completedOrders
    .filter((o: any) => (o.financeChannel || o.paymentMethod || '').toLowerCase() === 'cash')
    .reduce((sum: number, o: any) => sum + (o.total || 0), 0);
  const upiSales = completedOrders
    .filter((o: any) => (o.financeChannel || o.paymentMethod || '').toLowerCase() === 'upi')
    .reduce((sum: number, o: any) => sum + (o.total || 0), 0);
  const cardSales = completedOrders
    .filter((o: any) => (o.financeChannel || o.paymentMethod || '').toLowerCase() === 'card')
    .reduce((sum: number, o: any) => sum + (o.total || 0), 0);

  // Active shift — for cash drawer display
  const openShift = drawerShifts.find(s => s.status === 'Open');
  const drawerCash = openShift
    ? openShift.openingBalance + (openShift.cashReceived || 0) - (openShift.cashPaid || 0)
    : 0;

  // Expense totals from approved expenses
  const totalExpenses = expenses
    .filter(e => e.status === 'Approved')
    .reduce((sum, e) => sum + e.amount, 0);

  // Net margin estimate (simple: revenue - COGS 28% - Salaries 16% - fixed expenses)
  const netProfit = Math.max(0, revenue - Math.round(revenue * 0.28) - Math.round(revenue * 0.16) - totalExpenses);
  const netMargin = revenue > 0 ? ((netProfit / revenue) * 100).toFixed(1) : '0.0';

  // Supplier alerts
  const overdueInvoices = supplierInvoices.filter(i => i.status === 'Overdue');

  // Closing checklist
  const closingChecklist = [
    { label: 'Physical Cash Counted', done: true },
    { label: 'POS Billing Reconciled', done: true },
    { label: 'OPEX Expenses Approved', done: true },
    { label: 'Kitchen KDS Closed', done: true },
    { label: 'Shift Drawer Closed', done: false },
    { label: 'Closing Reports Compiled', done: false }
  ];

  // Timeline cash flow waterfall seeds
  const cashTimeline = [
    { time: '09:00 AM', event: 'Opening Cash Register', desc: 'Starting shift cash float set to ₹5,000.' },
    { time: '01:00 PM', event: 'Lunch Revenue Collection', desc: 'POS sync registers inflow of +₹32,400.' },
    { time: '05:00 PM', event: 'Supplier Payment Debit', desc: 'Paid Tamil Nadu Poultry invoice amount of -₹14,200.' },
    { time: '10:00 PM', event: 'Closing Cash Reconciliation', desc: 'Physical drawer closing audit and cash drop.' }
  ];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      
      {/* 1. Executive Finance Snapshot (CEO first-view layout) */}
      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5 mb-4">
          <Calendar className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Today's Executive Finance Snapshot
          </h4>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('reconciliation')}>
            <h4 className="text-xl font-black text-slate-800 leading-none">₹{Math.round(revenue).toLocaleString()}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Net Revenue Sales</span>
            <span className="text-[7.5px] font-black text-success uppercase tracking-wider block mt-1">
              {completedOrders.length} completed order{completedOrders.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('cash')}>
            <h4 className="text-xl font-black text-slate-800 leading-none">₹{Math.round(drawerCash).toLocaleString()}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Cash in Drawer</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">{openShift ? `Active: ${openShift.shift}` : 'No open shift'}</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('expenses')}>
            <h4 className="text-xl font-black text-danger leading-none">₹{totalExpenses.toLocaleString()}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Approved Expenses</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">COGS & OPEX log</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('reconciliation')}>
            <h4 className="text-xl font-black text-primary leading-none">{netMargin}%</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Net Margin</span>
            <span className="text-[7.5px] font-black text-primary uppercase tracking-wider block mt-1">Healthy yield</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('suppliers')}>
            <h4 className="text-xl font-black text-danger leading-none">₹{overdueInvoices.reduce((sum, i) => sum + i.amount, 0).toLocaleString()}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Outstanding Payables</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">{overdueInvoices.length} invoices overdue</span>
          </div>
        </div>
      </div>

      {/* 2. Financial Health Rating & Daily Closing checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Financial health card */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Financial Health Rating
            </h4>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center w-full">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse shrink-0" />
                  <h3 className="text-3xl font-black text-slate-850">91</h3>
                </div>
                <p className="text-[8.5px] font-black uppercase tracking-wider text-textColor-muted mt-1">
                  Status: <span className="text-success font-black">Excellent</span>
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-success leading-none">Healthy</span>
                <span className="text-[7.5px] font-black text-textColor-light block uppercase tracking-wider mt-0.5">vs Budget limit</span>
              </div>
            </div>

            {/* Health parameters breakdown */}
            <div className="flex flex-col gap-2 border-t border-primary/5 pt-3.5 text-[8.5px] font-black text-textColor-light uppercase tracking-wider">
              <div className="flex justify-between items-center">
                <span>Operating Cash Flow</span>
                <span className="text-success font-black">Healthy</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Net Profit Margin</span>
                <span className="text-slate-850 font-black">{netMargin}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Overhead Expenses Ratio</span>
                <span className="text-slate-855 font-black">Normal (18%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Closing checklist widget */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-primary/5 pb-2.5">
            <div className="flex items-center gap-1.5">
              <Landmark className="w-4 h-4 text-primary shrink-0" />
              <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
                Daily Closing Operations Checklist
              </h4>
            </div>
            <div className="text-right">
              <span className="text-[8.5px] font-black uppercase bg-primary/10 text-primary px-1.5 py-0.5 rounded">
                82% Complete
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 text-[10px] font-bold text-textColor-light uppercase">
            {closingChecklist.map((item, idx) => (
              <div
                key={idx}
                className={`p-3 border rounded-xl flex items-center justify-between gap-3 ${
                  item.done
                    ? 'bg-success/5 border-success/15 text-slate-800 font-extrabold'
                    : 'bg-slate-50 border-primary/10 text-textColor-light'
                }`}
              >
                <span className="truncate max-w-[130px]">{item.label}</span>
                <span className={item.done ? 'text-success text-xs font-black' : 'text-textColor-muted text-xs'}>
                  {item.done ? '✓' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 3. Cash Flow Timeline & Revenue split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Cash Flow Timeline */}
        <div className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Clock className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Cash Flow Timeline Logs
            </h4>
          </div>

          <div className="flex flex-col gap-3.5 max-h-[160px] overflow-y-auto pr-1 scrollbar-thin">
            {cashTimeline.map((item, idx) => (
              <div key={idx} className="flex gap-2 text-[9px] font-bold text-textColor-light">
                <span className="text-primary font-black shrink-0 w-16">{item.time}</span>
                <span className="text-slate-200">|</span>
                <div>
                  <span className="text-slate-800 font-black block">{item.event}</span>
                  <span className="text-[8px] text-textColor-muted font-bold mt-0.5 block truncate max-w-[340px]" title={item.desc}>
                    {item.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment split percentages */}
        <div className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <DollarSign className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Payment Channels Share
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-[9px] font-bold text-textColor-light uppercase tracking-wider">
            <div className="flex justify-between items-center">
              <span>UPI Payments</span>
              <span className="text-slate-805 font-black">
                ₹{Math.round(upiSales).toLocaleString()}
                {revenue > 0 ? ` (${Math.round((upiSales / revenue) * 100)}%)` : ' (0%)'}
              </span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Cash Register</span>
              <span className="text-slate-805 font-black">
                ₹{Math.round(cashSales).toLocaleString()}
                {revenue > 0 ? ` (${Math.round((cashSales / revenue) * 100)}%)` : ' (0%)'}
              </span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Card Terminals</span>
              <span className="text-slate-805 font-black">
                ₹{Math.round(cardSales).toLocaleString()}
                {revenue > 0 ? ` (${Math.round((cardSales / revenue) * 100)}%)` : ' (0%)'}
              </span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Total Verified</span>
              <span className="text-primary font-black">₹{Math.round(revenue).toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>

      {/* 4. Expense Insights, Supplier alerts, GST Summary, Financial Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Expense Insights */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <TrendingUp className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Expense Insights Share
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-[9px] font-bold text-textColor-light uppercase tracking-wider">
            <div className="flex justify-between items-center">
              <span>Kitchen Supplies</span>
              <span className="text-slate-800 font-extrabold">40% share</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Rent & Property lease</span>
              <span className="text-slate-800 font-extrabold">32% share</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Electricity & Utilities</span>
              <span className="text-slate-800 font-extrabold">18% share</span>
            </div>
          </div>
        </div>

        {/* Supplier Alerts and Priority indicators */}
        <div className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4 animate-fadeIn">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <ShieldAlert className="w-4 h-4 text-danger shrink-0 animate-pulse" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Supplier Payables Priority
            </h4>
          </div>

          <div className="flex flex-col gap-2.5 max-h-[140px] overflow-y-auto pr-1 scrollbar-thin">
            {supplierInvoices.map((inv) => {
              const getPriorityBadge = (status: string) => {
                if (status === 'Overdue') return 'bg-danger/10 text-danger border-danger/10';
                if (status === 'Unpaid') return 'bg-amber-500/10 text-amber-600 border-amber-500/10';
                return 'bg-success/10 text-success border-success/10';
              };
              return (
                <div key={inv.id} className="p-3 bg-slate-50 border border-primary/5 rounded-xl flex items-center justify-between gap-3 text-[9.5px] font-bold text-textColor-light">
                  <div>
                    <span className="text-slate-850 font-black block">{inv.supplierName}</span>
                    <span className="text-[8px] text-textColor-muted block mt-0.5">Due: {inv.dueDate}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded border text-[8px] font-black uppercase tracking-wider ${getPriorityBadge(inv.status)}`}>
                    {inv.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* GST Summary Card */}
        <div className="lg:col-span-3 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Landmark className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              GST Tax Summary
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-[9.5px] font-bold text-textColor-light uppercase tracking-wider">
            <div className="flex justify-between items-center">
              <span>CGST collected</span>
              <span className="text-slate-805 font-extrabold">₹{Math.round(revenue * 0.025).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>SGST collected</span>
              <span className="text-slate-805 font-extrabold">₹{Math.round(revenue * 0.025).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2 font-black text-slate-850">
              <span>Consolidated GST</span>
              <span className="text-primary text-xs font-black">₹{Math.round(revenue * 0.05).toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
