import React from 'react';
import { useKitchenStore } from '../store/kitchenStore';
import { ChefHat, Star } from 'lucide-react';

interface ChefPerformancePanelProps {
  isDark: boolean;
}

export const ChefPerformancePanel: React.FC<ChefPerformancePanelProps> = ({ isDark }) => {
  const getChefPerformances = useKitchenStore((state) => state.getChefPerformances);
  const chefs = getChefPerformances();

  return (
    <div className={`p-5 rounded-2xl border shadow-sm flex flex-col gap-4 select-none ${
      isDark ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-primary/10 text-slate-800'
    }`}>
      {/* Title */}
      <div className="flex items-center gap-2 border-b border-primary/5 pb-2.5">
        <ChefHat className="w-5 h-5 text-primary" />
        <h4 className="text-xs font-black uppercase tracking-wider">
          Chef Performance Panel
        </h4>
      </div>

      {/* List */}
      <div className="flex flex-col gap-3.5">
        {chefs.map((c) => (
          <div key={c.name} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img src={c.avatar} alt={c.name} className="w-12 h-12 rounded-xl object-cover shrink-0 border border-primary/15" />
              <div className="min-w-0">
                <h5 className="text-xs font-extrabold truncate">{c.name}</h5>
                {/* Rating */}
                <div className="flex items-center gap-0.5 text-amber-400 mt-0.5">
                  {Array.from({ length: c.rating }).map((_, i) => (
                    <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="text-[10px] font-black text-primary">{c.completedOrders} Orders</span>
              <p className={`text-[8.5px] font-bold mt-0.5 ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
                Avg {c.averagePrepMinutes}m • {c.onTimePercent}% On Time
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
export default ChefPerformancePanel;
