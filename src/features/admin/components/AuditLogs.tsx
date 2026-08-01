import React, { useState } from 'react';
import { useAdminStore, AuditLog } from '../store/adminStore';
import { ShieldCheck, Search, Sliders, Filter } from 'lucide-react';

export const AuditLogs: React.FC = () => {
  const { auditLogs } = useAdminStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('All');
  const [moduleFilter, setModuleFilter] = useState<string>('All');

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          log.user.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = severityFilter === 'All' || log.severity === severityFilter;
    const matchesModule = moduleFilter === 'All' || log.module === moduleFilter;
    return matchesSearch && matchesSeverity && matchesModule;
  });

  const getSeverityBadge = (s: AuditLog['severity']) => {
    switch (s) {
      case 'Critical': return 'bg-danger/10 text-danger border-danger/15';
      case 'Warning': return 'bg-amber-500/10 text-amber-605 border-amber-500/15';
      default: return 'bg-success/10 text-success border-success/15';
    }
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      {/* Search and filters row */}
      <div className="flex flex-wrap items-center gap-3.5 w-full">
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-textColor-light absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search action details..."
            className="h-10 w-full pl-9 pr-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary shadow-sm"
          />
        </div>

        <div className="flex items-center gap-1.5 px-3 py-2 bg-white border border-primary/10 rounded-xl shadow-sm text-xs font-bold text-textColor">
          <Sliders className="w-3.5 h-3.5 text-primary shrink-0" />
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="bg-transparent focus:outline-none cursor-pointer pr-4 font-black"
          >
            <option value="All">All Severities</option>
            <option value="Info">Info</option>
            <option value="Warning">Warning</option>
            <option value="Critical">Critical</option>
          </select>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-2 bg-white border border-primary/10 rounded-xl shadow-sm text-xs font-bold text-textColor">
          <Filter className="w-3.5 h-3.5 text-primary shrink-0" />
          <select
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value)}
            className="bg-transparent focus:outline-none cursor-pointer pr-4 font-black"
          >
            <option value="All">All Modules</option>
            <option value="Auth">Auth</option>
            <option value="Billing">Billing</option>
            <option value="Printers">Printers</option>
            <option value="User Management">User Management</option>
            <option value="Backup & Recovery">Backup & Recovery</option>
          </select>
        </div>
      </div>

      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            System activity registers logs
          </h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
            <thead>
              <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                <th className="py-2.5 px-4">Log ID</th>
                <th className="py-2.5">User Credential</th>
                <th className="py-2.5">Action Detail</th>
                <th className="py-2.5 text-center">Module Node</th>
                <th className="py-2.5 text-center">Severity</th>
                <th className="py-2.5 text-right pr-4">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                  <td className="py-3 px-4 text-slate-805 font-extrabold">{log.id}</td>
                  <td className="py-3 text-slate-805 font-black">{log.user}</td>
                  <td className="py-3 text-slate-700 font-bold max-w-[200px] truncate" title={log.action}>{log.action}</td>
                  <td className="py-3 text-center text-textColor-muted font-bold uppercase">{log.module}</td>
                  <td className="py-3 text-center">
                    <span className={`px-2 py-0.5 rounded border text-[8px] font-black uppercase tracking-wider ${getSeverityBadge(log.severity)}`}>
                      {log.severity}
                    </span>
                  </td>
                  <td className="py-3 text-right pr-4 text-textColor-light font-semibold">{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
