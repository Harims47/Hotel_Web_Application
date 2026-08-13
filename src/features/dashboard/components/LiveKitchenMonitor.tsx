import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { dashboardDataService, KitchenOrder } from '../../../services/mock/dashboard.data';

export const LiveKitchenMonitor: React.FC = () => {
  const [queue, setQueue] = useState<KitchenOrder[]>([]);

  // Load and subscribe to updates
  useEffect(() => {
    setQueue(dashboardDataService.getKitchenQueue());

    const timer = setInterval(() => {
      const changed = dashboardDataService.tickQueueSimulation();
      if (changed) {
        setQueue(dashboardDataService.getKitchenQueue());
      }
    }, 4500); // tick every 4.5 seconds

    return () => clearInterval(timer);
  }, []);

  if (queue.length === 0) {
    return (
      <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4 items-center justify-center h-80 text-center select-none">
        <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary/60">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm font-extrabold text-textColor">All caught up!</p>
          <p className="text-[11px] text-textColor-muted mt-1 leading-relaxed max-w-xs">
            There are no active orders in the kitchen queue. New incoming orders will appear here automatically.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4">
      <div className="flex justify-between items-center select-none">
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-textColor">
            Live Kitchen Monitor
          </h2>
          <p className="text-[11px] text-textColor-muted mt-0.5">
            Active orders undergoing preparation
          </p>
        </div>
        <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-lg bg-primary/15 text-primary animate-pulse uppercase tracking-wider">
          Live Monitor
        </span>
      </div>

      <div className="space-y-4">
        {queue.map((order) => {
          const isHighPriority = order.priority === 'high';
          const isReady = order.status === 'ready';

          return (
            <div
              key={order.id}
              className="p-4 border border-primary/5 hover:border-primary/15 rounded-2xl flex flex-col gap-3.5 transition-all duration-200 bg-[#FFF8F2]/10 hover:bg-[#FFF8F2]/20"
            >
              {/* Header: Order Info, Prep Timer */}
              <div className="flex justify-between items-start select-none">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isReady ? 'bg-success' : isHighPriority ? 'bg-danger animate-ping' : 'bg-primary animate-pulse'
                    }`}
                  />
                  <span className="text-xs font-extrabold text-textColor">
                    {order.id}
                  </span>
                </div>
                
                {isReady ? (
                  <span className="text-[10px] font-bold text-success flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Ready for pickup
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-textColor-muted flex items-center gap-1">
                    <Clock className={`w-3.5 h-3.5 ${isHighPriority ? 'text-danger' : 'text-primary'} animate-pulse`} />
                    <span>Prep: {order.estimatedTime} min left</span>
                  </span>
                )}
              </div>

              {/* Items & Progress */}
              <div>
                <p className="text-xs font-semibold text-textColor-muted leading-relaxed">
                  {order.items.map((it) => `${it.quantity}x ${it.name}`).join(', ')}
                </p>
                
                {/* Progress bar */}
                <div className="mt-3.5 flex flex-col gap-1.5 select-none">
                  <div className="flex justify-between text-[10px] font-bold text-textColor-muted">
                    <span>Progress</span>
                    <span>{order.progress}%</span>
                  </div>
                  <div className="w-full bg-primary/5 rounded-full h-2 overflow-hidden border border-primary/5">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        isReady ? 'bg-success' : isHighPriority ? 'bg-gradient-to-r from-danger to-primary animate-pulse' : 'bg-gradient-to-r from-primary to-secondary animate-pulse'
                      }`}
                      style={{ width: `${order.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Footer details: Source, Table, Priority, Chef */}
              <div className="flex items-center justify-between mt-0.5 border-t border-primary/5 pt-3 select-none">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-lg bg-primary/5 text-primary">
                    {order.tableNumber}
                  </span>
                  
                  {isHighPriority && !isReady && (
                    <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-lg bg-danger/10 text-danger-dark animate-pulse">
                      High Priority
                    </span>
                  )}
                  
                  <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-lg bg-primary-50/80 text-textColor-light">
                    {order.paymentMethod}
                  </span>
                </div>

                <div className="flex items-center gap-2 select-none">
                  <img
                    src={order.chefAvatar}
                    alt={order.chefName}
                    className={`w-5.5 h-5.5 rounded-full object-cover ring-2 ${
                      isReady ? 'ring-success/20' : isHighPriority ? 'ring-danger/20' : 'ring-primary/20'
                    }`}
                  />
                  <span className="text-[10px] font-bold text-textColor-muted">
                    {order.chefName}
                  </span>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};
