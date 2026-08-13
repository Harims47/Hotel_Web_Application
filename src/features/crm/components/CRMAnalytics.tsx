import React from 'react';
import { useCRMStore } from '../store/crmStore';
import { Landmark, ArrowUpRight, TrendingUp, Users } from 'lucide-react';

export const CRMAnalytics: React.FC = () => {
  const { activeBranch } = useCRMStore();

  const totalClients = activeBranch === 'T. Nagar' ? 1800 : activeBranch === 'K.K. Nagar' ? 840 : 1240;
  const segments = [
    { name: 'Regular Diners (Local)', count: Math.round(totalClients * 0.40), pct: 40, color: '#DC2626', desc: 'Frequent solo or small group visitors.' },
    { name: 'Family Diners', count: Math.round(totalClients * 0.28), pct: 28, color: '#22C55E', desc: 'High weekend footfall, average bill +18%.' },
    { name: 'Corporate Staff', count: Math.round(totalClients * 0.18), pct: 18, color: '#F59E0B', desc: 'Weekday lunch rush and coffee tables.' },
    { name: 'Tourists & Transit travelers', count: Math.round(totalClients * 0.14), pct: 14, color: '#EF4444', desc: 'High seasonal dinner visits.' }
  ];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Customer Segmentation & Cohorts
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Analyze customer category splits, dining behavior patterns, and value contributions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Segments Stack Card */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Users className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Customer Demographic Segments
            </h4>
          </div>

          <div className="flex flex-col gap-3.5">
            {segments.map((item, idx) => (
              <div key={idx} className="flex flex-col gap-1.5 border-b border-primary/5 pb-3.5 last:border-none last:pb-0">
                <div className="flex justify-between items-center text-[10px] font-bold text-textColor-light">
                  <div>
                    <span className="text-slate-805 font-black">{item.name} ({item.count} customers)</span>
                    <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">{item.desc}</span>
                  </div>
                  <span className="font-extrabold text-slate-805">
                    {item.pct}%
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

        {/* Life time value metrics */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <TrendingUp className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Retention & Life Value Metrics
            </h4>
          </div>

          <div className="flex flex-col gap-4 text-xs font-bold text-textColor">
            <div className="bg-slate-50 border border-primary/5 p-3 rounded-xl flex items-start gap-2">
              <span className="text-base mt-0.5">📈</span>
              <div>
                <span className="text-[10px] font-black text-slate-800 block uppercase">Repeat Visit Rate</span>
                <span className="text-success font-black block mt-0.5">82% Returning Customers</span>
                <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">Calculated across 30 days active cohort</span>
              </div>
            </div>

            <div className="bg-slate-50 border border-primary/5 p-3 rounded-xl flex items-start gap-2">
              <span className="text-base mt-0.5">💎</span>
              <div>
                <span className="text-[10px] font-black text-slate-800 block uppercase">Customer Lifetime Value (Avg)</span>
                <span className="text-primary font-black block mt-0.5">₹24,500 Average</span>
                <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">Based on Silver/Gold/Platinum visit cycles</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
