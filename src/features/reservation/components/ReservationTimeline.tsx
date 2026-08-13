import React from 'react';
import { Reservation } from '../types/reservation';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { Clock, Users, MapPin, Smile, Award } from 'lucide-react';

interface ReservationTimelineProps {
  reservations: Reservation[];
  onSelectReservation: (res: Reservation) => void;
  onUpdateStatus: (id: string, status: Reservation['status']) => void;
}

export const ReservationTimeline: React.FC<ReservationTimelineProps> = ({
  reservations,
  onSelectReservation,
  onUpdateStatus
}) => {
  const floors = useRestaurantStore((state) => state.floors);

  // Focus hour ticks for Tamil Nadu restaurants dinner rush (5 PM to 11 PM)
  const HOURS = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00'];

  const formatHourLabel = (timeStr: string) => {
    const [h] = timeStr.split(':').map(Number);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const displayH = h % 12 || 12;
    return `${displayH} ${suffix}`;
  };

  const getReservationsForHour = (hourStr: string) => {
    const [targetHour] = hourStr.split(':').map(Number);
    return reservations.filter((res) => {
      const [resHour] = res.time.split(':').map(Number);
      return resHour === targetHour;
    });
  };

  const getStatusBadgeClass = (status: Reservation['status']) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-50 text-blue-600 border border-blue-200';
      case 'checked-in': return 'bg-orange-50 text-orange-600 border border-orange-200';
      case 'seated': return 'bg-success/10 text-success border border-success/20';
      case 'completed': return 'bg-slate-100 text-slate-600 border border-slate-200';
      case 'cancelled': return 'bg-danger/10 text-danger border border-danger/25';
      default: return 'bg-slate-50 text-slate-500 border border-slate-200';
    }
  };

  return (
    <div className="flex flex-col gap-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm select-none">
      <div className="flex justify-between items-center border-b border-primary/5 pb-3">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          <span className="text-[10px] font-black uppercase tracking-wider text-textColor">
            Today's Dinner Operations Flow (Timeline view)
          </span>
        </div>
        <span className="text-[8px] font-black uppercase tracking-wider text-textColor-muted bg-slate-100 px-2 py-0.5 rounded">
          Rush Hours: 7 PM - 9 PM
        </span>
      </div>

      <div className="flex flex-col relative mt-2 pl-4 border-l border-primary/10 ml-2 gap-7">
        {HOURS.map((hour) => {
          const hourBookings = getReservationsForHour(hour);
          return (
            <div key={hour} className="relative flex flex-col gap-2.5">
              {/* Timeline dot marker */}
              <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary border-2 border-white shadow-sm" />

              {/* Hour Header */}
              <h5 className="text-[11px] font-black text-slate-800 tracking-wide uppercase leading-none">
                {formatHourLabel(hour)}
              </h5>

              {/* Bookings block row */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {hourBookings.length > 0 ? (
                  hourBookings.map((res) => {
                    const floor = floors.find((f) => f.id === res.floorId);
                    return (
                      <div 
                        key={res.id}
                        onClick={() => onSelectReservation(res)}
                        className="bg-[#FFF8F2]/25 border border-primary/10 hover:border-primary/30 rounded-xl p-3.5 flex flex-col gap-2 transition-all hover:shadow-premium cursor-pointer relative"
                      >
                        {/* VIP, celebration tags bar */}
                        {(res.isVIP || res.isBirthday || res.isAnniversary) && (
                          <div className="flex gap-1.5 flex-wrap">
                            {res.isVIP && (
                              <span className="px-1.5 py-0.5 bg-primary/10 border border-primary/20 text-primary text-[8px] font-black uppercase tracking-wider rounded">
                                ⭐ VIP
                              </span>
                            )}
                            {res.isBirthday && (
                              <span className="px-1.5 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-600 text-[8px] font-black uppercase tracking-wider rounded">
                                🎂 Birthday
                              </span>
                            )}
                            {res.isAnniversary && (
                              <span className="px-1.5 py-0.5 bg-blue-500/10 border border-blue-500/20 text-blue-600 text-[8px] font-black uppercase tracking-wider rounded">
                                💍 Anniversary
                              </span>
                            )}
                          </div>
                        )}

                        <div className="flex justify-between items-start gap-1">
                          <div>
                            <h6 className="text-xs font-black text-textColor leading-tight">
                              {res.guestName}
                            </h6>
                            <p className="text-[9px] font-bold text-textColor-muted mt-0.5">
                              📞 {res.guestPhone}
                            </p>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${getStatusBadgeClass(res.status)}`}>
                            {res.status}
                          </span>
                        </div>

                        {/* Timing and Table specifications */}
                        <div className="grid grid-cols-2 gap-2 text-[9px] font-extrabold text-textColor-light bg-white border border-primary/5 p-2 rounded-lg mt-0.5">
                          <span className="flex items-center gap-1">
                            👥 {res.partySize} Guests
                          </span>
                          <span className="flex items-center gap-1 justify-end truncate">
                            🍽️ Table {res.tableId ? res.tableId.replace('t-', '') : 'N/A'}
                          </span>
                          <span className="flex items-center gap-1 truncate col-span-2 mt-0.5 opacity-90">
                            <MapPin className="w-3 h-3 text-primary" />
                            {floor?.name || 'Main Hall'}
                          </span>
                        </div>

                        {/* Small quick seated promoter trigger */}
                        {res.status === 'confirmed' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onUpdateStatus(res.id, 'seated');
                            }}
                            className="mt-1 h-7 w-full bg-success hover:bg-success-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider outline-none"
                          >
                            Seat Guests Now
                          </button>
                        )}
                        {res.status === 'checked-in' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onUpdateStatus(res.id, 'seated');
                            }}
                            className="mt-1 h-7 w-full bg-success hover:bg-success-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider outline-none"
                          >
                            Confirm Seating
                          </button>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <span className="text-[9.5px] text-textColor-light font-bold italic block py-1.5">
                    No reservations booked for {formatHourLabel(hour)}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default ReservationTimeline;
