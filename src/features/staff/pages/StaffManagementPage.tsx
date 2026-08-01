import React from 'react';
import { useStaffStore } from '../store/staffStore';
import { StaffOverview } from '../components/StaffOverview';
import { EmployeeDirectory } from '../components/EmployeeDirectory';
import { StaffAttendance } from '../components/StaffAttendance';
import { ShiftScheduler } from '../components/ShiftScheduler';
import { StaffDepartments } from '../components/StaffDepartments';
import { StaffPerformance } from '../components/StaffPerformance';
import { LeaveManagement } from '../components/LeaveManagement';
import { StaffPayroll } from '../components/StaffPayroll';
import { StaffDocuments } from '../components/StaffDocuments';
import { StaffReports } from '../components/StaffReports';
import { MapPin, Calendar, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export const StaffManagementPage: React.FC = () => {
  const {
    activeBranch,
    activeTab,
    setActiveBranch,
    setActiveTab,
    employees
  } = useStaffStore();

  const branchStaff = employees.filter(e => e.branch === activeBranch);
  const presentCount = branchStaff.filter(e => e.availability === 'On Duty' || e.availability === 'Break').length;
  const leaveCount = branchStaff.filter(e => e.availability === 'Leave').length;

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'employees', label: 'Employees' },
    { id: 'attendance', label: 'Attendance' },
    { id: 'roster', label: 'Shift Roster' },
    { id: 'departments', label: 'Departments' },
    { id: 'performance', label: 'Performance' },
    { id: 'leaves', label: 'Leaves Ledger' },
    { id: 'payroll', label: 'Payroll' },
    { id: 'documents', label: 'KYC Docs' },
    { id: 'reports', label: 'Reports' }
  ];

  const handleRefresh = () => {
    toast.success('Workforce registries and shift assignments synchronized.');
  };

  return (
    <div className="flex flex-col gap-6 min-h-screen bg-[#FFF8F2] p-6 text-slate-800">
      
      {/* Header action bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none">
        <div>
          <h1 className="text-xl font-black uppercase tracking-wider text-textColor leading-none">
            Workforce command center
          </h1>
          <p className="text-[10px] text-textColor-light font-bold mt-1 uppercase tracking-wide">
            Sri Annapoorna Employee Rostering, Attendance & Compliance
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Branch selector */}
          <div className="flex items-center gap-1.5 px-3 py-2 bg-white border border-primary/10 rounded-xl shadow-sm text-xs font-bold text-textColor">
            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
            <select
              value={activeBranch}
              onChange={(e) => setActiveBranch(e.target.value as any)}
              className="bg-transparent focus:outline-none cursor-pointer pr-4 font-black"
            >
              <option value="Gandhipuram">Gandhipuram, CBE</option>
              <option value="T. Nagar">T. Nagar, CHN</option>
              <option value="K.K. Nagar">K.K. Nagar, MDU</option>
            </select>
          </div>

          <button
            onClick={handleRefresh}
            className="w-10 h-10 bg-white border border-primary/10 hover:bg-slate-50 flex items-center justify-center rounded-xl shadow-sm outline-none shrink-0"
            title="Refresh Roster Logs"
          >
            <RefreshCw className="w-4 h-4 text-textColor-muted" />
          </button>
        </div>
      </div>

      {/* Live Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white border border-primary/10 rounded-2xl px-5 py-3 shadow-sm select-none">
        <div className="flex items-center gap-2 border-r border-slate-100 last:border-none py-1">
          <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse shrink-0" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            {presentCount} Present Today
          </span>
        </div>
        <div className="flex items-center gap-2 border-r border-slate-100 last:border-none py-1 pl-2">
          <span className="w-2.5 h-2.5 rounded-full bg-danger shrink-0" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            {leaveCount} On Leave
          </span>
        </div>
        <div className="flex items-center gap-2 border-r border-slate-100 last:border-none py-1 pl-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            {branchStaff.length} Employees Registered
          </span>
        </div>
        <div className="flex items-center gap-2 last:border-none py-1 pl-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0 animate-pulse" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            96% Average Attendance
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 border-b border-primary/10 pb-1 scrollbar-none select-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all outline-none shrink-0 ${
              activeTab === tab.id
                ? 'bg-primary text-white shadow-premium'
                : 'bg-white border border-primary/10 text-textColor-muted hover:text-textColor'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab contents */}
      <div className="flex-1">
        {activeTab === 'overview' && <StaffOverview />}
        {activeTab === 'employees' && <EmployeeDirectory />}
        {activeTab === 'attendance' && <StaffAttendance />}
        {activeTab === 'roster' && <ShiftScheduler />}
        {activeTab === 'departments' && <StaffDepartments />}
        {activeTab === 'performance' && <StaffPerformance />}
        {activeTab === 'leaves' && <LeaveManagement />}
        {activeTab === 'payroll' && <StaffPayroll />}
        {activeTab === 'documents' && <StaffDocuments />}
        {activeTab === 'reports' && <StaffReports />}
      </div>

    </div>
  );
};
