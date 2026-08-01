import React from 'react';
import { useAnalyticsStore } from '../store/analyticsStore';
import { Award, TrendingUp, Compass, Star } from 'lucide-react';

export const BranchComparison: React.FC = () => {
  const { branchMetrics, getExecutiveHealthScore } = useAnalyticsStore();

  const cbe = branchMetrics['CBE_GP'];
  const chn = branchMetrics['CHN_TN'];
  const mdu = branchMetrics['MDU_KK'];

  if (!cbe || !chn || !mdu) return null;

  const scorecards = [
    { name: 'Coimbatore (Gandhipuram)', code: 'CBE_GP', data: cbe, color: 'text-primary bg-primary/5 border-primary/10' },
    { name: 'Chennai (T. Nagar)', code: 'CHN_TN', data: chn, color: 'text-success bg-success/5 border-success/10' },
    { name: 'Madurai (K.K. Nagar)', code: 'MDU_KK', data: mdu, color: 'text-amber-500 bg-amber-500/5 border-amber-500/10' }
  ];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Multi-Branch Scorecard Comparison
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Compare revenue performance, operational SLAs, and score metrics side-by-side
        </p>
      </div>

      {/* Row Scorecards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {scorecards.map((sc) => {
          const score = getExecutiveHealthScore(sc.code);
          return (
            <div
              key={sc.code}
              className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4 hover:shadow-premium transition-all duration-200"
            >
              <div className="flex justify-between items-start border-b border-primary/5 pb-3 w-full">
                <div className="min-w-0">
                  <h4 className="text-xs font-black text-slate-800 truncate">{sc.name}</h4>
                  <span className="text-[8px] font-black text-textColor-muted uppercase tracking-wider block mt-0.5">
                    Branch Code: {sc.code}
                  </span>
                </div>
                <div className="flex flex-col items-end shrink-0">
                  <span className="text-[7.5px] font-black uppercase text-textColor-light tracking-wider">Health Rating</span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-sm font-black text-slate-800">{score}/100</span>
                    <Award className="w-4 h-4 text-primary" />
                  </div>
                </div>
              </div>

              {/* Grid values */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8.5px] text-textColor-light font-bold">Today's Revenue</span>
                  <span className="font-black text-slate-800">₹{sc.data.revenueToday.toLocaleString()}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8.5px] text-textColor-light font-bold">Orders Placed</span>
                  <span className="font-black text-slate-800">{sc.data.ordersToday}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8.5px] text-textColor-light font-bold">Guests Served</span>
                  <span className="font-black text-slate-800">{sc.data.guestsToday}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8.5px] text-textColor-light font-bold">Average Bill</span>
                  <span className="font-black text-slate-800">₹{sc.data.avgBillValue}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8.5px] text-textColor-light font-bold">Kitchen SLA</span>
                  <span className="font-black text-slate-800">{sc.data.kitchenSLA}%</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8.5px] text-textColor-light font-bold">Turnover Rate</span>
                  <span className="font-black text-slate-800">{sc.data.tableTurnover} turns</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8.5px] text-textColor-light font-bold">Food Cost %</span>
                  <span className="font-black text-slate-800">{sc.data.foodCostPercent}%</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8.5px] text-textColor-light font-bold">Profit Margin</span>
                  <span className="font-black text-slate-800">{sc.data.profitMarginPercent}%</span>
                </div>
              </div>

              {/* Progress bar comparison */}
              <div className="border-t border-primary/5 pt-3.5 flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-[9px] font-bold text-textColor-light">
                  <span>Guest Satisfaction Rating</span>
                  <span className="text-slate-800 font-extrabold flex items-center gap-0.5">
                    ★ {sc.data.customerSatisfaction} / 5.0
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-primary h-full rounded-full transition-all duration-300"
                    style={{ width: `${(sc.data.customerSatisfaction / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Comparison table matrix */}
      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div>
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
            Branch Matrix Comparison
          </h4>
          <p className="text-[9px] text-textColor-light font-bold uppercase mt-0.5">
            Operational and Financial comparison ledger
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
            <thead>
              <tr className="border-b border-primary/10 h-10 uppercase text-[9px] text-textColor-muted">
                <th className="py-2.5 px-4">Metric</th>
                <th className="py-2.5 px-4 text-center">Coimbatore</th>
                <th className="py-2.5 px-4 text-center">Chennai</th>
                <th className="py-2.5 px-4 text-center">Madurai</th>
                <th className="py-2.5 px-4 text-right">Target Variance</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-primary/5 h-12 hover:bg-slate-50/50">
                <td className="py-3 px-4 font-black text-slate-800">Gross Sales Today</td>
                <td className="py-3 px-4 text-center font-extrabold text-slate-700">₹{cbe.revenueToday.toLocaleString()}</td>
                <td className="py-3 px-4 text-center font-extrabold text-slate-700">₹{chn.revenueToday.toLocaleString()}</td>
                <td className="py-3 px-4 text-center font-extrabold text-slate-700">₹{mdu.revenueToday.toLocaleString()}</td>
                <td className="py-3 px-4 text-right text-success uppercase text-[8.5px] font-black">All Above Target</td>
              </tr>
              <tr className="border-b border-primary/5 h-12 hover:bg-slate-50/50">
                <td className="py-3 px-4 font-black text-slate-800">Kitchen SLA On-Time</td>
                <td className="py-3 px-4 text-center font-extrabold text-slate-700">{cbe.kitchenSLA}%</td>
                <td className="py-3 px-4 text-center font-extrabold text-slate-700">{chn.kitchenSLA}%</td>
                <td className="py-3 px-4 text-center font-extrabold text-slate-700">{mdu.kitchenSLA}%</td>
                <td className="py-3 px-4 text-right text-amber-500 uppercase text-[8.5px] font-black">Chennai Needs Review</td>
              </tr>
              <tr className="border-b border-primary/5 h-12 hover:bg-slate-50/50">
                <td className="py-3 px-4 font-black text-slate-800">Raw Food Cost Margin</td>
                <td className="py-3 px-4 text-center font-extrabold text-slate-700">{cbe.foodCostPercent}%</td>
                <td className="py-3 px-4 text-center font-extrabold text-slate-700">{chn.foodCostPercent}%</td>
                <td className="py-3 px-4 text-center font-extrabold text-slate-700">{mdu.foodCostPercent}%</td>
                <td className="py-3 px-4 text-right text-success uppercase text-[8.5px] font-black">Within Safe Limit (&lt;30%)</td>
              </tr>
              <tr className="border-b border-primary/5 h-12 hover:bg-slate-50/50">
                <td className="py-3 px-4 font-black text-slate-800">Table Turnover Frequency</td>
                <td className="py-3 px-4 text-center font-extrabold text-slate-700">{cbe.tableTurnover} turns/day</td>
                <td className="py-3 px-4 text-center font-extrabold text-slate-700">{chn.tableTurnover} turns/day</td>
                <td className="py-3 px-4 text-center font-extrabold text-slate-700">{mdu.tableTurnover} turns/day</td>
                <td className="py-3 px-4 text-right text-slate-800 font-extrabold">Avg: 4.3 turns</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
