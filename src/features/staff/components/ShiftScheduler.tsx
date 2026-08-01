import React, { useState } from 'react';
import { useStaffStore, ShiftAllocation } from '../store/staffStore';
import { Calendar, Plus, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export const ShiftScheduler: React.FC = () => {
  const { employees, shiftAllocations, assignShift, activeBranch } = useStaffStore();
  const branchStaff = employees.filter(e => e.branch === activeBranch);

  const [selectedEmpId, setSelectedEmpId] = useState<string>('');
  const [selectedDay, setSelectedDay] = useState<ShiftAllocation['day']>('Mon');
  const [selectedShift, setSelectedShift] = useState<ShiftAllocation['shift']>('Morning');

  const days: ShiftAllocation['day'][] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const shifts: ShiftAllocation['shift'][] = ['Morning', 'Lunch', 'Evening', 'Night'];

  // Check for conflicts: e.g. if employee is assigned to a shift on a day when they are marked as 'Leave'
  const getConflictWarning = (empId: string, day: ShiftAllocation['day']) => {
    const emp = employees.find(e => e.id === empId);
    if (emp && emp.availability === 'Leave') {
      return `Leave Conflict: ${emp.name} has approved leave requests.`;
    }
    const dayShifts = shiftAllocations.filter(s => s.employeeId === empId && s.day === day);
    if (dayShifts.length > 1) {
      return `Double Shift Conflict: ${emp?.name || 'Employee'} assigned to multiple shifts on ${day}.`;
    }
    return null;
  };

  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmpId) {
      toast.error('Please select an employee.');
      return;
    }

    const emp = employees.find(emp => emp.id === selectedEmpId);
    if (!emp) return;

    assignShift(selectedEmpId, selectedDay, selectedShift);
    
    // Check conflicts
    const conflict = getConflictWarning(selectedEmpId, selectedDay);
    if (conflict) {
      toast.warning(conflict);
    } else {
      toast.success(`Assigned ${emp.name} to ${selectedShift} shift on ${selectedDay}.`);
    }
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Weekly Shift Roster & Scheduler
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Assign stewards and chefs to shift schedules and audit double-booking roster conflicts
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Roster form assigner */}
        <form onSubmit={handleAssign} className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div>
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
              Assign Shift Allocation
            </h4>
            <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-0.5">
              Add crew member roster mapping
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Select Employee</label>
            <select
              value={selectedEmpId}
              onChange={(e) => setSelectedEmpId(e.target.value)}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary"
            >
              <option value="">Choose Staff...</option>
              {branchStaff.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name} ({emp.role})</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Day of Week</label>
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value as any)}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              >
                {days.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Shift Slot</label>
              <select
                value={selectedShift}
                onChange={(e) => setSelectedShift(e.target.value as any)}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              >
                {shifts.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-premium outline-none mt-1"
          >
            Assign Shift Slot
          </button>
        </form>

        {/* Shift roster grid */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Calendar className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Shift Coverage Ledger
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4 w-28">Shift Slot</th>
                  {days.map(d => (
                    <th key={d} className="py-2.5 text-center px-2">{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {shifts.map((shift) => (
                  <tr key={shift} className="border-b border-primary/5 h-16 hover:bg-slate-50/50">
                    <td className="py-3 px-4 font-black text-slate-800 uppercase text-[9px]">{shift}</td>
                    {days.map((day) => {
                      const allocated = shiftAllocations.filter(s => s.shift === shift && s.day === day);
                      return (
                        <td key={day} className="py-3 text-center px-1">
                          {allocated.length === 0 ? (
                            <span className="text-[8px] font-semibold text-textColor-light/60 uppercase">Unassigned</span>
                          ) : (
                            <div className="flex flex-col gap-1 items-center justify-center">
                              {allocated.map((s, idx) => {
                                const conflict = getConflictWarning(s.employeeId, day);
                                return (
                                  <span
                                    key={idx}
                                    title={conflict || `${s.employeeName} (${s.role})`}
                                    className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider block max-w-[70px] truncate ${
                                      conflict
                                        ? 'bg-danger/10 text-danger border border-danger/10'
                                        : 'bg-primary/5 text-primary border border-primary/10'
                                    }`}
                                  >
                                    {s.employeeName.split(' ')[0]}
                                  </span>
                                );
                              })}
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
