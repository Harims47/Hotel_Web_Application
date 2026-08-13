import React, { useState, useEffect } from 'react';
import { ShoppingCart, IndianRupee, Calendar, Flame, AlertTriangle, Clock } from 'lucide-react';
import { dashboardDataService, ActivityLog } from '../../../services/mock/dashboard.data';

export const RecentActivityPanel: React.FC = () => {
  const [activities, setActivities] = useState<ActivityLog[]>([]);

  useEffect(() => {
    setActivities(dashboardDataService.getRecentActivity());
    
    // Poll changes on state change
    const interval = setInterval(() => {
      setActivities(dashboardDataService.getRecentActivity());
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getIcon = (type: ActivityLog['type']) => {
    switch (type) {
      case 'order':
        return ShoppingCart;
      case 'payment':
        return IndianRupee;
      case 'reservation':
        return Calendar;
      case 'kitchen':
        return Flame;
      case 'inventory':
        return AlertTriangle;
      default:
        return Clock;
    }
  };

  const getStatusColor = (status: ActivityLog['status']) => {
    switch (status) {
      case 'success':
        return 'text-success bg-success/15';
      case 'warning':
        return 'text-danger bg-danger/15';
      case 'info':
        return 'text-primary bg-primary/10';
      default:
        return 'text-textColor-light bg-primary-50/50';
    }
  };

  if (activities.length === 0) {
    return (
      <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col items-center justify-center h-80 text-center select-none">
        <p className="text-sm font-extrabold text-textColor">No activities logged</p>
        <p className="text-[11px] text-textColor-muted mt-1">Operational activities will log here.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4">
      <div className="select-none">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-textColor">
          Recent Activity
        </h2>
        <p className="text-[11px] text-textColor-muted mt-0.5">
          Real-time logs of restaurant operational shifts
        </p>
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto max-h-[360px] pr-1">
        {activities.map((act) => {
          const Icon = getIcon(act.type);
          const colorClass = getStatusColor(act.status);

          return (
            <div key={act.id} className="flex gap-3 items-start hover:bg-[#FFF8F2]/10 p-1.5 rounded-xl transition-colors duration-150 select-none">
              <div className={`p-2 rounded-xl shrink-0 ${colorClass}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-textColor leading-relaxed">
                  {act.message}
                </p>
                <div className="flex items-center gap-1 text-[9px] font-bold text-textColor-light mt-1.5">
                  <Clock className="w-3.5 h-3.5 text-textColor-light/60" />
                  <span>{act.time}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
