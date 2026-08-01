import React, { useState } from 'react';
import { useReportsStore, ScheduledJob } from '../store/reportsStore';
import { Calendar, Plus, Mail, Clock } from 'lucide-react';
import { toast } from 'sonner';

export const ScheduledReports: React.FC = () => {
  const { availableReports, scheduledJobs, scheduleReport } = useReportsStore();

  const [reportName, setReportName] = useState(availableReports[0]?.name || 'Daily Sales Ledger');
  const [frequency, setFrequency] = useState<ScheduledJob['frequency']>('Daily');
  const [recipients, setRecipients] = useState('');
  const [format, setFormat] = useState<ScheduledJob['format']>('PDF');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipients) {
      toast.error('Please enter recipient email addresses.');
      return;
    }

    scheduleReport({
      reportName,
      frequency,
      recipients,
      format
    });

    toast.success(`Automated Report Job scheduled: "${reportName}" will be emailed to ${recipients} on a ${frequency} basis.`);
    setRecipients('');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Automated Email Reports & Schedules
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Configure automatic PDF summaries or Excel sheets to be emailed to stakeholders periodically
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Create Schedule form */}
        <form onSubmit={handleSubmit} className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div>
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
              Schedule Automated Job
            </h4>
            <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-0.5">
              Set automated email rules
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Select Report Target</label>
            <select
              value={reportName}
              onChange={(e) => setReportName(e.target.value)}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary cursor-pointer"
            >
              {availableReports.map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Frequency</label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as any)}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none cursor-pointer"
              >
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Export Format</label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as any)}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none cursor-pointer"
              >
                <option value="PDF">PDF Document</option>
                <option value="Excel">Excel Worksheet</option>
                <option value="CSV">CSV file</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Recipient Emails (Comma-separated)</label>
            <input
              type="text"
              value={recipients}
              onChange={(e) => setRecipients(e.target.value)}
              placeholder="E.g. manager@annapoorna.com"
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-premium outline-none mt-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Schedule</span>
          </button>
        </form>

        {/* Schedules list */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Mail className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Active email schedule jobs
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">Report Scheduled</th>
                  <th className="py-2.5 text-center">Frequency</th>
                  <th className="py-2.5 text-center">Export File</th>
                  <th className="py-2.5 text-center">Recipients</th>
                  <th className="py-2.5 text-right pr-4">Next Run Schedule</th>
                </tr>
              </thead>
              <tbody>
                {scheduledJobs.map((job) => (
                  <tr key={job.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4 text-slate-805 font-black">{job.reportName}</td>
                    <td className="py-3 text-center text-primary font-black uppercase">{job.frequency}</td>
                    <td className="py-3 text-center text-textColor-muted font-mono">{job.format}</td>
                    <td className="py-3 text-center text-slate-700 font-semibold">{job.recipients}</td>
                    <td className="py-3 text-right pr-4 text-textColor-light font-extrabold flex items-center justify-end gap-1 mt-2.5">
                      <Clock className="w-3.5 h-3.5 text-textColor-light shrink-0" />
                      <span>{job.nextRun}</span>
                    </td>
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
