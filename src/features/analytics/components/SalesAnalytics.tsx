import React, { useState } from 'react';
import { useAnalyticsStore } from '../store/analyticsStore';
import { CreditCard, Sparkles, TrendingUp, Monitor } from 'lucide-react';

export const SalesAnalytics: React.FC = () => {
  const { branchMetrics, activeBranchCode } = useAnalyticsStore();
  const metrics = branchMetrics[activeBranchCode];

  const [hoveredHourIdx, setHoveredHourIdx] = useState<number | null>(null);
  const [hoveredDayIdx, setHoveredDayIdx] = useState<number | null>(null);
  const [hoveredDonutIdx, setHoveredDonutIdx] = useState<number | null>(null);

  if (!metrics) return null;

  // Custom SVG Hourly Line/Area settings
  const widthH = 500;
  const heightH = 150;
  const paddingH = { left: 40, right: 10, top: 15, bottom: 20 };
  const maxValH = Math.max(...metrics.hourlySales.map(d => d.sales), 5000);
  const hourlyPoints = metrics.hourlySales.map((d, idx) => {
    const x = paddingH.left + (idx * (widthH - paddingH.left - paddingH.right)) / (metrics.hourlySales.length - 1);
    const y = heightH - paddingH.bottom - (d.sales / maxValH) * (heightH - paddingH.top - paddingH.bottom);
    return { x, y, hour: d.hour, sales: d.sales, orders: d.orders };
  });
  const linePathH = hourlyPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPathH = `${linePathH} L ${hourlyPoints[hourlyPoints.length - 1].x} ${heightH - paddingH.bottom} L ${hourlyPoints[0].x} ${heightH - paddingH.bottom} Z`;

  // Custom SVG Daily Settings
  const widthD = 500;
  const heightD = 150;
  const paddingD = { left: 40, right: 10, top: 15, bottom: 20 };
  const maxValD = Math.max(...metrics.dailySales.map(d => d.revenue), 10000);
  const dailyPoints = metrics.dailySales.map((d, idx) => {
    const x = paddingD.left + (idx * (widthD - paddingD.left - paddingD.right)) / (metrics.dailySales.length - 1);
    const y = heightD - paddingD.bottom - (d.revenue / maxValD) * (heightD - paddingD.top - paddingD.bottom);
    return { x, y, date: d.date, revenue: d.revenue, profit: d.profit };
  });
  const linePathD = dailyPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPathD = `${linePathD} L ${dailyPoints[dailyPoints.length - 1].x} ${heightD - paddingD.bottom} L ${dailyPoints[0].x} ${heightD - paddingD.bottom} Z`;

  // Donut values
  const totalPayments = metrics.paymentDistribution.reduce((sum, p) => sum + p.amount, 0);
  const radius = 35;
  const strokeWidth = 12;
  const circ = 2 * Math.PI * radius; // ~219.91
  let accumulatedPct = 0;
  const donutSegments = metrics.paymentDistribution.map((p) => {
    const percentage = p.amount / totalPayments;
    const strokeDasharray = `${percentage * circ} ${circ}`;
    const strokeDashoffset = -accumulatedPct * circ;
    accumulatedPct += percentage;
    return { ...p, percentage: Math.round(percentage * 100), strokeDasharray, strokeDashoffset };
  });

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Sales Trends & Payment Integrations
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Analyze hourly peak traffic, daily sales timelines, invoice values, and billing channel distributions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Hourly sales trend area */}
        <div className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center select-none border-b border-primary/5 pb-2.5">
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-textColor">
                Hourly Peak Sales Today
              </h4>
              <p className="text-[9px] text-textColor-muted font-bold uppercase mt-0.5">
                Hourly invoice values and customer density
              </p>
            </div>
            {hoveredHourIdx !== null && (
              <div className="text-right">
                <span className="text-[9px] font-black text-slate-800 uppercase block">{hourlyPoints[hoveredHourIdx].hour}</span>
                <span className="text-xs font-black text-primary block leading-none">₹{hourlyPoints[hoveredHourIdx].sales.toLocaleString()}</span>
              </div>
            )}
          </div>
          <svg viewBox={`0 0 ${widthH} ${heightH}`} className="w-full overflow-visible">
            <defs>
              <linearGradient id="salesGlowH" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DC2626" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#DC2626" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            {/* Grid lines */}
            {Array.from({ length: 4 }).map((_, i) => {
              const gridY = paddingH.top + (i * (heightH - paddingH.top - paddingH.bottom)) / 3;
              return <line key={i} x1={paddingH.left} y1={gridY} x2={widthH - paddingH.right} y2={gridY} stroke="#F1F5F9" strokeWidth="1" />;
            })}
            <path d={areaPathH} fill="url(#salesGlowH)" />
            <path d={linePathH} fill="none" stroke="#DC2626" strokeWidth="2.5" />
            {hourlyPoints.map((p, idx) => (
              <circle
                key={idx}
                cx={p.x}
                cy={p.y}
                r={hoveredHourIdx === idx ? 5 : 3.5}
                fill="#DC2626"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                className="cursor-pointer transition-all duration-150"
                onMouseEnter={() => setHoveredHourIdx(idx)}
                onMouseLeave={() => setHoveredHourIdx(null)}
              />
            ))}
          </svg>
        </div>

        {/* Daily sales timeline area */}
        <div className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center select-none border-b border-primary/5 pb-2.5">
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-textColor">
                Daily Sales Revenue Timeline
              </h4>
              <p className="text-[9px] text-textColor-muted font-bold uppercase mt-0.5">
                7-day net revenue changes
              </p>
            </div>
            {hoveredDayIdx !== null && (
              <div className="text-right">
                <span className="text-[9px] font-black text-slate-800 uppercase block">{dailyPoints[hoveredDayIdx].date}</span>
                <span className="text-xs font-black text-primary block leading-none">₹{dailyPoints[hoveredDayIdx].revenue.toLocaleString()}</span>
              </div>
            )}
          </div>
          <svg viewBox={`0 0 ${widthD} ${heightD}`} className="w-full overflow-visible">
            <defs>
              <linearGradient id="salesGlowD" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22C55E" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#22C55E" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            {/* Grid lines */}
            {Array.from({ length: 4 }).map((_, i) => {
              const gridY = paddingD.top + (i * (heightD - paddingD.top - paddingD.bottom)) / 3;
              return <line key={i} x1={paddingD.left} y1={gridY} x2={widthD - paddingD.right} y2={gridY} stroke="#F1F5F9" strokeWidth="1" />;
            })}
            <path d={areaPathD} fill="url(#salesGlowD)" />
            <path d={linePathD} fill="none" stroke="#22C55E" strokeWidth="2.5" />
            {dailyPoints.map((p, idx) => (
              <circle
                key={idx}
                cx={p.x}
                cy={p.y}
                r={hoveredDayIdx === idx ? 5 : 3.5}
                fill="#22C55E"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                className="cursor-pointer transition-all duration-150"
                onMouseEnter={() => setHoveredDayIdx(idx)}
                onMouseLeave={() => setHoveredDayIdx(null)}
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Payment splits donut */}
        <div className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <CreditCard className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Payment Channel Distribution
            </h4>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center">
            <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                <circle cx="50" cy="50" r={radius} fill="transparent" stroke="#FFF8F2" strokeWidth={strokeWidth} />
                {donutSegments.map((seg, idx) => (
                  <circle
                    key={seg.method}
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="transparent"
                    stroke={seg.color}
                    strokeWidth={hoveredDonutIdx === idx ? strokeWidth + 2 : strokeWidth}
                    strokeDasharray={seg.strokeDasharray}
                    strokeDashoffset={seg.strokeDashoffset}
                    className="transition-all duration-200 cursor-pointer origin-center"
                    style={{ transformOrigin: '50% 50%' }}
                    onMouseEnter={() => setHoveredDonutIdx(idx)}
                    onMouseLeave={() => setHoveredDonutIdx(null)}
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center select-none pointer-events-none">
                {hoveredDonutIdx !== null ? (
                  <div className="animate-fadeIn">
                    <span className="text-[9px] font-black text-textColor-muted uppercase block">{donutSegments[hoveredDonutIdx].method}</span>
                    <span className="text-sm font-black text-slate-800 block mt-0.5">{donutSegments[hoveredDonutIdx].percentage}%</span>
                  </div>
                ) : (
                  <div>
                    <span className="text-[8.5px] font-bold text-textColor-light uppercase block">Total UPI</span>
                    <span className="text-xs font-black text-slate-800 block mt-0.5">50% Share</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 w-full text-[9px] font-black">
              {donutSegments.map((seg, idx) => (
                <div 
                  key={seg.method} 
                  className={`flex items-center justify-between p-1.5 rounded-lg transition-all ${hoveredDonutIdx === idx ? 'bg-slate-50' : ''}`}
                  onMouseEnter={() => setHoveredDonutIdx(idx)}
                  onMouseLeave={() => setHoveredDonutIdx(null)}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-md" style={{ backgroundColor: seg.color }} />
                    <span className="text-textColor-light uppercase">{seg.method}</span>
                  </div>
                  <span className="text-slate-850">₹{seg.amount.toLocaleString()} ({seg.percentage}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cancellation and discounts */}
        <div className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <TrendingUp className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Discounts, cancellations & refund ratios
            </h4>
          </div>

          <div className="flex flex-col gap-4 text-xs font-bold text-textColor">
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center text-[10px] text-textColor-light">
                <span>Today's Total Discounts Given</span>
                <span className="font-extrabold text-slate-800">₹4,250 (3.4% of Sales)</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full rounded-full" style={{ width: '3.4%' }} />
              </div>
            </div>

            <div className="flex flex-col gap-1.5 border-t border-primary/5 pt-3.5">
              <div className="flex justify-between items-center text-[10px] text-textColor-light">
                <span>Cancellation Rate (KOT Void)</span>
                <span className="font-extrabold text-slate-800">0.8% of Total Orders</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-danger h-full rounded-full" style={{ width: '0.8%' }} />
              </div>
            </div>

            <div className="flex flex-col gap-1.5 border-t border-primary/5 pt-3.5">
              <div className="flex justify-between items-center text-[10px] text-textColor-light">
                <span>Refund Rate (Post-payment)</span>
                <span className="font-extrabold text-slate-800">0.2% of Total Orders</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: '0.2%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
