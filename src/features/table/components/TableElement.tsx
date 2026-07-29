import React, { useState } from 'react';
import { TableConfig } from '../../restaurant/types/setup';
import { useTableStore } from '../store/tableStore';
import { motion } from 'framer-motion';
import { Play, Calendar, RefreshCw, DollarSign, Brush, Check } from 'lucide-react';

interface TableElementProps {
  table: TableConfig;
  floorId: string;
  onSelectTable: (table: TableConfig) => void;
  isDragEnabled: boolean;
}

const STATUS_METRICS = {
  available: { color: 'border-success text-success bg-success/5 shadow-success/10', label: 'Available', badge: 'bg-success text-white' },
  occupied: { color: 'border-orange-500 text-orange-500 bg-orange-500/5 shadow-orange-500/10', label: 'Occupied', badge: 'bg-orange-500 text-white' },
  reserved: { color: 'border-blue-500 text-blue-500 bg-blue-500/5 shadow-blue-500/10', label: 'Reserved', badge: 'bg-blue-500 text-white' },
  cleaning: { color: 'border-slate-400 text-slate-500 bg-slate-400/5 shadow-slate-400/5', label: 'Cleaning', badge: 'bg-slate-400 text-white' },
  inactive: { color: 'border-danger text-danger bg-danger/5 shadow-danger/5 opacity-40', label: 'Merged', badge: 'bg-danger text-white' }
};

export const TableElement: React.FC<TableElementProps> = ({
  table,
  floorId,
  onSelectTable,
  isDragEnabled
}) => {
  const startDineIn = useTableStore((state) => state.startDineIn);
  const reserveTable = useTableStore((state) => state.reserveTable);
  const markCleaning = useTableStore((state) => state.markCleaning);
  const markAvailable = useTableStore((state) => state.markAvailable);

  const [isHovered, setIsHovered] = useState(false);

  // Time formatter
  const getElapsedString = (totalSecs?: number) => {
    if (totalSecs === undefined) return '';
    const mins = Math.floor(totalSecs / 60);
    if (mins < 60) return `${mins}m`;
    const hrs = Math.floor(mins / 60);
    const leftMins = mins % 60;
    return `${hrs}h ${leftMins}m`;
  };

  // Timer SLA color
  const getTimerColor = (totalSecs?: number) => {
    if (totalSecs === undefined) return 'text-slate-400';
    if (totalSecs < 1800) return 'text-success font-black'; // <30m
    if (totalSecs < 3600) return 'text-amber-500 font-black'; // 30-60m
    return 'text-danger font-black animate-pulse'; // >1h
  };

  const status = STATUS_METRICS[table.status] || STATUS_METRICS.available;

  // Render Chairs helpers
  const renderChairs = (count: number) => {
    return (
      <div className="absolute inset-0 -z-10 pointer-events-none">
        {/* Simple dots around table to represent chairs */}
        {Array.from({ length: Math.min(count, 8) }).map((_, idx) => {
          const angle = (idx * 360) / Math.min(count, 8);
          const rad = (angle * Math.PI) / 180;
          // Offset based on angle
          const radius = table.shape === 'round' ? 36 : 42;
          const xOffset = Math.cos(rad) * radius;
          const yOffset = Math.sin(rad) * radius;
          return (
            <span
              key={idx}
              className={`absolute w-2.5 h-2.5 rounded-full border border-primary/10 bg-white/95 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 shadow-sm`}
              style={{
                transform: `translate(${xOffset}px, ${yOffset}px)`
              }}
            />
          );
        })}
      </div>
    );
  };

  // Resolve colors dynamically to support alerts
  const getTableColorClasses = () => {
    if (table.status === 'occupied' && table.elapsedSeconds !== undefined) {
      if (table.elapsedSeconds > 5400) { // 90m -> red alert pulse!
        return 'border-danger text-danger bg-red-500/10 animate-pulse shadow-danger/25 border-[3px]';
      }
      if (table.elapsedSeconds > 2700) { // 45m -> orange alert pulse!
        return 'border-orange-500 text-orange-600 bg-orange-500/10 animate-pulse shadow-orange-500/20';
      }
    }
    return status.color;
  };

  // Render Table Layout shape details
  const renderTableShape = () => {
    const commonClasses = `w-[90px] h-[90px] border-2 rounded-2xl flex flex-col items-center justify-center relative cursor-pointer select-none transition-all duration-300 shadow-sm hover:shadow-premium hover:-translate-y-1 hover:border-primary/50 ${getTableColorClasses()}`;

    switch (table.shape) {
      case 'round':
        return (
          <div className={`${commonClasses} rounded-full`}>
            {renderChairs(table.capacity)}
            {renderContent()}
          </div>
        );
      case 'square':
        return (
          <div className={`${commonClasses} rounded-xl`}>
            {renderChairs(table.capacity)}
            {renderContent()}
          </div>
        );
      case 'large-family':
        return (
          <div className={`${commonClasses} w-[130px] rounded-xl`}>
            {renderChairs(table.capacity)}
            {renderContent()}
          </div>
        );
      case 'private-cabin':
        return (
          <div className={`${commonClasses} bg-slate-950/5 border-double border-4`}>
            {renderChairs(table.capacity)}
            {renderContent()}
          </div>
        );
      case 'bar-counter':
        return (
          <div className={`${commonClasses} w-[65px] rounded-lg`}>
            {renderChairs(table.capacity)}
            {renderContent()}
          </div>
        );
      default: // rectangle
        return (
          <div className={`${commonClasses} w-[115px]`}>
            {renderChairs(table.capacity)}
            {renderContent()}
          </div>
        );
    }
  };

  const renderContent = () => {
    const getStatusIconEmoji = (st: string) => {
      switch (st) {
        case 'available': return '🟢';
        case 'occupied': return '🟠';
        case 'reserved': return '🔵';
        case 'cleaning': return '⚪';
        default: return '🔴';
      }
    };

    return (
      <div className="flex flex-col items-center justify-center text-center p-1">
        <span className="text-[10.5px] font-black tracking-wide leading-none whitespace-nowrap">
          {getStatusIconEmoji(table.status)} {table.number}
        </span>
        
        {/* Occupied seating timers & detailed info badges */}
        {table.status === 'occupied' && table.elapsedSeconds !== undefined ? (
          <div className="flex flex-col gap-0.5 mt-1 select-none text-[8.5px] font-extrabold text-textColor-muted">
            {table.shape !== 'bar-counter' && (
              <>
                <span className="opacity-75 block max-w-[80px] truncate">👤 {table.captain || 'Hari'}</span>
                <span className="text-slate-800">👥 {table.capacity} Guests</span>
              </>
            )}
            {table.shape === 'bar-counter' && (
              <span className="text-slate-800">👥 {table.capacity}G</span>
            )}
            <span className={`font-mono text-[9px] mt-0.5 ${getTimerColor(table.elapsedSeconds)}`}>
              ⏱️ {getElapsedString(table.elapsedSeconds)}
            </span>
            <span className="text-primary font-black text-[9.5px] mt-0.5">
              ₹{(table.capacity * 220).toLocaleString()}
            </span>
          </div>
        ) : (
          <span className="text-[8.5px] text-textColor-muted font-bold block mt-1.5 leading-none">
            {table.capacity} Seats
          </span>
        )}

        {/* Reserved name badge */}
        {table.status === 'reserved' && (
          <span className="text-[8px] font-black uppercase text-blue-500 tracking-wider truncate max-w-[65px] mt-1.5 leading-none">
            {table.currentGuestName || 'Reserved'}
          </span>
        )}

        {/* Cleaning badge */}
        {table.status === 'cleaning' && (
          <span className="text-[8px] font-black uppercase text-slate-500 tracking-wider mt-1.5 leading-none animate-pulse">
            Cleaning
          </span>
        )}
      </div>
    );
  };

  const handleDragEnd = (event: any, info: any) => {
    // Access parent offset layout bounds
    const updateTable = useRestaurantStore.getState().updateTable;
    // Extract new coords
    const nextX = Math.round(table.x + info.offset.x);
    const nextY = Math.round(table.y + info.offset.y);
    updateTable(floorId, table.id, { x: nextX, y: nextY });
  };

  return (
    <motion.div
      drag={isDragEnabled}
      dragMomentum={false}
      dragElastic={0}
      onDragEnd={handleDragEnd}
      style={{
        position: 'absolute',
        left: table.x,
        top: table.y,
        zIndex: isHovered ? 20 : 10
      }}
      onClick={() => onSelectTable(table)}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="outline-none"
    >
      {renderTableShape()}
    </motion.div>
  );
};
export default TableElement;
