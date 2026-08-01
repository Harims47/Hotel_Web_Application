import React from 'react';
import { useAnalyticsStore } from '../store/analyticsStore';
import { UtensilsCrossed, TrendingUp, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

export const MenuAnalytics: React.FC = () => {
  const { branchMetrics, activeBranchCode } = useAnalyticsStore();
  const metrics = branchMetrics[activeBranchCode];

  if (!metrics) return null;

  const handleItemDrilldown = (dishName: string) => {
    toast.success(
      <div className="flex flex-col gap-1">
        <span className="font-black text-xs text-slate-800 uppercase tracking-wider block">
          Menu Analytics Drilldown
        </span>
        <span className="text-[10px] text-textColor font-medium">
          Loading 30-day forecast and raw cost structure for "{dishName}"
        </span>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Menu Performance & Dish Profitability
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Analyze sales volumes, preparation speeds, gross profit contributions, and margin tiers
        </p>
      </div>

      {/* Top menu indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Best Selling Dish</span>
            <h4 className="text-lg font-black text-slate-800 mt-1.5 leading-none">Sri Annapoorna Masala Dosa</h4>
          </div>
          <span className="text-[9px] font-bold text-success mt-2">
            198 orders sold today
          </span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Highest Grossing Category</span>
            <h4 className="text-lg font-black text-primary mt-1.5 leading-none">Breakfast Veg</h4>
          </div>
          <span className="text-[9px] font-bold text-textColor-light mt-2">
            45% share of total sales value
          </span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Avg Food Preparation Time</span>
            <h4 className="text-lg font-black text-success mt-1.5 leading-none">8.2 Minutes</h4>
          </div>
          <span className="text-[9px] font-bold text-success mt-2">
            Chef Saravanan: fastest prep (6.2 min)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Sales Performance Grid */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <UtensilsCrossed className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Dish Sales & Profit Margin Matrix (Click Row to Drilldown)
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 uppercase text-[8.5px] text-textColor-muted">
                  <th className="py-2 px-1">Dish Name</th>
                  <th className="py-2 text-center">Category</th>
                  <th className="py-2 text-center">Qty Sold</th>
                  <th className="py-2 text-center">Gross Revenue</th>
                  <th className="py-2 text-right">Profit Margin</th>
                </tr>
              </thead>
              <tbody>
                {metrics.dishPerformance.map((dish, idx) => (
                  <tr 
                    key={idx} 
                    onClick={() => handleItemDrilldown(dish.name)}
                    className="border-b border-primary/5 h-11 hover:bg-slate-50 cursor-pointer transition-all"
                  >
                    <td className="py-2 px-1 text-slate-800 font-extrabold">{dish.name}</td>
                    <td className="py-2 text-center text-textColor-muted">{dish.category}</td>
                    <td className="py-2 text-center text-slate-700">{dish.sold}</td>
                    <td className="py-2 text-center font-extrabold text-slate-800">₹{dish.revenue.toLocaleString()}</td>
                    <td className="py-2 text-right">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                        dish.marginPercent >= 65
                          ? 'bg-success/10 text-success'
                          : 'bg-primary/10 text-primary'
                      }`}>
                        {dish.marginPercent}% Gross
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Highest Margin Dishes list */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <TrendingUp className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Highest Gross Margin %
            </h4>
          </div>

          <div className="flex flex-col gap-3.5">
            {metrics.dishPerformance
              .slice()
              .sort((a, b) => b.marginPercent - a.marginPercent)
              .slice(0, 4)
              .map((dish, idx) => (
                <div key={idx} className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-[10px] font-bold text-textColor-light">
                    <span>{dish.name}</span>
                    <span className="font-extrabold text-slate-800">{dish.marginPercent}% gross</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full transition-all duration-300"
                      style={{ width: `${dish.marginPercent}%` }}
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
