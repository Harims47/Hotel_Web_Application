import React from 'react';
import { BarChart3, TrendingUp, Clock, Users } from 'lucide-react';

export const TableAnalyticsView: React.FC = () => {
  const hourlyData = [
    { hour: '11:00 AM', utilization: 25 },
    { hour: '01:00 PM', utilization: 88 },
    { hour: '03:00 PM', utilization: 40 },
    { hour: '06:00 PM', utilization: 65 },
    { hour: '08:00 PM', utilization: 95 },
    { hour: '10:00 PM', utilization: 45 },
  ];

  const popularTables = [
    { number: 'Table 2', floor: 'Ground Floor', occupancyRate: 92, avgMinutes: 42 },
    { number: 'AC-2', floor: 'AC Hall', occupancyRate: 88, avgMinutes: 55 },
    { number: 'Table 6', floor: 'Ground Floor', occupancyRate: 85, avgMinutes: 68 },
    { number: 'Family-1', floor: 'Family Dining', occupancyRate: 80, avgMinutes: 72 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 select-none animate-fadeIn">
      
      {/* Visual Analytics bar chart (7 cols) */}
      <div className="md:col-span-7 bg-white rounded-2xl border border-primary/10 shadow-premium p-5 flex flex-col gap-4">
        <div className="flex items-center gap-2 border-b border-primary/5 pb-2.5">
          <BarChart3 className="w-5 h-5 text-primary" />
          <h4 className="text-xs font-black uppercase tracking-wider text-textColor">
            Hourly Floor Seating Utilization (%)
          </h4>
        </div>

        <div className="flex flex-col gap-3.5 mt-2">
          {hourlyData.map((d) => (
            <div key={d.hour} className="flex flex-col gap-1">
              <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-wider">
                <span>{d.hour}</span>
                <span className="text-primary font-black">{d.utilization}% Busy</span>
              </div>
              
              {/* Progress bar */}
              <div className="w-full h-2.5 rounded-full bg-primary/5 border border-primary/5 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    d.utilization > 80 
                      ? 'bg-danger' 
                      : d.utilization > 50 
                        ? 'bg-secondary' 
                        : 'bg-success'
                  }`}
                  style={{ width: `${d.utilization}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Sections & Turnaround stats (5 cols) */}
      <div className="md:col-span-5 flex flex-col gap-4">
        
        {/* Turnaround Average KPIs */}
        <div className="bg-white rounded-2xl border border-primary/10 shadow-premium p-4 flex justify-between items-center">
          <div>
            <span className="text-[8.5px] font-black uppercase tracking-wider text-textColor-muted block">
              Average Table Turnaround
            </span>
            <h3 className="text-lg font-black text-primary mt-1">48 mins</h3>
          </div>
          <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        {/* Popular Tables board */}
        <div className="bg-white rounded-2xl border border-primary/10 shadow-premium p-4 flex flex-col gap-3.5">
          <div className="flex items-center gap-2 border-b border-primary/5 pb-2">
            <TrendingUp className="w-4.5 h-4.5 text-primary" />
            <h5 className="text-[11px] font-black uppercase tracking-wider text-textColor">
              Peak Seating Section Utilization
            </h5>
          </div>

          <div className="flex flex-col gap-3">
            {popularTables.map((t) => (
              <div key={t.number} className="flex justify-between items-center gap-2">
                <div>
                  <h6 className="text-[11px] font-black text-textColor leading-tight">{t.number}</h6>
                  <span className="text-[8.5px] text-textColor-light font-bold block mt-0.5">{t.floor}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-black text-secondary">{t.occupancyRate}% Rate</span>
                  <p className="text-[8px] text-textColor-muted font-bold mt-0.5">Avg: {t.avgMinutes} mins</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
export default TableAnalyticsView;
