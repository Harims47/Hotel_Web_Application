import React from 'react';
import { useAnalyticsStore } from '../store/analyticsStore';
import { Users, ShieldAlert, Award, Star } from 'lucide-react';

export const CustomerAnalytics: React.FC = () => {
  const { branchMetrics, activeBranchCode } = useAnalyticsStore();
  const metrics = branchMetrics[activeBranchCode];

  if (!metrics) return null;

  // Render return split details
  const isCbe = activeBranchCode === 'CBE_GP';
  const newPct = isCbe ? 35 : activeBranchCode === 'CHN_TN' ? 29 : 32;
  const returnPct = 100 - newPct;

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Customer Demographics & Loyalty
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Analyze visitor segments, retention ratios, VIP guest visits, and satisfaction feedback indices
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Guests Logged Today</span>
            <h4 className="text-lg font-black text-slate-800 mt-1.5 leading-none">{metrics.guestsToday} Guests</h4>
          </div>
          <span className="text-[9px] font-bold text-textColor-light mt-2">
            Average Spend: ₹{metrics.avgBillValue} per invoice
          </span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Returning Guest Ratio</span>
            <h4 className="text-lg font-black text-primary mt-1.5 leading-none">{returnPct}%</h4>
          </div>
          <span className="text-[9px] font-bold text-textColor-light mt-2">
            Loyalty visits account for {returnPct}% of revenue
          </span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Satisfaction Rating Index</span>
            <h4 className="text-lg font-black text-success mt-1.5 leading-none flex items-center gap-1.5">
              ★ {metrics.customerSatisfaction} <span className="text-xs font-semibold text-textColor-muted">/ 5.0</span>
            </h4>
          </div>
          <span className="text-[9px] font-bold text-success mt-2">
            Excellent average rating
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* VIP Customer loyalty ledger */}
        <div className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Top Active VIP Customers Today
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 uppercase text-[8.5px] text-textColor-muted">
                  <th className="py-2 px-1">Customer Profile</th>
                  <th className="py-2 text-center">Visits Count</th>
                  <th className="py-2 text-center">Total Spend</th>
                  <th className="py-2 text-right">Status Flag</th>
                </tr>
              </thead>
              <tbody>
                {metrics.topCustomers.map((cust, idx) => (
                  <tr key={idx} className="border-b border-primary/5 h-11 hover:bg-slate-50/50">
                    <td className="py-2 px-1 text-slate-800 font-extrabold">{cust.name}</td>
                    <td className="py-2 text-center text-slate-700">{cust.visits} times</td>
                    <td className="py-2 text-center text-primary font-extrabold">₹{cust.spend.toLocaleString()}</td>
                    <td className="py-2 text-right">
                      <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[8px] font-black uppercase tracking-wider">
                        {cust.tag.split(' ').slice(1).join(' ')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Loyalty Overview donut breakdown */}
        <div className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Users className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Dine-In Guest Segments
            </h4>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 text-xs">
              <div className="flex flex-col gap-0.5">
                <span className="text-[8.5px] text-textColor-light font-bold">New Registrations</span>
                <span className="font-extrabold text-slate-800">{newPct}%</span>
              </div>
              <div className="flex flex-col gap-0.5 text-right">
                <span className="text-[8.5px] text-textColor-light font-bold">Returning Visitors</span>
                <span className="font-extrabold text-slate-800">{returnPct}%</span>
              </div>
            </div>

            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden flex">
              <div className="bg-primary h-full transition-all duration-300" style={{ width: `${newPct}%` }} />
              <div className="bg-success h-full transition-all duration-300" style={{ width: `${returnPct}%` }} />
            </div>

            <div className="flex justify-between text-[9px] text-textColor-light font-bold">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span>New Walk-in Visitors</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-success" />
                <span>Loyalty Profiles</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
