import React from 'react';
import { useKitchenStore } from '../store/kitchenStore';
import { History, Play, CheckCircle2, AlertOctagon, XCircle } from 'lucide-react';

interface KitchenActivityTimelineProps {
  isDark: boolean;
}

export const KitchenActivityTimeline: React.FC<KitchenActivityTimelineProps> = ({ isDark }) => {
  const timelineEvents = useKitchenStore((state) => state.timelineEvents);

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case 'received':
        return <Play className="w-3.5 h-3.5" />;
      case 'preparing':
        return <History className="w-3.5 h-3.5" />;
      case 'ready':
        return <CheckCircle2 className="w-3.5 h-3.5 animate-pulse" />;
      case 'completed':
        return <CheckCircle2 className="w-3.5 h-3.5" />;
      case 'cancelled':
        return <XCircle className="w-3.5 h-3.5" />;
      default:
        return <Play className="w-3.5 h-3.5" />;
    }
  };

  const getTimelineColorClasses = (type: string) => {
    switch (type) {
      case 'received': 
        return { iconBg: 'bg-primary/10 text-primary', text: 'text-textColor font-bold' };
      case 'preparing': 
        return { iconBg: 'bg-orange-500/10 text-orange-500', text: 'text-orange-500 font-extrabold' };
      case 'ready': 
        return { iconBg: 'bg-success/15 text-success animate-pulse', text: 'text-success font-black' };
      case 'completed': 
        return { iconBg: 'bg-sky-500/10 text-sky-500', text: 'text-sky-500 font-semibold' };
      case 'cancelled': 
        return { iconBg: 'bg-danger/10 text-danger', text: 'text-danger font-extrabold' };
      default: 
        return { iconBg: 'bg-slate-500/10 text-slate-400', text: 'text-textColor' };
    }
  };

  return (
    <div className={`p-5 rounded-2xl border shadow-sm flex flex-col gap-4 select-none h-full ${
      isDark ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-primary/10 text-slate-800'
    }`}>
      {/* Title */}
      <div className="flex items-center gap-2 border-b border-primary/5 pb-2.5 shrink-0">
        <History className="w-5 h-5 text-primary" />
        <h4 className="text-xs font-black uppercase tracking-wider">
          Kitchen Activity Log
        </h4>
      </div>

      {/* Events List */}
      <div className="flex-grow overflow-y-auto pr-1 flex flex-col gap-3 scrollbar-thin max-h-[220px]">
        {timelineEvents.map((ev) => {
          const color = getTimelineColorClasses(ev.type);
          return (
            <div key={ev.id} className="flex gap-3 items-start">
              <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${color.iconBg}`}>
                {getTimelineIcon(ev.type)}
              </div>
              
              <div className="min-w-0">
                <span className={`text-[8px] font-black uppercase block tracking-wider ${
                  isDark ? 'text-white/40' : 'text-slate-400'
                }`}>
                  {ev.time}
                </span>
                <p className={`text-[10.5px] leading-relaxed mt-0.5 ${color.text}`}>
                  {ev.message}
                </p>
              </div>
            </div>
          );
        })}

        {timelineEvents.length === 0 && (
          <div className="py-12 text-center text-[10px] text-textColor-muted font-bold italic">
            No activity logged yet.
          </div>
        )}
      </div>

    </div>
  );
};
export default KitchenActivityTimeline;
