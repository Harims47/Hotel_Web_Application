import React, { useState } from 'react';
import { dashboardDataService } from '../../../services/mock/dashboard.data';

export const WeeklyRevenueChart: React.FC = () => {
  const chartData = dashboardDataService.getCharts();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const weeklyData = chartData?.weeklySales || [];

  if (weeklyData.length === 0) {
    return (
      <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex items-center justify-center h-72">
        <p className="text-xs text-textColor-muted font-semibold">No weekly data available</p>
      </div>
    );
  }

  // Calculate scales
  const width = 500;
  const height = 180;
  const paddingLeft = 40;
  const paddingRight = 10;
  const paddingTop = 20;
  const paddingBottom = 25;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const maxVal = Math.max(...weeklyData.flatMap((d) => [d.revenue, d.expenses]), 1000);

  const barWidth = 10;
  const barGap = 2;

  // Generate bar coordinates
  const items = weeklyData.map((d, idx) => {
    const dayX = paddingLeft + (idx * chartWidth) / (weeklyData.length - 1) + 10; // offset center
    const revH = (d.revenue / maxVal) * chartHeight;
    const expH = (d.expenses / maxVal) * chartHeight;

    return {
      day: d.day,
      revX: dayX - barWidth - barGap,
      revY: paddingTop + chartHeight - revH,
      revH,
      expX: dayX + barGap,
      expY: paddingTop + chartHeight - expH,
      expH,
      revVal: d.revenue,
      expVal: d.expenses,
    };
  });

  return (
    <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4">
      <div className="flex items-center justify-between select-none">
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-textColor">
            Weekly Sales & Expenses
          </h2>
          <p className="text-[11px] text-textColor-muted mt-0.5">
            Operational revenue comparison against cost of goods
          </p>
        </div>

        {/* Dynamic Tooltip */}
        <div className="text-right">
          {hoveredIdx !== null ? (
            <div className="animate-fadeIn text-xs leading-none">
              <span className="text-[10px] font-extrabold text-textColor-muted block">
                {items[hoveredIdx].day} Analytics
              </span>
              <div className="flex items-center gap-2 mt-1 font-bold">
                <span className="text-primary">Rev: ₹{Math.round(items[hoveredIdx].revVal / 1000)}k</span>
                <span className="text-textColor-light">/</span>
                <span className="text-textColor-muted">Exp: ₹{Math.round(items[hoveredIdx].expVal / 1000)}k</span>
              </div>
            </div>
          ) : (
            <span className="text-[10px] font-bold text-textColor-light uppercase tracking-wider block py-1 select-none">
              Hover bars for details
            </span>
          )}
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="relative w-full h-48 select-none">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full overflow-visible"
          preserveAspectRatio="none"
        >
          {/* Grid lines */}
          {Array.from({ length: 4 }).map((_, i) => {
            const gridY = paddingTop + (i * chartHeight) / 3;
            const gridVal = maxVal - (i * maxVal) / 3;
            return (
              <g key={i}>
                <line
                  x1={paddingLeft}
                  y1={gridY}
                  x2={width - paddingRight}
                  y2={gridY}
                  stroke="rgba(252, 128, 25, 0.06)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                {/* Y-Axis Label */}
                <text
                  x={paddingLeft - 8}
                  y={gridY + 3}
                  textAnchor="end"
                  className="fill-textColor-light font-bold text-[8px]"
                >
                  ₹{Math.round(gridVal / 1000)}k
                </text>
              </g>
            );
          })}

          {/* Bar Groups */}
          {items.map((item, idx) => (
            <g key={idx}>
              {/* Interaction Backdrop Area */}
              <rect
                x={item.revX - 8}
                y={paddingTop}
                width={barWidth * 2 + barGap * 2 + 16}
                height={chartHeight + 5}
                fill={hoveredIdx === idx ? 'rgba(252, 128, 25, 0.04)' : 'transparent'}
                className="cursor-pointer transition-all duration-150"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />

              {/* Revenue Bar */}
              <rect
                x={item.revX}
                y={item.revY}
                width={barWidth}
                height={item.revH}
                fill={hoveredIdx === idx ? '#FC8019' : 'rgba(252, 128, 25, 0.8)'}
                rx="3"
                className="transition-all duration-200"
              />

              {/* Expenses Bar */}
              <rect
                x={item.expX}
                y={item.expY}
                width={barWidth}
                height={item.expH}
                fill={hoveredIdx === idx ? '#6B7280' : 'rgba(107, 114, 128, 0.5)'}
                rx="3"
                className="transition-all duration-200"
              />

              {/* X Axis Label */}
              <text
                x={(item.revX + item.expX + barWidth) / 2}
                y={height - 5}
                textAnchor="middle"
                className="fill-textColor-light font-bold text-[8px]"
              >
                {item.day}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
