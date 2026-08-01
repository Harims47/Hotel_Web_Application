import React from 'react';
import { usePurchasingStore } from '../store/purchasingStore';
import { Calendar, Users, Award, ShieldAlert, Clock, Star, Landmark, ShoppingBag, Target, ArrowRight } from 'lucide-react';

export const PurchasingOverview: React.FC = () => {
  const { purchaseRequests, purchaseOrders, suppliers, activeBranch, setActiveTab } = usePurchasingStore();

  const totalSpend = activeBranch === 'T. Nagar' ? 84000 : activeBranch === 'K.K. Nagar' ? 42000 : 56000;
  const savingsValue = Math.round(totalSpend * 0.056);

  // Filter lists
  const pendingApprovalsCount = purchaseRequests.filter(r => r.status === 'Submitted').length;
  const openOrdersCount = purchaseOrders.filter(o => o.status === 'Sent' || o.status === 'Approved').length;

  // Roster/delivery calendar
  const deliveryCalendar = [
    { time: '11:00 AM', vendor: 'ABC Dairy', status: 'Delivered' },
    { time: '02:00 PM', vendor: 'Fresh Farms', status: 'Pending' },
    { time: '05:30 PM', vendor: 'Metro Vegetables', status: 'Scheduled' }
  ];

  // Reorder recommendations
  const reorderRecommendations = [
    { item: 'Onions', qty: '20 kg', reason: 'Below safety threshold stock limit (2.1 days remaining)' },
    { item: 'Milk', qty: '50 ltr', reason: 'Expected weekend demand footfall surge' },
    { item: 'Ponni Rice', qty: '100 kg', reason: 'Reorder trigger limit reached (7 days remaining)' }
  ];

  // Today timeline
  const todayTimeline = [
    { time: '09:00 AM', event: 'Kitchen requested Ponni Rice', desc: 'Auto reorder checklist trigger.' },
    { time: '10:00 AM', event: 'Manager approved request', desc: 'Rerouted to purchasing manager PO queue.' },
    { time: '10:30 AM', event: 'PO dispatched', desc: 'Sent to Annapoorna Traders terms net 15.' },
    { time: '03:00 PM', event: 'Supplier delivered', desc: 'GRN inspection check complete.' },
    { time: '03:30 PM', event: 'Inventory updated', desc: 'Stock increments posted to main store database.' }
  ];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      
      {/* 1. Daily Procurement Snapshot Summary (CEO first-view) */}
      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5 mb-4">
          <Calendar className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Today's Procurement Operations Snapshot
          </h4>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('requests')}>
            <h4 className="text-xl font-black text-slate-805 leading-none">{pendingApprovalsCount}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Pending Requests</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Awaiting approval</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('orders')}>
            <h4 className="text-xl font-black text-slate-805 leading-none">{openOrdersCount}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Open POs</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Sent to vendors</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('grn')}>
            <h4 className="text-xl font-black text-success leading-none">1</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Goods Received</span>
            <span className="text-[7.5px] font-black text-success block mt-1">GRN logs completed</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('analytics')}>
            <h4 className="text-xl font-black text-slate-850 leading-none">₹{totalSpend.toLocaleString()}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Procurement Cost</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Monthly spend</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('analytics')}>
            <h4 className="text-xl font-black text-success leading-none">₹{savingsValue.toLocaleString()}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Negotiated Savings</span>
            <span className="text-[7.5px] font-black text-success block mt-1">5.6% vs Standard Market</span>
          </div>
        </div>
      </div>

      {/* 2. Procurement Health & Reorder Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Procurement Health scorecard */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Procurement Health
            </h4>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center w-full">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse shrink-0" />
                  <h3 className="text-3xl font-black text-slate-850">93</h3>
                </div>
                <p className="text-[8.5px] font-black uppercase tracking-wider text-textColor-muted mt-1">
                  Status: <span className="text-success font-black">Excellent</span>
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-success leading-none">Optimal</span>
                <span className="text-[7.5px] font-black text-textColor-light block uppercase tracking-wider mt-0.5">vendor rating</span>
              </div>
            </div>

            {/* Health parameters breakdown */}
            <div className="flex flex-col gap-2 border-t border-primary/5 pt-3.5 text-[8.5px] font-black text-textColor-light uppercase tracking-wider">
              <div className="flex justify-between items-center">
                <span>On-Time Deliveries</span>
                <span className="text-success font-black">96%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Pending Approvals</span>
                <span className="text-slate-850 font-black">{pendingApprovalsCount} PRs</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Negotiated Savings</span>
                <span className="text-slate-850 font-black">5.6%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reorder Recommendations */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <ShoppingBag className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              💡 Reorder Recommendations (Inventory-Linked)
            </h4>
          </div>

          <div className="flex flex-col gap-2.5 max-h-[195px] overflow-y-auto pr-1 scrollbar-thin">
            {reorderRecommendations.map((rec, idx) => (
              <div key={idx} className="p-3 bg-primary/5 border border-primary/15 rounded-xl text-[10px] font-bold flex justify-between items-center text-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  <div>
                    <span className="font-black text-slate-850 text-[11px] block">{rec.item} (Reorder: {rec.qty})</span>
                    <span className="text-[8.5px] text-textColor-muted font-bold mt-0.5 block max-w-[320px] truncate" title={rec.reason}>
                      {rec.reason}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setActiveTab('requests');
                  }}
                  className="h-7 px-3 bg-white border border-primary/15 hover:bg-slate-50 text-textColor rounded-lg text-[8.5px] font-black uppercase tracking-wider outline-none shrink-0"
                >
                  Create Request
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 3. Procurement Timeline & Delivery Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Procurement Timeline */}
        <div className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Clock className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Procurement Timeline Logs
            </h4>
          </div>

          <div className="flex flex-col gap-3.5 max-h-[160px] overflow-y-auto pr-1 scrollbar-thin">
            {todayTimeline.map((item, idx) => (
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

        {/* Delivery schedule calendar */}
        <div className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Calendar className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Delivery Schedule Today
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-[9px] font-bold text-textColor-light uppercase tracking-wider">
            {deliveryCalendar.map((d, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-primary/5 pb-2.5 last:border-none last:pb-0">
                <div className="flex items-center gap-2">
                  <span className="text-primary font-black">{d.time}</span>
                  <span className="text-slate-805 font-black">{d.vendor}</span>
                </div>
                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                  d.status === 'Delivered'
                    ? 'bg-success/10 text-success'
                    : d.status === 'Pending'
                    ? 'bg-amber-500/10 text-amber-600'
                    : 'bg-slate-100 text-textColor-muted'
                }`}>
                  {d.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 5. Alerts Warnings Panel */}
      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
          <ShieldAlert className="w-4 h-4 text-danger shrink-0 animate-pulse" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Procurement alerts & stock safety warnings
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3 bg-danger/5 border border-danger/10 rounded-xl text-[9px] font-bold text-danger flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-danger animate-pulse shrink-0" />
            <span>{pendingApprovalsCount} Purchase requests awaiting approval</span>
          </div>

          <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl text-[9px] font-bold text-amber-600 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
            <span>2 Supplier deliveries delayed</span>
          </div>

          <div className="p-3 bg-primary/5 border border-primary/10 rounded-xl text-[9px] font-bold text-primary flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            <span>Rice stock below safety level</span>
          </div>

          <div className="p-3 bg-slate-50 border border-primary/5 rounded-xl text-[9px] font-bold text-slate-800 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
            <span>Supplier invoice overdue check</span>
          </div>
        </div>
      </div>

    </div>
  );
};
