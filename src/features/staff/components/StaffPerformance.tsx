import React from 'react';
import { useStaffStore } from '../store/staffStore';
import { Award, Star, Clock, Zap } from 'lucide-react';

export const StaffPerformance: React.FC = () => {
  const { employees, activeBranch } = useStaffStore();
  
  // Filter and sort by customer rating
  const branchStaff = employees
    .filter(e => e.branch === activeBranch)
    .sort((a, b) => b.customerRating - a.customerRating);

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Workforce Performance & SLA Leaderboard
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Audit server invoicing speeds, chef preparation SLA scores, and customer feedback ratings
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Performance metrics leaderboard table */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Sri Annapoorna Monthly Employee Leaderboard
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 uppercase text-[8.5px] text-textColor-muted">
                  <th className="py-2.5 px-4">Employee Profile</th>
                  <th className="py-2.5 text-center">Orders Served</th>
                  <th className="py-2.5 text-center">Kitchen SLA %</th>
                  <th className="py-2.5 text-center">Avg Speed Rating</th>
                  <th className="py-2.5 text-right">Customer Rating</th>
                </tr>
              </thead>
              <tbody>
                {branchStaff.map((emp, idx) => (
                  <tr key={emp.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <span className="w-4 text-textColor-muted font-black text-center">{idx + 1}</span>
                        <img src={emp.photo} alt={emp.name} className="w-8 h-8 rounded-full object-cover border border-primary/10" />
                        <div>
                          <span className="text-slate-800 font-extrabold block">{emp.name}</span>
                          <span className="text-[8px] text-textColor-muted font-bold block uppercase">{emp.role}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-center text-slate-700 font-bold">
                      {emp.ordersServed} orders
                    </td>
                    <td className="py-3 text-center text-success font-extrabold">
                      {emp.slaScore}%
                    </td>
                    <td className="py-3 text-center text-primary font-black">
                      ★ {emp.speedRating.toFixed(1)}
                    </td>
                    <td className="py-3 text-right pr-4 font-black text-amber-500">
                      ★ {emp.customerRating.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed KPI definitions and speed gauges info */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Zap className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Operational Benchmarks
            </h4>
          </div>

          <div className="flex flex-col gap-4 text-xs font-bold text-textColor">
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-black text-slate-800 block uppercase">Chef Preparation SLA</span>
              <p className="text-[9px] text-textColor-light leading-relaxed">
                South & North Indian hot meals preparation benchmark sits at 90% SLA compliance under 12 mins.
              </p>
            </div>
            
            <div className="flex flex-col gap-1.5 border-t border-primary/5 pt-3.5">
              <span className="text-[10px] font-black text-slate-800 block uppercase">Steward Turnaround Speed</span>
              <p className="text-[9px] text-textColor-light leading-relaxed">
                Steward table ordering cycle times targeted below 4.5 minutes from seating to ticket transmission.
              </p>
            </div>

            <div className="flex flex-col gap-1.5 border-t border-primary/5 pt-3.5">
              <span className="text-[10px] font-black text-slate-800 block uppercase">Customer Review Star Targets</span>
              <p className="text-[9px] text-textColor-light leading-relaxed">
                Branch score averages must hold above ★4.5 feedback counts. VIP ratings are double weighted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
