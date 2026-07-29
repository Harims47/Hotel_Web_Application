import React, { useState } from 'react';
import { dashboardDataService } from '../../../services/mock/dashboard.data';

export const CategorySalesChart: React.FC = () => {
  const chartData = dashboardDataService.getCharts();
  const categories = chartData?.categorySales || [];
  
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (categories.length === 0) {
    return (
      <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex items-center justify-center h-72">
        <p className="text-xs text-textColor-muted font-semibold">No category data available</p>
      </div>
    );
  }

  // Calculate total
  const totalValue = categories.reduce((sum, c) => sum + c.value, 0);

  // SVG parameters
  const radius = 35;
  const strokeWidth = 14;
  const circ = 2 * Math.PI * radius; // ~219.91

  let accumulatedPercent = 0;

  const segments = categories.map((cat, idx) => {
    const percentage = cat.value / totalValue;
    const strokeDasharray = `${percentage * circ} ${circ}`;
    // SVG circle starts at 3 o'clock. We offset it to start at 12 o'clock (-90 degrees)
    // by subtracting accumulated percent * circ
    const strokeDashoffset = -accumulatedPercent * circ;
    
    const segmentData = {
      ...cat,
      percentage: Math.round(percentage * 100),
      strokeDasharray,
      strokeDashoffset,
    };
    accumulatedPercent += percentage;
    return segmentData;
  });

  return (
    <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-5 justify-between">
      <div className="select-none">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-textColor">
          Top Categories
        </h2>
        <p className="text-[11px] text-textColor-muted mt-0.5">
          Sales distribution by menu classifications
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6 justify-center">
        {/* Donut graphic */}
        <div className="relative w-36 h-36 select-none shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
            {/* Center Background Circle */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="transparent"
              stroke="#FFF8F2"
              strokeWidth={strokeWidth}
            />

            {/* Segments */}
            {segments.map((seg, idx) => (
              <circle
                key={seg.category}
                cx="50"
                cy="50"
                r={radius}
                fill="transparent"
                stroke={seg.color}
                strokeWidth={hoveredIdx === idx ? strokeWidth + 2.5 : strokeWidth}
                strokeDasharray={seg.strokeDasharray}
                strokeDashoffset={seg.strokeDashoffset}
                className="transition-all duration-200 cursor-pointer origin-center"
                style={{
                  transformOrigin: '50% 50%',
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            ))}
          </svg>

          {/* Center Text Labels */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center select-none pointer-events-none">
            {hoveredIdx !== null ? (
              <div className="animate-fadeIn">
                <span className="text-[9px] font-extrabold text-textColor-muted uppercase tracking-wider block max-w-[80px] truncate leading-none">
                  {segments[hoveredIdx].category.split(' ')[0]}
                </span>
                <span className="text-sm font-extrabold text-textColor block mt-1 leading-none">
                  {segments[hoveredIdx].percentage}%
                </span>
              </div>
            ) : (
              <div>
                <span className="text-[9px] font-extrabold text-textColor-muted uppercase tracking-wider block leading-none">
                  Total
                </span>
                <span className="text-xs font-extrabold text-textColor block mt-1 leading-none">
                  ₹{Math.round(totalValue / 1000)}k
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Legend Indicators List */}
        <div className="flex flex-col gap-2.5 w-full select-none">
          {segments.map((seg, idx) => (
            <div
              key={seg.category}
              className={`flex items-center justify-between p-2 rounded-xl border transition-all duration-150 cursor-pointer ${
                hoveredIdx === idx
                  ? 'border-primary/20 bg-primary/5'
                  : 'border-primary/5 bg-transparent hover:bg-primary-50/20'
              }`}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
                <span className="text-xs font-bold text-textColor-muted">{seg.category}</span>
              </div>
              <span className="text-xs font-extrabold text-textColor">
                ₹{seg.value.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
