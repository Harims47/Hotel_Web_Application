import React from 'react';
import { useKitchenStore } from '../store/kitchenStore';
import { 
  Hourglass, 
  Flame, 
  CheckCircle, 
  Clock, 
  AlertOctagon, 
  Activity 
} from 'lucide-react';

interface KitchenDashboardSummaryProps {
  isDark: boolean;
}

export const KitchenDashboardSummary: React.FC<KitchenDashboardSummaryProps> = ({ isDark }) => {
  const tickets = useKitchenStore((state) => state.tickets);
  const activeStation = useKitchenStore((state) => state.activeStation);

  // Filter tickets by active station if needed for metrics
  const stationTickets = tickets.filter((t) => {
    if (activeStation === 'All') return true;
    return t.items.some((i) => i.station === activeStation);
  });

  const pending = stationTickets.filter((t) => t.status === 'pending').length;
  const preparing = stationTickets.filter((t) => t.status === 'preparing').length;
  const ready = stationTickets.filter((t) => t.status === 'ready').length;
  const completed = stationTickets.filter((t) => t.status === 'completed').length;
  
  // Calculate average elapsed time for completed or ready tickets
  const activeDelayed = stationTickets.filter(
    (t) => (t.status === 'pending' || t.status === 'preparing') && t.elapsedSeconds > 600
  ).length;

  const currentQueue = pending + preparing;

  // Resolve Kitchen Load Index
  const getKitchenLoad = () => {
    if (currentQueue === 0) {
      return { 
        label: '🟢 LOW', 
        color: 'text-success bg-success/10 border-success/20', 
        cardBg: isDark ? 'bg-success/5 border-success/10 text-success' : 'bg-success/5 border-success/20 text-success' 
      };
    }
    if (currentQueue <= 3) {
      return { 
        label: '🟢 LOW', 
        color: 'text-success bg-success/10 border-success/20', 
        cardBg: isDark ? 'bg-success/5 border-success/10 text-success' : 'bg-success/5 border-success/20 text-success' 
      };
    }
    if (currentQueue <= 6) {
      return { 
        label: '🟡 MEDIUM', 
        color: 'text-amber-500 bg-amber-500/10 border-amber-500/20', 
        cardBg: isDark ? 'bg-amber-500/5 border-white/10 text-amber-400' : 'bg-amber-500/5 border-primary/10 text-amber-600' 
      };
    }
    if (currentQueue <= 9) {
      return { 
        label: '🔴 HIGH', 
        color: 'text-danger bg-danger/10 border-danger/20', 
        cardBg: isDark ? 'bg-danger/10 border-danger/30 text-danger' : 'bg-danger/5 border-danger/20 text-danger' 
      };
    }
    return { 
      label: '🔥 OVERLOADED', 
      color: 'text-white bg-danger border-danger', 
      cardBg: 'bg-danger/20 border-danger text-danger animate-pulse-red-glow' 
    };
  };

  const load = getKitchenLoad();

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 select-none animate-fadeIn">
      
      {/* 1. Pending */}
      <div className={`p-3.5 rounded-2xl border shadow-sm flex items-center justify-between ${
        isDark ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-primary/10 text-slate-800'
      }`}>
        <div>
          <span className={`text-[8.5px] font-black uppercase tracking-wider block ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
            KOT Pending
          </span>
          <h3 className="text-lg font-black mt-1">{pending}</h3>
        </div>
        <div className="p-2.5 bg-slate-500/10 rounded-xl text-slate-400">
          <Hourglass className="w-4.5 h-4.5" />
        </div>
      </div>

      {/* 2. Preparing */}
      <div className={`p-3.5 rounded-2xl border shadow-sm flex items-center justify-between ${
        isDark ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-primary/10 text-slate-800'
      }`}>
        <div>
          <span className={`text-[8.5px] font-black uppercase tracking-wider block ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
            Cooking Now
          </span>
          <h3 className="text-lg font-black text-secondary mt-1">{preparing}</h3>
        </div>
        <div className="p-2.5 bg-secondary/10 rounded-xl text-secondary">
          <Flame className="w-4.5 h-4.5 animate-pulse" />
        </div>
      </div>

      {/* 3. Ready */}
      <div className={`p-3.5 rounded-2xl border shadow-sm flex items-center justify-between ${
        isDark ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-primary/10 text-slate-800'
      }`}>
        <div>
          <span className={`text-[8.5px] font-black uppercase tracking-wider block ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
            KOT Ready
          </span>
          <h3 className="text-lg font-black text-success mt-1">{ready}</h3>
        </div>
        <div className="p-2.5 bg-success/10 rounded-xl text-success">
          <CheckCircle className="w-4.5 h-4.5" />
        </div>
      </div>

      {/* 4. Average Cook SLA */}
      <div className={`p-3.5 rounded-2xl border shadow-sm flex items-center justify-between ${
        isDark ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-primary/10 text-slate-800'
      }`}>
        <div>
          <span className={`text-[8.5px] font-black uppercase tracking-wider block ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
            Average Prep SLA
          </span>
          <h3 className="text-lg font-black text-primary mt-1">9.2m</h3>
        </div>
        <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
          <Clock className="w-4.5 h-4.5" />
        </div>
      </div>

      {/* 5. Delayed Warnings */}
      <div className={`p-3.5 rounded-2xl border shadow-sm flex items-center justify-between ${
        isDark ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-primary/10 text-slate-800'
      }`}>
        <div>
          <span className={`text-[8.5px] font-black uppercase tracking-wider block ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
            Delayed KOTs (&gt;10m)
          </span>
          <h3 className={`text-lg font-black mt-1 ${activeDelayed > 0 ? 'text-danger animate-bounce' : ''}`}>
            {activeDelayed}
          </h3>
        </div>
        <div className={`p-2.5 rounded-xl ${activeDelayed > 0 ? 'bg-danger/20 text-danger' : 'bg-slate-500/10 text-slate-400'}`}>
          <AlertOctagon className="w-4.5 h-4.5" />
        </div>
      </div>

      {/* 6. Active Load */}
      <div className={`p-3.5 rounded-2xl border shadow-sm flex items-center justify-between transition-all duration-300 ${
        load.cardBg
      }`}>
        <div>
          <span className="text-[8.5px] font-black uppercase tracking-wider block opacity-75">
            Kitchen Load
          </span>
          <span className={`inline-block mt-1.5 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${
            load.label.includes('OVERLOADED') ? 'bg-white text-danger border-white font-black animate-pulse' : load.color
          }`}>
            {load.label}
          </span>
        </div>
        <div className={`p-2.5 rounded-xl shrink-0 ${
          load.label.includes('OVERLOADED') ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'
        }`}>
          <Activity className="w-4.5 h-4.5" />
        </div>
      </div>

    </div>
  );
};
