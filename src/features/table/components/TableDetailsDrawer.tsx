import React, { useState, useEffect } from 'react';
import { TableConfig } from '../../restaurant/types/setup';
import { useTableStore } from '../store/tableStore';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { Button } from '../../../components/ui/button';
import { 
  X, 
  Play, 
  Calendar, 
  CheckCircle,
  Receipt
} from 'lucide-react';
import { toast } from 'sonner';

interface TableDetailsDrawerProps {
  table: TableConfig | null;
  floorId: string;
  onClose: () => void;
}

export const TableDetailsDrawer: React.FC<TableDetailsDrawerProps> = ({
  table,
  floorId,
  onClose
}) => {
  const startDineIn = useTableStore((state) => state.startDineIn);
  const reserveTable = useTableStore((state) => state.reserveTable);
  const markAvailable = useTableStore((state) => state.markAvailable);
  const markBillRequested = useTableStore((state) => state.markBillRequested);

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobileOrTablet = windowWidth < 1200;

  // Form states
  const [formMode, setFormMode] = useState<'view' | 'seat' | 'reserve'>('view');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [captain, setCaptain] = useState('Hari');

  const restaurantTables = useRestaurantStore((state) => state.tables);
  const floorTables = restaurantTables[floorId] || [];

  if (!table) return null;



  const handleSeatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startDineIn(floorId, table.id, guestName, guestPhone, captain);
    setFormMode('view');
  };

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName) {
      toast.error('Guest name is required for reservation');
      return;
    }
    reserveTable(floorId, table.id, guestName, guestPhone);
    setFormMode('view');
  };

  // Derived calculations
  const elapsedMinutes = table.elapsedSeconds ? Math.floor(table.elapsedSeconds / 60) : 0;
  const elapsedSecsLeft = table.elapsedSeconds ? table.elapsedSeconds % 60 : 0;
  const timerStr = `${elapsedMinutes.toString().padStart(2, '0')}:${elapsedSecsLeft.toString().padStart(2, '0')}`;

  return (
    <div className={`fixed bg-white border-primary/10 shadow-premium z-40 flex flex-col justify-between select-none ${
      isMobileOrTablet 
        ? 'inset-x-0 bottom-0 w-full h-[70vh] rounded-t-3xl border-t animate-slideUp' 
        : 'inset-y-0 right-0 w-full max-w-[370px] border-l animate-slideInRight'
    }`}>
      
      {/* Drawer Header */}
      <div className="h-16 border-b border-primary/10 flex items-center justify-between px-5 shrink-0">
        <div>
          <h3 className="text-sm font-black uppercase tracking-wider text-textColor">
            Details: {table.number}
          </h3>
          <p className="text-[9px] text-textColor-light font-bold mt-0.5 uppercase">
            Status: {table.status} • Cap: {table.capacity} Seats
          </p>
        </div>
        <button 
          onClick={onClose}
          className="w-8 h-8 rounded-lg hover:bg-primary/5 text-textColor-muted flex items-center justify-center outline-none"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Drawer Scroll area body */}
      <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5 scrollbar-thin">
        
        {/* Active Seating timers and customer info */}
        {(table.status === 'occupied' || table.status === 'bill-requested') && (
          <div className="bg-primary/5 border border-primary/15 rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black uppercase text-textColor-muted">
                Active Seating Details
              </span>
              <div className="flex items-center gap-1 font-mono text-primary font-black text-xs bg-white border border-primary/10 px-2 py-0.5 rounded-lg">
                <Clock className="w-3.5 h-3.5" />
                <span>{timerStr}</span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 text-xs font-semibold">
              <div className="flex justify-between">
                <span>Guest Name:</span>
                <span className="font-extrabold text-textColor">{table.currentGuestName}</span>
              </div>
              <div className="flex justify-between">
                <span>Contact Number:</span>
                <span>{table.currentGuestPhone}</span>
              </div>
              <div className="flex justify-between">
                <span>Captain In-Duty:</span>
                <span className="font-extrabold text-primary">{table.captain}</span>
              </div>
              <div className="flex flex-col gap-1 border-t border-primary/5 pt-2 mt-1">
                <span className="text-[9px] font-black uppercase text-textColor-muted">Current Active Order:</span>
                <p className="text-[10px] font-bold text-slate-800 leading-tight">
                  2 × Masala Dosa, 1 × Filter Coffee, 1 × Ghee Roast Dosa
                </p>
              </div>

              <div className="flex justify-between pt-1 border-t border-primary/5 mt-1.5 font-bold text-slate-800">
                <span>Current Table Bill:</span>
                <span className="font-black text-primary text-sm">
                  ₹{(table.capacity * 220).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Reserved Seating Details */}
        {table.status === 'reserved' && (
          <div className="bg-blue-50/30 border border-blue-500/10 rounded-2xl p-4 flex flex-col gap-2 text-xs font-semibold">
            <span className="text-[10px] font-black uppercase text-blue-500 tracking-wider">
              Active Reservation Session
            </span>
            <div className="flex justify-between mt-1">
              <span>Reserved Name:</span>
              <span className="font-black text-slate-800">{table.currentGuestName}</span>
            </div>
            <div className="flex justify-between">
              <span>Contact Phone:</span>
              <span>{table.currentGuestPhone}</span>
            </div>
          </div>
        )}



        {/* FORM MODES INPUT */}
        {formMode === 'seat' && (
          <form onSubmit={handleSeatSubmit} className="border border-primary/10 rounded-2xl p-4 flex flex-col gap-3 animate-fadeIn">
            <span className="text-[10px] font-black uppercase text-textColor-muted">Seat Customer Form</span>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-textColor-muted">Guest Name</label>
              <input 
                type="text" 
                value={guestName} 
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Enter customer name..."
                className="h-10 px-3 border border-primary/10 rounded-xl focus:outline-none focus:border-primary text-xs font-semibold"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-textColor-muted">Phone Number</label>
              <input 
                type="tel" 
                value={guestPhone} 
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder="Enter guest phone..."
                className="h-10 px-3 border border-primary/10 rounded-xl focus:outline-none focus:border-primary text-xs font-semibold"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-textColor-muted">Captain In-Duty</label>
              <select 
                value={captain} 
                onChange={(e) => setCaptain(e.target.value)}
                className="h-10 px-3 border border-primary/10 rounded-xl focus:outline-none focus:border-primary text-xs font-semibold bg-white"
              >
                <option value="Hari">Hari</option>
                <option value="Kumar">Kumar</option>
                <option value="Meera">Meera</option>
              </select>
            </div>
            <div className="flex gap-2.5 mt-2">
              <Button type="button" variant="outline" onClick={() => setFormMode('view')} className="flex-1 rounded-xl h-10 text-xs font-extrabold border-slate-200">Cancel</Button>
              <Button type="submit" className="flex-1 rounded-xl h-10 text-xs font-extrabold bg-primary text-white hover:bg-primary-dark">Seat Guest</Button>
            </div>
          </form>
        )}

        {formMode === 'reserve' && (
          <form onSubmit={handleReserveSubmit} className="border border-primary/10 rounded-2xl p-4 flex flex-col gap-3 animate-fadeIn">
            <span className="text-[10px] font-black uppercase text-textColor-muted">Reserve Table Form</span>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-textColor-muted">Customer Name</label>
              <input 
                type="text" 
                value={guestName} 
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Enter customer name..."
                className="h-10 px-3 border border-primary/10 rounded-xl focus:outline-none focus:border-primary text-xs font-semibold"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-textColor-muted">Phone Number</label>
              <input 
                type="tel" 
                value={guestPhone} 
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder="Enter phone details..."
                className="h-10 px-3 border border-primary/10 rounded-xl focus:outline-none focus:border-primary text-xs font-semibold"
              />
            </div>
            <div className="flex gap-2.5 mt-2">
              <Button type="button" variant="outline" onClick={() => setFormMode('view')} className="flex-1 rounded-xl h-10 text-xs font-extrabold border-slate-200">Cancel</Button>
              <Button type="submit" className="flex-1 rounded-xl h-10 text-xs font-extrabold bg-primary text-white hover:bg-primary-dark">Reserve</Button>
            </div>
          </form>
        )}



      </div>

      {/* Footer operations (Seat, clean, transfer buttons) */}
      {formMode === 'view' && (
        <div className="p-4 border-t border-primary/10 bg-[#FFF8F2]/5 flex flex-wrap gap-2.5 shrink-0 select-none">
          {table.status === 'available' && (
            <>
              <Button 
                onClick={() => setFormMode('seat')}
                className="flex-1 rounded-xl h-11 text-xs font-black uppercase bg-primary text-white hover:bg-primary-dark"
              >
                <Play className="w-4 h-4 fill-white mr-1.5" />
                <span>Seat Customer</span>
              </Button>
              <Button 
                onClick={() => setFormMode('reserve')}
                className="flex-1 rounded-xl h-11 text-xs font-black uppercase bg-blue-500 text-white hover:bg-blue-600"
              >
                <Calendar className="w-4 h-4 mr-1.5" />
                <span>Reserve Table</span>
              </Button>
            </>
          )}

          {table.status === 'occupied' && (
            <>
              <Button 
                onClick={() => markBillRequested(floorId, table.id)}
                className="flex-1 rounded-xl h-11 text-[10px] font-black uppercase bg-indigo-500 text-white hover:bg-indigo-600"
              >
                <Receipt className="w-4 h-4 mr-1" />
                <span>Request Bill</span>
              </Button>
            </>
          )}

          {table.status === 'bill-requested' && (
            <Button 
              onClick={() => markAvailable(floorId, table.id)}
              className="w-full rounded-xl h-11 text-xs font-black uppercase bg-slate-400 text-white hover:bg-slate-500"
            >
              <span>Mark Available</span>
            </Button>
          )}



          {table.status === 'reserved' && (
            <Button 
              onClick={() => startDineIn(floorId, table.id, table.currentGuestName || '', '', 'Hari')}
              className="w-full rounded-xl h-11 text-xs font-black uppercase bg-success text-white hover:bg-success-dark"
            >
              <Play className="w-4 h-4 fill-white mr-1.5" />
              <span>Start Dine-In Seating</span>
            </Button>
          )}
        </div>
      )}

    </div>
  );
};
export default TableDetailsDrawer;
