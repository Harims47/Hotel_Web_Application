import React from 'react';
import { useCRMStore } from '../store/crmStore';
import { Landmark, ArrowUpRight, Utensils } from 'lucide-react';

export const OrdersHistory: React.FC = () => {
  const { customers } = useCRMStore();

  const favDishes = [
    { name: 'Sri Annapoorna Masala Dosa', count: 28, color: '#DC2626', pct: 45 },
    { name: 'Traditional Filter Coffee', count: 24, color: '#F59E0B', pct: 38 },
    { name: 'South India Veg Meals', count: 18, color: '#22C55E', pct: 28 },
    { name: 'Ghee Pongal Special', count: 12, color: '#EF4444', pct: 19 }
  ];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Customer Orders History & Dishes Preferences
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Audit customer dining frequencies, billing trends, and most ordered traditional dishes
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Favorite Dishes lists */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Utensils className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Favorite Dishes Preferences Rankings
            </h4>
          </div>

          <div className="flex flex-col gap-3.5">
            {favDishes.map((item, idx) => (
              <div key={idx} className="flex flex-col gap-1.5 border-b border-primary/5 pb-3.5 last:border-none last:pb-0">
                <div className="flex justify-between items-center text-[10px] font-bold text-textColor-light">
                  <span>{item.name}</span>
                  <span className="font-extrabold text-slate-805">
                    {item.count} Orders ({item.pct}%)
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

        {/* Transaction metrics summary card */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Landmark className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Sales ticket splits
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-[9.5px] font-bold text-textColor-light uppercase tracking-wider">
            <div className="flex justify-between items-center">
              <span>Average Customer Spend</span>
              <span className="text-slate-800 font-extrabold">₹1,940 ticket</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Lifetime Revenue Collected</span>
              <span className="text-slate-800 font-extrabold">₹1,70,900</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Card / UPI Payments preference</span>
              <span className="text-success font-black">88% Digital</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
