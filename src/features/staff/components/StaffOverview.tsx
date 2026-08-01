import React from 'react';
import { useStaffStore } from '../store/staffStore';
import { Calendar, Users, Award, ShieldAlert, Clock, Star, Landmark, Sun, Target } from 'lucide-react';
import { toast } from 'sonner';

export const StaffOverview: React.FC = () => {
  const { employees, activeBranch, setActiveTab } = useStaffStore();
  const branchStaff = employees.filter(e => e.branch === activeBranch);

  // Workforce stats
  const totalStaff = branchStaff.length || 6;
  const presentStaff = branchStaff.filter(e => e.availability === 'On Duty' || e.availability === 'Break').length;
  const leaveStaff = branchStaff.filter(e => e.availability === 'Leave').length;
  const offStaff = branchStaff.filter(e => e.availability === 'Off Shift').length;
  const coveragePct = Math.round((presentStaff / totalStaff) * 100);

  // Heatmap values Mon-Sun
  const heatmapData = [
    { day: 'Mon', bar: '███████░░', pct: 78 },
    { day: 'Tue', bar: '████████░', pct: 88 },
    { day: 'Wed', bar: '█████████', pct: 96 },
    { day: 'Thu', bar: '████████░', pct: 85 },
    { day: 'Fri', bar: '█████████', pct: 94 },
    { day: 'Sat', bar: '█████████', pct: 98 },
    { day: 'Sun', bar: '█████████', pct: 96 }
  ];

  // Department levels
  const deptLevels = [
    { name: 'Kitchen Staff', bar: '████████░', assigned: '8 / 9', gap: -1, pct: 88 },
    { name: 'Service Stewards', bar: '████████░', assigned: '14 / 16', gap: -2, pct: 87 },
    { name: 'Billing Cashiers', bar: '█████████', assigned: '2 / 2', gap: 0, pct: 100 },
    { name: 'Cleaning Crew', bar: '███████░░', assigned: '3 / 4', gap: -1, pct: 75 }
  ];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      
      {/* 1. Daily Workforce Snapshot Summary (Manager first-view) */}
      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5 mb-4">
          <Calendar className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Today's Workforce Operations Snapshot
          </h4>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('employees')}>
            <h4 className="text-xl font-black text-slate-800 leading-none">{totalStaff}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Total Staff</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Registry count</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('attendance')}>
            <h4 className="text-xl font-black text-success leading-none">{presentStaff}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Present Now</span>
            <span className="text-[7.5px] font-black text-success uppercase tracking-wider block mt-1">🟢 Active duty</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('attendance')}>
            <h4 className="text-xl font-black text-amber-500 leading-none">1</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Late Arrivals</span>
            <span className="text-[7.5px] font-bold text-amber-600 block mt-1">Clocked late</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('leaves')}>
            <h4 className="text-xl font-black text-danger leading-none">{leaveStaff}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">On Leave</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Approved absences</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('attendance')}>
            <h4 className="text-xl font-black text-primary leading-none">{coveragePct}%</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Staff Coverage</span>
            <span className="text-[7.5px] font-black text-primary uppercase tracking-wider block mt-1">Optimal level</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('attendance')}>
            <h4 className="text-xl font-black text-slate-800 leading-none">6 hrs</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Overtime</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Logged today</span>
          </div>
        </div>
      </div>

      {/* 2. Workforce Health & Live Duty Board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Workforce Health card */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Workforce Health
            </h4>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center w-full">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse shrink-0" />
                  <h3 className="text-3xl font-black text-slate-850">94</h3>
                </div>
                <p className="text-[8.5px] font-black uppercase tracking-wider text-textColor-muted mt-1">
                  Status: <span className="text-success font-black">Excellent</span>
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-success leading-none">Healthy</span>
                <span className="text-[7.5px] font-black text-textColor-light block uppercase tracking-wider mt-0.5">Coverage target</span>
              </div>
            </div>

            {/* Health parameters breakdown */}
            <div className="flex flex-col gap-2 border-t border-primary/5 pt-3.5 text-[8.5px] font-black text-textColor-light uppercase tracking-wider">
              <div className="flex justify-between items-center">
                <span>Attendance Score</span>
                <span className="text-slate-850 font-black">96%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Shift Coverage</span>
                <span className="text-slate-850 font-black">100%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Approved Leave Ratio</span>
                <span className="text-slate-850 font-black">2%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Duty Board widget */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Users className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              🟢 Live Duty Board (Currently Working)
            </h4>
          </div>

          <div className="flex flex-col gap-2.5 max-h-[195px] overflow-y-auto pr-1 scrollbar-thin">
            <div className="p-3 bg-success/5 border border-success/15 rounded-xl text-[10px] font-bold flex justify-between items-center text-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success shrink-0" />
                <div>
                  <span className="font-black text-slate-850 text-[11px] block">Chef Saravanan M.</span>
                  <span className="text-[8px] text-textColor-muted uppercase">Kitchen Station</span>
                </div>
              </div>
              <span className="text-[9px] font-black text-textColor-light bg-white border border-primary/10 px-2 py-0.5 rounded-lg">9 hrs logged</span>
            </div>

            <div className="p-3 bg-success/5 border border-success/15 rounded-xl text-[10px] font-bold flex justify-between items-center text-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success shrink-0" />
                <div>
                  <span className="font-black text-slate-850 text-[11px] block">Priya Ramasamy</span>
                  <span className="text-[8px] text-textColor-muted uppercase">Cashier Terminal</span>
                </div>
              </div>
              <span className="text-[9px] font-black text-textColor-light bg-white border border-primary/10 px-2 py-0.5 rounded-lg">8 hrs logged</span>
            </div>

            <div className="p-3 bg-amber-500/5 border border-amber-500/15 rounded-xl text-[10px] font-bold flex justify-between items-center text-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
                <div>
                  <span className="font-black text-slate-850 text-[11px] block">Karthik Raja S.</span>
                  <span className="text-[8px] text-textColor-muted uppercase">Service Stewards</span>
                </div>
              </div>
              <span className="text-[9px] font-black text-amber-600 bg-white border border-amber-500/10 px-2 py-0.5 rounded-lg">Break: 20 mins</span>
            </div>
          </div>
        </div>

      </div>

      {/* 3. Shift Coverage Progress Bars & Today's Attendance Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Shift Coverage Visual Bars */}
        <div className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Target className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Shift Coverage Visualization & Capacity Gaps
            </h4>
          </div>

          <div className="flex flex-col gap-3.5 text-[9px] font-black uppercase tracking-wider text-textColor-light">
            {deptLevels.map((dept, idx) => (
              <div key={idx} className="flex flex-col gap-1.5 border-b border-primary/5 pb-3.5 last:border-none last:pb-0">
                <div className="flex justify-between items-center">
                  <span>{dept.name}</span>
                  <span className="text-slate-850 font-black">{dept.assigned} (Gap: {dept.gap})</span>
                </div>
                <div className="flex justify-between items-center font-mono text-primary text-[11px] tracking-wider mt-1 select-none">
                  <span>{dept.bar}</span>
                  <span className="text-slate-850 font-sans text-[9px] font-black">{dept.pct}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance Timeline block */}
        <div className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4 animate-fadeIn">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Clock className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Today's Attendance Timeline Example
            </h4>
          </div>

          <div className="flex flex-col gap-3 max-h-[190px] overflow-y-auto pr-1 scrollbar-thin">
            <div className="flex gap-2 text-[9px] font-bold text-textColor-light">
              <span className="text-primary font-black shrink-0 w-16">09:00 AM</span>
              <span className="text-slate-200">|</span>
              <div>
                <span className="text-slate-800 font-black block">Clock In</span>
                <span className="text-[8px] text-textColor-muted mt-0.5 block">Morning crew logs shift start checkins.</span>
              </div>
            </div>

            <div className="flex gap-2 text-[9px] font-bold text-textColor-light border-t border-primary/5 pt-2">
              <span className="text-primary font-black shrink-0 w-16">01:00 PM</span>
              <span className="text-slate-200">|</span>
              <div>
                <span className="text-slate-800 font-black block">Lunch Break</span>
                <span className="text-[8px] text-textColor-muted mt-0.5 block">Standard 30-min rotation interval starts.</span>
              </div>
            </div>

            <div className="flex gap-2 text-[9px] font-bold text-textColor-light border-t border-primary/5 pt-2">
              <span className="text-primary font-black shrink-0 w-16">01:30 PM</span>
              <span className="text-slate-200">|</span>
              <div>
                <span className="text-slate-800 font-black block">Back to Station</span>
                <span className="text-[8px] text-textColor-muted mt-0.5 block">Checkin status logs hot-line active.</span>
              </div>
            </div>

            <div className="flex gap-2 text-[9px] font-bold text-textColor-light border-t border-primary/5 pt-2">
              <span className="text-primary font-black shrink-0 w-16">06:00 PM</span>
              <span className="text-slate-200">|</span>
              <div>
                <span className="text-slate-800 font-black block">Clock Out</span>
                <span className="text-[8px] text-textColor-muted mt-0.5 block">Shift handover logs checkout registers.</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 4. Roster Heatmap, Employee of Month spotlight, Alerts warnings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Weekly Attendance Heatmap */}
        <div className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Landmark className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Attendance Roster Heatmap
            </h4>
          </div>

          <div className="flex flex-col gap-2.5 text-[10px] font-mono font-black tracking-wider text-primary">
            {heatmapData.map((h, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <span className="w-8 text-textColor-light font-bold font-sans uppercase">{h.day}</span>
                <span className="flex-1 text-center truncate select-none">{h.bar}</span>
                <span className="text-slate-800 font-sans ml-2 w-8 text-right">{h.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Employee of the Month spotlight */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              ⭐ Employee of the Month
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-[9px] font-bold text-textColor-light">
            <div className="p-4 bg-primary/5 border border-primary/10 rounded-xl flex items-center gap-3">
              <span className="text-2xl shrink-0">🏆</span>
              <div>
                <span className="text-xs font-black text-slate-850 block">Chef Saravanan M.</span>
                <p className="text-[8.5px] text-textColor-muted font-bold mt-1 uppercase tracking-wider">
                  Orders: 1,280 | Rating: ★ 4.9
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts panel */}
        <div className="lg:col-span-3 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <ShieldAlert className="w-4 h-4 text-danger shrink-0 animate-pulse" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Workforce Alerts
            </h4>
          </div>

          <div className="flex flex-col gap-2">
            <div className="p-2.5 bg-danger/5 border border-danger/10 rounded-lg text-[9px] font-bold text-danger flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-danger animate-pulse shrink-0" />
              <span>Kitchen missing 1 chef (Lunch shift)</span>
            </div>
            <div className="p-2.5 bg-amber-500/5 border border-amber-500/10 rounded-lg text-[9px] font-bold text-amber-600 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
              <span>2 employees late today</span>
            </div>
            <div className="p-2.5 bg-primary/5 border border-primary/10 rounded-lg text-[9px] font-bold text-primary flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              <span>3 Leave requests pending approval</span>
            </div>
            <div className="p-2.5 bg-slate-50 border border-primary/5 rounded-lg text-[9px] font-bold text-slate-800 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0 animate-pulse" />
              <span>Night shift incomplete</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
