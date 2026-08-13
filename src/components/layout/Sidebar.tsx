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

interface NavSection {
  title: string;
  items: NavItem[];
}

// Config-driven grouped navigation definitions
const NAVIGATION_SECTIONS: NavSection[] = [
  {
    title: 'OVERVIEW',
    items: [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ]
  },
  {
    title: 'RESTAURANT & POS',
    items: [
      { name: 'POS', href: '/pos', icon: Monitor },
      { name: 'Tables', href: '/tables', icon: Grid },
      { name: 'Reservations', href: '/reservations', icon: Calendar },
      { name: 'CRM', href: '/crm', icon: Smile },
    ]
  },
  {
    title: 'KITCHEN & STOCK',
    items: [
      { name: 'Kitchen', href: '/kitchen', icon: Flame },
      { name: 'Menu', href: '/menu', icon: UtensilsCrossed },
      { name: 'Inventory', href: '/inventory', icon: Boxes },
      { name: 'Purchasing', href: '/purchasing', icon: ShoppingBag },
    ]
  },
  {
    title: 'ADMIN CONTROL',
    items: [
      { name: 'Finance', href: '/finance', icon: Banknote },
      { name: 'Reports', href: '/reports', icon: FileSpreadsheet },
      { name: 'Admin & Setup', href: '/admin', icon: Settings },
    ]
  }
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, isCollapsed, onToggleSidebar }) => {
  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-950 border-r border-slate-900 w-[260px] select-none">
      {/* Sidebar Header */}
      <div className="h-16 flex items-center justify-between px-5 border-b border-slate-900 bg-slate-950 shrink-0">
        <Logo lightText />
        
        {/* Desktop Collapse Toggle */}
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="hidden xl:flex items-center justify-center w-8 h-8 rounded-xl hover:bg-slate-900 text-slate-400 outline-none transition-colors duration-150"
            title="Collapse Sidebar"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={onClose}
          className="flex items-center justify-center w-8 h-8 rounded-xl hover:bg-slate-900 text-slate-400 md:hidden outline-none transition-colors duration-150"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {NAVIGATION_SECTIONS.map((section) => (
          <div key={section.title} className="space-y-2">
            <span className="px-3.5 text-[9px] font-black tracking-wider text-slate-500 uppercase block select-none">
              {section.title}
            </span>
            <div className="space-y-1">
              {section.items.map((item) => {
                if (item.isComingSoon) {
                  return (
                    <div
                      key={item.name}
                      className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl text-slate-500 font-semibold text-xs select-none gap-2"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-4 h-4" strokeWidth={2.5} />
                        <span>{item.name}</span>
                      </div>
                      <Lock className="w-3 h-3 text-slate-600" />
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-extrabold text-xs transition-all duration-200 outline-none ${
                        isActive
                          ? 'bg-primary text-white shadow-lg shadow-primary/20'
                          : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                      }`
                    }
                  >
                    <item.icon className="w-4 h-4" strokeWidth={2.5} />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-900 bg-slate-950 flex flex-col gap-1.5 shrink-0">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400">DineFlow OS</span>
          <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-primary/10 text-primary">
            v1.0.0
          </span>
        </div>
        <p className="text-[9px] font-bold text-slate-500 leading-relaxed">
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
