import React, { useState, useEffect } from 'react';
import { WaitlistItem } from '../types/reservation';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { Users, Clock, MapPin, Plus, Trash2, ArrowUpRight } from 'lucide-react';

interface WaitlistQueueProps {
  waitlist: WaitlistItem[];
  onRemove: (id: string) => void;
  onPromote: (id: string, floorId: string, tableId: string) => void;
}

export const WaitlistQueue: React.FC<WaitlistQueueProps> = ({
  waitlist,
  onRemove,
  onPromote
}) => {
  const floors = useRestaurantStore((state) => state.floors);
  const restaurantTables = useRestaurantStore((state) => state.tables);

  const [activePromotingId, setActivePromotingId] = useState<string | null>(null);
  const [selectedFloorId, setSelectedFloorId] = useState(floors[0]?.id || 'floor-1');
  const [selectedTableId, setSelectedTableId] = useState('');

  // Tick timer state to keep wait times ticking in real time
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 60000);
    return () => clearInterval(interval);
  }, []);

  const calculateWaitDuration = (arrivalTimeStr: string) => {
    const elapsedMs = Date.now() - new Date(arrivalTimeStr).getTime();
    const mins = Math.max(0, Math.floor(elapsedMs / 60000));
    return `${mins}m`;
  };

  const getActiveFloorTables = () => {
    return restaurantTables[selectedFloorId] || [];
  };

  const handlePromoteSubmit = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!selectedTableId) return;
    onPromote(id, selectedFloorId, selectedTableId);
    setActivePromotingId(null);
    setSelectedTableId('');
  };

  return (
    <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm select-none">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-primary/5 pb-3.5 mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          <span className="text-xs font-black uppercase text-textColor leading-none">
            Waitlist Queue ({waitlist.length} guests waiting)
          </span>
        </div>
      </div>

      {waitlist.length > 0 ? (
        <div className="flex flex-col gap-3">
          {waitlist.map((item) => {
            const preferredFloor = floors.find((f) => f.id === item.preferredFloorId);
            const isPromoting = activePromotingId === item.id;

            return (
              <div 
                key={item.id}
                className="bg-[#FFF8F2]/20 border border-primary/5 rounded-xl p-3.5 flex flex-col gap-2.5 transition-all hover:shadow-premium"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h6 className="text-xs font-black text-textColor">
                      {item.guestName} {item.isVIP && <span className="text-[8px] px-1 py-0.2 bg-primary/10 border border-primary/20 text-primary uppercase rounded font-black">VIP</span>}
                    </h6>
                    <p className="text-[9px] font-bold text-textColor-muted mt-0.5">
                      📞 {item.guestPhone}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 mt-1 select-none">
                      <span className="text-[7.5px] font-black uppercase bg-primary/10 text-primary px-1.5 py-0.5 rounded border border-primary/10">
                        Queue #{waitlist.indexOf(item) + 1}
                      </span>
                      <span className="text-[7.5px] font-black uppercase bg-success/10 text-success px-1.5 py-0.5 rounded border border-success/10">
                        Est: {12 + waitlist.indexOf(item) * 8}m wait
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-amber-500/10 text-amber-600 rounded text-[9px] font-black tracking-wider flex items-center gap-1">
                      ⏳ {calculateWaitDuration(item.arrivalTime)}
                    </span>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="w-7 h-7 rounded bg-red-50 hover:bg-red-100 text-danger flex items-center justify-center transition-colors outline-none"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[9px] font-extrabold text-textColor-light bg-white border border-primary/5 p-2 rounded-lg">
                  <span className="flex items-center gap-1">
                    👥 {item.partySize} Guests
                  </span>
                  <span className="flex items-center gap-1 justify-end truncate">
                    <MapPin className="w-3 h-3 text-primary" />
                    {preferredFloor?.name || 'Any Floor'}
                  </span>
                  {item.specialRequests && (
                    <span className="col-span-2 text-[8px] font-bold text-textColor-muted truncate italic mt-0.5">
                      Req: "{item.specialRequests}"
                    </span>
                  )}
                </div>

                {/* Seating promoter button and form */}
                {!isPromoting ? (
                  <button
                    onClick={() => setActivePromotingId(item.id)}
                    className="h-7 w-full bg-success hover:bg-success-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1 outline-none"
                  >
                    <ArrowUpRight className="w-3 h-3" />
                    <span>Promote to Seat</span>
                  </button>
                ) : (
                  <form onSubmit={(e) => handlePromoteSubmit(e, item.id)} className="bg-white border border-primary/10 rounded-xl p-3 flex flex-col gap-2.5 animate-fadeIn">
                    <span className="text-[8px] font-black uppercase text-textColor-muted">
                      Select Seating Table
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <select 
                        value={selectedFloorId}
                        onChange={(e) => setSelectedFloorId(e.target.value)}
                        className="h-8 px-2 text-[10px] font-bold border border-primary/10 rounded-lg focus:outline-none"
                      >
                        {floors.map((f) => (
                          <option key={f.id} value={f.id}>{f.name}</option>
                        ))}
                      </select>
                      <select 
                        value={selectedTableId}
                        onChange={(e) => setSelectedTableId(e.target.value)}
                        className="h-8 px-2 text-[10px] font-bold border border-primary/10 rounded-lg focus:outline-none"
                        required
                      >
                        <option value="">Table...</option>
                        {getActiveFloorTables()
                          .filter((t) => t.status === 'available')
                          .map((t) => (
                            <option key={t.id} value={t.id}>
                              T{t.number.replace('Table ', '')} ({t.capacity} seats)
                            </option>
                          ))}
                      </select>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        type="button" 
                        onClick={() => setActivePromotingId(null)}
                        className="flex-1 h-7 bg-slate-100 hover:bg-slate-200 text-textColor text-[9px] font-black uppercase rounded-lg"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit" 
                        className="flex-1 h-7 bg-success hover:bg-success-dark text-white text-[9px] font-black uppercase rounded-lg"
                      >
                        Confirm Seating
                      </button>
                    </div>
                  </form>
                )}

              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-slate-50 border border-dashed border-primary/15 rounded-2xl p-6 text-center text-xs font-bold text-textColor-muted">
          <p>No customers currently waiting on the queue.</p>
        </div>
      )}

    </div>
  );
};
export default WaitlistQueue;
