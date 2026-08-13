import { create } from 'zustand';
import { KitchenTicket, KitchenTicketStatus, PriorityLevel, KitchenStation, TimelineEvent, ChefPerformance } from '../types/kitchen';
import { localStorageService } from '../../../services/mock/localStorage';

interface KitchenState {
  tickets: KitchenTicket[];
  timelineEvents: TimelineEvent[];
  dutyChef: string;
  activeStation: string;
  activePriority: string;
  activeOrderType: string;
  isDarkTheme: boolean;

  // Actions
  loadTicketsFromPOS: () => void;
  incrementElapsedSeconds: () => void;
  updateTicketStatus: (id: string, status: KitchenTicketStatus) => void;
  updateTicketPriority: (id: string, priority: PriorityLevel) => void;
  assignItemStation: (id: string, itemIndex: number, station: KitchenStation) => void;
  setDutyChef: (chef: string) => void;
  setStationFilter: (station: string) => void;
  setPriorityFilter: (priority: string) => void;
  setOrderTypeFilter: (type: string) => void;
  setThemeToggle: (isDark: boolean) => void;
  clearCompletedTickets: () => void;

  // Analytics
  getChefPerformances: () => ChefPerformance[];
}

const KITCHEN_DB_KEY = 'dineflow_kitchen_orders';
const TIMELINE_DB_KEY = 'dineflow_kitchen_timeline';
const THEME_DB_KEY = 'dineflow_kitchen_theme';
const CHEF_DB_KEY = 'dineflow_kitchen_duty_chef';

// Helper to resolve items categories to KDS stations
const mapCategoryToStation = (catName: string): KitchenStation => {
  const cat = catName.toLowerCase();
  if (cat.includes('beverage') || cat.includes('coffee') || cat.includes('tea')) return 'beverages';
  if (cat.includes('dessert') || cat.includes('kesari') || cat.includes('payasam')) return 'desserts';
  if (cat.includes('dinner') || cat.includes('parotta') || cat.includes('roti')) return 'tandoor';
  return 'main-kitchen'; // default Breakfast/Meals
};

export const useKitchenStore = create<KitchenState>((set, get) => {
  const initialTheme = localStorageService.get<boolean>(THEME_DB_KEY, true); // Dark Mode First
  const initialChef = localStorageService.get<string>(CHEF_DB_KEY, 'Chef Saravana');
  const initialTimeline = localStorageService.get<TimelineEvent[]>(TIMELINE_DB_KEY, [
    { id: 'ev-1', ticketId: 'seed-1', orderNumber: '1024', time: '07:40 PM', message: 'KOT #1024 Received from Captain Hari', type: 'received' },
    { id: 'ev-2', ticketId: 'seed-1', orderNumber: '1024', time: '07:42 PM', message: 'KOT #1024 started preparing by Chef Saravana', type: 'preparing' },
    { id: 'ev-3', ticketId: 'seed-2', orderNumber: '1025', time: '07:45 PM', message: 'KOT #1025 Received from Captain Kumar', type: 'received' },
  ]);

  return {
    tickets: [],
    timelineEvents: initialTimeline,
    dutyChef: initialChef,
    activeStation: 'All',
    activePriority: 'All',
    activeOrderType: 'All',
    isDarkTheme: initialTheme,

    loadTicketsFromPOS: () => {
      const existingTickets = localStorageService.get<KitchenTicket[]>(KITCHEN_DB_KEY, []);
      set({ tickets: existingTickets });
    },

    incrementElapsedSeconds: () => {
      set((state) => {
        const next = state.tickets.map((t) => {
          if (t.status === 'pending' || t.status === 'preparing') {
            return { ...t, elapsedSeconds: t.elapsedSeconds + 1 };
          }
          return t;
        });
        // We do not write to localStorage every second to avoid performance lags, memory updates are fine!
        return { tickets: next };
      });
    },

    updateTicketStatus: (id, status) => {
      set((state) => {
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const target = state.tickets.find((t) => t.id === id);
        if (!target) return {};

        const nextTickets = state.tickets.map((t) => {
          if (t.id === id) {
            return { ...t, status };
          }
          return t;
        });

        // Sync back to POS orders
        const posOrders = localStorageService.get<any[]>('dineflow_recent_orders', []);
        const nextPosOrders = posOrders.map((o) => {
          if (o.id === id) {
            return { ...o, status: status === 'completed' ? 'completed' : 'kot_placed' };
          }
          return o;
        });
        localStorageService.set('dineflow_recent_orders', nextPosOrders);

        // Add timeline log
        let msg = '';
        if (status === 'preparing') msg = `KOT #${target.orderNumber} preparation started by ${state.dutyChef}`;
        else if (status === 'ready') msg = `KOT #${target.orderNumber} marked READY for service`;
        else if (status === 'completed') msg = `KOT #${target.orderNumber} completed and served`;
        else if (status === 'cancelled') msg = `KOT #${target.orderNumber} cancelled by kitchen`;

        const nextTimeline = [
          {
            id: `ev-${Date.now()}`,
            ticketId: id,
            orderNumber: target.orderNumber,
            time: timeStr,
            message: msg,
            type: status === 'preparing' ? 'preparing' : status === 'ready' ? 'ready' : status === 'completed' ? 'completed' : 'cancelled'
          } as TimelineEvent,
          ...state.timelineEvents
        ];

        localStorageService.set(KITCHEN_DB_KEY, nextTickets);
        localStorageService.set(TIMELINE_DB_KEY, nextTimeline);

        return { tickets: nextTickets, timelineEvents: nextTimeline };
      });
    },

    updateTicketPriority: (id, priority) => {
      set((state) => {
        const next = state.tickets.map((t) => (t.id === id ? { ...t, priority } : t));
        localStorageService.set(KITCHEN_DB_KEY, next);
        return { tickets: next };
      });
    },

    assignItemStation: (id, itemIndex, station) => {
      set((state) => {
        const next = state.tickets.map((t) => {
          if (t.id === id) {
            const nextItems = [...t.items];
            nextItems[itemIndex] = { ...nextItems[itemIndex], station };
            return { ...t, items: nextItems };
          }
          return t;
        });
        localStorageService.set(KITCHEN_DB_KEY, next);
        return { tickets: next };
      });
    },

    setDutyChef: (dutyChef) => {
      localStorageService.set(CHEF_DB_KEY, dutyChef);
      set({ dutyChef });
    },

    setStationFilter: (activeStation) => set({ activeStation }),
    setPriorityFilter: (activePriority) => set({ activePriority }),
    setOrderTypeFilter: (activeOrderType) => set({ activeOrderType }),

    setThemeToggle: (isDarkTheme) => {
      localStorageService.set(THEME_DB_KEY, isDarkTheme);
      set({ isDarkTheme });
    },

    clearCompletedTickets: () => {
      set((state) => {
        // Keeps only pending, preparing, ready tickets, archives completed and cancelled
        const next = state.tickets.filter((t) => t.status !== 'completed' && t.status !== 'cancelled');
        localStorageService.set(KITCHEN_DB_KEY, next);
        return { tickets: next };
      });
    },

    // Chef Performance Widget mock metrics
    getChefPerformances: () => [
      { name: 'Chef Saravana', completedOrders: 42, averagePrepMinutes: 8, onTimePercent: 96, rating: 5, avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=80&h=80&q=80' },
      { name: 'Chef Kumar', completedOrders: 36, averagePrepMinutes: 11, onTimePercent: 88, rating: 4, avatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=80&h=80&q=80' },
      { name: 'Chef Meera', completedOrders: 28, averagePrepMinutes: 9, onTimePercent: 92, rating: 5, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&h=80&q=80' }
    ]
  };
});
