import React, { useState, useRef, useEffect } from 'react';
import { LogOut, User as UserIcon, Settings, ChevronDown } from 'lucide-react';
import { useAuthStore } from '../../features/authentication/store/authStore';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

export const UserMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, clearSession } = useAuthStore();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    clearSession();
    toast.success('Successfully logged out.');
  };

  if (!user) return null;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-primary/5 transition-colors duration-200 text-left outline-none select-none"
      >
        <img
          src={user.avatar}
          alt={user.name}
          className="w-8 h-8 rounded-lg object-cover ring-2 ring-primary/10"
        />
        <div className="hidden md:block">
          <p className="text-xs font-bold text-textColor leading-none">{user.name}</p>
          <p className="text-[10px] font-semibold text-textColor-muted capitalize mt-1 leading-none">
            {user.role}
          </p>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-textColor-muted transition-transform duration-200" style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2.5 w-56 rounded-xl border border-primary/10 bg-white p-1.5 shadow-premium z-50 origin-top-right outline-none"
          >
            <div className="px-3.5 py-2.5 border-b border-primary/5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-textColor-muted leading-none">
                Restaurant
              </p>
              <p className="text-sm font-extrabold text-textColor truncate mt-1 leading-none">
                {user.restaurantName}
              </p>
              <p className="text-[11px] text-textColor-muted truncate mt-1">{user.email}</p>
            </div>

            <div className="py-1">
              <button
                onClick={() => {
                  toast.info('Profile view is simulated. Active in Module 3.');
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-textColor hover:bg-primary/5 hover:text-primary rounded-lg transition-colors duration-150"
              >
                <UserIcon className="w-4 h-4 text-textColor-muted" />
                My Profile
              </button>
              <button
                onClick={() => {
                  toast.info('Settings panel is simulated.');
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-textColor hover:bg-primary/5 hover:text-primary rounded-lg transition-colors duration-150"
              >
                <Settings className="w-4 h-4 text-textColor-muted" />
                Settings
              </button>
            </div>

            <div className="border-t border-primary/5 pt-1 mt-1">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold text-danger hover:bg-danger/5 rounded-lg transition-colors duration-150"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
