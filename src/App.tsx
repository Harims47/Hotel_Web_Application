import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './features/authentication/pages/LoginPage';
import { ForgotPasswordPage } from './features/authentication/pages/ForgotPasswordPage';
import { ResetPasswordPage } from './features/authentication/pages/ResetPasswordPage';
import { DashboardHomePage } from './features/dashboard/pages/DashboardHomePage';
import { RestaurantSetupPage } from './features/restaurant/pages/RestaurantSetupPage';
import { POSPage } from './features/pos/pages/POSPage';
import { MenuManagementPage } from './features/menu/pages/MenuManagementPage';
import { KitchenKDSPage } from './features/kitchen/pages/KitchenKDSPage';
import { TableManagementPage } from './features/table/pages/TableManagementPage';
import { ReservationManagementPage } from './features/reservation/pages/ReservationManagementPage';
import { InventoryManagementPage } from './features/inventory/pages/InventoryManagementPage';
import { AnalyticsPage } from './features/analytics/pages/AnalyticsPage';
import { StaffManagementPage } from './features/staff/pages/StaffManagementPage';
import { FinanceManagementPage } from './features/finance/pages/FinanceManagementPage';
import { PurchasingManagementPage } from './features/purchasing/pages/PurchasingManagementPage';
import { CRMManagementPage } from './features/crm/pages/CRMManagementPage';
import { AdminManagementPage } from './features/admin/pages/AdminManagementPage';
import { ReportsManagementPage } from './features/reports/pages/ReportsManagementPage';
import { DashboardLayout } from './layouts/DashboardLayout';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { PublicRoute } from './routes/PublicRoute';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes wrapped in PublicRoute checking logic */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>

        {/* Protected routes wrapped in ProtectedRoute checks */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardHomePage />} />
            <Route path="/setup" element={<RestaurantSetupPage />} />
            <Route path="/pos" element={<POSPage />} />
            <Route path="/menu" element={<MenuManagementPage />} />
            <Route path="/kitchen" element={<KitchenKDSPage />} />
            <Route path="/tables" element={<TableManagementPage />} />
            <Route path="/reservations" element={<ReservationManagementPage />} />
            <Route path="/inventory" element={<InventoryManagementPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/staff" element={<StaffManagementPage />} />
            <Route path="/finance" element={<FinanceManagementPage />} />
            <Route path="/purchasing" element={<PurchasingManagementPage />} />
            <Route path="/crm" element={<CRMManagementPage />} />
            <Route path="/admin" element={<AdminManagementPage />} />
            <Route path="/reports" element={<ReportsManagementPage />} />
            {/* Root path redirects directly to dashboard */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Route>

        {/* Fallback catcher redirecting unknown paths to dashboard */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
