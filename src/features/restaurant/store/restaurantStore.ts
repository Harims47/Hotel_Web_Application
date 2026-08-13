import { create } from 'zustand';
import { localStorageService } from '../../../services/mock/localStorage';
import {
  RestaurantProfile,
  BranchConfig,
  FloorConfig,
  TableConfig,
  KitchenConfig,
  PrinterConfig,
  TaxConfig,
  WeekdayHours,
  HolidayEvent,
} from '../types/setup';

interface RestaurantState {
  profile: RestaurantProfile;
  branches: BranchConfig[];
  activeBranchCode: string;
  floors: FloorConfig[];
  tables: { [floorId: string]: TableConfig[] };
  kitchens: KitchenConfig[];
  printers: PrinterConfig[];
  taxConfig: TaxConfig;
  weeklyHours: WeekdayHours[];
  holidays: HolidayEvent[];
  
  // Actions
  updateProfile: (profile: Partial<RestaurantProfile>) => void;
  setActiveBranch: (branchCode: string) => void;
  
  // Branch Actions
  addBranch: (branch: BranchConfig) => void;
  updateBranch: (branchCode: string, branch: Partial<BranchConfig>) => void;
  deleteBranch: (branchCode: string) => void;
  
  // Floor Actions
  addFloor: (floor: FloorConfig) => void;
  updateFloor: (floorId: string, name: string) => void;
  deleteFloor: (floorId: string) => void;
  
  // Table Actions
  addTable: (floorId: string, table: TableConfig) => void;
  updateTable: (floorId: string, tableId: string, table: Partial<TableConfig>) => void;
  deleteTable: (floorId: string, tableId: string) => void;
  updateTablesList: (floorId: string, tables: TableConfig[]) => void;
  
  // Kitchen Actions
  addKitchen: (kitchen: KitchenConfig) => void;
  updateKitchen: (kitchenId: string, kitchen: Partial<KitchenConfig>) => void;
  deleteKitchen: (kitchenId: string) => void;
  
  // Printer Actions
  addPrinter: (printer: PrinterConfig) => void;
  updatePrinter: (printerId: string, printer: Partial<PrinterConfig>) => void;
  deletePrinter: (printerId: string) => void;
  
  // Tax Actions
  updateTaxConfig: (config: Partial<TaxConfig>) => void;
  
  // Business Hours
  updateWeekdayHours: (hours: WeekdayHours[]) => void;
  
  // Holiday Actions
  addHoliday: (holiday: HolidayEvent) => void;
  updateHoliday: (holidayId: string, holiday: Partial<HolidayEvent>) => void;
  deleteHoliday: (holidayId: string) => void;
}

const DEFAULT_PROFILE: RestaurantProfile = {
  name: 'Sri Annapoorna',
  businessType: 'Fine Dining / Casual South Indian',
  gstNumber: '33AAAAA1111A1Z1',
  fssaiNumber: '12421003000456',
  phone: '+91 422 2231456',
  email: 'hello@annapoorna.in',
  website: 'https://www.annapoorna.in',
  address: '47, East Arokiasamy Road, R.S. Puram',
  city: 'Coimbatore',
  state: 'Tamil Nadu',
  postalCode: '641002',
  country: 'India',
  description: 'Coimbatore\'s legendary vegetarian dining experience, serving traditional South Indian cuisine since 1968.',
};

const DEFAULT_BRANCHES: BranchConfig[] = [
  {
    code: 'CBE_GP',
    name: 'Coimbatore - Gandhipuram',
    manager: 'Hari Kuppusamy',
    phone: '+91 98422 12345',
    address: '120, Cross Cut Road, Gandhipuram, Coimbatore - 641012',
    status: 'active',
    operatingHours: '06:00 AM - 11:00 PM',
    weather: { temp: 31, condition: 'Sunny', icon: '☀️', footfallImpact: 'Optimal footfall conditions' },
  },
  {
    code: 'CHN_TN',
    name: 'Chennai - T. Nagar',
    manager: 'Ranganathan S.',
    phone: '+91 98400 98765',
    address: '22, Pondy Bazaar, T. Nagar, Chennai - 600017',
    status: 'active',
    operatingHours: '07:00 AM - 11:00 PM',
    weather: { temp: 34, condition: 'Humid/Cloudy', icon: '☁️', footfallImpact: 'Slightly slow footfall expected' },
  },
  {
    code: 'MDU_KK',
    name: 'Madurai - K.K. Nagar',
    manager: 'Muthvel Pandian',
    phone: '+91 98650 11223',
    address: '8, East Sannadhi Street, K.K. Nagar, Madurai - 625020',
    status: 'active',
    operatingHours: '06:00 AM - 11:30 PM',
    weather: { temp: 36, condition: 'Hot', icon: '☀️', footfallImpact: 'High dine-in during evening' },
  },
];

const DEFAULT_FLOORS: FloorConfig[] = [
  { id: 'floor-1', name: 'Ground Floor' },
  { id: 'floor-2', name: 'AC Hall' },
  { id: 'floor-3', name: 'Family Dining' },
  { id: 'floor-4', name: 'Outdoor Garden' },
];

const DEFAULT_TABLES: { [floorId: string]: TableConfig[] } = {
  'floor-1': [
    { id: 't1-1', number: 'Table 1', capacity: 2, shape: 'round', status: 'available', x: 80, y: 80 },
    { 
      id: 't1-2', 
      number: 'Table 2', 
      capacity: 4, 
      shape: 'rectangle', 
      status: 'occupied', 
      x: 240, 
      y: 80,
      currentGuestName: 'Karthik Raja',
      currentGuestPhone: '9845012345',
      captain: 'Hari',
      elapsedSeconds: 1920,
      seatingStartTime: new Date(Date.now() - 1920000).toISOString()
    },
    { 
      id: 't1-3', 
      number: 'Table 3', 
      capacity: 4, 
      shape: 'square', 
      status: 'reserved', 
      x: 400, 
      y: 80,
      currentGuestName: 'Anitha S.',
      currentGuestPhone: '9876543210'
    },
    { id: 't1-4', number: 'Table 4', capacity: 6, shape: 'large-family', status: 'available', x: 80, y: 220 },
    { id: 't1-5', number: 'Table 5', capacity: 2, shape: 'bar-counter', status: 'available', x: 280, y: 220 },
    { id: 't1-6', number: 'Table 6', capacity: 8, shape: 'private-cabin', status: 'available', x: 440, y: 220 },
  ],
  'floor-2': [
    { id: 't2-1', number: 'AC-1', capacity: 4, shape: 'rectangle', status: 'available', x: 100, y: 100 },
    { 
      id: 't2-2', 
      number: 'AC-2', 
      capacity: 4, 
      shape: 'rectangle', 
      status: 'occupied', 
      x: 280, 
      y: 100,
      currentGuestName: 'Sanjay Dutt',
      currentGuestPhone: '9001122334',
      captain: 'Kumar',
      elapsedSeconds: 4500,
      seatingStartTime: new Date(Date.now() - 4500000).toISOString()
    },
    { id: 't2-3', number: 'AC-3', capacity: 6, shape: 'round', status: 'available', x: 460, y: 100 },
  ],
  'floor-3': [
    { id: 't3-1', number: 'Family-1', capacity: 10, shape: 'large-family', status: 'available', x: 120, y: 120 },
    { id: 't3-2', number: 'Family-2', capacity: 4, shape: 'square', status: 'available', x: 300, y: 120 },
  ],
  'floor-4': [
    { id: 't4-1', number: 'Garden-1', capacity: 4, shape: 'round', status: 'available', x: 80, y: 80 },
    { id: 't4-2', number: 'Garden-2', capacity: 2, shape: 'round', status: 'available', x: 260, y: 80 },
  ],
};

const DEFAULT_KITCHENS: KitchenConfig[] = [
  { id: 'kit-1', name: 'Main Kitchen', printerId: 'pr-1' },
  { id: 'kit-2', name: 'South Indian Dosa Counter', printerId: 'pr-2' },
  { id: 'kit-3', name: 'Beverage & Coffee Bar', printerId: 'pr-3' },
  { id: 'kit-4', name: 'Bakery & Sweets Section', printerId: 'pr-1' },
];

const DEFAULT_PRINTERS: PrinterConfig[] = [
  { id: 'pr-1', name: 'Billing Printer (Receipt Master)', type: 'billing' },
  { id: 'pr-2', name: 'KOT Printer 1 (Dosa Counter)', type: 'kitchen' },
  { id: 'pr-3', name: 'Beverage Slip Printer', type: 'bar' },
];

const DEFAULT_TAX: TaxConfig = {
  cgst: 2.5,
  sgst: 2.5,
  igst: 5.0,
  serviceTax: 0.0,
  enableServiceCharge: true,
  serviceChargePercent: 5.0,
};

const DEFAULT_HOURS: WeekdayHours[] = [
  { day: 'Monday', openTime: '06:00', closeTime: '23:00', closed: false },
  { day: 'Tuesday', openTime: '06:00', closeTime: '23:00', closed: false },
  { day: 'Wednesday', openTime: '06:00', closeTime: '23:00', closed: false },
  { day: 'Thursday', openTime: '06:00', closeTime: '23:00', closed: false },
  { day: 'Friday', openTime: '06:00', closeTime: '23:30', closed: false },
  { day: 'Saturday', openTime: '06:00', closeTime: '23:30', closed: false },
  { day: 'Sunday', openTime: '06:00', closeTime: '23:00', closed: false },
];

const DEFAULT_HOLIDAYS: HolidayEvent[] = [
  { id: 'hol-1', date: '2026-01-14', name: 'Pongal Harvest Festival', type: 'festival' },
  { id: 'hol-2', date: '2026-04-14', name: 'Tamil New Year', type: 'festival' },
  { id: 'hol-3', date: '2026-10-19', name: 'Ayudha Pooja', type: 'festival' },
  { id: 'hol-4', date: '2026-11-08', name: 'Diwali Festival Special Day', type: 'festival' },
  { id: 'hol-5', date: '2026-09-04', name: 'Annual Maintenance Block', type: 'maintenance' },
  { id: 'hol-6', date: '2026-10-02', name: 'Gandhi Jayanti Weekly Off', type: 'weekly_off' },
];

const CONFIG_KEY = 'dineflow_restaurant_config';

const getInitialConfig = () => {
  const saved = localStorage.getItem(CONFIG_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Error parsing restaurant config, using defaults', e);
    }
  }
  return {
    profile: DEFAULT_PROFILE,
    branches: DEFAULT_BRANCHES,
    activeBranchCode: 'CBE_GP',
    floors: DEFAULT_FLOORS,
    tables: DEFAULT_TABLES,
    kitchens: DEFAULT_KITCHENS,
    printers: DEFAULT_PRINTERS,
    taxConfig: DEFAULT_TAX,
    weeklyHours: DEFAULT_HOURS,
    holidays: DEFAULT_HOLIDAYS,
  };
};

export const useRestaurantStore = create<RestaurantState>((set, get) => {
  const initialState = getInitialConfig();
  
  const saveState = (updated: Partial<RestaurantState>) => {
    const current = get();
    const payload = {
      profile: updated.profile || current.profile,
      branches: updated.branches || current.branches,
      activeBranchCode: updated.activeBranchCode || current.activeBranchCode,
      floors: updated.floors || current.floors,
      tables: updated.tables || current.tables,
      kitchens: updated.kitchens || current.kitchens,
      printers: updated.printers || current.printers,
      taxConfig: updated.taxConfig || current.taxConfig,
      weeklyHours: updated.weeklyHours || current.weeklyHours,
      holidays: updated.holidays || current.holidays,
    };
    localStorage.setItem(CONFIG_KEY, JSON.stringify(payload));
    
    // Also synchronize dynamic branch updates in our legacy dashboard service to maintain backward compatibility
    const activeBranchConfig = payload.branches.find(b => b.code === payload.activeBranchCode) || payload.branches[0];
    const rawDashboard = localStorage.getItem('dineflow_dashboard_mock_db');
    if (rawDashboard && activeBranchConfig) {
      try {
        const parsed = JSON.parse(rawDashboard);
        parsed.activeBranch = activeBranchConfig.name;
        localStorage.setItem('dineflow_dashboard_mock_db', JSON.stringify(parsed));
      } catch (e) {}
    }
  };

  return {
    ...initialState,

    updateProfile: (profile) => {
      set((state) => {
        const nextProfile = { ...state.profile, ...profile };
        const next = { ...state, profile: nextProfile };
        saveState(next);
        return { profile: nextProfile };
      });
    },

    setActiveBranch: (branchCode) => {
      set((state) => {
        const next = { ...state, activeBranchCode: branchCode };
        saveState(next);
        return { activeBranchCode: branchCode };
      });
    },

    addBranch: (branch) => {
      set((state) => {
        const nextBranches = [...state.branches, branch];
        const next = { ...state, branches: nextBranches };
        saveState(next);
        return { branches: nextBranches };
      });
    },

    updateBranch: (branchCode, branch) => {
      set((state) => {
        const nextBranches = state.branches.map((b) =>
          b.code === branchCode ? { ...b, ...branch } : b
        );
        const next = { ...state, branches: nextBranches };
        saveState(next);
        return { branches: nextBranches };
      });
    },

    deleteBranch: (branchCode) => {
      set((state) => {
        const nextBranches = state.branches.filter((b) => b.code !== branchCode);
        const next = { ...state, branches: nextBranches };
        saveState(next);
        return { branches: nextBranches };
      });
    },

    addFloor: (floor) => {
      set((state) => {
        const nextFloors = [...state.floors, floor];
        const nextTables = { ...state.tables, [floor.id]: [] };
        const next = { ...state, floors: nextFloors, tables: nextTables };
        saveState(next);
        return { floors: nextFloors, tables: nextTables };
      });
    },

    updateFloor: (floorId, name) => {
      set((state) => {
        const nextFloors = state.floors.map((f) =>
          f.id === floorId ? { ...f, name } : f
        );
        const next = { ...state, floors: nextFloors };
        saveState(next);
        return { floors: nextFloors };
      });
    },

    deleteFloor: (floorId) => {
      set((state) => {
        const nextFloors = state.floors.filter((f) => f.id !== floorId);
        const nextTables = { ...state.tables };
        delete nextTables[floorId];
        const next = { ...state, floors: nextFloors, tables: nextTables };
        saveState(next);
        return { floors: nextFloors, tables: nextTables };
      });
    },

    addTable: (floorId, table) => {
      set((state) => {
        const currentList = state.tables[floorId] || [];
        const nextTables = { ...state.tables, [floorId]: [...currentList, table] };
        const next = { ...state, tables: nextTables };
        saveState(next);
        return { tables: nextTables };
      });
    },

    updateTable: (floorId, tableId, table) => {
      set((state) => {
        const currentList = state.tables[floorId] || [];
        const updatedList = currentList.map((t) =>
          t.id === tableId ? { ...t, ...table } : t
        );
        const nextTables = { ...state.tables, [floorId]: updatedList };
        const next = { ...state, tables: nextTables };
        saveState(next);
        return { tables: nextTables };
      });
    },

    deleteTable: (floorId, tableId) => {
      set((state) => {
        const currentList = state.tables[floorId] || [];
        const updatedList = currentList.filter((t) => t.id !== tableId);
        const nextTables = { ...state.tables, [floorId]: updatedList };
        const next = { ...state, tables: nextTables };
        saveState(next);
        return { tables: nextTables };
      });
    },

    updateTablesList: (floorId, tablesList) => {
      set((state) => {
        const nextTables = { ...state.tables, [floorId]: tablesList };
        const next = { ...state, tables: nextTables };
        saveState(next);
        return { tables: nextTables };
      });
    },

    addKitchen: (kitchen) => {
      set((state) => {
        const nextKitchens = [...state.kitchens, kitchen];
        const next = { ...state, kitchens: nextKitchens };
        saveState(next);
        return { kitchens: nextKitchens };
      });
    },

    updateKitchen: (kitchenId, kitchen) => {
      set((state) => {
        const nextKitchens = state.kitchens.map((k) =>
          k.id === kitchenId ? { ...k, ...kitchen } : k
        );
        const next = { ...state, kitchens: nextKitchens };
        saveState(next);
        return { kitchens: nextKitchens };
      });
    },

    deleteKitchen: (kitchenId) => {
      set((state) => {
        const nextKitchens = state.kitchens.filter((k) => k.id !== kitchenId);
        const next = { ...state, kitchens: nextKitchens };
        saveState(next);
        return { kitchens: nextKitchens };
      });
    },

    addPrinter: (printer) => {
      set((state) => {
        const nextPrinters = [...state.printers, printer];
        const next = { ...state, printers: nextPrinters };
        saveState(next);
        return { printers: nextPrinters };
      });
    },

    updatePrinter: (printerId, printer) => {
      set((state) => {
        const nextPrinters = state.printers.map((p) =>
          p.id === printerId ? { ...p, ...printer } : p
        );
        const next = { ...state, printers: nextPrinters };
        saveState(next);
        return { printers: nextPrinters };
      });
    },

    deletePrinter: (printerId) => {
      set((state) => {
        const nextPrinters = state.printers.filter((p) => p.id !== printerId);
        const next = { ...state, printers: nextPrinters };
        saveState(next);
        return { printers: nextPrinters };
      });
    },

    updateTaxConfig: (tax) => {
      set((state) => {
        const nextTax = { ...state.taxConfig, ...tax };
        const next = { ...state, taxConfig: nextTax };
        saveState(next);
        return { taxConfig: nextTax };
      });
    },

    updateWeekdayHours: (hours) => {
      set((state) => {
        const next = { ...state, weeklyHours: hours };
        saveState(next);
        return { weeklyHours: hours };
      });
    },

    addHoliday: (holiday) => {
      set((state) => {
        const nextHolidays = [...state.holidays, holiday];
        const next = { ...state, holidays: nextHolidays };
        saveState(next);
        return { holidays: nextHolidays };
      });
    },

    updateHoliday: (holidayId, holiday) => {
      set((state) => {
        const nextHolidays = state.holidays.map((h) =>
          h.id === holidayId ? { ...h, ...holiday } : h
        );
        const next = { ...state, holidays: nextHolidays };
        saveState(next);
        return { holidays: nextHolidays };
      });
    },

    deleteHoliday: (holidayId) => {
      set((state) => {
        const nextHolidays = state.holidays.filter((h) => h.id !== holidayId);
        const next = { ...state, holidays: nextHolidays };
        saveState(next);
        return { holidays: nextHolidays };
      });
    },
  };
});
