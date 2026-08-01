import React from 'react';
import { useReportsStore, ReportTemplate } from '../store/reportsStore';
import { Calendar, Users, Award, ShieldAlert, Clock, Star, Landmark, Sparkles, FileSpreadsheet, ArrowRight } from 'lucide-react';

export const ReportsOverview: React.FC = () => {
  const { availableReports, scheduledJobs, exportHistory, setActiveTab, setSelectedReportId } = useReportsStore();

  const generatedCount = exportHistory.length;
  const starredReports = availableReports.filter(r => r.starred);

  // Quick select templates list
  const quickTemplates = [
    { name: 'Daily Closing Operations', repId: 'rep-101', desc: 'SLA highlights & gross revenues.' },
    { name: 'GST Tax return filings', repId: 'rep-702', desc: 'CGST and SGST collection registers.' },
    { name: 'Kitchen Performance SLA', repId: 'rep-301', desc: 'KDS latency timers and order SLA targets.' },
    { name: 'Inventory Health check', repId: 'rep-501', desc: 'Stock valuation vs safety limits.' },
    { name: 'Staff Attendance rosters', repId: 'rep-801', desc: 'Late arrivals logs and leaves checks.' },
    { name: 'Top Diners Customers list', repId: 'rep-901', desc: 'LTV spent ranks and visits frequency.' }
  ];

  // AI suggestions list
  const suggestions = [
    { title: 'Sales increased 18% compared to last week.', rating: 'High impact' },
    { title: 'Meals & Biryani items contribute 34% of total revenue.', rating: 'Menu optimizer' },
    { title: 'Inventory waste increased by 6% on tomatoes.', rating: 'Waste warning' },
    { title: 'Workforce late arrivals increased by 4% on morning shifts.', rating: 'Staffing check' }
  ];

  const handleTemplateClick = (repId: string) => {
    setSelectedReportId(repId);
    setActiveTab('viewer');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn text-textColor">
      
      {/* 1. Daily Reports Snapshot Summary (CEO first-view) */}
      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5 mb-4">
          <Calendar className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Today's Reports Operations Snapshot
          </h4>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('viewer')}>
            <h4 className="text-xl font-black text-slate-805 leading-none">{availableReports.length}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Available Reports</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Ready to compile</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('export')}>
            <h4 className="text-xl font-black text-slate-805 leading-none">{generatedCount}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Exports Generated</span>
            <span className="text-[7.5px] font-black text-success block mt-1">Stored in exports history</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('scheduled')}>
            <h4 className="text-xl font-black text-primary leading-none">{scheduledJobs.length}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Scheduled Email Jobs</span>
            <span className="text-[7.5px] font-black text-primary uppercase tracking-wider block mt-1">Automatic cron runs</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('export')}>
            <h4 className="text-xl font-black text-slate-850 leading-none">2.1 MB</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Storage Footprint</span>
            <span className="text-[7.5px] font-bold text-textColor-light block mt-1">Archive memory</span>
          </div>

          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all" onClick={() => setActiveTab('viewer')}>
            <h4 className="text-xl font-black text-success leading-none">95ms</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Avg Gen Time</span>
            <span className="text-[7.5px] font-black text-success block mt-1">spool execution time</span>
          </div>
        </div>
      </div>

      {/* 2. Quick select templates & Pinned Saved reports */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Report templates quick select */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <FileSpreadsheet className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Report Templates Quick Select
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-[10px] font-bold text-textColor-light uppercase">
            {quickTemplates.map((item, idx) => (
              <div
                key={idx}
                onClick={() => handleTemplateClick(item.repId)}
                className="p-3 bg-slate-50 border border-primary/10 rounded-xl flex flex-col justify-between min-h-[82px] cursor-pointer hover:bg-primary/5 transition-all"
              >
                <div>
                  <span className="text-slate-850 font-black block text-[10.5px]">{item.name}</span>
                  <span className="text-[7.5px] text-textColor-muted font-bold block mt-1 leading-snug">{item.desc}</span>
                </div>
                <span className="text-primary text-[8px] font-black uppercase tracking-wider block mt-2">Open Viewer →</span>
              </div>
            ))}
          </div>
        </div>

        {/* Starred saved reports shortcuts */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Star className="w-4 h-4 text-primary shrink-0 animate-pulse" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              ⭐ Saved Reports Pinned Shortcuts
            </h4>
          </div>

          <div className="flex flex-col gap-2.5">
            {starredReports.map((r) => (
              <div
                key={r.id}
                onClick={() => handleTemplateClick(r.id)}
                className="p-3 bg-slate-50 border border-primary/5 rounded-xl flex items-center justify-between gap-3 text-[9.5px] font-bold text-textColor-light cursor-pointer hover:bg-primary/5 transition-all"
              >
                <div>
                  <span className="text-slate-850 font-black block">{r.name}</span>
                  <span className="text-[8px] text-textColor-muted block mt-0.5">{r.category} category</span>
                </div>
                <ArrowRight className="w-4 h-4 text-primary" />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 3. AI Report Suggestions */}
      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
          <Sparkles className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            AI Automated Report Suggestions
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {suggestions.map((s, idx) => (
            <div key={idx} className="p-3 bg-primary/5 border border-primary/10 rounded-xl text-[9px] font-bold flex items-center gap-2">
              <span className="text-base">🤖</span>
              <div>
                <span className="text-slate-850 font-black block">{s.title}</span>
                <span className="text-[7.5px] text-textColor-muted block mt-1 uppercase">Rating: {s.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
