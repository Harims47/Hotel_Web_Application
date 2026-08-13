export interface RestaurantProfile {
  name: string;
  logoUrl?: string;
  businessType: string;
  gstNumber: string;
  fssaiNumber: string;
  phone: string;
  email: string;
  website: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  description: string;
}

export interface BranchConfig {
  code: string;
  name: string;
  manager: string;
  phone: string;
  address: string;
  status: 'active' | 'inactive';
  operatingHours: string;
  weather: {
    temp: number;
    condition: string;
    icon: string;
    footfallImpact: string;
  };
}

export interface FloorConfig {
  id: string;
  name: string;
}

export interface TableConfig {
  id: string;
  number: string;
  capacity: number;
  shape: 'round' | 'square' | 'rectangle' | 'large-family' | 'private-cabin' | 'bar-counter' | 'entrance' | 'waiting' | 'wash' | 'cash' | 'kitchen';
  status: 'available' | 'occupied' | 'reserved' | 'bill-requested' | 'inactive';
  x: number;
  y: number;
  
  // Advanced Table Management fields
  currentGuestName?: string;
  currentGuestPhone?: string;
  captain?: string;
  elapsedSeconds?: number;
  seatingStartTime?: string;
  mergedWithId?: string;
  mergedChildrenIds?: string[];
  originalCapacity?: number;
}

export interface KitchenConfig {
  id: string;
  name: string;
  printerId?: string;
}

export interface PrinterConfig {
  id: string;
  name: string;
  type: 'kitchen' | 'billing' | 'bar';
}

export interface TaxConfig {
  cgst: number;
  sgst: number;
  igst: number;
  serviceTax: number;
  enableServiceCharge: boolean;
  serviceChargePercent: number;
}

export interface WeekdayHours {
  day: string;
  openTime: string;
  closeTime: string;
  closed: boolean;
}

export interface HolidayEvent {
  id: string;
  date: string; // format: 'YYYY-MM-DD'
  name: string;
  type: 'festival' | 'weekly_off' | 'maintenance' | 'custom';
}
