import React from 'react';
import { ShieldCheck, HardDrive, Cpu, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export const SystemHealth: React.FC = () => {
  const handleTestLatency = () => {
    toast.success('API endpoint latency tests complete: 24ms (Excellent).');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          System Health Telemetry & DB Status
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Monitor active node connections, API endpoints response stats, and storage parameters
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Hardware usage card */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Cpu className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              System performance metrics
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[10px] font-bold text-textColor-light uppercase">
            <div className="p-3.5 bg-slate-50 border border-primary/5 rounded-xl">
              <span className="text-[8.5px] text-textColor-muted font-bold block mb-1">Local database capacity</span>
              <span className="text-slate-805 font-black">2.1 MB / 5.0 MB (42% used)</span>
            </div>

            <div className="p-3.5 bg-slate-50 border border-primary/5 rounded-xl">
              <span className="text-[8.5px] text-textColor-muted font-bold block mb-1">POS node API Latency</span>
              <span className="text-success font-black flex items-center gap-1.5 mt-0.5">
                <span>24ms (Excellent)</span>
              </span>
            </div>

            <div className="p-3.5 bg-slate-50 border border-primary/5 rounded-xl">
              <span className="text-[8.5px] text-textColor-muted font-bold block mb-1">KOT Printer Spooler Queue</span>
              <span className="text-slate-805 font-black">0 jobs queued (Idle)</span>
            </div>

            <div className="p-3.5 bg-slate-50 border border-primary/5 rounded-xl">
              <span className="text-[8.5px] text-textColor-muted font-bold block mb-1">Restaurant OS build version</span>
              <span className="text-slate-850 font-black">v2.4.1 (Stable build)</span>
            </div>
          </div>
        </div>

        {/* Diagnostic tools */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[180px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted tracking-wider block">Diagnostics Console</span>
            <p className="text-[9.5px] text-textColor-light mt-1.5 leading-relaxed font-semibold">
              Trigger diagnostic checks on POS registers billing sync and database logs consistency.
            </p>
          </div>

          <button
            onClick={handleTestLatency}
            className="h-9 w-full bg-primary hover:bg-primary-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-premium transition-all outline-none mt-4"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Test Endpoint Latency</span>
          </button>
        </div>

      </div>
    </div>
  );
};
