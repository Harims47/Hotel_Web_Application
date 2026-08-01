import React from 'react';
import { useAnalyticsStore } from '../store/analyticsStore';
import { Boxes, Trash2, ShieldAlert, ArrowDown } from 'lucide-react';

export const InventoryAnalytics: React.FC = () => {
  const { branchMetrics, activeBranchCode } = useAnalyticsStore();
  const metrics = branchMetrics[activeBranchCode];

  if (!metrics) return null;

  // Aggregate stats
  const inventoryValue = metrics.inventoryConsumption.reduce((sum, item) => sum + item.value, 0) + 12000;
  const totalWaste = metrics.inventoryConsumption.reduce((sum, item) => sum + item.wasteCost, 0);

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Inventory Stock & Value Analytics
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Monitor raw material assets, consumption rates, waste valuations, and cost indicators
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Total Raw Stock Valuation</span>
            <h4 className="text-lg font-black text-slate-800 mt-1.5 leading-none">₹{inventoryValue.toLocaleString()}</h4>
          </div>
          <span className="text-[9px] font-bold text-textColor-light mt-2">
            Valued across 12 product categories
          </span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Estimated Spoilage Waste</span>
            <h4 className="text-lg font-black text-danger mt-1.5 leading-none">₹{totalWaste.toLocaleString()}</h4>
          </div>
          <span className="text-[9px] font-bold text-danger/80 flex items-center gap-0.5 mt-2">
            <Trash2 className="w-3.5 h-3.5" /> Logged spoilage charges
          </span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Food Cost Percentage</span>
            <h4 className="text-lg font-black text-success mt-1.5 leading-none">{metrics.foodCostPercent}%</h4>
          </div>
          <span className="text-[9px] font-bold text-success mt-2">
            Optimal benchmark target: &lt;30%
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Ingredient consumption speed */}
        <div className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Boxes className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              High Consumption Ingredients
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 uppercase text-[8.5px] text-textColor-muted">
                  <th className="py-2 px-1">Raw Ingredient</th>
                  <th className="py-2 text-center">Asset Value</th>
                  <th className="py-2 text-center">Daily Usage</th>
                  <th className="py-2 text-right">Days Remaining</th>
                </tr>
              </thead>
              <tbody>
                {metrics.inventoryConsumption.map((item, idx) => (
                  <tr key={idx} className="border-b border-primary/5 h-11 hover:bg-slate-50/50">
                    <td className="py-2 px-1 text-slate-800 font-extrabold">{item.item}</td>
                    <td className="py-2 text-center font-bold text-slate-700">₹{item.value.toLocaleString()}</td>
                    <td className="py-2 text-center text-primary font-extrabold">{item.dailyUsage}</td>
                    <td className="py-2 text-right">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                        item.daysRemaining <= 2
                          ? 'bg-danger/10 text-danger'
                          : 'bg-success/10 text-success'
                      }`}>
                        {item.daysRemaining} Days
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Waste analysis and spoilage rules */}
        <div className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <ShieldAlert className="w-4 h-4 text-danger shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Spoilage alerts & warnings
            </h4>
          </div>

          <div className="flex flex-col gap-3">
            <div className="p-3 bg-danger/5 border border-danger/10 rounded-xl flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-danger animate-pulse shrink-0 mt-1" />
              <div>
                <span className="text-[10px] font-black text-danger block uppercase">Tomatoes shelf-life check</span>
                <p className="text-[8.5px] text-textColor-muted font-bold mt-0.5 leading-relaxed">
                  Tomatoes batches in main storage will reach standard expiration limits tomorrow.
                </p>
              </div>
            </div>

            <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0 mt-1" />
              <div>
                <span className="text-[10px] font-black text-amber-600 block uppercase">Milk replenishment trigger</span>
                <p className="text-[8.5px] text-textColor-muted font-bold mt-0.5 leading-relaxed">
                  Morning milk delivery volumes need minor upward adjustment (+10ltr) to prevent dinner shortages.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
