import React from 'react';
import { TableConfig } from '../../restaurant/types/setup';
import { TableElement } from './TableElement';
import { Layers, HelpCircle } from 'lucide-react';

interface FloorPlanLayoutProps {
  tables: TableConfig[];
  floorId: string;
  onSelectTable: (table: TableConfig) => void;
  isDragEnabled: boolean;
  showHeatmap: boolean;
}

export const FloorPlanLayout: React.FC<FloorPlanLayoutProps> = ({
  tables,
  floorId,
  onSelectTable,
  isDragEnabled,
  showHeatmap
}) => {
  // Exclude inactive child tables from mapping directly (they render inside parent if merged, or hide completely)
  const visibleTables = tables.filter((t) => t.status !== 'inactive');

  const occupiedCount = tables.filter((t) => t.status === 'occupied').length;
  const activeTablesCount = tables.filter((t) => t.status !== 'inactive').length;
  const occupancyRate = activeTablesCount > 0 ? Math.round((occupiedCount / activeTablesCount) * 100) : 0;

  // Resolve Floor Heat Level
  const getFloorHeat = () => {
    if (occupancyRate < 40) return { label: 'Plenty of tables available', bg: 'bg-success/5 border-success/15 text-success', border: 'border-success/30', color: 'text-success' };
    if (occupancyRate < 80) return { label: 'Moderately busy floor plan', bg: 'bg-amber-500/5 border-amber-500/15 text-amber-500', border: 'border-amber-500/30', color: 'text-amber-500' };
    return { label: 'Near peak floor occupancy', bg: 'bg-danger/5 border-danger/15 text-danger', border: 'border-danger/30', color: 'text-danger' };
  };

  const heat = getFloorHeat();

  const isFloorEmpty = occupiedCount === 0;

  return (
    <div 
      className={`relative flex-grow h-[520px] rounded-2xl border transition-all duration-500 flex flex-col justify-between overflow-hidden select-none p-4 ${
        showHeatmap 
          ? `${heat.bg} ${heat.border}` 
          : 'bg-white border-primary/10'
      }`}
      style={{
        backgroundImage: isDragEnabled ? 'radial-gradient(#e2e8f0 1.5px, transparent 1.5px)' : 'none',
        backgroundSize: '20px 20px'
      }}
    >
      
      {/* Upper Layout header with Heat overlay details */}
      <div className="flex justify-between items-center z-20 pointer-events-none select-none">
        <div className="flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-primary" />
          <span className="text-[10px] font-black uppercase tracking-wider text-textColor">
            Restaurant Floor Layout
          </span>
        </div>

        {showHeatmap && (
          <div className={`px-3 py-1 rounded-xl border text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5 bg-white shadow-sm ${heat.color} ${heat.border}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping" />
            <span>Heatmap Mode: {heat.label} ({occupancyRate}% Occupancy)</span>
          </div>
        )}
      </div>

      {/* Visual Restaurant Map Board (Contains tables elements) */}
      <div className="absolute inset-0 z-10 p-5 mt-8 overflow-hidden">
        {/* Alignment snap guides under Edit Mode */}
        {isDragEnabled && (
          <>
            <div className="absolute inset-x-5 top-1/2 border-t border-dashed border-red-500/20 pointer-events-none z-0" />
            <div className="absolute left-1/2 inset-y-5 border-l border-dashed border-red-500/20 pointer-events-none z-0" />
            <div className="absolute inset-5 border border-dashed border-red-500/10 pointer-events-none z-0" />
          </>
        )}

        {/* Visual Floor Decor Landmarks */}
        <div className="absolute left-2.5 top-[40%] bg-slate-900/5 border border-dashed border-slate-900/15 px-2 py-1 rounded text-[8px] font-black uppercase text-slate-500 flex items-center gap-1 select-none pointer-events-none z-0">
          🚪 Entrance
        </div>
        <div className="absolute left-[35%] top-1 bg-slate-900/5 border border-dashed border-slate-900/15 px-2.5 py-1 rounded text-[8px] font-black uppercase text-slate-500 flex items-center gap-1 select-none pointer-events-none z-0">
          👩‍🍳 Kitchen Door
        </div>
        <div className="absolute right-4 top-4 bg-slate-900/5 border border-dashed border-slate-900/15 px-2.5 py-1 rounded text-[8px] font-black uppercase text-slate-500 flex items-center gap-1 select-none pointer-events-none z-0">
          💵 Cash Counter
        </div>
        <div className="absolute right-4 bottom-16 bg-slate-900/5 border border-dashed border-slate-900/15 px-2.5 py-1 rounded text-[8px] font-black uppercase text-slate-500 flex items-center gap-1 select-none pointer-events-none z-0">
          🧼 Wash Area
        </div>
        <div className="absolute left-4 bottom-16 bg-slate-900/5 border border-dashed border-slate-900/15 px-2.5 py-1 rounded text-[8px] font-black uppercase text-slate-500 flex items-center gap-1 select-none pointer-events-none z-0">
          🛋️ Waiting Lounge
        </div>

        {/* Structural Pillars */}
        <div className="absolute left-[30%] top-[45%] w-6 h-6 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-[7px] font-black text-slate-400 select-none pointer-events-none z-0">
          P1
        </div>
        <div className="absolute left-[65%] top-[55%] w-6 h-6 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-[7px] font-black text-slate-400 select-none pointer-events-none z-0">
          P2
        </div>

        {/* Visual Walls, Exits decor overlays */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-20 bg-slate-900/30 rounded-r-lg z-0" title="Main Entrance Gate" />
        <div className="absolute right-0 top-1/4 w-1.5 h-14 bg-red-500/40 rounded-l-lg flex items-center justify-center z-0" title="Fire Escape Route">
          <span className="text-[8px] text-white rotate-90 font-black uppercase tracking-tighter">Exit</span>
        </div>
        <div className="absolute top-0 left-1/3 w-32 h-1.5 bg-slate-900/35 rounded-b-lg z-0" title="Main Kitchen Area Border" />

        {/* DRAGGABLE TABLES CONTAINER */}
        <div className="relative w-full h-full">
          {visibleTables.map((table) => (
            <TableElement
              key={table.id}
              table={table}
              floorId={floorId}
              onSelectTable={onSelectTable}
              isDragEnabled={isDragEnabled}
            />
          ))}

          {/* Empty State Overlay (Waiting for first customer) */}
          {isFloorEmpty && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/50 backdrop-blur-[0.5px] pointer-events-none z-0">
              <span className="text-4xl animate-bounce">🍽️</span>
              <div className="text-center max-w-xs">
                <h5 className="text-[12px] font-black text-textColor uppercase tracking-wider">
                  Ready for Dining
                </h5>
                <p className="text-[9.5px] text-textColor-muted font-bold mt-1">
                  All tables are available. Waiting for the first customer of this shift.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Visual Color Legend */}
      <div className="flex justify-between items-center z-20 border-t border-primary/5 pt-3.5 mt-auto select-none pointer-events-none">
        <div className="flex flex-wrap gap-3.5 text-[9px] font-extrabold uppercase text-textColor-muted">
          <span className="flex items-center gap-1">🟢 Available</span>
          <span className="flex items-center gap-1">🟠 Occupied</span>
          <span className="flex items-center gap-1">🔵 Reserved</span>
          <span className="flex items-center gap-1">⚪ Cleaning</span>
          <span className="flex items-center gap-1">🔴 Merged</span>
        </div>
        
        {isDragEnabled && (
          <span className="text-[9px] font-black uppercase tracking-wider text-primary animate-pulse">
            ✋ DRAG MODE ENABLED
          </span>
        )}
      </div>

    </div>
  );
};
export default FloorPlanLayout;
