import React from 'react';
import { useCRMStore } from '../store/crmStore';
import { Award, ShieldAlert, Sparkles } from 'lucide-react';

export const LoyaltyProgram: React.FC = () => {
  const { customers } = useCRMStore();

  const getUpgradeTargets = (tier: string, points: number) => {
    if (tier === 'Silver') return { next: 'Gold', target: 500, diff: 500 - points };
    if (tier === 'Gold') return { next: 'Platinum', target: 1000, diff: 1000 - points };
    if (tier === 'Platinum') return { next: 'Diamond', target: 1500, diff: 1500 - points };
    return { next: 'Diamond', target: 1500, diff: 0 };
  };

  const getTierBadge = (tier: string) => {
    switch (tier) {
      case 'Diamond': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Platinum': return 'bg-blue-500/10 text-blue-600 border-blue-500/15';
      case 'Gold': return 'bg-amber-500/10 text-amber-600 border-amber-500/15';
      default: return 'bg-slate-100 text-textColor-muted border-slate-200';
    }
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          CRM Loyalty Program & Membership Tiers
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage silver, gold, platinum, diamond loyalty point ledgers and upgrades parameters
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Tier progress logs list */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Membership Tiers & Points Balance Progress
            </h4>
          </div>

          <div className="flex flex-col gap-4">
            {customers.map((c) => {
              const upgrade = getUpgradeTargets(c.tier, c.points);
              const progressPct = Math.min((c.points / upgrade.target) * 100, 100);

              return (
                <div key={c.id} className="p-4 bg-slate-50 border border-primary/5 rounded-xl flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-xs font-black text-slate-805 block">{c.name}</span>
                      <span className="text-[8px] text-textColor-muted font-bold block mt-1">ID: {c.id}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded border text-[8px] font-black uppercase tracking-wider ${getTierBadge(c.tier)}`}>
                      {c.tier} Tier
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center text-[9px] font-bold text-textColor-light">
                      <span>Points progress ({c.points} / {upgrade.target} pts)</span>
                      {upgrade.diff > 0 ? (
                        <span className="font-extrabold text-primary">{upgrade.diff} points to {upgrade.next}</span>
                      ) : (
                        <span className="text-purple-600 font-extrabold uppercase tracking-wide">Max Tier Reached</span>
                      )}
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Benefits criteria details card */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Sparkles className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Membership Benefits
            </h4>
          </div>

          <div className="flex flex-col gap-3.5 text-[9px] font-bold text-textColor-light uppercase tracking-wider">
            <div className="flex justify-between items-center">
              <span>Silver Tier</span>
              <span className="text-textColor-muted">5% off discount coupons</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Gold Tier</span>
              <span className="text-slate-805 font-extrabold">10% discount + Free Dessert</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Platinum Tier</span>
              <span className="text-primary font-black">15% discount + Preferred Table</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Diamond Tier</span>
              <span className="text-purple-600 font-black">20% discount + Priority seating</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
