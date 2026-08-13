import React from 'react';
import { useFinanceStore } from '../store/financeStore';
import { Landmark, ArrowUpRight, TrendingUp, DollarSign } from 'lucide-react';

export const ProfitLoss: React.FC = () => {
  const { activeBranch } = useFinanceStore();

  // Seeded math parameters for branch profitability analysis
  const revenue = activeBranch === 'T. Nagar' ? 185000 : activeBranch === 'K.K. Nagar' ? 95000 : 124850;
  const foodCost = Math.round(revenue * 0.28); // 28% COGS
  const payroll = Math.round(revenue * 0.16); // 16% salaries
  const operatingCost = Math.round(revenue * 0.18); // 18% utilities, rent, comms
  const grossProfit = revenue - foodCost;
  const netProfit = grossProfit - payroll - operatingCost;
  const marginPct = ((netProfit / revenue) * 100).toFixed(1);

  // Waterfall bars settings
  const waterfallSteps = [
    { label: 'Gross Revenue Sales', value: revenue, change: '100%', color: '#DC2626', symbol: '+' },
    { label: 'Cost of Goods Sold (COGS)', value: -foodCost, change: '-28%', color: '#EF4444', symbol: '-' },
    { label: 'Gross Margin Yield', value: grossProfit, change: '72%', color: '#22C55E', symbol: '=' },
    { label: 'Overhead Operating Costs', value: -operatingCost, change: '-18%', color: '#F59E0B', symbol: '-' },
    { label: 'Workforce Payroll Costs', value: -payroll, change: '-16%', color: '#F59E0B', symbol: '-' },
    { label: 'Net Operating Income', value: netProfit, change: `${marginPct}%`, color: '#22C55E', symbol: '=' }
  ];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Profit & Loss Statement (Waterfall Ledger)
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Audit daily income margins, Cost of Goods Sold (COGS), and net operating profits
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Waterfall structure card */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <TrendingUp className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Waterfall Profit & Loss Distribution
            </h4>
          </div>

          <div className="flex flex-col gap-3.5">
            {waterfallSteps.map((step, idx) => {
              const absVal = Math.abs(step.value);
              const barPct = Math.min(100, Math.round((absVal / revenue) * 100));
              return (
                <div key={idx} className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-[10px] font-bold text-textColor-light">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[8px] font-black text-white`} style={{ backgroundColor: step.color }}>
                        {step.symbol}
                      </span>
                      <span>{step.label}</span>
                    </div>
                    <span className="font-extrabold text-slate-800">
                      ₹{absVal.toLocaleString()} ({step.change})
                    </span>
                  </div>
                  
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${barPct}%`, backgroundColor: step.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Marginal Analysis summary gauges */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Landmark className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Profitability Audits
            </h4>
          </div>

          <div className="flex flex-col gap-4 text-xs font-bold text-textColor">
            <div className="bg-slate-50 border border-primary/5 p-3 rounded-xl flex items-start gap-2">
              <span className="text-base mt-0.5">💰</span>
              <div>
                <span className="text-[10px] font-black text-slate-800 block uppercase">Net Profit Margin Target</span>
                <span className="text-primary font-black block mt-0.5">{marginPct}% Net Profit Margin</span>
                <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">Benchmark goal is &gt;18%</span>
              </div>
            </div>

            <div className="bg-slate-50 border border-primary/5 p-3 rounded-xl flex items-start gap-2">
              <span className="text-base mt-0.5">📈</span>
              <div>
                <span className="text-[10px] font-black text-slate-800 block uppercase">Gross Margin Yield</span>
                <span className="text-success font-black block mt-0.5">72% Gross Margin Yield</span>
                <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">Benchmark goal is &gt;68%</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
