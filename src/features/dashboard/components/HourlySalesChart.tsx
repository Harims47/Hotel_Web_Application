import React, { useState } from 'react';
import { dashboardDataService } from '../../../services/mock/dashboard.data';

export const HourlySalesChart: React.FC = () => {
  const chartData = dashboardDataService.getCharts();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const hourlyData = chartData?.hourlySales || [];

  if (hourlyData.length === 0) {
    return (
      <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex items-center justify-center h-72">
        <p className="text-xs text-textColor-muted font-semibold">No hourly data available</p>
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

  const maxVal = Math.max(...hourlyData.map((d) => d.sales), 1000);

  // Generate SVG coordinates
  const points = hourlyData.map((d, idx) => {
    const x = paddingLeft + (idx * chartWidth) / (hourlyData.length - 1);
    const y = paddingTop + chartHeight - (d.sales / maxVal) * chartHeight;
    return { x, y, label: d.hour, val: d.sales, count: d.orders };
  });

  // Construct SVG Path
  const linePath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - paddingBottom} L ${points[0].x} ${height - paddingBottom} Z`;

  return (
    <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4">
      <div className="flex items-center justify-between select-none">
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-textColor">
            Hourly Peak Sales
          </h2>
          <p className="text-[11px] text-textColor-muted mt-0.5">
            Operational cash flow trends by time interval
          </p>
        </div>
        
        {/* Dynamic Tooltip */}
        <div className="text-right">
          {hoveredIdx !== null ? (
            <div className="animate-fadeIn">
              <span className="text-[10px] font-extrabold text-textColor-muted block">
                {points[hoveredIdx].label}
              </span>
              <span className="text-sm font-extrabold text-primary">
                ₹{points[hoveredIdx].val.toLocaleString('en-IN')}
              </span>
              <span className="text-[9px] font-bold text-textColor-light block leading-none mt-0.5">
                ({points[hoveredIdx].count} Orders)
              </span>
            </div>
          ) : (
            <span className="text-[10px] font-bold text-textColor-light uppercase tracking-wider block py-1 select-none">
              Hover points for detail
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
          {/* Gradient Fill Definition */}
          <defs>
            <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FC8019" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#FC8019" stopOpacity="0.0" />
            </linearGradient>
          </defs>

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

          {/* Filled Area */}
          <path d={areaPath} fill="url(#chartGlow)" />

          {/* Line Plot */}
          <path
            d={linePath}
            fill="none"
            stroke="#FC8019"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Circles & Interaction Targets */}
          {points.map((p, idx) => (
            <g key={idx}>
              {/* Interactive Target Area */}
              <circle
                cx={p.x}
                cy={p.y}
                r="10"
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
              {/* Visible Indicator Point */}
              <circle
                cx={p.x}
                cy={p.y}
                r={hoveredIdx === idx ? '5' : '3.5'}
                fill={hoveredIdx === idx ? '#FC8019' : '#FFFFFF'}
                stroke="#FC8019"
                strokeWidth={hoveredIdx === idx ? '2' : '1.8'}
                className="pointer-events-none transition-all duration-150"
              />
            </g>
          ))}

          {/* X Axis Labels */}
          {points.map((p, idx) => (
            <text
              key={idx}
              x={p.x}
              y={height - 5}
              textAnchor="middle"
              className="fill-textColor-light font-bold text-[8px]"
            >
              {p.label.replace(' AM', '').replace(' PM', '')}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
};
