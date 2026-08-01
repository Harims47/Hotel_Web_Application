import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Monitor,
  Grid,
  Flame,
  UtensilsCrossed,
  BarChart3,
  Users,
  X,
  Lock,
  Settings,
  Menu,
  Calendar,
  Boxes,
  Banknote,
  ShoppingBag,
  Smile,
  Sliders,
  FileSpreadsheet,
} from 'lucide-react';
import { Logo } from './Logo';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isCollapsed?: boolean;
  onToggleSidebar?: () => void;
}

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<any>;
  isComingSoon?: boolean;
}

// Config-driven navigation definitions
const NAVIGATION_CONFIG: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'POS', href: '/pos', icon: Monitor },
  { name: 'Tables', href: '/tables', icon: Grid },
  { name: 'Reservations', href: '/reservations', icon: Calendar },
  { name: 'Inventory', href: '/inventory', icon: Boxes },
  { name: 'Kitchen', href: '/kitchen', icon: Flame },
  { name: 'Menu', href: '/menu', icon: UtensilsCrossed },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Staff', href: '/staff', icon: Users },
  { name: 'Finance', href: '/finance', icon: Banknote },
  { name: 'Purchasing', href: '/purchasing', icon: ShoppingBag },
  { name: 'CRM', href: '/crm', icon: Smile },
  { name: 'Admin', href: '/admin', icon: Sliders },
  { name: 'Reports', href: '/reports', icon: FileSpreadsheet },
  { name: 'Setup', href: '/setup', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, isCollapsed, onToggleSidebar }) => {
  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-primary/10 w-[250px]">
      {/* Sidebar Header */}
      <div className="h-16 flex items-center justify-between px-5 border-b border-primary/10">
        <Logo />
        
        {/* Desktop Collapse Toggle */}
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="hidden xl:flex items-center justify-center w-8 h-8 rounded-lg hover:bg-primary/5 text-textColor-muted outline-none"
            title="Collapse Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <button
          onClick={onClose}
          className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-primary/5 text-textColor-muted md:hidden outline-none"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
        {NAVIGATION_CONFIG.map((item) => {
          if (item.isComingSoon) {
            return (
              <div
                key={item.name}
                className="flex items-center justify-between w-full px-3.5 py-3 rounded-xl text-textColor-muted/40 font-semibold text-sm select-none gap-2"
              >
                <div className="flex items-center gap-3.5">
                  <item.icon className="w-[22px] h-[22px]" strokeWidth={2} />
                  <span>{item.name}</span>
                </div>
                <Lock className="w-3.5 h-3.5 text-textColor-light/50" />
              </div>
            );
          }

          return (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-3.5 py-3 rounded-xl font-bold text-sm transition-all duration-200 outline-none ${
                  isActive
                    ? 'bg-primary text-white shadow-premium'
                    : 'text-textColor hover:bg-primary/5 hover:text-primary'
                }`
              }
            >
              <item.icon className="w-[22px] h-[22px]" strokeWidth={2} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-primary/10 bg-brandBg/30 flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-textColor-muted">DineFlow OS</span>
          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-primary/10 text-primary">
            v1.0.0
          </span>
        </div>
        <p className="text-[9px] font-semibold text-textColor-light leading-relaxed">
          Premium Restaurant Operating System
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`hidden ${isCollapsed ? '' : 'xl:flex'} flex-col h-screen sticky top-0 z-20`}>
        {sidebarContent}
      </aside>

      {/* Mobile & Tablet Drawer Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/45 backdrop-blur-xs z-40 xl:hidden transition-opacity duration-300"
        />
      )}

      {/* Mobile & Tablet Drawer Body */}
      <div
        className={`fixed inset-y-0 left-0 z-50 xl:hidden transition-transform duration-300 transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </div>
    </>
  );
};
