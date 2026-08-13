import React, { useState } from 'react';
import { useAnalyticsStore } from '../store/analyticsStore';
import { Sparkles, TrendingUp, AlertTriangle, Calendar, Award, Zap, ChevronRight, Activity, Users, Flame, Layout, Sun, Target, Clock, ArrowUpRight } from 'lucide-react';
import { toast } from 'sonner';

export const AnalyticsOverview: React.FC = () => {
  const { branchMetrics, activeBranchCode, setActiveTab, getExecutiveHealthScore } = useAnalyticsStore();
  const metrics = branchMetrics[activeBranchCode];

  const [hoveredHourIdx, setHoveredHourIdx] = useState<number | null>(null);

  if (!metrics) return null;

  const healthScore = getExecutiveHealthScore(activeBranchCode);

  // SVG Area setup for Revenue Trend
  const widthH = 500;
  const heightH = 150;
  const paddingH = { left: 40, right: 10, top: 15, bottom: 20 };
  const maxValH = Math.max(...metrics.hourlySales.map(d => d.sales), 5000);
  
  // Today's points
  const hourlyPoints = metrics.hourlySales.map((d, idx) => {
    const x = paddingH.left + (idx * (widthH - paddingH.left - paddingH.right)) / (metrics.hourlySales.length - 1);
    const y = heightH - paddingH.bottom - (d.sales / maxValH) * (heightH - paddingH.top - paddingH.bottom);
    return { x, y, hour: d.hour, sales: d.sales, orders: d.orders };
  });
  const linePathH = hourlyPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPathH = `${linePathH} L ${hourlyPoints[hourlyPoints.length - 1].x} ${heightH - paddingH.bottom} L ${hourlyPoints[0].x} ${heightH - paddingH.bottom} Z`;

  // Yesterday comparison points (dotted line)
  const yesterdaySales = [8500, 13000, 25000, 19500, 7200, 16500, 29000, 9500];
  const yesterdayPoints = yesterdaySales.map((sales, idx) => {
    const x = paddingH.left + (idx * (widthH - paddingH.left - paddingH.right)) / (yesterdaySales.length - 1);
    const y = heightH - paddingH.bottom - (sales / maxValH) * (heightH - paddingH.top - paddingH.bottom);
    return { x, y };
  });
  const linePathYesterday = yesterdayPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  // Today's Target Calculation
  const targetRevenue = 150000;
  const targetPct = Math.min(100, Math.round((metrics.revenueToday / targetRevenue) * 100));
  const progressBlocks = '█'.repeat(Math.round(targetPct / 10)) + '░'.repeat(10 - Math.round(targetPct / 10));

  // Timeline seeds
  const timelineItems = [
    { time: '08:00 AM', event: 'Breakfast Peak Started', desc: 'Sri Annapoorna Special Masala Dosa orders spike (Gandhipuram).' },
    { time: '11:30 AM', event: 'Revenue crossed ₹50K', desc: 'Consolidated branches pass milestone target on schedule.' },
    { time: '01:15 PM', event: 'Kitchen SLA drop warning', desc: 'Tandoori station delayed preparation tickets logged during peak lunch rush.' },
    { time: '02:10 PM', event: 'Tomatoes Inventory Alert', desc: 'Coimbatore Tomatoes drop below minimum threshold storage level (1.2 days remaining).' },
    { time: '07:30 PM', event: 'Evening Rush Active', desc: 'Dine-In occupancies exceed 80% with high premium AC Hall footfalls.' }
  ];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      
      {/* 1. Daily Restaurant Snapshot (CEO home format - Big numbers top, labels below) */}
      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5 mb-4">
          <Calendar className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Today's Executive Business Snapshot
          </h4>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('sales')}>
            <h4 className="text-xl font-black text-slate-800 leading-none">₹{metrics.revenueToday.toLocaleString()}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Today's Revenue</span>
            <span className="text-[7.5px] font-black text-success uppercase tracking-wider block mt-1">▲ +14% Yesterday</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('sales')}>
            <h4 className="text-xl font-black text-slate-800 leading-none">{metrics.ordersToday}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Total Orders</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Volume today</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('customer')}>
            <h4 className="text-xl font-black text-slate-800 leading-none">{metrics.guestsToday}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Guests Served</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Average Cover</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('sales')}>
            <h4 className="text-xl font-black text-slate-800 leading-none">₹{metrics.avgBillValue}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Average Bill</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">AOV ticket</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('kitchen')}>
            <h4 className="text-xl font-black text-slate-800 leading-none">{metrics.kitchenSLA}%</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Kitchen SLA</span>
            <span className="text-[7.5px] font-black text-success uppercase tracking-wider block mt-1">Above target</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('table')}>
            <h4 className="text-xl font-black text-slate-800 leading-none">81%</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Occupancy</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Peak seating</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('finance')}>
            <h4 className="text-xl font-black text-success leading-none">₹27,200</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Est. Profit</span>
            <span className="text-[7.5px] font-black text-primary uppercase tracking-wider block mt-1">{metrics.profitMarginPercent}% margin</span>
          </div>
        </div>
      </div>

      {/* 2. Health Score Gauge & AI Insights assistant */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Executive health score layout with breakdown details */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Business Health Index
            </h4>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center w-full">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse shrink-0" />
                  <h3 className="text-3xl font-black text-slate-850">{healthScore}</h3>
                </div>
                <p className="text-[8.5px] font-black uppercase tracking-wider text-textColor-muted mt-1">
                  Status: <span className="text-success font-black">Excellent</span>
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-success leading-none">+4 points</span>
                <span className="text-[7.5px] font-black text-textColor-light block uppercase tracking-wider mt-0.5">vs Yesterday</span>
              </div>
            </div>

            {/* Health parameters breakdown */}
            <div className="flex flex-col gap-2 border-t border-primary/5 pt-3.5 text-[8.5px] font-black text-textColor-light uppercase tracking-wider">
              <div className="flex justify-between items-center">
                <span>Sales Performance</span>
                <span className="text-slate-850 font-black">94 / 100</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Kitchen SLA Response</span>
                <span className="text-slate-850 font-black">95 / 100</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Table Occupancy Turnover</span>
                <span className="text-slate-850 font-black">81 / 100</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Customer Satisfaction Index</span>
                <span className="text-slate-850 font-black">94 / 100</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI assistant widget with confidence filters */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Sparkles className="w-4 h-4 text-primary shrink-0 animate-pulse" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              🤖 Today's Business Insights Assistant
            </h4>
          </div>

          <div className="flex flex-col gap-2.5 max-h-[195px] overflow-y-auto pr-1 scrollbar-thin">
            {metrics.insights.map((inItem) => (
              <div 
                key={inItem.id} 
                className={`p-3 rounded-xl border text-[10px] font-bold flex flex-col gap-1 transition-all ${
                  inItem.type === 'success'
                    ? 'bg-success/5 border-success/15 text-slate-800'
                    : inItem.type === 'warning'
                    ? 'bg-danger/5 border-danger/15 text-slate-800'
                    : 'bg-primary/5 border-primary/15 text-slate-800'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="font-black text-slate-850 text-[11px]">{inItem.title}</span>
                  <span className={`text-[7px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded shrink-0 border ${
                    inItem.type === 'success'
                      ? 'bg-success/15 text-success border-success/20'
                      : inItem.type === 'warning'
                      ? 'bg-danger/15 text-danger border-danger/20'
                      : 'bg-primary/15 text-primary border-primary/20'
                  }`}>
                    {inItem.type === 'success' ? 'High Confidence' : inItem.type === 'warning' ? 'Urgent Action' : 'Medium Priority'}
                  </span>
                </div>
                <p className="text-[9px] text-textColor-muted font-bold mt-0.5 leading-relaxed">
                  {inItem.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 3. Revenue Trend (Clickable to Drilldown) & Targets Goal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Revenue trend line */}
        <div 
          className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4 cursor-pointer hover:border-primary/30 transition-all select-none"
          onClick={() => setActiveTab('sales')}
          title="Click to view full Sales Analytics"
        >
          <div className="flex justify-between items-center select-none border-b border-primary/5 pb-2.5">
            <div>
              <div className="flex items-center gap-1">
                <h4 className="text-xs font-black uppercase tracking-wider text-textColor">
                  Revenue Performance Trend
                </h4>
                <ChevronRight className="w-3.5 h-3.5 text-textColor-muted" />
              </div>
              <p className="text-[9px] text-textColor-muted font-bold uppercase mt-0.5">
                Hourly sales today (orange) vs yesterday (dashed line)
              </p>
            </div>
            {hoveredHourIdx !== null ? (
              <div className="text-right">
                <span className="text-[9px] font-black text-slate-850 uppercase block">{hourlyPoints[hoveredHourIdx].hour}</span>
                <span className="text-xs font-black text-primary block leading-none">₹{hourlyPoints[hoveredHourIdx].sales.toLocaleString()}</span>
              </div>
            ) : (
              <span className="text-[8.5px] font-black text-textColor-light uppercase tracking-widest block py-0.5">
                Hover points
              </span>
            )}
          </div>
          
          <svg viewBox={`0 0 ${widthH} ${heightH}`} className="w-full overflow-visible">
            <defs>
              <linearGradient id="revenueGlowOverview" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DC2626" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#DC2626" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            {/* Grid lines */}
            {Array.from({ length: 4 }).map((_, i) => {
              const gridY = paddingH.top + (i * (heightH - paddingH.top - paddingH.bottom)) / 3;
              return <line key={i} x1={paddingH.left} y1={gridY} x2={widthH - paddingH.right} y2={gridY} stroke="#F1F5F9" strokeWidth="1" />;
            })}
            
            {/* Yesterday compare line */}
            <path d={linePathYesterday} fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />
            
            {/* Today fill & line */}
            <path d={areaPathH} fill="url(#revenueGlowOverview)" />
            <path d={linePathH} fill="none" stroke="#DC2626" strokeWidth="2" />
            
            {/* Peak hour marker line */}
            <line x1={hourlyPoints[6].x} y1={paddingH.top} x2={hourlyPoints[6].x} y2={heightH - paddingH.bottom} stroke="#DC2626" strokeWidth="1" strokeDasharray="2 2" />
            <text x={hourlyPoints[6].x - 38} y={paddingH.top + 8} fill="#DC2626" className="text-[7.5px] font-black uppercase">Peak: 8 PM</text>
            
            {hourlyPoints.map((p, idx) => (
              <circle
                key={idx}
                cx={p.x}
                cy={p.y}
                r={hoveredHourIdx === idx ? 4.5 : 3}
                fill="#DC2626"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  setHoveredHourIdx(idx);
                }}
                onMouseLeave={(e) => {
                  e.stopPropagation();
                  setHoveredHourIdx(null);
                }}
              />
            ))}
          </svg>
        </div>

        {/* Right column holds Today's Target Goal & Weather & Footfall */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Target Goal Progress */}
          <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-3">
            <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2">
              <Target className="w-4 h-4 text-primary shrink-0" />
              <span className="text-[10px] font-black uppercase text-slate-800 tracking-wider">
                Today's Net Target Goal
              </span>
            </div>
            
            <div className="flex justify-between items-center text-xs">
              <div className="flex flex-col">
                <span className="text-[8.5px] text-textColor-light font-bold">Target Revenue</span>
                <span className="font-black text-slate-700">₹{targetRevenue.toLocaleString()}</span>
              </div>
              <div className="text-right">
                <span className="text-[8.5px] text-textColor-light font-bold">Achieved %</span>
                <span className="font-black text-slate-750 block">{targetPct}%</span>
              </div>
            </div>

            <div className="text-[11px] font-mono font-black text-primary tracking-wider uppercase mt-1">
              {progressBlocks} <span className="text-slate-800 font-extrabold ml-1.5">{targetPct}%</span>
            </div>
          </div>

          {/* Weather & Footfall Impact */}
          <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-center text-amber-500">
                <Sun className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-black text-slate-800 block uppercase">31°C Sunny Weather</span>
                <span className="text-[8.5px] text-textColor-muted font-bold block uppercase tracking-wider mt-0.5">
                  Expected Footfall Rush: High (Optimal)
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 4. Branch Comparison Preview, Executive Timeline, and Actionable alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Branch comparison preview card */}
        <div 
          className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 cursor-pointer hover:border-primary/30 transition-all"
          onClick={() => setActiveTab('branches')}
        >
          <div className="flex items-center justify-between border-b border-primary/5 pb-2">
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-primary shrink-0" />
              <span className="text-[10px] font-black uppercase text-slate-800 tracking-wider">
                Today's Best Branch
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-textColor-light" />
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-black text-slate-800 leading-none">🥇 Gandhipuram</h3>
            <div className="flex justify-between items-center text-[9px] font-bold text-textColor-light uppercase tracking-wider mt-1">
              <span>Today's Sales</span>
              <span className="text-slate-800 font-extrabold">₹1.2L (↑12%)</span>
            </div>
            <div className="flex justify-between items-center text-[9px] font-bold text-textColor-light uppercase tracking-wider">
              <span>SLA Compliance</span>
              <span className="text-success font-black">94.5%</span>
            </div>
          </div>
        </div>

        {/* Executive Timeline */}
        <div className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-3.5">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2">
            <Clock className="w-4 h-4 text-primary shrink-0" />
            <span className="text-[10px] font-black uppercase text-slate-800 tracking-wider">
              Executive Daily Timeline
            </span>
          </div>

          <div className="flex flex-col gap-3 max-h-[140px] overflow-y-auto pr-1 scrollbar-thin">
            {timelineItems.map((item, idx) => (
              <div key={idx} className="flex gap-2 text-[9px] font-bold text-textColor-light">
                <span className="text-primary font-black shrink-0 w-16">{item.time}</span>
                <span className="text-slate-200">|</span>
                <div className="flex-1 min-w-0">
                  <span className="text-slate-800 font-black block leading-none">{item.event}</span>
                  <span className="text-[8px] text-textColor-muted font-bold mt-0.5 block truncate" title={item.desc}>
                    {item.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actionable status alerts */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div 
            className="bg-white border border-primary/10 rounded-2xl px-4 py-3 shadow-sm flex justify-between items-center gap-2 cursor-pointer hover:border-primary/30 transition-all"
            onClick={() => setActiveTab('menu')}
          >
            <div>
              <span className="text-[8.5px] font-black text-slate-850 block uppercase">Sri Annapoorna Special Dosa</span>
              <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">View Menu Analytics →</span>
            </div>
          </div>

          <div 
            className="bg-white border border-primary/10 rounded-2xl px-4 py-3 shadow-sm flex justify-between items-center gap-2 cursor-pointer hover:border-primary/30 transition-all"
            onClick={() => setActiveTab('kitchen')}
          >
            <div>
              <span className="text-[8.5px] font-black text-slate-850 block uppercase">{metrics.activeKitchenOrders} Preparing orders</span>
              <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">Optimize Kitchen →</span>
            </div>
          </div>

          <div 
            className="bg-white border border-primary/10 rounded-2xl px-4 py-3 shadow-sm flex justify-between items-center gap-2 cursor-pointer hover:border-primary/30 transition-all"
            onClick={() => setActiveTab('inventory')}
          >
            <div>
              <span className="text-[8.5px] font-black text-slate-850 block uppercase">{metrics.lowStockItemsCount} Low stock alerts</span>
              <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">View Items →</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
