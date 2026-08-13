import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { TopNavbar } from '../components/layout/TopNavbar';

export const DashboardLayout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#FFF8F2] select-none">
      {/* Sidebar drawer panel */}
      <Sidebar 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
        isCollapsed={isSidebarCollapsed}
        onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Viewport content layout */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top header navigation */}
        <TopNavbar 
          onMobileMenuOpen={() => setIsMobileMenuOpen(true)} 
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />

        {/* Dynamic page container routing viewports */}
        <main className="flex-1 overflow-y-auto bg-[#FFF8F2] focus:outline-none">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
