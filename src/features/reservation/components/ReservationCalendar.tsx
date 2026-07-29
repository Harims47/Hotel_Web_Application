import React from 'react';
import { Reservation } from '../types/reservation';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Star } from 'lucide-react';

interface ReservationCalendarProps {
  reservations: Reservation[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export const ReservationCalendar: React.FC<ReservationCalendarProps> = ({
  reservations,
  selectedDate,
  onSelectDate
}) => {
  // Focus on current month
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Tamil Nadu Holidays config helper
  const HOLIDAYS: { [dateStr: string]: string } = {
    '01-14': 'Pongal Festival 🌾',
    '01-15': 'Thiruvalluvar Day ✍️',
    '01-16': 'Uzhavar Thirunal 🐮',
    '04-14': 'Tamil New Year (Puthandu) 🌟',
    '08-15': 'Independence Day 🇮🇳',
    '10-02': 'Gandhi Jayanthi 🕉️',
    '11-04': 'Deepavali Festival 🪔',
  };

  // Generate days in month
  const getDaysInMonth = () => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysCount = new Date(year, month + 1, 0).getDate();
    
    const cells = [];
    // Padding days for previous month
    for (let i = 0; i < firstDay; i++) {
      cells.push(null);
    }
    // Days of current month
    for (let i = 1; i <= daysCount; i++) {
      cells.push(new Date(year, month, i));
    }
    return cells;
  };

  const dayCells = getDaysInMonth();
  const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const formatDateKey = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const getHolidayForDay = (date: Date) => {
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return HOLIDAYS[`${m}-${d}`] || null;
  };

  const getBookingsCountForDay = (dateStr: string) => {
    return reservations.filter((r) => r.date === dateStr && r.status !== 'cancelled').length;
  };

  return (
    <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm select-none">
      
      {/* Calendar Header controls */}
      <div className="flex justify-between items-center border-b border-primary/5 pb-3.5 mb-4">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-primary" />
          <span className="text-xs font-black uppercase text-textColor leading-none">
            {monthNames[month]} {year} Operations Calendar
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button className="w-7 h-7 rounded hover:bg-slate-100 flex items-center justify-center text-textColor-muted outline-none">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="w-7 h-7 rounded hover:bg-slate-100 flex items-center justify-center text-textColor-muted outline-none">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Weekdays names */}
      <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-black uppercase tracking-wider text-textColor-muted mb-2">
        {DAYS_OF_WEEK.map((day) => (
          <div key={day} className="py-1">{day}</div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {dayCells.map((date, idx) => {
          if (!date) {
            return <div key={`empty-${idx}`} className="aspect-square bg-slate-50/50 rounded-xl" />;
          }

          const dateStr = formatDateKey(date);
          const isSelected = selectedDate === dateStr;
          const bookingsCount = getBookingsCountForDay(dateStr);
          const holiday = getHolidayForDay(date);
          
          // Class qualifiers
          let cellClass = 'aspect-square rounded-xl border flex flex-col justify-between p-2 cursor-pointer transition-all hover:border-primary/50 ';
          if (isSelected) {
            cellClass += 'bg-primary/5 border-primary text-primary shadow-sm font-black';
          } else {
            cellClass += 'bg-white border-primary/5 hover:bg-primary/5';
          }

          const isPeakDay = bookingsCount >= 3;

          return (
            <div 
              key={dateStr}
              onClick={() => onSelectDate(dateStr)}
              className={cellClass}
              title={holiday || undefined}
            >
              <div className="flex justify-between items-start leading-none">
                <span className="text-xs font-bold">{date.getDate()}</span>
                {holiday && (
                  <span className="text-[6.5px] font-bold text-danger max-w-[40px] truncate leading-tight">
                    🎉 Holiday
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1 mt-auto">
                {bookingsCount > 0 && (
                  <div className={`px-1.5 py-0.5 rounded text-[8px] font-black text-center leading-none ${
                    isPeakDay 
                      ? 'bg-danger/10 text-danger border border-danger/15' 
                      : 'bg-primary/10 text-primary border border-primary/15'
                  }`}>
                    {bookingsCount} Bookings
                  </div>
                )}
                {holiday && (
                  <span className="text-[7.5px] font-extrabold text-textColor-light block truncate max-w-[55px]">
                    {holiday}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 border-t border-primary/5 pt-3.5 flex justify-between items-center text-[9px] font-extrabold uppercase text-textColor-muted">
        <div className="flex gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded bg-primary/10 border border-primary/20" /> Regular Day
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded bg-danger/10 border border-danger/20 animate-pulse" /> Peak Day Rush (3+ Bookings)
          </span>
        </div>
        <span className="text-danger flex items-center gap-1 font-black">
          <Star className="w-3 h-3 fill-current text-danger" /> Tamil Nadu State Holidays Mapped
        </span>
      </div>

    </div>
  );
};
export default ReservationCalendar;
