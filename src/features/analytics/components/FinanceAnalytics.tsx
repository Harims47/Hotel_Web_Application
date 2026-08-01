import React from 'react';
import { useAnalyticsStore } from '../store/analyticsStore';
import { DollarSign, Landmark, TrendingDown, ArrowUpRight } from 'lucide-react';

export const FinanceAnalytics: React.FC = () => {
  const { branchMetrics, activeBranchCode } = useAnalyticsStore();
  const metrics = branchMetrics[activeBranchCode];

  if (!metrics) return null;

  // Derive finances
  const revenue = metrics.revenueToday;
  const foodCost = (metrics.foodCostPercent / 100) * revenue;
  const staffCosts = 15000; // seeded fixed
  const deliveryComms = activeBranchCode === 'CHN_TN' ? 8200 : 4100;
  const totalExpenses = foodCost + staffCosts + deliveryComms;
  const netProfit = revenue - totalExpenses;
  const profitMargin = (netProfit / revenue) * 100;

  // Taxes
  const cgst = revenue * 0.09;
  const sgst = revenue * 0.09;
  const totalTax = cgst + sgst;

  // Expense distribution array
  const expensesList = [
    { name: 'Raw Material Ingredients', value: foodCost, color: '#FC8019', pct: Math.round((foodCost / totalExpenses) * 100) },
    { name: 'Kitchen Staff Salaries', value: staffCosts, color: '#22C55E', pct: Math.round((staffCosts / totalExpenses) * 100) },
    { name: 'Delivery Portals Commissions', value: deliveryComms, color: '#FF9F43', pct: Math.round((deliveryComms / totalExpenses) * 100) }
  ];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Financial Audits & Profitability
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Real-time income statements, tax calculations (CGST/SGST), and overhead allocations
        </p>
      </div>

      {/* Top finance metric cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[100px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted tracking-wider block">Today's Net Revenue</span>
            <h4 className="text-xl font-black text-slate-800 mt-1.5 leading-none">₹{revenue.toLocaleString()}</h4>
          </div>
          <span className="text-[9px] font-bold text-success flex items-center gap-0.5 mt-2">
            <ArrowUpRight className="w-3.5 h-3.5" /> Gross sales logged
          </span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[100px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted tracking-wider block">Calculated Overhead Costs</span>
            <h4 className="text-xl font-black text-danger mt-1.5 leading-none">₹{Math.round(totalExpenses).toLocaleString()}</h4>
          </div>
          <span className="text-[9px] font-bold text-textColor-light flex items-center gap-0.5 mt-2">
            Includes ingredients & staff overheads
          </span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[100px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted tracking-wider block">Net Operating Profit</span>
            <h4 className="text-xl font-black text-success mt-1.5 leading-none">₹{Math.round(netProfit).toLocaleString()}</h4>
          </div>
          <span className="text-[9px] font-black text-primary flex items-center gap-0.5 mt-2">
            {profitMargin.toFixed(1)}% operating margin
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Taxes & GST Summary */}
        <div className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Landmark className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              GST Tax Summary (GSTIN Taxable base)
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-xs">
            <div className="flex justify-between items-center py-1 border-b border-primary/5">
              <span className="text-textColor-light font-bold">Central GST (CGST @ 9%)</span>
              <span className="font-extrabold text-slate-800">₹{Math.round(cgst).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-primary/5">
              <span className="text-textColor-light font-bold">State GST (SGST @ 9%)</span>
              <span className="font-extrabold text-slate-800">₹{Math.round(sgst).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-primary/5">
              <span className="text-textColor-light font-bold">Integrated GST (IGST)</span>
              <span className="font-extrabold text-slate-800">₹0</span>
            </div>
            <div className="flex justify-between items-center pt-2 text-sm font-black text-slate-800">
              <span>Total Tax Collected</span>
              <span className="text-primary">₹{Math.round(totalTax).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Expenses Distribution */}
        <div className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <TrendingDown className="w-4 h-4 text-danger shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Overhead Allocation Breakdown
            </h4>
          </div>

          <div className="flex flex-col gap-3.5">
            {expensesList.map((exp, idx) => (
              <div key={idx} className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-[10px] font-bold text-textColor-light">
                  <span className="truncate max-w-[220px]">{exp.name}</span>
                  <span className="font-extrabold text-slate-800">
                    ₹{Math.round(exp.value).toLocaleString()} ({exp.pct}%)
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${exp.pct}%`, backgroundColor: exp.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
