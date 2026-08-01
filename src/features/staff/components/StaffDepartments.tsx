import React from 'react';
import { useStaffStore } from '../store/staffStore';
import { Layout, Users, Star, Clipboard } from 'lucide-react';

export const StaffDepartments: React.FC = () => {
  const { employees, activeBranch } = useStaffStore();
  const branchStaff = employees.filter(e => e.branch === activeBranch);

  const departmentsConfig = [
    { name: 'Kitchen', icon: Clipboard, bg: 'bg-primary/5 border-primary/10 text-primary', count: branchStaff.filter(e => e.department === 'Kitchen').length, supervisor: 'Chef Saravanan M.', attendance: 96, vacancies: 1, health: 5 },
    { name: 'Service', icon: Users, bg: 'bg-success/5 border-success/10 text-success', count: branchStaff.filter(e => e.department === 'Service').length, supervisor: 'Captain Vignesh', attendance: 92, vacancies: 2, health: 4 },
    { name: 'Cashier', icon: Layout, bg: 'bg-amber-500/5 border-amber-500/10 text-amber-600', count: branchStaff.filter(e => e.department === 'Cashier').length, supervisor: 'Priya Ramasamy', attendance: 100, vacancies: 0, health: 5 },
    { name: 'Cleaning', icon: Users, bg: 'bg-danger/5 border-danger/10 text-danger', count: branchStaff.filter(e => e.department === 'Cleaning').length || 2, supervisor: 'Steward Selvan', attendance: 88, vacancies: 1, health: 4 },
    { name: 'Management', icon: Clipboard, bg: 'bg-slate-50 border-primary/10 text-slate-800', count: branchStaff.filter(e => e.department === 'Management').length, supervisor: 'Muthuvel S.', attendance: 100, vacancies: 0, health: 5 }
  ];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Department Audits & Health Metrics
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Monitor shift headcount capacities, active supervisors, and compliance averages across units
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {departmentsConfig.map((dept, idx) => (
          <div
            key={idx}
            className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 hover:shadow-premium transition-all duration-200"
          >
            <div className="flex justify-between items-start w-full border-b border-primary/5 pb-2.5">
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${dept.bg.split(' ')[0]} ${dept.bg.split(' ')[1]}`}>
                  <dept.icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-800 leading-none">{dept.name} Unit</h4>
                  <span className="text-[8px] text-textColor-muted font-bold block uppercase mt-1">Supervisor: {dept.supervisor}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 text-[9px] font-bold text-textColor-light">
              <div className="flex justify-between items-center">
                <span>Active Headcount</span>
                <span className="text-slate-800 font-extrabold">{dept.count} Employees</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Shift Attendance Compliance</span>
                <span className="text-success font-black">{dept.attendance}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Pending Vacancies</span>
                <span className="text-danger font-black">{dept.vacancies} open position{dept.vacancies !== 1 ? 's' : ''}</span>
              </div>
            </div>

            <div className="border-t border-primary/5 pt-3.5 flex justify-between items-center">
              <span className="text-[7.5px] font-black uppercase text-textColor-light tracking-wider">Department Rating</span>
              <div className="flex gap-0.5 text-amber-500 shrink-0">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-3 h-3 ${i < dept.health ? 'fill-current' : 'text-slate-200'}`} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
