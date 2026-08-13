import { create } from 'zustand';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { TableConfig } from '../../restaurant/types/setup';
import { toast } from 'sonner';

interface TableState {
  activeFloorId: string;
  activeView: 'floor' | 'grid' | 'analytics';
  searchQuery: string;
  selectedStatusFilter: string;
  selectedTypeFilter: string;

  // Setters
  setFloor: (floorId: string) => void;
  setView: (view: 'floor' | 'grid' | 'analytics') => void;
  setSearch: (query: string) => void;
  setStatusFilter: (status: string) => void;
  setTypeFilter: (type: string) => void;

  // Advanced Table Operations
  startDineIn: (floorId: string, tableId: string, guestName: string, guestPhone: string, captain: string) => void;
  reserveTable: (floorId: string, tableId: string, guestName: string, guestPhone: string) => void;
  markAvailable: (floorId: string, tableId: string) => void;
  markBillRequested: (floorId: string, tableId: string) => void;
  tickElapsedTimers: () => void;
  
  // Analytics
  getSeatingHistory: (tableId: string) => any[];
}

export const useTableStore = create<TableState>((set, get) => {
  return {
    activeFloorId: 'floor-1',
    activeView: 'floor',
    searchQuery: '',
    selectedStatusFilter: 'All',
    selectedTypeFilter: 'All',

    setFloor: (activeFloorId) => set({ activeFloorId }),
    setView: (activeView) => set({ activeView }),
    setSearch: (searchQuery) => set({ searchQuery }),
    setStatusFilter: (selectedStatusFilter) => set({ selectedStatusFilter }),
    setTypeFilter: (selectedTypeFilter) => set({ selectedTypeFilter }),

    startDineIn: (floorId, tableId, guestName, guestPhone, captain) => {
      const updateTable = useRestaurantStore.getState().updateTable;
      updateTable(floorId, tableId, {
        status: 'occupied',
        currentGuestName: guestName || 'Walk-in Guest',
        currentGuestPhone: guestPhone || 'N/A',
        captain: captain || 'Hari',
        elapsedSeconds: 0,
        seatingStartTime: new Date().toISOString()
      });
      toast.success(`Dine-in started at Table ID: ${tableId}`);
    },

    reserveTable: (floorId, tableId, guestName, guestPhone) => {
      const updateTable = useRestaurantStore.getState().updateTable;
      updateTable(floorId, tableId, {
        status: 'reserved',
        currentGuestName: guestName,
        currentGuestPhone: guestPhone,
        seatingStartTime: new Date().toISOString()
      });
      toast.success(`Table ID: ${tableId} is now reserved for ${guestName}`);
    },

    markAvailable: (floorId, tableId) => {
      const updateTable = useRestaurantStore.getState().updateTable;
      updateTable(floorId, tableId, {
        status: 'available',
        currentGuestName: undefined,
        currentGuestPhone: undefined,
        captain: undefined,
        elapsedSeconds: undefined,
        seatingStartTime: undefined,
        mergedWithId: undefined,
        mergedChildrenIds: undefined
      });
      toast.success(`Table ID: ${tableId} is now available`);
    },

    markBillRequested: (floorId, tableId) => {
      const updateTable = useRestaurantStore.getState().updateTable;
      updateTable(floorId, tableId, {
        status: 'bill-requested'
      });
      toast.info(`Bill requested for Table ID: ${tableId}`);
    },

    tickElapsedTimers: () => {
      const store = useRestaurantStore.getState();
      const tables = store.tables;
      const updateTable = store.updateTable;

      Object.entries(tables).forEach(([floorId, floorTables]) => {
        floorTables.forEach((t) => {
          if ((t.status === 'occupied' || t.status === 'bill-requested') && t.elapsedSeconds !== undefined) {
            updateTable(floorId, t.id, {
              elapsedSeconds: t.elapsedSeconds + 1
            });
          }
        });
      });
    },

    getSeatingHistory: (tableId) => [
      { id: 'h-1', date: 'Today, 06:15 PM', guest: 'Hari Kuppusamy', bill: '₹620', status: 'completed' },
      { id: 'h-2', date: 'Today, 05:00 PM', guest: 'Adithya V.', bill: '₹340', status: 'completed' },
      { id: 'h-3', date: 'Yesterday, 08:30 PM', guest: 'Kavitha R.', bill: '₹1,240', status: 'completed' },
      { id: 'h-4', date: 'Yesterday, 07:15 PM', guest: 'Manoj Kumar', bill: '₹450', status: 'completed' }
    ]
  };
});
