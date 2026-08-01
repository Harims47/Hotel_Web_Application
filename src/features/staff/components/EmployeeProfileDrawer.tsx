import React from 'react';
import { Employee } from '../store/staffStore';
import { X, Calendar, ShieldCheck, Star, Users, Phone, Mail } from 'lucide-react';

interface EmployeeProfileDrawerProps {
  employee: Employee | null;
  onClose: () => void;
}

export const EmployeeProfileDrawer: React.FC<EmployeeProfileDrawerProps> = ({ employee, onClose }) => {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden select-none animate-fadeIn">
      {/* Dark overlay backdrop */}
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
      
      {/* Sliding panel drawer container */}
      <div className="absolute right-0 top-0 bottom-0 w-full sm:w-[480px] bg-white shadow-2xl flex flex-col justify-between overflow-y-auto animate-slideIn">
        
        {/* Header section with profile overview */}
        <div className="p-6 border-b border-primary/10 flex flex-col gap-4 bg-[#FFF8F2]">
          <div className="flex justify-between items-start w-full">
            <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
              Employee Profile Details
            </h3>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white border border-primary/10 flex items-center justify-center text-textColor-muted hover:text-textColor outline-none shadow-sm"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <img src={employee.photo} alt={employee.name} className="w-16 h-16 rounded-full object-cover border-2 border-primary shadow-md" />
            <div className="flex-1">
              <h4 className="text-base font-black text-slate-800 leading-tight">{employee.name}</h4>
              <span className="text-[10px] font-black uppercase tracking-wider bg-primary/10 text-primary px-2 py-0.5 rounded mt-1.5 inline-block">
                {employee.role}
              </span>
              <span className="text-[9px] text-textColor-muted font-bold block mt-1 uppercase">ID: {employee.id} | Dept: {employee.department}</span>
            </div>
          </div>
        </div>

        {/* Scrollable details contents */}
        <div className="flex-1 p-6 flex flex-col gap-6 text-xs text-textColor">
          
          {/* Contact Details */}
          <div className="flex flex-col gap-3">
            <h5 className="text-[10px] font-black uppercase text-textColor-muted tracking-wider border-b border-primary/5 pb-1">
              Contact Information
            </h5>
            <div className="flex flex-col gap-2 font-bold text-textColor-light">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>+91 {employee.phone}</span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="truncate">{employee.email}</span>
              </div>
            </div>
          </div>

          {/* Org & Management mapping */}
          <div className="flex flex-col gap-3">
            <h5 className="text-[10px] font-black uppercase text-textColor-muted tracking-wider border-b border-primary/5 pb-1">
              Organization Mapping
            </h5>
            <div className="grid grid-cols-2 gap-3.5 font-bold text-textColor-light">
              <div>
                <span className="text-[8px] text-textColor-muted uppercase block">Reporting Manager</span>
                <span className="text-slate-850 mt-0.5 block">{employee.manager}</span>
              </div>
              <div>
                <span className="text-[8px] text-textColor-muted uppercase block">Joining Date</span>
                <span className="text-slate-850 mt-0.5 block">{employee.joiningDate}</span>
              </div>
            </div>
          </div>

          {/* Performance scorecard details */}
          <div className="flex flex-col gap-3">
            <h5 className="text-[10px] font-black uppercase text-textColor-muted tracking-wider border-b border-primary/5 pb-1">
              Performance Ratings Matrix
            </h5>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div className="bg-slate-50 border border-primary/5 p-2.5 rounded-xl text-center">
                <span className="text-[7.5px] text-textColor-muted uppercase block font-black">Customer Rating</span>
                <span className="text-xs font-black text-amber-500 block mt-1">★ {employee.customerRating}</span>
              </div>
              <div className="bg-slate-50 border border-primary/5 p-2.5 rounded-xl text-center">
                <span className="text-[7.5px] text-textColor-muted uppercase block font-black">Kitchen SLA %</span>
                <span className="text-xs font-black text-success block mt-1">{employee.slaScore}%</span>
              </div>
              <div className="bg-slate-50 border border-primary/5 p-2.5 rounded-xl text-center">
                <span className="text-[7.5px] text-textColor-muted uppercase block font-black">Attendance Rating</span>
                <span className="text-xs font-black text-primary block mt-1">{employee.attendanceScore}%</span>
              </div>
              <div className="bg-slate-50 border border-primary/5 p-2.5 rounded-xl text-center">
                <span className="text-[7.5px] text-textColor-muted uppercase block font-black">Orders Served</span>
                <span className="text-xs font-black text-slate-850 block mt-1">{employee.ordersServed}</span>
              </div>
            </div>
          </div>

          {/* Leaves Status overview */}
          <div className="flex flex-col gap-3">
            <h5 className="text-[10px] font-black uppercase text-textColor-muted tracking-wider border-b border-primary/5 pb-1">
              Leave Accounts Roster
            </h5>
            <div className="flex items-center justify-between text-[10px] font-black">
              <div className="flex flex-col gap-0.5">
                <span className="text-[8px] text-textColor-muted uppercase">Leaves Taken</span>
                <span className="text-danger">{employee.leavesTaken} Days</span>
              </div>
              <div className="flex flex-col gap-0.5 text-right">
                <span className="text-[8px] text-textColor-muted uppercase">Balance Remaining</span>
                <span className="text-success">{employee.leavesBalance} Days</span>
              </div>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden flex mt-0.5">
              <div className="bg-danger h-full" style={{ width: `${(employee.leavesTaken / (employee.leavesTaken + employee.leavesBalance)) * 100}%` }} />
              <div className="bg-success h-full" style={{ width: `${(employee.leavesBalance / (employee.leavesTaken + employee.leavesBalance)) * 100}%` }} />
            </div>
          </div>

          {/* Payroll summaries breakdown detail card */}
          <div className="flex flex-col gap-3">
            <h5 className="text-[10px] font-black uppercase text-textColor-muted tracking-wider border-b border-primary/5 pb-1">
              Monthly Salary Ledger Breakdown
            </h5>
            <div className="p-4.5 bg-[#FFF8F2]/60 border border-primary/10 rounded-2xl flex flex-col gap-2.5 text-[9px] font-black">
              <div className="flex justify-between items-center text-textColor-light">
                <span>Gross Monthly Salary</span>
                <span className="text-slate-800">₹{employee.payroll.gross.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-textColor-light">
                <span>Allowances (+)</span>
                <span className="text-success">+₹{employee.payroll.allowances.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-textColor-light">
                <span>Deductions (-)</span>
                <span className="text-danger">-₹{employee.payroll.deductions.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-black text-slate-850 border-t border-primary/5 pt-2 mt-1">
                <span>Net Pay Disbursed</span>
                <span className="text-primary text-sm font-black">₹{employee.payroll.net.toLocaleString()}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
