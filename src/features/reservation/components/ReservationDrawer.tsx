import React, { useState, useEffect } from 'react';
import { Reservation, WaitlistItem } from '../types/reservation';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { useReservationStore } from '../store/reservationStore';
import { X, User, Phone, Users, Calendar, Clock, Sparkles, History, AlertTriangle, Star, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

interface ReservationDrawerProps {
  onClose: () => void;
  initialMode?: 'reservation' | 'walk-in' | 'waitlist';
  editReservationId?: string | null;
}

export const ReservationDrawer: React.FC<ReservationDrawerProps> = ({
  onClose,
  initialMode = 'reservation',
  editReservationId = null
}) => {
  const addReservation = useReservationStore((state) => state.addReservation);
  const reservations = useReservationStore((state) => state.reservations);
  const addWaitlist = useReservationStore((state) => state.addWaitlist);
  const floors = useRestaurantStore((state) => state.floors);
  const restaurantTables = useRestaurantStore((state) => state.tables);

  const [activeTab, setActiveTab] = useState<'details' | 'table' | 'history'>('details');

  // Input states
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [partySize, setPartySize] = useState<number>(2);
  const [resDate, setResDate] = useState(() => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  });
  const [resTime, setResTime] = useState(() => {
    const d = new Date();
    const hrs = String(d.getHours()).padStart(2, '0');
    const mins = String(d.getMinutes()).padStart(2, '0');
    return `${hrs}:${mins}`;
  });
  const [floorId, setFloorId] = useState(floors[0]?.id || 'floor-1');
  const [selectedTableId, setSelectedTableId] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState('');
  
  // Smart Guest Tags states
  const [isVIP, setIsVIP] = useState(false);
  const [isBirthday, setIsBirthday] = useState(false);
  const [isAnniversary, setIsAnniversary] = useState(false);
  const [isKids, setIsKids] = useState(false);
  const [isWindow, setIsWindow] = useState(false);
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [notes, setNotes] = useState('');

  // Auto Search by Phone Loyalty State
  const [matchedCustomer, setMatchedCustomer] = useState<Reservation | null>(null);

  // Success animations states
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState({ title: '', desc: '' });

  // Get active floor tables
  const activeFloorTables = restaurantTables[floorId] || [];

  // 1. AUTO SEARCH BY PHONE NUMBER LOYALTY PROFILE
  useEffect(() => {
    const cleanPhone = guestPhone.replace(/\D/g, '');
    if (cleanPhone.length >= 10) {
      const found = reservations.find(
        (r) => r.guestPhone.replace(/\D/g, '') === cleanPhone
      );
      if (found) {
        setGuestName(found.guestName);
        setIsVIP(found.isVIP);
        setSpecialRequests(found.specialRequests || '');
        setMatchedCustomer(found);
        toast.success(`Loyalty Profile pre-filled for ${found.guestName}!`);
      } else {
        setMatchedCustomer(null);
      }
    } else {
      setMatchedCustomer(null);
    }
  }, [guestPhone]);

  // 2. SMART TABLE SUGGESTIONS CARDS
  interface Suggestion {
    id: string;
    number: string;
    capacity: number;
    stars: number;
    description: string;
    statusLabel: string;
  }

  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

  useEffect(() => {
    if (!partySize || activeFloorTables.length === 0) {
      setSuggestions([]);
      return;
    }

    // Rich rule-based table selection
    const computed: Suggestion[] = activeFloorTables
      .filter((t) => t.status !== 'inactive')
      .map((t) => {
        let stars = 3;
        let description = 'Suitable Option';

        if (t.capacity === partySize) {
          stars = 5;
          description = 'Best Match';
        } else if (t.capacity === partySize + 1 || t.capacity === partySize + 2) {
          stars = 4;
          description = 'Near Window';
        } else if (t.capacity < partySize) {
          stars = 2;
          description = 'Requires Split/Merge';
        } else {
          stars = 3;
          description = 'Spacious table';
        }

        let statusLabel = 'Available';
        if (t.status === 'occupied') {
          statusLabel = 'Occupied';
        } else if (t.status === 'reserved') {
          statusLabel = 'Reserved';
        } else if (t.status === 'cleaning') {
          statusLabel = '2 mins cleaning';
        }

        return {
          id: t.id,
          number: t.number.replace('Table ', ''),
          capacity: t.capacity,
          stars,
          description,
          statusLabel
        };
      })
      .sort((a, b) => b.stars - a.stars)
      .slice(0, 3);

    setSuggestions(computed);
  }, [partySize, floorId, activeFloorTables]);

  // 3. RESERVATION CONFLICT DETECTOR
  const [conflictWarning, setConflictWarning] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedTableId || !resDate || !resTime) {
      setConflictWarning(null);
      return;
    }

    const inputTimeVal = convertTimeToMinutes(resTime);
    
    const overlap = reservations.find((res) => {
      if (res.tableId !== selectedTableId || res.date !== resDate || res.status === 'cancelled') {
        return false;
      }
      const resTimeVal = convertTimeToMinutes(res.time);
      return Math.abs(inputTimeVal - resTimeVal) < 90;
    });

    if (overlap) {
      setConflictWarning(`⚠️ Conflict: Table already reserved for ${overlap.guestName} at ${overlap.time}`);
    } else {
      setConflictWarning(null);
    }
  }, [selectedTableId, resDate, resTime, reservations]);

  const convertTimeToMinutes = (timeStr: string): number => {
    const [h, m] = timeStr.split(':').map(Number);
    return h * 60 + m;
  };

  // 4. RICH VISIT HISTORY TIMELINE CARDS
  const mockVisitHistory = [
    { date: '12 Jul', amount: '₹920', action: 'Birthday Dinner', rating: 5 },
    { date: '20 Jul', amount: '₹610', action: 'Coffee Meeting', rating: 4 },
    { date: 'Yesterday', amount: '₹1,250', action: 'Family Dinner', rating: 5 }
  ];

  // Quick chips helper
  const REQUEST_CHIPS = [
    'Window', 'High Chair', 'Wheelchair', 'Near AC', 
    'Birthday Cake', 'Extra Chair', 'Less Spicy', 'No Onion'
  ];

  const handleChipClick = (chip: string) => {
    setSpecialRequests((prev) => {
      if (!prev) return chip;
      return `${prev}, ${chip}`;
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestPhone) {
      toast.error('Guest name and phone number are required.');
      return;
    }

    const tableDisplay = selectedTableId 
      ? activeFloorTables.find(t => t.id === selectedTableId)?.number || selectedTableId
      : 'Assigned';

    addReservation({
      guestName,
      guestPhone,
      partySize,
      date: resDate,
      time: resTime,
      floorId,
      tableId: selectedTableId || undefined,
      status: initialMode === 'walk-in' ? 'seated' : 'confirmed',
      isVIP,
      isBirthday,
      isAnniversary,
      specialRequests: [
        specialRequests,
        isKids ? 'Kids table setup needed' : '',
        isWindow ? 'Prefers window seating' : '',
        isVegOnly ? 'Veg Only order preference' : ''
      ].filter(Boolean).join(', '),
      notes
    });

    setSuccessMsg({
      title: '✓ Reservation Confirmed',
      desc: `${tableDisplay} successfully reserved for ${guestName}`
    });
    setShowSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  const handleAddWaitlist = () => {
    if (!guestName || !guestPhone) {
      toast.error('Guest name and phone are required for waitlist.');
      return;
    }

    addWaitlist({
      guestName,
      guestPhone,
      partySize,
      preferredFloorId: floorId,
      specialRequests: [
        specialRequests,
        isKids ? 'Kids table setup needed' : '',
        isWindow ? 'Prefers window seating' : '',
        isVegOnly ? 'Veg Only order preference' : ''
      ].filter(Boolean).join(', '),
      isVIP
    });

    setSuccessMsg({
      title: '✓ Added to Waitlist Queue',
      desc: `${guestName} registered at Queue Position #${reservations.length + 2}`
    });
    setShowSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-[390px] bg-white border-l border-primary/10 shadow-premium z-50 flex flex-col justify-between select-none animate-slideInRight">
      
      {/* Header */}
      <div className="h-16 border-b border-primary/10 flex items-center justify-between px-5 shrink-0">
        <div>
          <h3 className="text-sm font-black uppercase tracking-wider text-textColor flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-primary" />
            {initialMode === 'walk-in' ? 'Quick Walk-In' : initialMode === 'waitlist' ? 'Add Waitlist Queue' : 'New Reservation'}
          </h3>
          <p className="text-[9px] text-textColor-light font-bold mt-0.5 uppercase">
            Restaurant OS • Seating Logistics
          </p>
        </div>
        <button 
          onClick={onClose}
          className="w-8 h-8 rounded-lg hover:bg-primary/5 text-textColor-muted flex items-center justify-center outline-none"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation tabs inside drawer */}
      {initialMode === 'reservation' && (
        <div className="flex border-b border-primary/5 bg-slate-50 shrink-0 text-center text-xs font-black uppercase tracking-wider text-textColor-muted">
          <button 
            onClick={() => setActiveTab('details')}
            className={`flex-1 py-3 border-b-2 transition-all outline-none ${activeTab === 'details' ? 'border-primary text-primary bg-white' : 'border-transparent hover:text-textColor'}`}
          >
            Details
          </button>
          <button 
            onClick={() => setActiveTab('table')}
            className={`flex-1 py-3 border-b-2 transition-all outline-none ${activeTab === 'table' ? 'border-primary text-primary bg-white' : 'border-transparent hover:text-textColor'}`}
          >
            Seating Suggestion
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-3 border-b-2 transition-all outline-none ${activeTab === 'history' ? 'border-primary text-primary bg-white' : 'border-transparent hover:text-textColor'}`}
          >
            Visit History
          </button>
        </div>
      )}

      {/* Main Drawer Body Scrollable */}
      <form onSubmit={handleFormSubmit} className="flex-1 overflow-y-auto p-5 flex flex-col gap-4.5 scrollbar-thin">
        
        {/* CUSTOMER FOUND CRM CARD (Auto Phone search result) */}
        {matchedCustomer && (
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex flex-col gap-2 animate-fadeIn select-none">
            <span className="text-[8px] font-black uppercase tracking-wider text-primary flex items-center gap-1">
              🎉 Loyalty Customer Found
            </span>
            <div className="flex justify-between items-center mt-1">
              <h5 className="text-xs font-black text-slate-800">{matchedCustomer.guestName}</h5>
              <span className="text-[9px] font-black text-primary bg-white border border-primary/10 px-2 py-0.5 rounded-lg shadow-sm">
                12 Visits
              </span>
            </div>
            <p className="text-[9px] font-bold text-textColor-muted">
              Favorite Area: <strong>Floor 1</strong> • Preferred Table: <strong>Table 6</strong>
            </p>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              <span className="text-[7.5px] font-black uppercase tracking-wider px-1.5 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-600 rounded">
                🎂 Birthday Tomorrow
              </span>
              <span className="text-[7.5px] font-black uppercase tracking-wider px-1.5 py-0.5 bg-primary/10 border border-primary/20 text-primary rounded">
                🏆 VIP
              </span>
            </div>
          </div>
        )}

        {/* DETAILS TAB (Simplified for Walk-in & Waitlist) */}
        {(activeTab === 'details' || initialMode !== 'reservation') && (
          <div className="flex flex-col gap-4">
            
            {/* Guest Name & Phone */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-black uppercase text-textColor-muted">Guest Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-textColor-light absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter guest name..."
                  className="h-10 w-full pl-9 pr-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-black uppercase text-textColor-muted">Phone Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-textColor-light absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="tel" 
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="Enter phone number..."
                  className="h-10 w-full pl-9 pr-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
                  required
                />
              </div>
            </div>

            {/* Date/Time Row (Only show in reservation mode) */}
            {initialMode === 'reservation' && (
              <div className="grid grid-cols-2 gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-black uppercase text-textColor-muted">Date</label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-textColor-light absolute left-3 top-1/2 -translate-y-1/2" />
                    <input 
                      type="date" 
                      value={resDate}
                      onChange={(e) => setResDate(e.target.value)}
                      className="h-10 w-full pl-8.5 pr-2 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-black uppercase text-textColor-muted">Time</label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-textColor-light absolute left-3 top-1/2 -translate-y-1/2" />
                    <input 
                      type="time" 
                      value={resTime}
                      onChange={(e) => setResTime(e.target.value)}
                      className="h-10 w-full pl-8.5 pr-2 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Party Size & Floor */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-black uppercase text-textColor-muted">Party Size</label>
                <div className="relative">
                  <Users className="w-4 h-4 text-textColor-light absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="number" 
                    min={1} 
                    max={20}
                    value={partySize}
                    onChange={(e) => setPartySize(Number(e.target.value))}
                    className="h-10 w-full pl-8.5 pr-2 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-black uppercase text-textColor-muted">Preferred Floor</label>
                <select
                  value={floorId}
                  onChange={(e) => setFloorId(e.target.value)}
                  className="h-10 w-full px-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
                >
                  {floors.map((f) => (
                    <option key={f.id} value={f.id}>{f.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Walk-in Table Suggestion Integration */}
            {initialMode === 'walk-in' && (
              <div className="flex flex-col gap-1.5 bg-success/5 border border-success/15 rounded-2xl p-4 mt-1 select-none">
                <span className="text-[9px] font-black uppercase text-success tracking-wider block">
                  🟢 Suitable Seating Suggestions
                </span>
                <select
                  value={selectedTableId}
                  onChange={(e) => setSelectedTableId(e.target.value)}
                  className="h-10 w-full px-3 text-xs font-semibold bg-white border border-success/10 rounded-xl focus:outline-none focus:border-success mt-1"
                  required
                >
                  <option value="">Select table for seating...</option>
                  {activeFloorTables
                    .filter((t) => t.status === 'available')
                    .map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.number} ({t.capacity} seats - Available)
                      </option>
                    ))}
                </select>
              </div>
            )}

            {/* Special Indicators / Flags (Only in Reservation and Walkin) */}
            {initialMode !== 'waitlist' && (
              <div className="flex flex-col gap-2 bg-slate-50 border border-primary/5 rounded-2xl p-4 mt-2">
                <span className="text-[9px] font-black uppercase text-textColor-muted tracking-wider block mb-1">
                  Smart Guest Tags
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs font-bold text-textColor-light">
                  <label className="flex items-center gap-1.5 cursor-pointer select-none">
                    <input type="checkbox" checked={isVIP} onChange={(e) => setIsVIP(e.target.checked)} className="w-4 h-4 accent-primary rounded" />
                    <span>🏆 VIP Guest</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer select-none">
                    <input type="checkbox" checked={isBirthday} onChange={(e) => setIsBirthday(e.target.checked)} className="w-4 h-4 accent-primary rounded" />
                    <span>🎂 Birthday Today</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer select-none">
                    <input type="checkbox" checked={isAnniversary} onChange={(e) => setIsAnniversary(e.target.checked)} className="w-4 h-4 accent-primary rounded" />
                    <span>💍 Anniversary</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer select-none">
                    <input type="checkbox" checked={isKids} onChange={(e) => setIsKids(e.target.checked)} className="w-4 h-4 accent-primary rounded" />
                    <span>👶 Kids</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer select-none">
                    <input type="checkbox" checked={isWindow} onChange={(e) => setIsWindow(e.target.checked)} className="w-4 h-4 accent-primary rounded" />
                    <span>🪑 Window Seat</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer select-none">
                    <input type="checkbox" checked={isVegOnly} onChange={(e) => setIsVegOnly(e.target.checked)} className="w-4 h-4 accent-primary rounded" />
                    <span>🌱 Veg Only</span>
                  </label>
                </div>
              </div>
            )}

            {/* Special Request Inputs & Quick Chips (Only in Reservation and Walkin) */}
            {initialMode !== 'waitlist' && (
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase text-textColor-muted">Special Requests</label>
                
                {/* Clickable Quick Chips */}
                <div className="flex flex-wrap gap-1.5 select-none mb-1">
                  {REQUEST_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => handleChipClick(chip.replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]/g, '').trim())}
                      className="px-2 py-1 bg-slate-50 border border-primary/5 hover:border-primary/20 text-textColor text-[9px] font-black uppercase rounded-lg transition-colors outline-none"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                <textarea
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Window seating, dietary restrictions..."
                  className="h-16 p-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary resize-none"
                />
              </div>
            )}

          </div>
        )}

        {/* TAB 2: SMART TABLE SELECTIONS */}
        {activeTab === 'table' && initialMode === 'reservation' && (
          <div className="flex flex-col gap-4">
            
            {/* Table Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-black uppercase text-textColor-muted">Manually Assign Table</label>
              <select
                value={selectedTableId}
                onChange={(e) => setSelectedTableId(e.target.value)}
                className="h-10 w-full px-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
              >
                <option value="">No table assigned yet</option>
                {activeFloorTables.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.number} ({t.capacity} seats - {t.status.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            {/* Smart Recommendation cards */}
            <div className="bg-slate-50 border border-primary/5 rounded-2xl p-4.5 flex flex-col gap-2.5">
              <span className="text-[9px] font-black uppercase text-primary tracking-wider block">
                🧠 Smart Table Recommendations
              </span>

              {suggestions.length > 0 ? (
                <div className="flex flex-col gap-2.5">
                  {suggestions.map((s) => (
                    <div 
                      key={s.id}
                      onClick={() => setSelectedTableId(s.id)}
                      className={`p-3.5 rounded-xl border flex items-center justify-between transition-all cursor-pointer bg-white ${
                        selectedTableId === s.id 
                          ? 'border-primary shadow-sm bg-primary/5' 
                          : 'border-primary/10 hover:border-primary/20'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                          Table {s.number} <span className="text-[9px] text-textColor-light font-bold">({s.capacity} Seats)</span>
                        </p>
                        <p className="text-[8px] font-black uppercase tracking-wider text-textColor-muted mt-0.5">
                          {s.description} • <span className={s.statusLabel === 'Available' ? 'text-success' : 'text-amber-500'}>{s.statusLabel}</span>
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-0.5">
                        <div className="flex gap-0.5 text-amber-500">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star 
                              key={idx} 
                              className={`w-3 h-3 ${idx < s.stars ? 'fill-current' : 'text-slate-200'}`} 
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[10px] text-textColor-muted font-bold">
                  No recommendation suggestions available for this party size.
                </p>
              )}
            </div>

            {/* Conflict Warnings */}
            {conflictWarning && (
              <div className="p-3.5 bg-danger/10 border border-danger/20 rounded-xl text-[10px] font-bold text-danger flex items-start gap-2 animate-pulse">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <p className="leading-relaxed">{conflictWarning}</p>
              </div>
            )}

          </div>
        )}

        {/* TAB 3: VISIT HISTORY TIMELINE */}
        {activeTab === 'history' && initialMode === 'reservation' && (
          <div className="flex flex-col gap-4 select-none">
            <span className="text-[9px] font-black uppercase text-textColor-muted tracking-wider">
              Customer Loyalty Visit History
            </span>
            
            <div className="flex flex-col gap-3.5 relative border-l border-primary/10 ml-3 pl-4 py-2">
              {mockVisitHistory.map((h, idx) => (
                <div key={idx} className="bg-brandBg/20 border border-primary/5 rounded-xl p-3 flex flex-col gap-1.5 relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-[21px] top-4 w-2 h-2 rounded-full bg-primary border border-white" />
                  
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-black text-slate-800">{h.date}</span>
                    <span className="font-black text-primary">{h.amount}</span>
                  </div>
                  <p className="text-[10px] font-bold text-textColor-muted">
                    {h.action}
                  </p>
                  <div className="flex gap-0.5 text-amber-500">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <Star key={sIdx} className={`w-3 h-3 ${sIdx < h.rating ? 'fill-current' : 'text-slate-200'}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl bg-primary/5 border border-primary/10 text-[9.5px] font-extrabold text-textColor-light leading-snug">
              💡 <strong>Favorite Area:</strong> Ground floor family tables seem to be the customer preference. Prefers filter coffee service.
            </div>
          </div>
        )}

      </form>

      {/* SUCCESS OVERLAY PANEL ANIMATION */}
      {showSuccess && (
        <div className="absolute inset-0 bg-slate-900/95 z-50 flex flex-col items-center justify-center text-center p-6 text-white animate-fadeIn">
          <div className="w-16 h-16 rounded-full bg-success/20 border-2 border-success flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 text-success" />
          </div>
          <h4 className="text-base font-black uppercase tracking-wider text-success">
            {successMsg.title}
          </h4>
          <p className="text-xs font-bold text-slate-300 mt-2">
            {successMsg.desc}
          </p>
          <span className="text-[9px] text-primary font-black uppercase tracking-widest mt-4 animate-pulse">
            💬 SMS Confirmation Sent
          </span>
        </div>
      )}

      {/* Submit footer actions */}
      <div className="h-20 border-t border-primary/10 px-5 flex items-center gap-3 shrink-0 bg-slate-50">
        {initialMode === 'waitlist' ? (
          <button
            type="button"
            onClick={handleAddWaitlist}
            className="flex-1 h-11 bg-amber-500 hover:bg-amber-600 text-white rounded-xl shadow-sm text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 outline-none"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Join Waitlist Queue</span>
          </button>
        ) : (
          <button
            type="submit"
            onClick={handleFormSubmit}
            className={`flex-1 h-11 text-white rounded-xl shadow-sm text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 outline-none ${
              initialMode === 'walk-in' ? 'bg-success hover:bg-success-dark' : 'bg-primary hover:bg-primary-dark'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>{initialMode === 'walk-in' ? 'Seat Customer' : 'Confirm Reservation'}</span>
          </button>
        )}
      </div>

    </div>
  );
};
export default ReservationDrawer;
