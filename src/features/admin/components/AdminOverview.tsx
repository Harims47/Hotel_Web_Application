import React from 'react';
import { useAdminStore } from '../store/adminStore';
import { Calendar, Users, Award, ShieldAlert, Clock, Star, Landmark, Database, Sliders, Sparkles, Printer } from 'lucide-react';

export const AdminOverview: React.FC = () => {
  const { users, auditLogs, printers, activeBranch, setActiveTab } = useAdminStore();

  const totalUsersCount = users.length;
  const activeSessionsCount = users.filter(u => u.status === 'Active').length;

  // Live timeline
  const activityTimeline = [
    { time: '10:15 AM', event: 'User admin.annapoorna logged in', desc: 'Session initialized on terminal HQ-01.' },
    { time: '10:22 AM', event: 'GST configuration updated', desc: 'Central parameters updated to 5% SGST/CGST.' },
    { time: '10:28 AM', event: 'Printer test spooler completed', desc: 'Printed diagnostic ticket to billing terminal.' },
    { time: '10:35 AM', event: 'Automatic DB backup completed', desc: 'Archive stored safely in system cloud.' }
  ];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      
      {/* 1. Daily System Snapshot Summary (CEO first-view) */}
      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5 mb-4">
          <Calendar className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Today's System Administration Snapshot
          </h4>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('users')}>
            <h4 className="text-xl font-black text-slate-805 leading-none">{totalUsersCount}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Total Users</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Credentials registers</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('users')}>
            <h4 className="text-xl font-black text-slate-805 leading-none">{activeSessionsCount}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Active Sessions</span>
            <span className="text-[7.5px] font-black text-success block mt-1">Online terminals</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('health')}>
            <h4 className="text-xl font-black text-success leading-none">98%</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">System Health</span>
            <span className="text-[7.5px] font-black text-success block mt-1">🟢 Excellent</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('audit')}>
            <h4 className="text-xl font-black text-slate-850 leading-none">{auditLogs.length}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Audit events Today</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Configuration logs</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('backup')}>
            <h4 className="text-xl font-black text-success leading-none">Safe</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Backup status</span>
            <span className="text-[7.5px] font-black text-success block mt-1">Last: 2:15 AM</span>
          </div>
        </div>
      </div>

      {/* 2. System Health score gauge & Backup Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* System Health score gauge */}
        <div className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              System Health Gauge
            </h4>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center w-full">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse shrink-0" />
                  <h3 className="text-3xl font-black text-slate-850">98%</h3>
                </div>
                <p className="text-[8.5px] font-black uppercase tracking-wider text-textColor-muted mt-1">
                  Status: <span className="text-success font-black">Excellent</span>
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-success leading-none">Optimal</span>
                <span className="text-[7.5px] font-black text-textColor-light block uppercase tracking-wider mt-0.5">CPU cycles</span>
              </div>
            </div>

            {/* Health parameters breakdown */}
            <div className="flex flex-col gap-2 border-t border-primary/5 pt-3.5 text-[8.5px] font-black text-textColor-light uppercase tracking-wider">
              <div className="flex justify-between items-center">
                <span>Database Connectivity</span>
                <span className="text-success font-black">🟢 Online (2.1 MB)</span>
              </div>
              <div className="flex justify-between items-center">
                <span>API Latency</span>
                <span className="text-success font-black">🟢 24ms latency</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Storage Footprint</span>
                <span className="text-success font-black">🟢 42% free</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Security Compliance</span>
                <span className="text-success font-black">🟢 Compliant</span>
              </div>
            </div>
          </div>
        </div>

        {/* Backup Status scheduler card */}
        <div className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Database className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Backup status & Schedules
            </h4>
          </div>

          <div className="grid grid-cols-2 gap-3.5 text-[10px] font-bold text-textColor-light uppercase">
            <div className="p-3.5 bg-slate-50 border border-primary/5 rounded-xl">
              <span className="text-[8.5px] text-textColor-muted font-bold block mb-1">Last successful backup</span>
              <span className="text-slate-805 font-black">Today, 02:15 AM (Auto scheduled)</span>
            </div>

            <div className="p-3.5 bg-slate-50 border border-primary/5 rounded-xl">
              <span className="text-[8.5px] text-textColor-muted font-bold block mb-1">Next scheduled backup</span>
              <span className="text-slate-805 font-black">Tomorrow, 02:00 AM</span>
            </div>
          </div>
        </div>

      </div>

      {/* 3. Recent Activity Timeline & Printers Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Recent Activity Timeline */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Clock className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              System Activity Logs Timeline
            </h4>
          </div>

          <div className="flex flex-col gap-3.5 max-h-[160px] overflow-y-auto pr-1 scrollbar-thin">
            {activityTimeline.map((item, idx) => (
              <div key={idx} className="flex gap-2 text-[9px] font-bold text-textColor-light">
                <span className="text-primary font-black shrink-0 w-16">{item.time}</span>
                <span className="text-slate-200">|</span>
                <div>
                  <span className="text-slate-800 font-black block">{item.event}</span>
                  <span className="text-[8px] text-textColor-muted font-bold mt-0.5 block truncate max-w-[340px]" title={item.desc}>
                    {item.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Printer Live Status list */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Printer className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Printer Live Status
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-[9px] font-bold text-textColor-light uppercase tracking-wider">
            <div className="flex justify-between items-center">
              <span>Billing POS Printer</span>
              <span className="text-success font-black">🟢 Online</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Kitchen KOT Printer</span>
              <span className="text-success font-black">🟢 Online</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Barcode Label Printer</span>
              <span className="text-amber-500 font-bold">🟡 Warning</span>
            </div>
          </div>
        </div>

      </div>

      {/* 4. Security Alerts, AI system insights panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Security Alerts panel */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4 animate-fadeIn">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <ShieldAlert className="w-4 h-4 text-danger shrink-0 animate-pulse" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              System safety alerts
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[9px] font-bold text-textColor-light uppercase">
            <div className="p-3 bg-amber-50/10 border border-amber-500/10 rounded-xl flex items-center gap-2 text-amber-600 font-black">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
              <span>Password policy credentials expire in 5 days</span>
            </div>

            <div className="p-3 bg-amber-50/10 border border-amber-500/10 rounded-xl flex items-center gap-2 text-amber-600 font-black">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
              <span>2 Inactive user accounts detected</span>
            </div>

            <div className="p-3 bg-success/5 border border-success/15 rounded-xl flex items-center gap-2 text-success font-black md:col-span-2">
              <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
              <span>🟢 No failed login attempts today</span>
            </div>
          </div>
        </div>

        {/* AI system insights panel */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Sparkles className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              AI System Insights
            </h4>
          </div>

          <div className="flex flex-col gap-2 text-[9.5px] font-bold text-textColor-light uppercase tracking-wider">
            <div className="flex items-center gap-1.5">
              <span className="text-xs">💡</span>
              <span>3 Users have never logged in.</span>
            </div>
            <div className="flex items-center gap-1.5 border-t border-primary/5 pt-2">
              <span className="text-xs">💡</span>
              <span>Printer usage increased 18% today.</span>
            </div>
            <div className="flex items-center gap-1.5 border-t border-primary/5 pt-2">
              <span className="text-xs">💡</span>
              <span>Storage growth is within limits.</span>
            </div>
            <div className="flex items-center gap-1.5 border-t border-primary/5 pt-2">
              <span className="text-xs">💡</span>
              <span>No security issues detected.</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
