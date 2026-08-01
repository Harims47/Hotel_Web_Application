import React from 'react';
import { useReportsStore } from '../store/reportsStore';
import { ReportsOverview } from '../components/ReportsOverview';
import { ReportViewer } from '../components/ReportViewer';
import { ScheduledReports } from '../components/ScheduledReports';
import { ExportCenter } from '../components/ExportCenter';
import { MapPin, Calendar, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export const ReportsManagementPage: React.FC = () => {
  const {
    activeBranch,
    activeTab,
    setActiveBranch,
    setActiveTab,
    exportHistory,
    scheduledJobs
  } = useReportsStore();

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'viewer', label: 'Report Viewer' },
    { id: 'scheduled', label: 'Scheduled Reports' },
    { id: 'export', label: 'Export Center' }
  ];

  const handleSync = () => {
    toast.success('Reports directory indexes and schedules sync targets balanced.');
  };

  return (
    <div className="flex flex-col gap-6 min-h-screen bg-[#FFF8F2] p-6 text-slate-805">
      
      {/* Header action bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none">
        <div>
          <h1 className="text-xl font-black uppercase tracking-wider text-textColor leading-none">
            Unified Reports Center
          </h1>
          <p className="text-[10px] text-textColor-light font-bold mt-1 uppercase tracking-wide">
            Sri Annapoorna Central Report Library, PDF/Excel Exports & Cron Schedules
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Branch selector */}
          <div className="flex items-center gap-1.5 px-3 py-2 bg-white border border-primary/10 rounded-xl shadow-sm text-xs font-bold text-textColor">
            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
            <select
              value={activeBranch}
              onChange={(e) => setActiveBranch(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer pr-4 font-black"
            >
              <option value="Gandhipuram">Gandhipuram, CBE</option>
              <option value="T. Nagar">T. Nagar, CHN</option>
              <option value="K.K. Nagar">K.K. Nagar, MDU</option>
            </select>
          </div>

          <button
            onClick={handleSync}
            className="w-10 h-10 bg-white border border-primary/10 hover:bg-slate-50 flex items-center justify-center rounded-xl shadow-sm outline-none shrink-0"
            title="Sync Reports Database"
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
            Average Gen Time: 95ms
          </span>
        </div>
        <div className="flex items-center gap-2 border-r border-slate-100 last:border-none py-1 pl-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            {exportHistory.length} Exports Generated
          </span>
        </div>
        <div className="flex items-center gap-2 border-r border-slate-100 last:border-none py-1 pl-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            {scheduledJobs.length} Auto Email Jobs
          </span>
        </div>
        <div className="flex items-center gap-2 last:border-none py-1 pl-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0 animate-pulse" />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
            2.1 MB report archives footprint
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
        {activeTab === 'overview' && <ReportsOverview />}
        {activeTab === 'viewer' && <ReportViewer />}
        {activeTab === 'scheduled' && <ScheduledReports />}
        {activeTab === 'export' && <ExportCenter />}
      </div>

    </div>
  );
};
