export interface Reservation {
  id: string;
  guestName: string;
  guestPhone: string;
  partySize: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  floorId: string;
  tableId?: string; // Optional assigned table
  status: 'confirmed' | 'checked-in' | 'seated' | 'completed' | 'cancelled' | 'no-show';
  isVIP: boolean;
  isBirthday: boolean;
  isAnniversary: boolean;
  specialRequests?: string;
  visitCount: number;
  notes?: string;
  createdAt: string;
}

export interface WaitlistItem {
  id: string;
  guestName: string;
  guestPhone: string;
  partySize: number;
  arrivalTime: string; // ISO datetime string
  preferredFloorId?: string;
  specialRequests?: string;
  isVIP: boolean;
}
