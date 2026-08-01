import React, { useState } from 'react';
import { useStaffStore } from '../store/staffStore';
import { Banknote, Download, RefreshCw, FileText } from 'lucide-react';
import { toast } from 'sonner';

export const StaffPayroll: React.FC = () => {
  const { employees, activeBranch } = useStaffStore();
  const branchStaff = employees.filter(e => e.branch === activeBranch);

  const [generatingId, setGeneratingId] = useState<string | null>(null);

  const handleGeneratePayslip = (empName: string) => {
    setGeneratingId(empName);
    setTimeout(() => {
      setGeneratingId(null);
      toast.success(
        <div className="flex flex-col gap-1">
          <span className="font-black text-xs text-slate-800 uppercase tracking-wider block">
            Payslip Compiled
          </span>
          <span className="text-[10px] text-textColor font-medium">
            Mock payslip generated successfully for {empName} (PDF).
          </span>
        </div>
      );
    }, 12000 / 8); // ~1.5s
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Payroll Ledger & Salary Disbursals
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage employee gross salaries, allowance payouts, tax/PF deductions, and monthly net payouts
        </p>
      </div>

      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
          <Banknote className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Monthly Salary Ledger & Breakdown ({branchStaff.length} employees)
          </h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
            <thead>
              <tr className="border-b border-primary/10 uppercase text-[8.5px] text-textColor-muted">
                <th className="py-2.5 px-4">Employee Profile</th>
                <th className="py-2.5 text-center">Gross Salary</th>
                <th className="py-2.5 text-center">Allowances (+)</th>
                <th className="py-2.5 text-center">Deductions (-)</th>
                <th className="py-2.5 text-center">Net Disbursed</th>
                <th className="py-2.5 text-right">Payslip</th>
              </tr>
            </thead>
            <tbody>
              {branchStaff.map((emp) => (
                <tr key={emp.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <img src={emp.photo} alt={emp.name} className="w-8 h-8 rounded-full object-cover border border-primary/10" />
                      <div>
                        <span className="text-slate-800 font-extrabold block">{emp.name}</span>
                        <span className="text-[8px] text-textColor-muted font-bold block uppercase">{emp.role}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-center text-slate-700 font-bold">
                    ₹{emp.payroll.gross.toLocaleString()}
                  </td>
                  <td className="py-3 text-center text-success font-extrabold">
                    +₹{emp.payroll.allowances.toLocaleString()}
                  </td>
                  <td className="py-3 text-center text-danger font-extrabold">
                    -₹{emp.payroll.deductions.toLocaleString()}
                  </td>
                  <td className="py-3 text-center text-slate-800 font-black">
                    ₹{emp.payroll.net.toLocaleString()}
                  </td>
                  <td className="py-3 text-right pr-4">
                    <button
                      onClick={() => handleGeneratePayslip(emp.name)}
                      disabled={generatingId !== null}
                      className="h-8 px-3 bg-primary hover:bg-primary-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-premium outline-none ml-auto"
                    >
                      {generatingId === emp.name ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Generating...</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          <span>Payslip</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
