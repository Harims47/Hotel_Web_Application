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
  markCleaning: (floorId: string, tableId: string) => void;
  markAvailable: (floorId: string, tableId: string) => void;
  transferTable: (floorId: string, sourceId: string, targetId: string) => void;
  mergeTables: (floorId: string, parentId: string, childId: string) => void;
  splitTable: (floorId: string, parentId: string) => void;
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

    markCleaning: (floorId, tableId) => {
      const updateTable = useRestaurantStore.getState().updateTable;
      updateTable(floorId, tableId, {
        status: 'cleaning',
        currentGuestName: undefined,
        currentGuestPhone: undefined,
        elapsedSeconds: undefined,
        seatingStartTime: undefined
      });
      toast.info(`Table ID: ${tableId} marked under cleaning`);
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

    transferTable: (floorId, sourceId, targetId) => {
      const tables = useRestaurantStore.getState().tables;
      const floorTables = tables[floorId] || [];
      const srcTable = floorTables.find((t) => t.id === sourceId);
      const tgtTable = floorTables.find((t) => t.id === targetId);

      if (!srcTable || !tgtTable) {
        toast.error('Source or target table config not found');
        return;
      }

      const updateTable = useRestaurantStore.getState().updateTable;

      // Transfer credentials to target
      updateTable(floorId, targetId, {
        status: 'occupied',
        currentGuestName: srcTable.currentGuestName,
        currentGuestPhone: srcTable.currentGuestPhone,
        captain: srcTable.captain,
        elapsedSeconds: srcTable.elapsedSeconds,
        seatingStartTime: srcTable.seatingStartTime,
        mergedChildrenIds: srcTable.mergedChildrenIds
      });

      // Clear source
      updateTable(floorId, sourceId, {
        status: 'cleaning',
        currentGuestName: undefined,
        currentGuestPhone: undefined,
        captain: undefined,
        elapsedSeconds: undefined,
        seatingStartTime: undefined,
        mergedWithId: undefined,
        mergedChildrenIds: undefined
      });

      toast.success(`Transferred customers from Table ${srcTable.number} to Table ${tgtTable.number}`);
    },

    mergeTables: (floorId, parentId, childId) => {
      const tables = useRestaurantStore.getState().tables;
      const floorTables = tables[floorId] || [];
      const parent = floorTables.find((t) => t.id === parentId);
      const child = floorTables.find((t) => t.id === childId);

      if (!parent || !child) {
        toast.error('Merge tables configs not found');
        return;
      }

      const updateTable = useRestaurantStore.getState().updateTable;

      const nextMergedChildren = [...(parent.mergedChildrenIds || []), childId];
      const originalCapacity = parent.originalCapacity || parent.capacity;
      const totalCapacity = parent.capacity + child.capacity;

      // Update parent table
      updateTable(floorId, parentId, {
        capacity: totalCapacity,
        originalCapacity,
        mergedChildrenIds: nextMergedChildren,
        status: parent.status === 'available' ? 'occupied' : parent.status
      });

      // Update child table to link to parent and set status to inactive
      updateTable(floorId, childId, {
        mergedWithId: parentId,
        status: 'inactive'
      });

      toast.success(`Merged Table ${child.number} into Table ${parent.number}`);
    },

    splitTable: (floorId, parentId) => {
      const tables = useRestaurantStore.getState().tables;
      const floorTables = tables[floorId] || [];
      const parent = floorTables.find((t) => t.id === parentId);

      if (!parent) {
        toast.error('Parent table not found');
        return;
      }

      const updateTable = useRestaurantStore.getState().updateTable;
      const childIds = parent.mergedChildrenIds || [];

      // Restore child tables
      childIds.forEach((childId) => {
        updateTable(floorId, childId, {
          mergedWithId: undefined,
          status: 'available'
        });
      });

      // Restore parent table
      updateTable(floorId, parentId, {
        capacity: parent.originalCapacity || parent.capacity,
        originalCapacity: undefined,
        mergedChildrenIds: undefined
      });

      toast.success(`Split merged Table ${parent.number} back to individual configs`);
    },

    tickElapsedTimers: () => {
      const store = useRestaurantStore.getState();
      const tables = store.tables;
      const updateTable = store.updateTable;

      Object.entries(tables).forEach(([floorId, floorTables]) => {
        floorTables.forEach((t) => {
          if (t.status === 'occupied' && t.elapsedSeconds !== undefined) {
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
