import React, { useState, useEffect } from 'react';
import { PageContainer } from '../../../components/layout/PageContainer';
import { PageHeader } from '../../../components/layout/PageHeader';
import { Button } from '../../../components/ui/button';
import { Skeleton } from '../../../components/ui/skeleton';
import { RotateCw } from 'lucide-react';
import { toast } from 'sonner';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';

// Import modular widgets
import { QuickActionsBar } from '../components/QuickActionsBar';
import { BusinessDateBar } from '../components/BusinessDateBar';
import { WeatherWidget } from '../components/WeatherWidget';
import { AlertsWidget } from '../components/AlertsWidget';
import { DashboardStatsGrid } from '../components/DashboardStatsGrid';
import { HourlySalesChart } from '../components/HourlySalesChart';
import { WeeklyRevenueChart } from '../components/WeeklyRevenueChart';
import { CategorySalesChart } from '../components/CategorySalesChart';
import { LiveKitchenMonitor } from '../components/LiveKitchenMonitor';
import { RecentActivityPanel } from '../components/RecentActivityPanel';
import { TopSellingItemsWidget } from '../components/TopSellingItemsWidget';

export const DashboardHomePage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const activeBranchCode = useRestaurantStore((state) => state.activeBranchCode);

  // Automatically load data after delay, and reload on active branch changes
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [activeBranchCode]);

  const triggerReload = () => {
    setIsLoading(true);
    toast.info('Simulating API refetch...');
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Metrics synchronized from localStorage.');
    }, 1000);
  };

  return (
    <PageContainer>
      {/* Title & Description Header */}
      <PageHeader
        title="Dashboard Home"
        description="Real-time operational summary, kitchen queues, inventory alerts, and sales analytics."
        action={
          <Button
            variant="outline"
            size="sm"
            leftIcon={<RotateCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />}
            onClick={triggerReload}
          >
            Refetch Skeletons
          </Button>
        }
      />

      {isLoading ? (
        // Premium Skeleton Shimmer State
        <div className="flex flex-col gap-6 select-none animate-pulse">
          {/* Quick Actions Skeleton */}
          <Skeleton className="h-16 w-full" />

          {/* Date & Weather Row Skeleton */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Skeleton className="h-16 flex-1" />
            <Skeleton className="h-16 w-full sm:w-56" />
          </div>

          {/* KPI Stat Cards Grid Skeletons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-primary/10 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-8 rounded-xl" />
                </div>
                <Skeleton className="h-8 w-32 mt-1" />
                <Skeleton className="h-3.5 w-24 mt-2" />
              </div>
            ))}
          </div>

          {/* Main Layout Grid Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Skeleton className="h-64 rounded-2xl" />
                <Skeleton className="h-64 rounded-2xl" />
              </div>
              <Skeleton className="h-80 rounded-2xl" />
            </div>
            <div className="flex flex-col gap-6">
              <Skeleton className="h-72 rounded-2xl" />
              <Skeleton className="h-72 rounded-2xl" />
            </div>
          </div>
        </div>
      ) : (
        // Loaded Dashboard State
        <div className="flex flex-col gap-6 animate-fadeIn">
          {/* Quick Actions Shortcuts */}
          <QuickActionsBar />

          {/* Active Business Shift & Local Weather Details */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch justify-between">
            <div className="flex-1 min-w-0">
              <BusinessDateBar />
            </div>
            <WeatherWidget />
          </div>

          {/* Primary KPI Grid (8 Cards) */}
          <DashboardStatsGrid />

          {/* Main Operational Workspace Grid (Left 2/3, Right 1/3) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            
            {/* Left Workspace Panel: Charts & Kitchen Monitoring */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Double Charts Panel */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <HourlySalesChart />
                <WeeklyRevenueChart />
              </div>

              {/* Kitchen Preparation Monitor */}
              <LiveKitchenMonitor />
            </div>

            {/* Right Workspace Panel: Alerts, Categories, Tops, Logs */}
            <div className="flex flex-col gap-6">
              {/* Operational Alerts Widget */}
              <AlertsWidget />

              {/* Category Donut Allocation */}
              <CategorySalesChart />

              {/* Top Selling Indian Menu Dishes */}
              <TopSellingItemsWidget />

              {/* Chronological Audit Log Activity Panel */}
              <RecentActivityPanel />
            </div>

          </div>
        </div>
      )}
    </PageContainer>
  );
};
