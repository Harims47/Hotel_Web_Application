import React from 'react';
import { BarChart3 } from 'lucide-react';

interface KitchenThroughputChartProps {
  isDark: boolean;
}

export const KitchenThroughputChart: React.FC<KitchenThroughputChartProps> = ({ isDark }) => {
  const data = [
    { time: '09:00 AM', count: 18, percentage: 35 },
    { time: '12:00 PM', count: 42, percentage: 85 },
    { time: '03:00 PM', count: 12, percentage: 24 },
    { time: '06:00 PM', count: 50, percentage: 100 },
    { time: '09:00 PM', count: 32, percentage: 64 },
  ];

  return (
    <div className={`p-5 rounded-2xl border shadow-sm flex flex-col gap-4 select-none ${
      isDark ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-primary/10 text-slate-800'
    }`}>
      {/* Title */}
      <div className="flex items-center gap-2 border-b border-primary/5 pb-2.5 shrink-0">
        <BarChart3 className="w-5 h-5 text-primary" />
        <h4 className="text-xs font-black uppercase tracking-wider">
          Hourly KOT Throughput
        </h4>
      </div>

      {/* Bar Chart list */}
      <div className="flex flex-col gap-3">
        {data.map((d) => (
          <div key={d.time} className="flex flex-col gap-1">
            <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-wider">
              <span>{d.time}</span>
              <span className="text-primary font-black">{d.count} KOTs</span>
            </div>
            
            {/* Visual Bar tracks */}
            <div className="w-full h-2 rounded-full overflow-hidden bg-primary/10 border border-primary/5">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${d.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
export default KitchenThroughputChart;
