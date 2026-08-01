import React, { useState } from 'react';
import { FileText, Download, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

interface ReportConfig {
  id: string;
  name: string;
  desc: string;
  lastGenerated: string;
  size: string;
}

const REPORTS_LIST: ReportConfig[] = [
  { id: 'pr-rep-1', name: 'Purchase Orders Summary Ledger', desc: 'Detailed log of all open, sent and completed POs, expected deliveries and pricing variances.', lastGenerated: 'Today, 11:30 AM', size: '1.2 MB' },
  { id: 'pr-rep-2', name: 'Goods Receipt Note (GRN) Quality Log', desc: 'Quality audit parameters, accepted quantities, transit damage logs and batch tracking numbers.', lastGenerated: 'Yesterday', size: '820 KB' },
  { id: 'pr-rep-3', name: 'Supplier Price & Compliance scorecards', desc: 'Historical supplier rating parameters (on-time deliveries, quality, price stability).', lastGenerated: '28 July 2026', size: '950 KB' },
  { id: 'pr-rep-4', name: 'Procurement Savings Analysis sheet', desc: 'Summary of negotiated savings vs market price benchmarks.', lastGenerated: '25 July 2026', size: '1.7 MB' }
];

export const ProcurementReports: React.FC = () => {
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [exportFormats, setExportFormats] = useState<Record<string, 'pdf' | 'excel' | 'csv'>>({});

  const handleFormatChange = (id: string, format: 'pdf' | 'excel' | 'csv') => {
    setExportFormats((prev) => ({ ...prev, [id]: format }));
  };

  const handleGenerate = (rep: ReportConfig) => {
    const format = exportFormats[rep.id] || 'pdf';
    setGeneratingId(rep.id);

    setTimeout(() => {
      setGeneratingId(null);
      toast.success(
        <div className="flex flex-col gap-1">
          <span className="font-black text-xs text-slate-800 uppercase tracking-wider block">
            Procurement Export Complete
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
          Procurement Reports Center
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Generate purchase rosters, quality logs, and vendor worksheets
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
                  <h4 className="text-xs font-black text-slate-800 leading-snug truncate">
                    {rep.name}
                  </h4>
                  <p className="text-[10px] text-textColor-muted font-semibold mt-1 leading-relaxed">
                    {rep.desc}
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-[9px] text-textColor-light font-bold">
                    <span>Generated: {rep.lastGenerated}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
                    <span>Size: {rep.size}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-primary/5 pt-4 mt-1">
                <div className="flex rounded-lg bg-slate-50 border border-primary/10 p-0.5 shrink-0 select-none">
                  {(['pdf', 'excel', 'csv'] as const).map((fmt) => (
                    <button
                      key={fmt}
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
                  disabled={isGenerating}
                  onClick={() => handleGenerate(rep)}
                  className="flex-1 h-8.5 bg-primary hover:bg-primary-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-premium transition-all outline-none"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-3 h-3 animate-spin text-primary" />
                      <span>Compiling...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Download {selectedFormat.toUpperCase()}</span>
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
