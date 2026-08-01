import React from 'react';
import { useReportsStore } from '../store/reportsStore';
import { Download, FileText, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export const ExportCenter: React.FC = () => {
  const { exportHistory } = useReportsStore();

  const handleRedownload = (name: string, format: string) => {
    toast.success(`Redownloaded file archive: "${name}.${format.toLowerCase()}"`);
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Document Exports & Download History
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Access recently downloaded spreadsheets, PDF sheets, and print logs archives
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Export Log Table */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <FileText className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Recent Exports Logs History
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">Report Name</th>
                  <th className="py-2.5 text-center">Format</th>
                  <th className="py-2.5 text-center">Export Time</th>
                  <th className="py-2.5 text-center">File Size</th>
                  <th className="py-2.5 text-center">User</th>
                  <th className="py-2.5 text-right pr-6">Action</th>
                </tr>
              </thead>
              <tbody>
                {exportHistory.map((log) => (
                  <tr key={log.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4">
                      <div>
                        <span className="text-slate-805 font-black block">{log.reportName}</span>
                        <span className="text-[8px] text-textColor-muted font-bold block mt-1">ID: {log.id}</span>
                      </div>
                    </td>
                    <td className="py-3 text-center text-primary font-mono font-black">{log.format}</td>
                    <td className="py-3 text-center text-textColor-light">{log.timestamp}</td>
                    <td className="py-3 text-center text-slate-800">{log.size}</td>
                    <td className="py-3 text-center text-textColor-muted">{log.user}</td>
                    <td className="py-3 text-right pr-6">
                      <button
                        onClick={() => handleRedownload(log.reportName, log.format)}
                        className="h-8 px-3 bg-primary hover:bg-primary-dark text-white rounded-lg text-[8.5px] font-black uppercase tracking-wider flex items-center justify-center gap-1 shadow-premium outline-none ml-auto"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Favorite formats card */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Storage footprint
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-[9.5px] font-bold text-textColor-light uppercase tracking-wider">
            <div className="flex justify-between items-center">
              <span>PDF exports</span>
              <span className="text-slate-800 font-extrabold">2.1 MB used</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Excel worksheets</span>
              <span className="text-slate-800 font-extrabold">1.4 MB used</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>CSV files</span>
              <span className="text-slate-800 font-extrabold">340 KB used</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
