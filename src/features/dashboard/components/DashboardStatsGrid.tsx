import React from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  IndianRupee, 
  Grid, 
  Utensils, 
  CheckSquare, 
  AlertTriangle 
} from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  desc: string;
  change: string;
  isPositive: boolean;
  icon: React.ComponentType<any>;
  colorClass: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  desc,
  change,
  isPositive,
  icon: Icon,
  colorClass,
}) => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-primary/10 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 flex flex-col gap-2.5 shadow-premium hover:shadow-premium-hover relative overflow-hidden group select-none">
      <div className="flex justify-between items-center text-textColor-muted">
        <span className="text-[10px] font-extrabold uppercase tracking-wider">{title}</span>
        <div className={`w-8.5 h-8.5 rounded-xl flex items-center justify-center ${colorClass}`}>
          <Icon className="w-4.5 h-4.5" />
        </div>
      </div>
      
      <div className="flex items-baseline justify-between mt-1">
        <span className="text-2xl font-extrabold text-textColor tracking-tight">{value}</span>
      </div>

      <div className="flex items-center justify-between mt-0.5">
        <span className="text-[10px] font-semibold text-textColor-muted">{desc}</span>
        {change && (
          <span
            className={`text-[9px] font-extrabold px-1 rounded ${
              isPositive ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
            }`}
          >
            {change}
          </span>
        )}
      </div>
    </div>
  );
};

interface DashboardStatsGridProps {
  kpis: {
    sales: number;
    orders: number;
    customers: number;
    avgBill: number;
    occupiedTables: number;
    totalTables: number;
    lowStockCount: number;
  };
}

export const DashboardStatsGrid: React.FC<DashboardStatsGridProps> = ({ kpis }) => {
  const lowStockCount = kpis.lowStockCount;

  const cards = [
    {
      title: "Today's Sales",
      value: `₹${kpis.sales.toLocaleString('en-IN')}`,
      desc: 'Gross operational billing',
      change: '',
      isPositive: true,
      icon: TrendingUp,
      colorClass: 'bg-primary/5 text-primary',
    },
    {
      title: "Today's Orders",
      value: `${kpis.orders} KOTs`,
      desc: 'Total active orders',
      change: '',
      isPositive: true,
      icon: ShoppingBag,
      colorClass: 'bg-secondary/15 text-secondary-dark',
    },
    {
      title: 'Customers Served',
      value: kpis.customers,
      desc: 'Total table footfall',
      change: '',
      isPositive: true,
      icon: Users,
      colorClass: 'bg-success/10 text-success',
    },
    {
      title: 'Avg Bill Value',
      value: `₹${kpis.avgBill}`,
      desc: 'Average purchase amount',
      change: '',
      isPositive: false,
      icon: IndianRupee,
      colorClass: 'bg-primary/5 text-primary',
    },
    {
      title: 'Total Tables',
      value: kpis.totalTables,
      desc: 'Total seating capacity',
      change: '',
      isPositive: true,
      icon: Grid,
      colorClass: 'bg-primary-50/80 text-textColor-muted',
    },
    {
      title: 'Occupied Tables',
      value: kpis.occupiedTables,
      desc: 'Currently in service',
      change: `${Math.round((kpis.occupiedTables / kpis.totalTables) * 100)}% Occupancy`,
      isPositive: true,
      icon: Utensils,
      colorClass: 'bg-secondary/10 text-secondary-dark animate-pulse',
    },
    {
      title: 'Available Tables',
      value: kpis.totalTables - kpis.occupiedTables,
      desc: 'Ready for check-in',
      change: 'Walk-ins open',
      isPositive: true,
      icon: CheckSquare,
      colorClass: 'bg-success/10 text-success',
    },
    {
      title: 'Inventory Alerts',
      value: lowStockCount,
      desc: 'Items under min stock',
      change: lowStockCount > 0 ? 'Urgent Alert' : 'Stock Healthy',
      isPositive: lowStockCount === 0,
      icon: AlertTriangle,
      colorClass: lowStockCount > 0 ? 'bg-danger/10 text-danger animate-bounce' : 'bg-primary/5 text-textColor-light',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => (
        <StatCard key={idx} {...card} />
      ))}
    </div>
  );
};
