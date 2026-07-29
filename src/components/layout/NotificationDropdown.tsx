import React, { useState, useRef, useEffect } from 'react';
import { Bell, CheckCheck, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  isRead: boolean;
  type: 'order' | 'system' | 'table';
}

export const NotificationDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'nt-1',
      title: 'New Zomato Order #1294',
      description: '2x Ghee Roast Dosa, 1x Filter Coffee',
      time: '2 mins ago',
      isRead: false,
      type: 'order',
    },
    {
      id: 'nt-2',
      title: 'Table 5 Bill Request',
      description: 'Subtotal ₹320.00. Payment method: UPI.',
      time: '5 mins ago',
      isRead: false,
      type: 'table',
    },
    {
      id: 'nt-3',
      title: 'Kitchen Stock Alert',
      description: 'Paneer is running low (under 10 packets).',
      time: '1 hour ago',
      isRead: true,
      type: 'system',
    },
  ]);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    toast.success('All notifications marked as read.');
  };

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleOpen}
        className="relative flex items-center justify-center w-9 h-9 rounded-xl hover:bg-primary/5 text-textColor-muted hover:text-primary transition-all duration-200 outline-none select-none"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-extrabold text-white ring-2 ring-white animate-bounce">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2.5 w-80 md:w-96 rounded-xl border border-primary/10 bg-white p-1.5 shadow-premium z-50 origin-top-right outline-none"
          >
            <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-primary/5">
              <span className="text-xs font-bold text-textColor">Operational Alerts</span>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary hover:text-primary-dark outline-none transition-colors"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  Mark Read
                </button>
              )}
            </div>

            <div className="max-h-72 overflow-y-auto py-1">
              {notifications.length === 0 ? (
                <div className="py-8 text-center text-xs font-semibold text-textColor-muted">
                  No alerts at this moment.
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`px-3.5 py-3 hover:bg-primary/5 transition-colors duration-150 border-b border-primary/5 last:border-0 relative rounded-lg flex flex-col gap-1 ${
                      !notification.isRead ? 'bg-primary-50/50' : ''
                    }`}
                  >
                    {!notification.isRead && (
                      <span className="absolute top-4 right-3.5 h-2 w-2 rounded-full bg-primary" />
                    )}
                    <p className="text-xs font-extrabold text-textColor pr-4">
                      {notification.title}
                    </p>
                    <p className="text-xs text-textColor-muted leading-relaxed pr-2">
                      {notification.description}
                    </p>
                    <div className="flex items-center gap-1 text-[9px] font-bold text-textColor-light mt-1">
                      <Clock className="w-3 h-3 text-textColor-light/60" />
                      <span>{notification.time}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
