import React from 'react';
import { useKitchenStore } from '../store/kitchenStore';
import { Sun, Moon, ChefHat, Flame, ShieldAlert } from 'lucide-react';

interface KitchenHeaderProps {
  onToggleTheme: () => void;
  isDark: boolean;
}

const STATIONS = [
  { id: 'All', label: '🍳 All Stations' },
  { id: 'main-kitchen', label: '🍚 Main Kitchen' },
  { id: 'tandoor', label: '🥘 Tandoor & Grill' },
  { id: 'beverages', label: '🥤 Beverages' },
  { id: 'bakery', label: '🍰 Bakery' },
  { id: 'desserts', label: '🍧 Desserts' },
];

export const KitchenHeader: React.FC<KitchenHeaderProps> = ({ onToggleTheme, isDark }) => {
  const dutyChef = useKitchenStore((state) => state.dutyChef);
  const setDutyChef = useKitchenStore((state) => state.setDutyChef);
  const activeStation = useKitchenStore((state) => state.activeStation);
  const setStationFilter = useKitchenStore((state) => state.setStationFilter);
  const tickets = useKitchenStore((state) => state.tickets);

  // Auto detect active shift based on hour of day
  const getActiveShift = () => {
    const hrs = new Date().getHours();
    if (hrs >= 6 && hrs < 12) return 'Breakfast Shift';
    if (hrs >= 12 && hrs < 16) return 'Lunch Shift';
    if (hrs >= 16 && hrs < 19) return 'Snack Shift';
    return 'Dinner Shift';
  };

  return (
    <div className={`p-4 border-b rounded-2xl flex flex-col gap-4 select-none ${
      isDark ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-primary/10 text-slate-800'
    }`}>
      {/* Upper header line */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
        <div className="flex items-center gap-2.5">
          <Flame className="w-6 h-6 text-primary animate-pulse" />
          <div>
            <h2 className="text-sm font-black uppercase tracking-wider">
              Kitchen Display Terminal (KDS)
            </h2>
            <p className={`text-[9px] font-bold uppercase mt-0.5 ${
              isDark ? 'text-white/60' : 'text-slate-500'
            }`}>
              Sri Annapoorna Restaurant OS • {getActiveShift()}
            </p>
          </div>
        </div>

        {/* Configurations controllers */}
        <div className="flex items-center gap-3">
          {/* Duty Chef dropdown */}
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${
            isDark ? 'border-white/15 bg-slate-950/40' : 'border-primary/10 bg-[#FFF8F2]/30'
          }`}>
            <ChefHat className="w-4 h-4 text-primary shrink-0" />
            <select
              value={dutyChef}
              onChange={(e) => setDutyChef(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer font-extrabold"
            >
              <option value="Chef Saravana" className="bg-slate-900 text-white">Chef Saravana</option>
              <option value="Chef Kumar" className="bg-slate-900 text-white">Chef Kumar</option>
              <option value="Chef Meera" className="bg-slate-900 text-white">Chef Meera</option>
            </select>
          </div>

          {/* Theme switcher */}
          <button
            onClick={onToggleTheme}
            className={`p-2 rounded-xl border transition-all ${
              isDark ? 'border-white/15 hover:bg-white/5 text-amber-400' : 'border-primary/10 hover:bg-[#FFF8F2] text-primary'
            }`}
            title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          >
            {isDark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          </button>
        </div>
      </div>

      {/* Station Filters Chips row */}
      <div className="flex flex-col gap-2 pt-1">
        <span className={`text-[9px] font-black uppercase tracking-wider ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
          Filter KDS Station Screen
        </span>
        
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {STATIONS.map((st) => {
            const isSelected = activeStation === st.id;
            const count = st.id === 'All' 
              ? tickets.filter(t => t.status !== 'completed' && t.status !== 'cancelled').length 
              : tickets.filter(t => t.status !== 'completed' && t.status !== 'cancelled' && t.items.some(i => i.station === st.id)).length;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setStationFilter(st.id)}
                className={`px-4 py-2 rounded-xl text-[10.5px] font-extrabold transition-all whitespace-nowrap outline-none border shadow-sm ${
                  isSelected
                    ? 'bg-primary text-white border-primary shadow-premium'
                    : isDark
                      ? 'bg-slate-950/40 text-white/70 border-white/10 hover:border-white/20'
                      : 'bg-white text-slate-500 border-primary/10 hover:border-primary/20'
                }`}
              >
                {st.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};
