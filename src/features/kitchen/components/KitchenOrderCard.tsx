import React, { useState } from 'react';
import { KitchenTicket, KitchenTicketStatus, PriorityLevel } from '../types/kitchen';
import { useKitchenStore } from '../store/kitchenStore';
import { KOTPrintPreview } from './KOTPrintPreview';
import { Clock, Star, Printer, AlertTriangle, Check, Play, CheckCheck, XCircle } from 'lucide-react';

interface KitchenOrderCardProps {
  ticket: KitchenTicket;
  isDark: boolean;
}

const PRIORITY_METRICS: Record<PriorityLevel, { label: string; border: string; bg: string; dot: string }> = {
  normal: { label: 'Normal', border: 'border-l-[7px] border-l-success', bg: 'bg-success/5', dot: '🟢' },
  high: { label: 'High Priority', border: 'border-l-[7px] border-l-orange-500', bg: 'bg-orange-500/5', dot: '🟠' },
  rush: { label: 'RUSH ORDER', border: 'border-l-[7px] border-l-red-600', bg: 'bg-red-600/5', dot: '🔴' },
  vip: { label: 'VIP GUEST', border: 'border-l-[7px] border-l-purple-600', bg: 'bg-purple-600/5', dot: '🟣' }
};

export const KitchenOrderCard: React.FC<KitchenOrderCardProps> = ({ ticket, isDark }) => {
  const updateTicketStatus = useKitchenStore((state) => state.updateTicketStatus);
  const activeStation = useKitchenStore((state) => state.activeStation);

  const [isPrintOpen, setIsPrintOpen] = useState(false);

  // SLA math: Green <5m, Yellow 5-10m, Red >10m
  const elapsedMinutes = Math.floor(ticket.elapsedSeconds / 60);
  const elapsedSecsLeft = ticket.elapsedSeconds % 60;
  const timerStr = `${elapsedMinutes.toString().padStart(2, '0')}:${elapsedSecsLeft.toString().padStart(2, '0')}`;

  const isDelayed = ticket.elapsedSeconds >= 600; // 10 minutes overdue SLA threshold

  const getTimerColor = () => {
    if (ticket.elapsedSeconds < 300) return 'text-success bg-success/10 border-success/15'; // <5m
    if (ticket.elapsedSeconds < 600) return 'text-amber-500 bg-amber-500/10 border-amber-500/15'; // 5-10m
    return 'text-danger bg-danger/10 border-danger/15'; // >10m
  };

  const priority = PRIORITY_METRICS[ticket.priority] || PRIORITY_METRICS.normal;

  // Filter items matching active station if specified
  const matchedItems = ticket.items.filter((item) => {
    if (activeStation === 'All') return true;
    return item.station === activeStation;
  });

  if (matchedItems.length === 0) return null; // Hide if no items assign to this KDS screen

  // Handle Accept Prepare Ready Complete Actions
  const handleAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (ticket.status === 'pending') {
      updateTicketStatus(ticket.id, 'preparing');
    } else if (ticket.status === 'preparing') {
      updateTicketStatus(ticket.id, 'ready');
    } else if (ticket.status === 'ready') {
      updateTicketStatus(ticket.id, 'completed');
    }
  };

  const handleCancel = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Cancel Kitchen Ticket #${ticket.orderNumber}?`)) {
      updateTicketStatus(ticket.id, 'cancelled');
    }
  };

  return (
    <>
      <div
        className={`rounded-2xl border-2 flex flex-col justify-between shadow-premium transition-all duration-300 relative overflow-hidden select-none min-h-[380px] ${
          priority.border
        } ${
          isDelayed 
            ? 'animate-pulse-red-glow border-danger bg-red-950/15' 
            : isDark 
              ? 'bg-slate-900 border-white/10 text-white hover:border-white/20' 
              : 'bg-white border-primary/10 text-slate-800 hover:border-primary/20 shadow-md'
        }`}
      >
        {/* Card Header metadata */}
        <div className="p-5 flex flex-col gap-4 flex-grow">
          <div className="flex justify-between items-start gap-2.5">
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[17px] font-black text-primary uppercase tracking-wide">
                  {ticket.priority === 'rush' || ticket.priority === 'vip' ? '🔥' : '🍽'} Order #{ticket.orderNumber}
                </span>
                {ticket.specialFlags.map((flag) => (
                  <span 
                    key={flag}
                    className="text-[8px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-primary/20 text-primary border border-primary/10 shrink-0"
                  >
                    {flag}
                  </span>
                ))}
              </div>
              <h4 className="text-[20px] font-black leading-tight mt-1.5 text-textColor tracking-wide">
                Table {ticket.tableName}
              </h4>
              <p className={`text-[11.5px] font-extrabold mt-0.5 ${isDark ? 'text-white/60' : 'text-slate-500'}`}>
                Captain: <span className="text-primary font-black">{ticket.captain}</span>
              </p>
            </div>

            {/* Giant SLA Timer */}
            <div className={`px-4 py-2 rounded-xl border text-[24px] font-black leading-none font-mono tracking-wider shrink-0 flex items-center gap-1.5 select-none shadow-sm ${getTimerColor()}`}>
              <span>{timerStr}</span>
            </div>
          </div>

          {/* Priority Label banner */}
          <div className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg w-max shrink-0 select-none ${
            ticket.priority === 'vip' 
              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
              : ticket.priority === 'rush'
                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                : ticket.priority === 'high'
                  ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                  : 'bg-slate-500/20 text-slate-400 border border-slate-500/20'
          }`}>
            {priority.dot} {priority.label}
          </div>

          {/* SLA Alerts banner if delayed */}
          {isDelayed && (
            <div className="bg-danger/10 border border-danger/25 rounded-xl p-2.5 flex items-center gap-2 text-danger text-[10px] font-black uppercase tracking-wider">
              <AlertTriangle className="w-4.5 h-4.5 shrink-0 animate-bounce" />
              <span>DELAYED SLA WARNING! COOK IMMEDIATELY</span>
            </div>
          )}

          {/* Ticket Food Items details list (Huge typography read 3m away!) */}
          <div className="border-t-2 border-dashed border-primary/10 pt-4 mt-2 flex flex-col gap-4">
            {matchedItems.map((item, idx) => (
              <div key={idx} className="flex flex-col border-b border-dashed border-primary/10 pb-3 mb-1 last:border-0 last:pb-0 last:mb-0">
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[17px] font-black text-textColor leading-snug">
                    {item.name}
                  </span>
                  <span className="text-[18px] font-black text-primary leading-none bg-primary/5 px-2 py-0.5 rounded-lg border border-primary/10">
                    ×{item.quantity}
                  </span>
                </div>
                
                {/* Modifiers (Extra Ghee, No Onion) */}
                {item.modifiers.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1.5 pl-1">
                    {item.modifiers.map((mod, modIdx) => (
                      <span 
                        key={modIdx} 
                        className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-lg border ${
                          isDark 
                            ? 'bg-slate-950/40 border-white/10 text-white/80' 
                            : 'bg-[#FFF8F2]/40 border-primary/10 text-slate-700'
                        }`}
                      >
                        • {mod}
                      </span>
                    ))}
                  </div>
                )}

                {/* Special Instructions chef notes */}
                {item.notes && (
                  <p className="text-[11px] font-black text-primary italic mt-1.5 pl-1 leading-normal">
                    * Notes: {item.notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Card Footer Actions row */}
        <div className={`p-4 border-t flex items-center justify-between gap-3 shrink-0 bg-[#FFF8F2]/5 select-none ${
          isDark ? 'border-white/10 bg-slate-950/30' : 'border-primary/10 bg-[#FFF8F2]/30'
        }`}>
          {/* Print button */}
          <button
            onClick={() => setIsPrintOpen(true)}
            className={`p-2.5 rounded-xl border transition-all ${
              isDark ? 'border-white/10 bg-slate-950/40 hover:bg-white/5 text-white' : 'border-primary/10 bg-white hover:bg-[#FFF8F2] text-slate-700'
            }`}
            title="Print KOT Thermal Ticket"
          >
            <Printer className="w-4.5 h-4.5" />
          </button>

          {/* Cancel button */}
          {(ticket.status === 'pending' || ticket.status === 'preparing') && (
            <button
              onClick={handleCancel}
              className={`p-2.5 rounded-xl border transition-all text-danger ${
                isDark ? 'border-white/10 bg-slate-950/40 hover:bg-danger/10' : 'border-primary/10 bg-white hover:bg-danger/5'
              }`}
              title="Cancel Ticket"
            >
              <XCircle className="w-4.5 h-4.5" />
            </button>
          )}

          {/* Primary Action progression button */}
          {ticket.status !== 'completed' && ticket.status !== 'cancelled' && (
            <button
              onClick={handleAction}
              className="flex-1 h-12 px-4 bg-primary text-white text-[12px] font-extrabold uppercase rounded-xl hover:bg-primary-dark shadow-sm flex items-center justify-center gap-2 transition-colors outline-none"
            >
              {ticket.status === 'pending' && (
                <>
                  <Play className="w-4.5 h-4.5 fill-white" />
                  <span>Start Preparing</span>
                </>
              )}
              {ticket.status === 'preparing' && (
                <>
                  <Check className="w-4.5 h-4.5 stroke-[3]" />
                  <span>Mark Ready</span>
                </>
              )}
              {ticket.status === 'ready' && (
                <>
                  <CheckCheck className="w-4.5 h-4.5 stroke-[3]" />
                  <span>Complete Order</span>
                </>
              )}
            </button>
          )}

          {ticket.status === 'completed' && (
            <span className="text-[10px] font-black uppercase tracking-wider text-success flex items-center gap-1 py-2 px-3 bg-success/10 border border-success/15 rounded-xl flex-grow justify-center">
              ✓ Served &amp; Finished
            </span>
          )}
        </div>
      </div>

      {/* Print modal popup */}
      {isPrintOpen && (
        <KOTPrintPreview
          ticket={ticket}
          onClose={() => setIsPrintOpen(false)}
        />
      )}
    </>
  );
};
export default KitchenOrderCard;
