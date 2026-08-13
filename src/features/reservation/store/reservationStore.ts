import { create } from 'zustand';
import { Reservation, WaitlistItem } from '../types/reservation';
import { useTableStore } from '../../table/store/tableStore';
import { toast } from 'sonner';

interface ReservationState {
  reservations: Reservation[];
  waitlist: WaitlistItem[];
  viewMode: 'timeline' | 'calendar' | 'list';
  selectedDate: string; // YYYY-MM-DD
  filters: {
    searchQuery: string;
    statusFilter: string;
    isVIPOnly: boolean;
  };
  
  // Setters
  setViewMode: (mode: 'timeline' | 'calendar' | 'list') => void;
  setSelectedDate: (date: string) => void;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: string) => void;
  setVIPOnly: (vip: boolean) => void;

  // Operations
  addReservation: (res: Omit<Reservation, 'id' | 'createdAt' | 'visitCount'>) => void;
  updateReservationStatus: (id: string, status: Reservation['status']) => void;
  addWaitlist: (item: Omit<WaitlistItem, 'id' | 'arrivalTime'>) => void;
  removeWaitlist: (id: string) => void;
  promoteWaitlistToSeated: (id: string, floorId: string, tableId: string) => void;
  cancelReservation: (id: string) => void;
}

// Helper to get today's date string YYYY-MM-DD in local time
const getTodayDateString = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Seed initial Tamil Nadu restaurant data
const DEFAULT_RESERVATIONS: Reservation[] = [
  {
    id: 'res-101',
    guestName: 'Hari Kumar',
    guestPhone: '9840123456',
    partySize: 4,
    date: getTodayDateString(),
    time: '19:30',
    floorId: 'floor-1',
    tableId: 't-2', // Table 2
    status: 'confirmed',
    isVIP: true,
    isBirthday: true,
    isAnniversary: false,
    specialRequests: 'Window Seating / Near entrance. Prefers Sri Annapoorna style coffee.',
    visitCount: 8,
    notes: 'Regular guest, Sri Annapoorna Coimbatore regular customer.',
    createdAt: new Date().toISOString()
  },
  {
    id: 'res-102',
    guestName: 'Ramesh Sundar',
    guestPhone: '9443212345',
    partySize: 2,
    date: getTodayDateString(),
    time: '17:00',
    floorId: 'floor-1',
    tableId: 't-1', // Table 1
    status: 'completed',
    isVIP: false,
    isBirthday: false,
    isAnniversary: false,
    specialRequests: 'Filter Coffee Meeting setup',
    visitCount: 3,
    notes: 'Likes quick services.',
    createdAt: new Date().toISOString()
  },
  {
    id: 'res-103',
    guestName: 'Lakshmi Family',
    guestPhone: '9940256871',
    partySize: 8,
    date: getTodayDateString(),
    time: '20:15',
    floorId: 'floor-1',
    tableId: 't-6', // Table 6
    status: 'seated',
    isVIP: false,
    isBirthday: false,
    isAnniversary: true,
    specialRequests: 'Family gathering. Spicy traditional food options.',
    visitCount: 12,
    notes: 'Prefers quiet corners.',
    createdAt: new Date().toISOString()
  },
  {
    id: 'res-104',
    guestName: 'Muthu Swamy',
    guestPhone: '8124098765',
    partySize: 6,
    date: getTodayDateString(),
    time: '18:30',
    floorId: 'floor-1',
    tableId: 't-4', // Table 4
    status: 'checked-in',
    isVIP: false,
    isBirthday: false,
    isAnniversary: false,
    specialRequests: 'Mini Meals quick lunch theme.',
    visitCount: 4,
    notes: 'No specific requests.',
    createdAt: new Date().toISOString()
  },
  {
    id: 'res-105',
    guestName: 'Ganesh Krishnan',
    guestPhone: '9003112233',
    partySize: 12,
    date: getTodayDateString(),
    time: '21:00',
    floorId: 'floor-2', // AC Hall / Banquet Area
    tableId: 't-201', // Table 201
    status: 'confirmed',
    isVIP: true,
    isBirthday: true,
    isAnniversary: false,
    specialRequests: 'Birthday celebration. Needs cake support.',
    visitCount: 22,
    notes: 'Corporate head. Treat as super VIP.',
    createdAt: new Date().toISOString()
  }
];

const DEFAULT_WAITLIST: WaitlistItem[] = [
  {
    id: 'wait-201',
    guestName: 'Karthik Raja',
    guestPhone: '9789054321',
    partySize: 4,
    arrivalTime: new Date(Date.now() - 15 * 60 * 1000).toISOString(), // 15 mins ago
    preferredFloorId: 'floor-1',
    specialRequests: 'Preferred Sri Annapoorna style seating',
    isVIP: false
  },
  {
    id: 'wait-202',
    guestName: 'Suresh Kumar',
    guestPhone: '9600123987',
    partySize: 2,
    arrivalTime: new Date(Date.now() - 8 * 60 * 1000).toISOString(), // 8 mins ago
    preferredFloorId: 'floor-1',
    specialRequests: 'Needs quick filter coffee service',
    isVIP: true
  }
];

const getLocalStorageData = <T>(key: string, fallback: T): T => {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
};

const saveLocalStorageData = <T>(key: string, data: T) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save to localStorage', err);
  }
};

export const useReservationStore = create<ReservationState>((set, get) => {
  // Load initial states from localStorage
  const savedReservations = getLocalStorageData<Reservation[]>('dineflow_reservations', DEFAULT_RESERVATIONS);
  const savedWaitlist = getLocalStorageData<WaitlistItem[]>('dineflow_waitlist', DEFAULT_WAITLIST);

  return {
    reservations: savedReservations,
    waitlist: savedWaitlist,
    viewMode: 'timeline',
    selectedDate: getTodayDateString(),
    filters: {
      searchQuery: '',
      statusFilter: 'All',
      isVIPOnly: false
    },

    setViewMode: (viewMode) => set({ viewMode }),
    setSelectedDate: (selectedDate) => set({ selectedDate }),
    setSearchQuery: (searchQuery) => set((state) => ({ filters: { ...state.filters, searchQuery } })),
    setStatusFilter: (statusFilter) => set((state) => ({ filters: { ...state.filters, statusFilter } })),
    setVIPOnly: (isVIPOnly) => set((state) => ({ filters: { ...state.filters, isVIPOnly } })),

    addReservation: (res) => {
      const newRes: Reservation = {
        ...res,
        id: `res-${Date.now()}`,
        visitCount: 1,
        createdAt: new Date().toISOString()
      };

      const updated = [...get().reservations, newRes];
      set({ reservations: updated });
      saveLocalStorageData('dineflow_reservations', updated);

      // If already seated, sync with Table Store
      if (res.status === 'seated' && res.tableId) {
        useTableStore.getState().startDineIn(
          res.floorId,
          res.tableId,
          res.guestName,
          res.guestPhone,
          'Hari'
        );
      } else if (res.status === 'confirmed' && res.tableId) {
        // Reserve it on the table map
        useTableStore.getState().reserveTable(
          res.floorId,
          res.tableId,
          res.guestName,
          res.guestPhone
        );
      }

      toast.success(`Reservation added successfully for ${res.guestName}!`);
    },

    updateReservationStatus: (id, status) => {
      const updated = get().reservations.map((res) => {
        if (res.id === id) {
          const prevStatus = res.status;
          
          // Trigger table actions based on status transitions
          if (status === 'seated' && res.tableId) {
            useTableStore.getState().startDineIn(
              res.floorId,
              res.tableId,
              res.guestName,
              res.guestPhone,
              'Hari'
            );
          } else if ((status === 'completed' || status === 'cancelled' || status === 'no-show') && res.tableId) {
            useTableStore.getState().markAvailable(res.floorId, res.tableId);
          } else if (status === 'confirmed' && res.tableId && prevStatus !== 'confirmed') {
            useTableStore.getState().reserveTable(
              res.floorId,
              res.tableId,
              res.guestName,
              res.guestPhone
            );
          }

          return { ...res, status };
        }
        return res;
      });

      set({ reservations: updated });
      saveLocalStorageData('dineflow_reservations', updated);
      toast.success(`Reservation status updated to: ${status.toUpperCase()}`);
    },

    addWaitlist: (item) => {
      const newItem: WaitlistItem = {
        ...item,
        id: `wait-${Date.now()}`,
        arrivalTime: new Date().toISOString()
      };

      const updated = [...get().waitlist, newItem];
      set({ waitlist: updated });
      saveLocalStorageData('dineflow_waitlist', updated);
      toast.success(`${item.guestName} added to the waitlist queue.`);
    },

    removeWaitlist: (id) => {
      const updated = get().waitlist.filter((item) => item.id !== id);
      set({ waitlist: updated });
      saveLocalStorageData('dineflow_waitlist', updated);
    },

    promoteWaitlistToSeated: (id, floorId, tableId) => {
      const item = get().waitlist.find((w) => w.id === id);
      if (!item) return;

      // Remove from waitlist
      const updatedWaitlist = get().waitlist.filter((w) => w.id !== id);
      set({ waitlist: updatedWaitlist });
      saveLocalStorageData('dineflow_waitlist', updatedWaitlist);

      // Create new Seated Reservation
      const newRes: Reservation = {
        id: `res-${Date.now()}`,
        guestName: item.guestName,
        guestPhone: item.guestPhone,
        partySize: item.partySize,
        date: getTodayDateString(),
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
        floorId,
        tableId,
        status: 'seated',
        isVIP: item.isVIP,
        isBirthday: false,
        isAnniversary: false,
        specialRequests: item.specialRequests,
        visitCount: 1,
        createdAt: new Date().toISOString()
      };

      const updatedRes = [...get().reservations, newRes];
      set({ reservations: updatedRes });
      saveLocalStorageData('dineflow_reservations', updatedRes);

      // Start dine-in on table
      useTableStore.getState().startDineIn(
        floorId,
        tableId,
        item.guestName,
        item.guestPhone,
        'Hari'
      );

      toast.success(`Promoted ${item.guestName} to seated table ${tableId}!`);
    },

    cancelReservation: (id) => {
      const updated = get().reservations.map((res) => {
        if (res.id === id) {
          if (res.tableId) {
            useTableStore.getState().markAvailable(res.floorId, res.tableId);
          }
          return { ...res, status: 'cancelled' as const };
        }
        return res;
      });

      set({ reservations: updated });
      saveLocalStorageData('dineflow_reservations', updated);
      toast.info('Reservation cancelled');
    }
  };
});
