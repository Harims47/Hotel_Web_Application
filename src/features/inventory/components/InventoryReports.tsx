import React from 'react';
import { useInventoryStore } from '../store/inventoryStore';
import { BarChart3, TrendingUp, AlertOctagon, RefreshCcw } from 'lucide-react';

export const InventoryReports: React.FC = () => {
  const items = useInventoryStore((state) => state.items);
  const suppliers = useInventoryStore((state) => state.suppliers);
  const wasteLogs = useInventoryStore((state) => state.wasteLogs);

  // Valuation computations
  const totalValuation = items.reduce((sum, item) => sum + (item.currentStock * item.averageCost), 0);
  const totalWasteCost = wasteLogs.reduce((sum, w) => sum + w.costImpact, 0);

  const categoriesCount = Array.from(new Set(items.map((i) => i.category))).length;

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      
      {/* Upper Valuation grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
          <span className="text-[10px] font-black uppercase text-textColor-muted">Total Stock Valuation</span>
          <h3 className="text-xl font-black text-slate-800 mt-1">₹{totalValuation.toLocaleString()}</h3>
          <p className="text-[9px] font-bold text-success mt-1.5 flex items-center gap-0.5">
            <TrendingUp className="w-3.5 h-3.5 text-success" />
            +8.2% vs previous week audit
          </p>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
          <span className="text-[10px] font-black uppercase text-textColor-muted">Waste Shrinkage Loss</span>
          <h3 className="text-xl font-black text-danger mt-1">₹{totalWasteCost.toLocaleString()}</h3>
          <p className="text-[9px] font-bold text-danger mt-1.5 flex items-center gap-0.5">
            <AlertOctagon className="w-3.5 h-3.5 text-danger" />
            Spilage target within 2.5% threshold
          </p>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
          <span className="text-[10px] font-black uppercase text-textColor-muted">Monitored Categories</span>
          <h3 className="text-xl font-black text-primary mt-1">{categoriesCount} Categories</h3>
          <p className="text-[9px] font-bold text-textColor-muted mt-1.5">
            Rice, Vegetables, Dairy, Oils, Spices
          </p>
        </div>
      </div>

      {/* Middle Consumption Heatmap & Fast/Slow items grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Heatmap */}
        <div className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-primary/5 pb-3">
            <BarChart3 className="w-4 h-4 text-primary" />
            <span className="text-xs font-black uppercase tracking-wider text-textColor leading-none">
              Daily Kitchen Consumption Heatmap
            </span>
          </div>

          <div className="flex flex-col gap-4 py-2">
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-[10px] font-extrabold text-textColor-light">
                <span>Breakfast Session (6:30 AM - 11:30 AM)</span>
                <span>45% Usage</span>
              </div>
              <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden flex">
                <div className="bg-primary h-full rounded-full transition-all" style={{ width: '45%' }} />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-[10px] font-extrabold text-textColor-light">
                <span>Lunch Session (12:00 PM - 3:30 PM)</span>
                <span>72% Usage</span>
              </div>
              <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden flex">
                <div className="bg-primary h-full rounded-full transition-all" style={{ width: '72%' }} />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-[10px] font-extrabold text-textColor-light">
                <span>Dinner Session (6:30 PM - 11:00 PM)</span>
                <span>94% Usage</span>
              </div>
              <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden flex">
                <div className="bg-primary h-full rounded-full transition-all" style={{ width: '94%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Spends summary */}
        <div className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-primary/5 pb-3">
            <BarChart3 className="w-4 h-4 text-primary" />
            <span className="text-xs font-black uppercase tracking-wider text-textColor leading-none">
              Supplier Purchase Spends Summary
            </span>
          </div>

          <div className="flex flex-col gap-3 py-1">
            {suppliers.map((sup) => (
              <div key={sup.id} className="flex flex-col gap-1">
                <div className="flex justify-between text-[10px] font-extrabold text-textColor-light">
                  <span>{sup.name}</span>
                  <span>₹{sup.outstandingAmount.toLocaleString()} Outstanding</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden flex">
                  <div className="bg-success h-full rounded-full" style={{ width: `${Math.min(100, (sup.outstandingAmount / 30000) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Fast & Slow Moving items Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* Fast Moving */}
        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-3">
          <span className="text-[10px] font-black uppercase text-success border-b border-primary/5 pb-2">
            🔥 Fast Moving Items Today
          </span>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-800 p-2 bg-[#FFF8F2]/25 border border-primary/5 rounded-xl">
              <span>Full Cream Milk (Aavin)</span>
              <span className="text-success font-black">45 ltr/day</span>
            </div>
            <div className="flex justify-between items-center text-xs font-bold text-slate-800 p-2 bg-[#FFF8F2]/25 border border-primary/5 rounded-xl">
              <span>Ponni Rice (Super Grade)</span>
              <span className="text-success font-black">18 kg/day</span>
            </div>
            <div className="flex justify-between items-center text-xs font-bold text-slate-800 p-2 bg-[#FFF8F2]/25 border border-primary/5 rounded-xl">
              <span>Fresh Coimbatore Tomatoes</span>
              <span className="text-success font-black">15 kg/day</span>
            </div>
          </div>
        </div>

        {/* Slow Moving */}
        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-3">
          <span className="text-[10px] font-black uppercase text-danger border-b border-primary/5 pb-2">
            ⚠️ Slow Moving / Aging Stock
          </span>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-800 p-2 bg-[#FFF8F2]/25 border border-primary/5 rounded-xl">
              <span>Filter Coffee Powder Blend</span>
              <span className="text-danger font-black">1.8 kg/day (Critical stock)</span>
            </div>
            <div className="flex justify-between items-center text-xs font-bold text-slate-800 p-2 bg-[#FFF8F2]/25 border border-primary/5 rounded-xl">
              <span>Pure Ghee gold tub</span>
              <span className="text-danger font-black">3.5 ltr/day (Low stock)</span>
            </div>
            <div className="flex justify-between items-center text-xs font-bold text-slate-800 p-2 bg-[#FFF8F2]/25 border border-primary/5 rounded-xl">
              <span>Malai Paneer Cubes</span>
              <span className="text-danger font-black">4 kg/day (Near expiry)</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
export default InventoryReports;
