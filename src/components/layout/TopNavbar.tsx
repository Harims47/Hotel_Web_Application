import React, { useState, useRef, useEffect } from 'react';
import { Menu, ChevronDown } from 'lucide-react';
import { Breadcrumb } from './Breadcrumb';
import { NotificationDropdown } from './NotificationDropdown';
import { UserMenu } from './UserMenu';
import { Logo } from './Logo';
import { useRestaurantStore } from '../../features/restaurant/store/restaurantStore';
import { dashboardDataService } from '../../services/mock/dashboard.data';
import { toast } from 'sonner';

interface TopNavbarProps {
  onMobileMenuOpen: () => void;
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({ 
  onMobileMenuOpen,
  isSidebarCollapsed,
  onToggleSidebar
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const branches = useRestaurantStore((state) => state.branches);
  const activeBranchCode = useRestaurantStore((state) => state.activeBranchCode);
  const setActiveBranch = useRestaurantStore((state) => state.setActiveBranch);
  const profileName = useRestaurantStore((state) => state.profile.name);

  const activeBranch = branches.find((b) => b.code === activeBranchCode) || branches[0];

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Format shift based on hour of day (Lunch/Dinner)
  const getShiftName = () => {
    const hours = new Date().getHours();
    if (hours >= 6 && hours < 16) return 'Lunch Shift';
    return 'Dinner Shift';
  };

  const getFormattedDate = () => {
    return new Date().toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
      weekday: 'short',
    });
  };

  const handleBranchSelect = (branchCode: string, branchName: string) => {
    setActiveBranch(branchCode);
    dashboardDataService.updateActiveBranch(branchName);
    toast.success(`Switched active branch to ${branchName}`);
    setIsOpen(false);
  };

  return (
    <header className="h-16 border-b border-primary/10 bg-white/80 backdrop-blur-md sticky top-0 z-30 px-4 md:px-6 flex items-center justify-between">
      {/* Left side: Mobile Toggle, Desktop Toggle, Logo, Breadcrumb, Branch Dropdown */}
      <div className="flex items-center gap-3">
        {/* Mobile Toggle */}
        <button
          onClick={onMobileMenuOpen}
          className="flex items-center justify-center w-9 h-9 rounded-xl border border-primary/10 hover:bg-primary/5 text-textColor-muted hover:text-primary xl:hidden outline-none"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Desktop Toggle (Only visible when sidebar is collapsed) */}
        {isSidebarCollapsed && (
          <button
            onClick={onToggleSidebar}
            className="hidden xl:flex items-center justify-center w-9 h-9 rounded-xl border border-primary/10 hover:bg-primary/5 text-textColor-muted hover:text-primary outline-none"
            title="Expand Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        {/* Desktop Logo when sidebar is collapsed */}
        {isSidebarCollapsed && (
          <Logo className="hidden xl:flex mr-1" iconClassName="w-8 h-8 rounded-lg" />
        )}

        {/* Mobile-only logo */}
        <Logo iconOnly className="xl:hidden" iconClassName="w-8 h-8 rounded-lg" />

        <div className="hidden xl:flex items-center gap-3">
          <Breadcrumb />
          <div className="h-4 w-px bg-primary/15" />
          
          {/* Branch Switcher Dropdown */}
          <div className="relative" ref={dropdownRef}>
            {activeBranch && (
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-primary/10 bg-brandBg/30 hover:bg-primary/5 text-xs font-extrabold text-textColor select-none transition-all duration-150 outline-none"
              >
                <span>🍽</span>
                <span>{profileName}</span>
                <span className="text-[9px] font-extrabold bg-primary/10 text-primary px-1.5 py-0.5 rounded tracking-wider uppercase">
                  {activeBranch.name.split(' - ')[1] || activeBranch.name}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-textColor-muted" />
              </button>
            )}

            {isOpen && (
              <div className="absolute left-0 mt-2 w-64 rounded-xl border border-primary/10 bg-white p-1.5 shadow-premium z-50 origin-top-left outline-none animate-fadeIn">
                <div className="px-3 py-2 border-b border-primary/5">
                  <p className="text-[9px] font-extrabold uppercase tracking-wider text-textColor-muted">
                    Switch Active Branch
                  </p>
                </div>
                <div className="py-1">
                  {branches.map((b) => (
                    <button
                      key={b.code}
                      onClick={() => handleBranchSelect(b.code, b.name)}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-textColor hover:bg-primary/5 hover:text-primary rounded-lg transition-colors duration-150 text-left ${
                        b.code === activeBranchCode ? 'text-primary bg-primary-50/50' : ''
                      }`}
                    >
                      <span>{b.name}</span>
                      {b.code === activeBranchCode && (
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Right side: Shift details, Notification, User dropdown */}
      <div className="flex items-center gap-3.5">
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/5 bg-primary-50/50 text-[11px] font-bold text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          <span>{getShiftName()}</span>
          <span className="text-textColor-light/60">•</span>
          <span>{getFormattedDate()}</span>
        </div>

        <NotificationDropdown />
        <div className="h-6 w-px bg-primary/10" />
        <UserMenu />
      </div>
    </header>
  );
};
