import React from 'react';
import { usePurchasingStore } from '../store/purchasingStore';
import { Landmark, ArrowUpRight, TrendingUp, DollarSign } from 'lucide-react';

export const ProcurementAnalytics: React.FC = () => {
  const { activeBranch } = usePurchasingStore();

  const totalSpend = activeBranch === 'T. Nagar' ? 84000 : activeBranch === 'K.K. Nagar' ? 42000 : 56000;
  const categoriesSplit = [
    { name: 'Dairy (Milk, Curd, Ghee)', value: Math.round(totalSpend * 0.40), pct: 40, color: '#FC8019' },
    { name: 'Fresh Produce (Tomatoes, Potatoes)', value: Math.round(totalSpend * 0.35), pct: 35, color: '#22C55E' },
    { name: 'Spices & Raw Grains', value: Math.round(totalSpend * 0.15), pct: 15, color: '#FF9F43' },
    { name: 'Packaging Parcel boxes', value: Math.round(totalSpend * 0.10), pct: 10, color: '#EF4444' }
  ];

  const savingsValue = Math.round(totalSpend * 0.056); // 5.6% negotiated savings

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Procurement Spend & Cost Savings
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Analyze monthly purchase volume trends, category allocations, and negotiated savings yields
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Category breakdown bar stack card */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <TrendingUp className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Procurement Category Spend Split
            </h4>
          </div>

          <div className="flex flex-col gap-3.5">
            {categoriesSplit.map((item, idx) => (
              <div key={idx} className="flex flex-col gap-1.5 border-b border-primary/5 pb-3.5 last:border-none last:pb-0">
                <div className="flex justify-between items-center text-[10px] font-bold text-textColor-light">
                  <span>{item.name}</span>
                  <span className="font-extrabold text-slate-805">
                    ₹{item.value.toLocaleString()} ({item.pct}%)
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Savings yield dashboard */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Landmark className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Cost Optimization Yields
            </h4>
          </div>

          <div className="flex flex-col gap-4 text-xs font-bold text-textColor">
            <div className="bg-slate-50 border border-primary/5 p-3 rounded-xl flex items-start gap-2">
              <span className="text-base mt-0.5">💰</span>
              <div>
                <span className="text-[10px] font-black text-slate-800 block uppercase">Negotiated Cost Savings</span>
                <span className="text-primary font-black block mt-0.5">₹{savingsValue.toLocaleString()} (5.6%)</span>
                <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">Optimized against standard pricing limits</span>
              </div>
            </div>

            <div className="bg-slate-50 border border-primary/5 p-3 rounded-xl flex items-start gap-2">
              <span className="text-base mt-0.5">📈</span>
              <div>
                <span className="text-[10px] font-black text-slate-800 block uppercase">Average Procurement Cost</span>
                <span className="text-success font-black block mt-0.5">₹{(totalSpend - savingsValue).toLocaleString()} Net</span>
                <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">Calculated across 4 supplier nodes</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
