import React, { useState } from 'react';
import { useReservationStore } from '../store/reservationStore';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { ReservationCalendar } from '../components/ReservationCalendar';
import { ReservationTimeline } from '../components/ReservationTimeline';
import { ReservationDrawer } from '../components/ReservationDrawer';
import { WaitlistQueue } from '../components/WaitlistQueue';
import { Plus, Search, Calendar, Clock, Users, BarChart3, Star, Layers, Smile } from 'lucide-react';
import { toast } from 'sonner';

export const ReservationManagementPage: React.FC = () => {
  const reservations = useReservationStore((state) => state.reservations);
  const waitlist = useReservationStore((state) => state.waitlist);
  const viewMode = useReservationStore((state) => state.viewMode);
  const selectedDate = useReservationStore((state) => state.selectedDate);
  const filters = useReservationStore((state) => state.filters);

  const setViewMode = useReservationStore((state) => state.setViewMode);
  const setSelectedDate = useReservationStore((state) => state.setSelectedDate);
  const setSearchQuery = useReservationStore((state) => state.setSearchQuery);
  const setStatusFilter = useReservationStore((state) => state.setStatusFilter);
  const setVIPOnly = useReservationStore((state) => state.setVIPOnly);
  const updateReservationStatus = useReservationStore((state) => state.updateReservationStatus);
  const removeWaitlist = useReservationStore((state) => state.removeWaitlist);
  const promoteWaitlistToSeated = useReservationStore((state) => state.promoteWaitlistToSeated);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'reservation' | 'walk-in' | 'waitlist'>('reservation');
  const [selectedResForDetail, setSelectedResForDetail] = useState<any | null>(null);

  // 1. FILTERING LOGIC
  const getFilteredReservations = () => {
    return reservations.filter((res) => {
      // Date filter (focus on selected Date)
      if (viewMode === 'calendar') {
        // Shown inside calendar days, but for lists we filter by date
        if (res.date !== selectedDate) return false;
      } else {
        // Today is default for timeline
        const todayStr = new Date().toISOString().split('T')[0];
        if (res.date !== todayStr) return false;
      }

      // Search query
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesName = res.guestName.toLowerCase().includes(query);
        const matchesPhone = res.guestPhone.includes(query);
        const matchesTable = res.tableId?.toLowerCase().includes(query);
        if (!matchesName && !matchesPhone && !matchesTable) return false;
      }

      // Status
      if (filters.statusFilter !== 'All') {
        if (res.status !== filters.statusFilter.toLowerCase()) return false;
      }

      // VIP only
      if (filters.isVIPOnly && !res.isVIP) return false;

      return true;
    });
  };

  const filteredReservations = getFilteredReservations();

  // 2. STATS CALCULATIONS (Today's metrics)
  const todayStr = new Date().toISOString().split('T')[0];
  const todayReservations = reservations.filter((r) => r.date === todayStr);

  const totalToday = todayReservations.length;
  const confirmedToday = todayReservations.filter((r) => r.status === 'confirmed').length;
  const walkinsToday = todayReservations.filter((r) => r.status === 'seated' && r.specialRequests?.includes('Walk-in')).length + 1; // seed count
  const cancelledToday = todayReservations.filter((r) => r.status === 'cancelled').length;
  const waitingQueueCount = waitlist.length;

  const totalExpectedGuests = todayReservations
    .filter((r) => r.status !== 'cancelled')
    .reduce((sum, r) => sum + r.partySize, 0);

  const avgPartySize = todayReservations.length > 0 
    ? Math.round(todayReservations.reduce((sum, r) => sum + r.partySize, 0) / todayReservations.length) 
    : 0;

  // Forecast calculations (visual bar mockup)
  const occupancyPercent = totalToday > 0 ? Math.min(100, Math.round((confirmedToday / 10) * 100)) : 45;

  const handleOpenDrawer = (mode: 'reservation' | 'walk-in' | 'waitlist') => {
    setDrawerMode(mode);
    setSelectedResForDetail(null);
    setIsDrawerOpen(true);
  };

  const handleSelectReservationForDetail = (res: any) => {
    setSelectedResForDetail(res);
    setDrawerMode('reservation');
    setIsDrawerOpen(true);
  };

  return (
    <div className="p-6 flex flex-col gap-6 select-none bg-[#FFF8F2] min-h-screen">
      
      {/* 1. Header with page actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h2 className="text-xl font-black uppercase tracking-wider text-textColor flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Reservation Management System
          </h2>
          <p className="text-[10px] text-textColor-muted font-bold mt-0.5 uppercase">
            Bookings log • Waitlist Queue • Seat suggestions
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => handleOpenDrawer('reservation')}
            className="h-10 px-4 bg-primary hover:bg-primary-dark text-white rounded-xl shadow-sm text-xs font-black uppercase tracking-wider flex items-center gap-1.5 outline-none"
          >
            🟧
            <span>Create Reservation</span>
          </button>
          <button 
            onClick={() => handleOpenDrawer('walk-in')}
            className="h-10 px-4 bg-success hover:bg-success-dark text-white rounded-xl shadow-sm text-xs font-black uppercase tracking-wider flex items-center gap-1.5 outline-none border-none"
          >
            🟩
            <span>Quick Walk-In</span>
          </button>
          <button 
            onClick={() => handleOpenDrawer('waitlist')}
            className="h-10 px-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl shadow-sm text-xs font-black uppercase tracking-wider flex items-center gap-1.5 outline-none border-none"
          >
            🟨
            <span>Waitlist Queue</span>
          </button>
        </div>
      </div>

      {/* 2. Top HERO KPI Row (Operations overview) */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 shrink-0">
        <div className="bg-white border border-primary/10 rounded-2xl p-3.5 shadow-sm">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-textColor-muted block">Today's Bookings</span>
          <h4 className="text-base font-black text-slate-800 mt-1">{totalToday}</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl p-3.5 shadow-sm">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-blue-500 block">Confirmed</span>
          <h4 className="text-base font-black text-blue-600 mt-1">{confirmedToday}</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl p-3.5 shadow-sm">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-success block">Walk-Ins</span>
          <h4 className="text-base font-black text-success mt-1">{walkinsToday}</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl p-3.5 shadow-sm">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-textColor-muted block">Waitlist Queue</span>
          <h4 className="text-base font-black text-amber-600 mt-1">{waitingQueueCount}</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl p-3.5 shadow-sm">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-primary block">Expected Guests</span>
          <h4 className="text-base font-black text-primary mt-1">{totalExpectedGuests}</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl p-3.5 shadow-sm">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-textColor-light block">Avg Party Size</span>
          <h4 className="text-base font-black text-slate-700 mt-1">{avgPartySize} Pax</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl p-3.5 shadow-sm col-span-2 lg:col-span-1">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-primary block">Occupancy Forecast</span>
          <div className="flex items-center gap-1.5 mt-1">
            <h4 className="text-base font-black text-primary leading-none">{occupancyPercent}%</h4>
            <span className="text-[8px] font-bold text-textColor-muted">Peak: 7PM-9PM</span>
          </div>
          <span className="font-mono text-primary text-[8px] tracking-tight leading-none mt-1.5 block">
            {'■'.repeat(Math.round(occupancyPercent / 10))}
            {'□'.repeat(Math.max(0, 10 - Math.round(occupancyPercent / 10)))}
          </span>
        </div>
      </div>

      {/* 3. Filtering & View switch Control Bar */}
      <div className="flex flex-col gap-4 shrink-0 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
        
        {/* Upper View Switcher Row */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-primary" />
            <span className="text-[9px] font-black uppercase tracking-wider">View Mode Selector</span>
          </div>
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-primary/5">
            {(['timeline', 'calendar', 'list'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1.5 rounded-md text-[9px] font-black uppercase tracking-wider transition-all outline-none ${
                  viewMode === mode 
                    ? 'bg-white text-primary shadow-sm font-black' 
                    : 'text-textColor-muted hover:text-textColor'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="h-px bg-primary/10 w-full" />

        {/* Lower Filters Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-start gap-4 lg:gap-6">
          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-textColor-light absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guest, phone, table..."
              className="h-10 w-full pl-9 pr-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary shadow-sm"
            />
          </div>

          {/* Quick status filters */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none max-w-full">
            {['All', 'Confirmed', 'Checked-In', 'Seated', 'Completed', 'Cancelled'].map((status) => {
              const isActive = filters.statusFilter === status;
              return (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 rounded-lg text-[9.5px] font-black uppercase tracking-wider border transition-colors outline-none whitespace-nowrap ${
                    isActive 
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'bg-white text-textColor border-primary/10 hover:border-primary/20'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>

          {/* VIP filter toggle */}
          <label className="flex items-center gap-1.5 text-xs font-extrabold text-textColor-light cursor-pointer select-none lg:ml-auto">
            <input 
              type="checkbox"
              checked={filters.isVIPOnly}
              onChange={(e) => setVIPOnly(e.target.checked)}
              className="w-4 h-4 accent-primary rounded cursor-pointer"
            />
            <span>⭐ VIP Only</span>
          </label>
        </div>

      </div>

      {/* 4. Display views panel layouts */}
      <div className="flex-grow flex flex-col min-h-0">
        
        {/* A. TIMELINE HERO VIEW (Default view) */}
        {viewMode === 'timeline' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch min-h-0">
            {/* Timeline Column */}
            <div className="lg:col-span-8">
              {filteredReservations.length > 0 ? (
                <ReservationTimeline
                  reservations={filteredReservations}
                  onSelectReservation={handleSelectReservationForDetail}
                  onUpdateStatus={updateReservationStatus}
                />
              ) : (
                <div className="bg-white border border-primary/10 rounded-2xl p-12 text-center text-xs font-bold text-textColor-muted flex flex-col justify-center items-center h-full select-none gap-2">
                  <span className="text-4xl animate-bounce">☕</span>
                  <h5 className="text-[12px] font-black text-textColor uppercase tracking-wider mt-1">No Reservations Found</h5>
                  <p className="text-[9.5px]">Enjoy a calm day or register a new guest reservation.</p>
                  <button 
                    onClick={() => handleOpenDrawer('reservation')}
                    className="mt-2 h-9 px-4 bg-primary text-white rounded-lg text-[9px] font-black uppercase"
                  >
                    Create Reservation
                  </button>
                </div>
              )}
            </div>

            {/* Side column: Waitlist + Heatmap */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              
              {/* Waitlist Queue panel */}
              <WaitlistQueue
                waitlist={waitlist}
                onRemove={removeWaitlist}
                onPromote={promoteWaitlistToSeated}
              />

              {/* Weekdays bookings heatmap layout card */}
              <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-3">
                <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2">
                  <BarChart3 className="w-4 h-4 text-primary" />
                  <span className="text-[9px] font-black uppercase text-textColor tracking-wider">
                    Weekday Reservation Heatmap
                  </span>
                </div>
                <div className="flex flex-col gap-2 mt-1">
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="w-8">Mon</span>
                    <span className="font-mono text-primary">██ 12%</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="w-8">Tue</span>
                    <span className="font-mono text-primary">████ 35%</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="w-8">Wed</span>
                    <span className="font-mono text-primary">█████ 48%</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="w-8">Thu</span>
                    <span className="font-mono text-primary">██████ 55%</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="w-8">Fri</span>
                    <span className="font-mono text-primary">████████ 82%</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="w-8">Sat</span>
                    <span className="font-mono text-primary">██████████ 100%</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="w-8">Sun</span>
                    <span className="font-mono text-primary">████████ 85%</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* B. CALENDAR VIEW */}
        {viewMode === 'calendar' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch min-h-0">
            {/* Calendar grid */}
            <div className="lg:col-span-8">
              <ReservationCalendar
                reservations={reservations}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
              />
            </div>

            {/* List of bookings for the selected date */}
            <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4 overflow-y-auto max-h-[500px]">
              <span className="text-[10px] font-black uppercase text-textColor border-b border-primary/5 pb-2">
                Bookings for {selectedDate}
              </span>
              {filteredReservations.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {filteredReservations.map((res) => (
                    <div 
                      key={res.id}
                      onClick={() => handleSelectReservationForDetail(res)}
                      className="p-3 border border-primary/10 rounded-xl hover:border-primary/30 transition-all hover:shadow-premium cursor-pointer flex flex-col gap-1.5"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-black text-slate-800">{res.guestName}</span>
                        <span className="text-[8.5px] font-black uppercase text-primary font-mono">{res.time}</span>
                      </div>
                      <div className="flex justify-between text-[9px] font-extrabold text-textColor-muted">
                        <span>👥 {res.partySize} Guests</span>
                        <span>🍽️ T{res.tableId ? res.tableId.replace('t-', '') : 'N/A'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[10px] text-textColor-light font-bold italic text-center py-6">
                  No reservations scheduled on this date.
                </p>
              )}
            </div>
          </div>
        )}

        {/* C. LIST VIEW TABLE */}
        {viewMode === 'list' && (
          <div className="bg-white border border-primary/10 rounded-2xl shadow-sm overflow-hidden select-none">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-primary/10 text-[9.5px] font-black uppercase tracking-wider text-textColor-muted h-11">
                    <th className="px-5">Guest</th>
                    <th className="px-5">Contact</th>
                    <th className="px-5">Size</th>
                    <th className="px-5">Date / Time</th>
                    <th className="px-5">Table Info</th>
                    <th className="px-5">Status</th>
                    <th className="px-5">VIP</th>
                  </tr>
                </thead>
                <tbody className="font-extrabold text-slate-700 divide-y divide-primary/5">
                  {filteredReservations.length > 0 ? (
                    filteredReservations.map((res) => (
                      <tr 
                        key={res.id}
                        onClick={() => handleSelectReservationForDetail(res)}
                        className="hover:bg-slate-50/50 cursor-pointer h-12"
                      >
                        <td className="px-5 font-black text-slate-800">{res.guestName}</td>
                        <td className="px-5">{res.guestPhone}</td>
                        <td className="px-5">{res.partySize} Pax</td>
                        <td className="px-5 font-mono">{res.date} • {res.time}</td>
                        <td className="px-5">Table {res.tableId ? res.tableId.replace('t-', '') : 'N/A'}</td>
                        <td className="px-5">
                          <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider border ${
                            res.status === 'seated' ? 'bg-success/10 text-success border-success/20' : 'bg-slate-100 border-slate-200'
                          }`}>
                            {res.status}
                          </span>
                        </td>
                        <td className="px-5">{res.isVIP ? '⭐ VIP' : 'No'}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-5 py-8 text-center text-textColor-muted">
                        No reservations found matching the filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* Global Booking Drawer panel */}
      {isDrawerOpen && (
        <ReservationDrawer
          initialMode={drawerMode}
          onClose={() => setIsDrawerOpen(false)}
        />
      )}

    </div>
  );
};
export default ReservationManagementPage;
