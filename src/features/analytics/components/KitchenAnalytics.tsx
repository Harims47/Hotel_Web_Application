import React from 'react';
import { useAnalyticsStore } from '../store/analyticsStore';
import { Flame, Clock, Award, Star } from 'lucide-react';

export const KitchenAnalytics: React.FC = () => {
  const { branchMetrics, activeBranchCode } = useAnalyticsStore();
  const metrics = branchMetrics[activeBranchCode];

  if (!metrics) return null;

  // Calculate total delays
  const totalDelayed = metrics.kitchenPerformance.reduce((sum, item) => sum + item.delayedCount, 0);

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Kitchen SLA & Chef Performance
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Monitor meal preparation speeds, station-wise delays, and head chef SLA statistics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Kitchen SLA Compliance</span>
            <h4 className="text-lg font-black text-success mt-1.5 leading-none">{metrics.kitchenSLA}% On-Time</h4>
          </div>
          <span className="text-[9px] font-bold text-success mt-2">
            Target SLA benchmark: &gt;92%
          </span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Avg Preparation Speed</span>
            <h4 className="text-lg font-black text-slate-800 mt-1.5 leading-none">9.4 Minutes</h4>
          </div>
          <span className="text-[9px] font-bold text-textColor-light mt-2 flex items-center gap-0.5">
            <Clock className="w-3.5 h-3.5" /> Calculated across all items
          </span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Tickets Exceeding SLA</span>
            <h4 className="text-lg font-black text-danger mt-1.5 leading-none">{totalDelayed} Orders</h4>
          </div>
          <span className="text-[9px] font-bold text-danger mt-2">
            Requires active runner check
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Station-specific statistics */}
        <div className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Flame className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Preparation Stations Breakdown
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 uppercase text-[8.5px] text-textColor-muted">
                  <th className="py-2 px-1">Kitchen Station</th>
                  <th className="py-2 text-center">Avg Prep Time</th>
                  <th className="py-2 text-center">SLA Compliance</th>
                  <th className="py-2 text-right">Delayed Tickets</th>
                </tr>
              </thead>
              <tbody>
                {metrics.kitchenPerformance.map((item, idx) => (
                  <tr key={idx} className="border-b border-primary/5 h-11 hover:bg-slate-50/50">
                    <td className="py-2 px-1 text-slate-800 font-extrabold">{item.station}</td>
                    <td className="py-2 text-center font-bold text-slate-700">{item.prepTime} Mins</td>
                    <td className="py-2 text-center text-success font-extrabold">{item.slaPercent}%</td>
                    <td className="py-2 text-right">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                        item.delayedCount > 4
                          ? 'bg-danger/10 text-danger'
                          : 'bg-primary/10 text-primary'
                      }`}>
                        {item.delayedCount} Delayed
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Head Chef Performance */}
        <div className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Head Chef Performance Index
            </h4>
          </div>

          <div className="flex flex-col gap-3">
            {metrics.kitchenPerformance.map((chef, idx) => (
              <div key={idx} className="p-3.5 bg-slate-50 border border-primary/5 rounded-xl flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-black text-slate-800 block">{chef.chef}</span>
                  <span className="text-[8px] text-textColor-muted font-bold block uppercase tracking-wider">
                    Station Owner: {chef.station.split(' ')[0]}
                  </span>
                </div>
                <div className="flex items-center gap-1 bg-white border border-primary/10 px-2 py-0.5 rounded-lg text-primary text-[8.5px] font-black uppercase tracking-wider select-none shrink-0">
                  ★ {chef.rating.toFixed(1)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
