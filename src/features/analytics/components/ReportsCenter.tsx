import React, { useState } from 'react';
import { FileText, Download, Check, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

interface ReportConfig {
  id: string;
  name: string;
  desc: string;
  lastGenerated: string;
  size: string;
}

const REPORTS_LIST: ReportConfig[] = [
  { id: 'rep-1', name: 'Daily Sales & Revenue Report', desc: 'Summary of hourly invoicing, payment splits, cancellations and guest statistics.', lastGenerated: 'Today, 11:30 AM', size: '2.4 MB' },
  { id: 'rep-2', name: 'Kitchen KDS SLA & Prep Report', desc: 'Station turnaround logs, delayed dishes, and chef efficiency scorecard stats.', lastGenerated: 'Yesterday', size: '1.8 MB' },
  { id: 'rep-3', name: 'Inventory Ledger & Spoilage Report', desc: 'Raw material opening/closing counts, recipe deductions, and waste costs.', lastGenerated: 'Yesterday', size: '3.1 MB' },
  { id: 'rep-4', name: 'GST & Financial Tax Statement', desc: 'Taxable orders breakdown detailing SGST, CGST, and net tax values.', lastGenerated: '28 July 2026', size: '1.2 MB' },
  { id: 'rep-5', name: 'Purchase Orders & Supplier GRN', desc: 'Historical supplier spending metrics, invoices paid, and pending balances.', lastGenerated: '26 July 2026', size: '4.2 MB' },
  { id: 'rep-6', name: 'Reservation & Table Occupancy Log', desc: 'Walk-in conversions, VIP reservation turnarounds, and seating times.', lastGenerated: 'Today, 8:00 AM', size: '840 KB' },
  { id: 'rep-7', name: 'Staff Performance & Shift Audits', desc: 'Server billing efficiency, chef SLA compliance levels, and table cover ratings.', lastGenerated: '25 July 2026', size: '1.5 MB' },
  { id: 'rep-8', name: 'Waste Analytics & Cost Spoilage', desc: 'Comprehensive logging of kitchen food spoilage and financial loss analysis.', lastGenerated: '24 July 2026', size: '920 KB' }
];

export const ReportsCenter: React.FC = () => {
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [exportFormats, setExportFormats] = useState<Record<string, 'pdf' | 'excel' | 'csv'>>({});

  const handleFormatChange = (id: string, format: 'pdf' | 'excel' | 'csv') => {
    setExportFormats((prev) => ({ ...prev, [id]: format }));
  };

  const handleGenerate = (rep: ReportConfig) => {
    const format = exportFormats[rep.id] || 'pdf';
    setGeneratingId(rep.id);

    // Mock progress delay
    setTimeout(() => {
      setGeneratingId(null);
      toast.success(
        <div className="flex flex-col gap-1">
          <span className="font-black text-xs text-slate-800 uppercase tracking-wider block">
            Report Export Complete
          </span>
          <span className="text-[10px] text-textColor font-medium">
            "{rep.name}" downloaded as {format.toUpperCase()} ({rep.size})
          </span>
        </div>
      );
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Report Generation Center
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Compile operations and finance data into boardroom sheets
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {REPORTS_LIST.map((rep) => {
          const selectedFormat = exportFormats[rep.id] || 'pdf';
          const isGenerating = generatingId === rep.id;

          return (
            <div
              key={rep.id}
              className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 hover:shadow-premium transition-all duration-200"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-black text-slate-800 leading-snug truncate" title={rep.name}>
                    {rep.name}
                  </h4>
                  <p className="text-[10px] text-textColor-muted font-semibold mt-1 leading-relaxed">
                    {rep.desc}
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-[9px] text-textColor-light font-bold">
                    <span>Generated: {rep.lastGenerated}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
                    <span>Est. Size: {rep.size}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-primary/5 pt-4 mt-1">
                {/* Format selection */}
                <div className="flex rounded-lg bg-slate-50 border border-primary/10 p-0.5 shrink-0 select-none">
                  {(['pdf', 'excel', 'csv'] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => handleFormatChange(rep.id, fmt)}
                      className={`px-3 py-1 text-[8.5px] font-black uppercase tracking-wider rounded-md outline-none transition-all ${
                        selectedFormat === fmt
                          ? 'bg-white text-primary shadow-sm'
                          : 'text-textColor-muted hover:text-textColor'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={isGenerating || generatingId !== null}
                  onClick={() => handleGenerate(rep)}
                  className={`flex-1 h-8.5 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all outline-none ${
                    isGenerating
                      ? 'bg-primary/10 text-primary border border-primary/20 cursor-not-allowed'
                      : 'bg-primary hover:bg-primary-dark text-white shadow-premium'
                  }`}
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-3 h-3 animate-spin text-primary" />
                      <span>Compiling...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Generate {selectedFormat.toUpperCase()}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
