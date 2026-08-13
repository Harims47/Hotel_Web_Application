import React, { useState, useEffect } from 'react';
import { useTableStore } from '../store/tableStore';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { FloorSelector } from '../components/FloorSelector';
import { TableDetailsDrawer } from '../components/TableDetailsDrawer';
import { TableConfig } from '../../restaurant/types/setup';
import { Button } from '../../../components/ui/button';
import { 
  Search, 
  Map, 
  Grid as GridIcon,
  Plus
} from 'lucide-react';
import { toast } from 'sonner';

export const TableManagementPage: React.FC = () => {
  const activeFloorId = useTableStore((state) => state.activeFloorId);
  const activeView = useTableStore((state) => state.activeView);
  const setView = useTableStore((state) => state.setView);
  const searchQuery = useTableStore((state) => state.searchQuery);
  const setSearch = useTableStore((state) => state.setSearch);
  const selectedStatusFilter = useTableStore((state) => state.selectedStatusFilter);
  const setStatusFilter = useTableStore((state) => state.setStatusFilter);
  const selectedTypeFilter = useTableStore((state) => state.selectedTypeFilter);
  const setTypeFilter = useTableStore((state) => state.setTypeFilter);
  const tickElapsedTimers = useTableStore((state) => state.tickElapsedTimers);

  // States
  const [selectedTable, setSelectedTable] = useState<TableConfig | null>(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Tablet zoom simulator
  const [zoomScale, setZoomScale] = useState(1);

  // Restaurant data
  const restaurantTables = useRestaurantStore((state) => state.tables);
  const floors = useRestaurantStore((state) => state.floors);
  const activeFloor = floors.find((f) => f.id === activeFloorId);
  const floorTables = restaurantTables[activeFloorId] || [];

  // Ticking seating timers
  useEffect(() => {
    const timer = setInterval(() => {
      tickElapsedTimers();
    }, 1000);

    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1200;
  const isDesktop = windowWidth >= 1200;

  // Filter logic
  const getFilteredTables = () => {
    return floorTables.filter((t) => {
      // 1. Search Query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesNumber = t.number.toLowerCase().includes(query);
        const matchesGuest = t.currentGuestName?.toLowerCase().includes(query) || false;
        const matchesCaptain = t.captain?.toLowerCase().includes(query) || false;
        if (!matchesNumber && !matchesGuest && !matchesCaptain) return false;
      }

      // 2. Status Chips
      if (selectedStatusFilter !== 'All') {
        if (selectedStatusFilter === 'Available' && t.status !== 'available') return false;
        if (selectedStatusFilter === 'Occupied' && t.status !== 'occupied') return false;
        if (selectedStatusFilter === 'Reserved' && t.status !== 'reserved') return false;
        if (selectedStatusFilter === 'Bill Requested' && t.status !== 'bill-requested') return false;
      }

      return true;
    });
  };

  const filteredTables = getFilteredTables();

  // Metrics summary calculations
  const totalTables = floorTables.filter((t) => t.status !== 'inactive').length;
  const available = floorTables.filter((t) => t.status === 'available').length;
  const occupied = floorTables.filter((t) => t.status === 'occupied').length;
  const reserved = floorTables.filter((t) => t.status === 'reserved').length;
  const occupancyPercent = totalTables > 0 ? Math.round((occupied / totalTables) * 100) : 0;

  const handleSeatCustomerFloating = () => {
    // Finds first available table and opens dine-in
    const firstAvail = floorTables.find((t) => t.status === 'available');
    if (firstAvail) {
      setSelectedTable(firstAvail);
      toast.info(`Selected ${firstAvail.number} for dine-in seating`);
    } else {
      toast.warning('No available tables on this floor right now!');
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 flex flex-col gap-6 select-none bg-[#FFF8F2]">
      
      {/* 1. Header with View toggle & drag controllers */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-primary/5 pb-4 shrink-0">
        <div>
          <h2 className="text-xl font-black tracking-wide text-textColor uppercase">
            Interactive Table Floor Map
          </h2>
          <p className="text-[10px] text-textColor-light font-extrabold uppercase mt-0.5">
            Visualize table occupancy, handle guest seating, and track turnaround SLA
          </p>
        </div>

      </div>

      {/* 2. KPI Cards Panel Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 shrink-0 select-none">
        <div className="bg-white border border-primary/10 rounded-2xl p-3.5 shadow-sm">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-textColor-muted block">Total Tables</span>
          <h4 className="text-base font-black text-slate-800 mt-1">{totalTables}</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl p-3.5 shadow-sm">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-success block">Available</span>
          <h4 className="text-base font-black text-success mt-1">{available}</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl p-3.5 shadow-sm">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-orange-500 block">Occupied</span>
          <h4 className="text-base font-black text-orange-500 mt-1">{occupied}</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl p-3.5 shadow-sm">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-blue-500 block">Reserved</span>
          <h4 className="text-base font-black text-blue-500 mt-1">{reserved}</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl p-3.5 shadow-sm">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-primary block">Occupancy Rate</span>
          <div className="flex items-center gap-1.5 mt-1 select-none">
            <h4 className="text-base font-black text-primary leading-none">{occupancyPercent}%</h4>
            <div className="w-12 h-2 rounded bg-primary/15 overflow-hidden hidden lg:block shrink-0">
              <div className="h-full bg-primary rounded" style={{ width: `${occupancyPercent}%` }} />
            </div>
          </div>
          <span className="font-mono text-primary text-[8.5px] tracking-tight leading-none mt-1.5 block">
            {'■'.repeat(Math.round(occupancyPercent / 10))}
            {'□'.repeat(Math.max(0, 10 - Math.round(occupancyPercent / 10)))}
          </span>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl p-3.5 shadow-sm col-span-2 sm:col-span-1">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-textColor-muted block">Avg Seating SLA</span>
          <h4 className="text-base font-black text-slate-800 mt-1">42m</h4>
        </div>
      </div>

      {/* 3. Filtering & Floor Selector bar */}
      <div className="flex flex-col gap-4 shrink-0 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
        {/* Floor Selector Row */}
        <div>
          <FloorSelector />
        </div>

        {/* Divider Line */}
        <div className="h-px bg-primary/10 w-full" />

        {/* Search & Filters Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-start gap-4 lg:gap-6">
          {/* Search bar */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-textColor-light absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search table, captain..."
              className="h-10 w-full pl-9 pr-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary shadow-sm"
            />
          </div>

          {/* Status Filter buttons */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none max-w-full">
            {['All', 'Available', 'Occupied', 'Reserved', 'Bill Requested'].map((chip) => {
              const isActive = selectedStatusFilter === chip;
              return (
                <button
                  key={chip}
                  onClick={() => setStatusFilter(chip)}
                  className={`px-3 py-1.5 rounded-lg text-[9.5px] font-black uppercase tracking-wider border transition-colors outline-none whitespace-nowrap ${
                    isActive
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'bg-white text-textColor border-primary/10 hover:border-primary/20'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. HERO LAYOUT VIEW */}

      {/* GRID VIEW OR MOBILE LIST VIEW */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 select-none animate-fadeIn">
        {filteredTables.map((t) => (
          <div
            key={t.id}
            onClick={() => setSelectedTable(t)}
            className="bg-white border border-primary/10 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between min-h-[105px] h-32"
          >
            <div>
              <div className="flex justify-between items-start">
                <h4 className="text-xs font-black text-textColor">{t.number}</h4>
                <span className={`text-[8.5px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${
                  t.status === 'available' ? 'bg-success/10 text-success' :
                  t.status === 'occupied' ? 'bg-orange-500/10 text-orange-500' :
                  t.status === 'reserved' ? 'bg-amber-500/15 text-amber-600' :
                  t.status === 'bill-requested' ? 'bg-indigo-500/15 text-indigo-600' : 'bg-danger/10 text-danger'
                }`}>
                  {t.status}
                </span>
              </div>
              <span className="text-[9.5px] text-textColor-muted font-extrabold mt-1 block">
                Capacity: {t.capacity} Seats ({t.shape})
              </span>
            </div>

            {(t.status === 'occupied' || t.status === 'bill-requested') && (
              <div className="flex justify-between items-center text-[10px] font-bold border-t border-primary/5 pt-1.5 mt-1 text-textColor-muted">
                <span className="font-mono text-primary">{Math.floor((t.elapsedSeconds || 0) / 60)}m elapsed</span>
              </div>
            )}
          </div>
        ))}

        {filteredTables.length === 0 && (
          <div className="col-span-full py-16 text-center text-xs font-bold text-textColor-muted italic">
            No seating configurations match the active filter criteria.
          </div>
        )}
      </div>

      {/* Global Details Drawer Overlay */}
      {selectedTable && (
        <TableDetailsDrawer
          table={selectedTable}
          floorId={activeFloorId}
          onClose={() => setSelectedTable(null)}
        />
      )}

    </div>
  );
};
export default TableManagementPage;
