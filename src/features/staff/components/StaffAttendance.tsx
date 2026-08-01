import React from 'react';
import { useStaffStore } from '../store/staffStore';
import { Calendar, UserCheck, ShieldAlert, ArrowUpRight } from 'lucide-react';
import { toast } from 'sonner';

export const StaffAttendance: React.FC = () => {
  const { employees, activeBranch, clockInEmployee, clockOutEmployee } = useStaffStore();
  const branchStaff = employees.filter(e => e.branch === activeBranch);

  const presentCount = branchStaff.filter(e => e.availability === 'On Duty' || e.availability === 'Break').length;
  const breakCount = branchStaff.filter(e => e.availability === 'Break').length;
  const offCount = branchStaff.filter(e => e.availability === 'Off Shift').length;
  const leaveCount = branchStaff.filter(e => e.availability === 'Leave').length;

  const handleClockIn = (id: string, name: string) => {
    clockInEmployee(id);
    toast.success(`${name} clocked in successfully. Shift logs started.`);
  };

  const handleClockOut = (id: string, name: string) => {
    clockOutEmployee(id);
    toast.info(`${name} clocked out. Working hours computed and saved to weekly payroll audits.`);
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Attendance Log & Clock In/Out
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage crew attendance, track working durations, and oversee clocking registers
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-primary/10 rounded-2xl p-4 flex flex-col justify-between min-h-[82px]">
          <span className="text-[8.5px] font-black uppercase text-textColor-muted">Present / Duty Active</span>
          <h4 className="text-xl font-black text-success mt-1">{presentCount} Employees</h4>
          <span className="text-[7.5px] font-bold text-textColor-light block">Includes {breakCount} on break</span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-4 flex flex-col justify-between min-h-[82px]">
          <span className="text-[8.5px] font-black uppercase text-textColor-muted">Off Shift / Standby</span>
          <h4 className="text-xl font-black text-slate-800 mt-1">{offCount} Crew</h4>
          <span className="text-[7.5px] font-bold text-textColor-light block">Standard rosters standby</span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-4 flex flex-col justify-between min-h-[82px]">
          <span className="text-[8.5px] font-black uppercase text-textColor-muted">Approved Leaves Today</span>
          <h4 className="text-xl font-black text-primary mt-1">{leaveCount} Members</h4>
          <span className="text-[7.5px] font-bold text-textColor-light block">Marked from approvals list</span>
        </div>

        <div className="bg-white border border-primary/10 rounded-2xl p-4 flex flex-col justify-between min-h-[82px]">
          <span className="text-[8.5px] font-black uppercase text-textColor-muted">Overtime Logged (Today)</span>
          <h4 className="text-xl font-black text-slate-800 mt-1">6 Hours</h4>
          <span className="text-[7.5px] font-black text-success block">▲ Within safe parameters</span>
        </div>
      </div>

      {/* Clock registers lists */}
      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
          <UserCheck className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Attendance Roster Logbook
          </h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
            <thead>
              <tr className="border-b border-primary/10 uppercase text-[8.5px] text-textColor-muted">
                <th className="py-2.5 px-4">Employee</th>
                <th className="py-2.5 text-center">Status</th>
                <th className="py-2.5 text-center">Clock-In Time</th>
                <th className="py-2.5 text-center">Clock-Out Time</th>
                <th className="py-2.5 text-right">Attendance Registers Action</th>
              </tr>
            </thead>
            <tbody>
              {branchStaff.map((emp) => {
                const isOnDuty = emp.availability === 'On Duty' || emp.availability === 'Break';
                return (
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
                    <td className="py-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                        isOnDuty
                          ? 'bg-success/10 text-success'
                          : emp.availability === 'Leave'
                          ? 'bg-danger/10 text-danger'
                          : 'bg-slate-100 text-textColor-muted'
                      }`}>
                        {emp.availability}
                      </span>
                    </td>
                    <td className="py-3 text-center text-textColor-muted font-semibold">
                      {isOnDuty ? '09:00 AM' : '--:--'}
                    </td>
                    <td className="py-3 text-center text-textColor-muted font-semibold">
                      {emp.availability === 'Off Shift' ? '06:00 PM' : '--:--'}
                    </td>
                    <td className="py-3 text-right pr-4">
                      {isOnDuty ? (
                        <button
                          onClick={() => handleClockOut(emp.id, emp.name)}
                          className="h-8 px-3 bg-danger/10 border border-danger/20 hover:bg-danger text-danger hover:text-white rounded-lg text-[9px] font-black uppercase tracking-wider outline-none ml-auto transition-all"
                        >
                          Clock Out
                        </button>
                      ) : emp.availability === 'Leave' ? (
                        <span className="text-[8.5px] font-black text-textColor-light uppercase select-none">On Leave</span>
                      ) : (
                        <button
                          onClick={() => handleClockIn(emp.id, emp.name)}
                          className="h-8 px-3 bg-success hover:bg-success-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider shadow-premium outline-none ml-auto transition-all"
                        >
                          Clock In
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
