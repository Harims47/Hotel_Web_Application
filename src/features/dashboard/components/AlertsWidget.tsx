import React from 'react';
import { AlertTriangle, Clock, Cake, Lock, ShieldAlert } from 'lucide-react';
import { dashboardDataService } from '../../../services/mock/dashboard.data';

export const AlertsWidget: React.FC = () => {
  const lowStockList = dashboardDataService.getInventoryAlerts();
  const queue = dashboardDataService.getKitchenQueue();
  const pendingOrdersCount = queue.filter((o) => o.status === 'pending').length;
  
  // Simulated operational warnings
  const alerts = [
    {
      id: 'al-1',
      label: `${lowStockList.length} Low Stock Items`,
      desc: lowStockList.map((i) => i.name).join(', ') || 'Inventory stock healthy',
      icon: AlertTriangle,
      color: lowStockList.length > 0 ? 'text-danger bg-danger/10 border-danger/10' : 'text-success bg-success/5 border-success/5',
      active: lowStockList.length > 0,
    },
    {
      id: 'al-2',
      label: `${pendingOrdersCount} Pending KOT Orders`,
      desc: pendingOrdersCount > 0 ? 'Awaiting kitchen confirmation' : 'All orders accepted',
      icon: Clock,
      color: pendingOrdersCount > 0 ? 'text-primary bg-primary/10 border-primary/10' : 'text-textColor-muted bg-primary-50/50 border-primary/5',
      active: pendingOrdersCount > 0,
    },
    {
      id: 'al-3',
      label: "Today's Birthday Guest",
      desc: 'Rajesh Kuppusamy (Table 8) • Complimentary Dessert alert',
      icon: Cake,
      color: 'text-secondary-dark bg-secondary/10 border-secondary/10',
      active: true,
    },
    {
      id: 'al-4',
      label: 'Kitchen Efficiency Alert',
      desc: 'Active prep delay on Table 4 (Ceylon Egg Parotta exceeding 15m)',
      icon: ShieldAlert,
      color: 'text-danger bg-danger/5 border-danger/10',
      active: true,
    },
  ];

  return (
    <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4">
      <div>
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-textColor">
          Operational Alerts
        </h2>
        <p className="text-[11px] text-textColor-muted mt-0.5">
          Real-time warnings requiring manager action
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {alerts.map((alt) => (
          <div
            key={alt.id}
            className={`p-3 rounded-xl border flex items-start gap-3 transition-all duration-200 hover:shadow-sm ${alt.color}`}
          >
            <div className="p-1.5 rounded-lg bg-white/60 shrink-0">
              <alt.icon className="w-4 h-4" />
            </div>
            <div className="flex flex-col select-none">
              <p className="text-xs font-extrabold leading-none">{alt.label}</p>
              <p className="text-[11px] font-medium leading-relaxed mt-1">{alt.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
