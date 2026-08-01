import React from 'react';
import { useAnalyticsStore } from '../../analytics/store/analyticsStore';
import { Layout, Compass, Users, Clock } from 'lucide-react';

export const TableAnalyticsView: React.FC = () => {
  const { branchMetrics, activeBranchCode } = useAnalyticsStore();
  const metrics = branchMetrics[activeBranchCode];

  if (!metrics) return null;

  // Calculate stats
  const totalOccupied = metrics.tableOccupancy.reduce((sum, item) => sum + item.occupied, 0);
  const totalTablesCount = metrics.tableOccupancy.reduce((sum, item) => sum + item.total, 0);
  const avgOccupancy = Math.round((totalOccupied / totalTablesCount) * 100);

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Table Performance & Occupancy
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Track floor utilization, average dining durations, and turnover intervals across sections
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Live Table Occupancy</span>
            <h4 className="text-lg font-black text-slate-800 mt-1.5 leading-none">
              {totalOccupied} / {totalTablesCount} Tables
            </h4>
          </div>
          <span className="text-[9px] font-bold text-textColor-light mt-2">
            Average Occupancy: {avgOccupancy}%
          </span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Avg Dining Duration</span>
            <h4 className="text-lg font-black text-primary mt-1.5 leading-none">44 Minutes</h4>
          </div>
          <span className="text-[9px] font-bold text-textColor-light mt-2 flex items-center gap-0.5">
            <Clock className="w-3.5 h-3.5" /> Benchmarked from POS seatings
          </span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[96px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted block">Table Turnover Rate</span>
            <h4 className="text-lg font-black text-success mt-1.5 leading-none">{metrics.tableTurnover} Turns / Day</h4>
          </div>
          <span className="text-[9px] font-bold text-success mt-2">
            Highest turnover: Ground Floor Veg
          </span>
        </div>
      </div>

      {/* Floor Utilization Section */}
      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
          <Layout className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Floor plan & section utilization
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.tableOccupancy.map((sec, idx) => {
            const utilization = Math.round((sec.occupied / sec.total) * 100);
            return (
              <div
                key={idx}
                className="bg-slate-50 border border-primary/5 rounded-xl p-4.5 flex flex-col gap-3 hover:shadow-premium transition-all duration-200"
              >
                <div className="flex justify-between items-start w-full">
                  <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide truncate max-w-[130px]" title={sec.section}>
                    {sec.section.split(' ').slice(0, 2).join(' ')}
                  </span>
                  <span className="text-[8px] font-black uppercase bg-primary/10 text-primary px-1.5 py-0.5 rounded shrink-0">
                    {utilization}% occupied
                  </span>
                </div>
                
                <div className="flex flex-col gap-1 text-[9px] font-bold text-textColor-light">
                  <div className="flex justify-between items-center">
                    <span>Tables Occupied</span>
                    <span className="text-slate-700 font-extrabold">{sec.occupied} / {sec.total}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Avg Dining Time</span>
                    <span className="text-slate-700 font-extrabold">{sec.duration} Mins</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Section Rating</span>
                    <span className="text-primary font-black flex items-center gap-0.5">★ {sec.rating}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
