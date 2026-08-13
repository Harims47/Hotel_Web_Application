import React from 'react';
import { useFinanceStore } from '../store/financeStore';
import { Landmark, ArrowUpRight, Users } from 'lucide-react';

export const PayrollLedger: React.FC = () => {
  const { activeBranch } = useFinanceStore();

  const payrollBreakdown = [
    { department: 'Kitchen Unit', staffCount: 8, salary: 145000, color: '#DC2626', pct: 45 },
    { department: 'Service Waiters', staffCount: 14, salary: 98000, color: '#22C55E', pct: 30 },
    { department: 'Billing Cashiers', staffCount: 2, salary: 50000, color: '#F59E0B', pct: 15 },
    { department: 'Cleaning Crew', staffCount: 4, salary: 28000, color: '#EF4444', pct: 10 }
  ];

  const totalPayroll = payrollBreakdown.reduce((sum, item) => sum + item.salary, 0);

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Payroll Summary & Salary Budgets
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Audit department salaries, payroll totals, and workforce budget allocations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Payroll breakdown card */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Users className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Department Payroll Budgets Allocation
            </h4>
          </div>

          <div className="flex flex-col gap-3.5">
            {payrollBreakdown.map((item, idx) => (
              <div key={idx} className="flex flex-col gap-1.5 border-b border-primary/5 pb-3.5 last:border-none last:pb-0">
                <div className="flex justify-between items-center text-[10px] font-bold text-textColor-light">
                  <span>{item.department} ({item.staffCount} staff)</span>
                  <span className="font-extrabold text-slate-805">
                    ₹{item.salary.toLocaleString()} ({item.pct}%)
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Total stats card */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[160px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted tracking-wider block">Total Monthly Payroll Due</span>
            <h4 className="text-2xl font-black text-slate-850 mt-1.5 leading-none">₹{totalPayroll.toLocaleString()}</h4>
          </div>
          
          <div className="flex flex-col gap-1 text-[9px] font-bold text-textColor-light uppercase tracking-wider mt-4">
            <div className="flex justify-between items-center">
              <span>Salary Disbursed</span>
              <span className="text-success font-black">100% Paid</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Overtime Overheads</span>
              <span className="text-slate-800 font-extrabold">₹12,400</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
