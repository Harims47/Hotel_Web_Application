import React, { useState } from 'react';
import { useAdminStore } from '../store/adminStore';
import { Landmark, ArrowUpRight, Database, Download, Check, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export const BackupRestore: React.FC = () => {
  const { runBackup } = useAdminStore();
  const [backingUp, setBackingUp] = useState(false);

  const handleBackup = () => {
    setBackingUp(true);
    setTimeout(() => {
      runBackup();
      setBackingUp(false);
      toast.success(
        <div className="flex flex-col gap-1">
          <span className="font-black text-xs text-slate-805 uppercase tracking-wider block">
            System Backup Completed
          </span>
          <span className="text-[9.5px] text-textColor font-medium">
            Database compressed & saved to local archive: backup_sri_july2026.sql
          </span>
        </div>
      );
    }, 1500);
  };

  const handleRestore = () => {
    toast.error('Data restoration restricted: Requires owner override permissions.');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Database Backup & Recovery Console
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage system restore checkpoints, export database configurations, and set automatic schedules
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Backup statuses */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-5 min-h-[220px]">
          <div>
            <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5 mb-4">
              <Database className="w-4 h-4 text-primary shrink-0" />
              <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
                Scheduled Database Backup Status
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[10px] font-bold text-textColor-light uppercase">
              <div className="p-3 bg-slate-50 border border-primary/5 rounded-xl">
                <span className="text-[8.5px] text-textColor-muted font-bold block mb-1">Last successful backup</span>
                <span className="text-slate-805 font-black">Today, 02:15 AM (Auto scheduled)</span>
              </div>

              <div className="p-3 bg-slate-50 border border-primary/5 rounded-xl">
                <span className="text-[8.5px] text-textColor-muted font-bold block mb-1">Next scheduled backup</span>
                <span className="text-slate-805 font-black">Tomorrow, 02:00 AM</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3 border-t border-primary/5 pt-4">
            <button
              onClick={handleBackup}
              disabled={backingUp}
              className="flex-1 h-9 bg-primary hover:bg-primary-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-premium transition-all outline-none"
            >
              {backingUp ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-primary" />
                  <span>Compiling Database...</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Create Backup Checkpoint</span>
                </>
              )}
            </button>

            <button
              onClick={handleRestore}
              className="flex-1 h-9 bg-white border border-danger/20 hover:bg-danger/5 text-danger rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition-all outline-none"
            >
              <span>Restore DB snapshot</span>
            </button>
          </div>
        </div>

        {/* History log backups */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Landmark className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Backup Logs
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-[9px] font-bold text-textColor-light uppercase tracking-wider">
            <div className="flex justify-between items-center py-0.5 border-b border-primary/5">
              <span>backup_sri_2907.sql</span>
              <span className="text-success font-black">Success</span>
            </div>
            <div className="flex justify-between items-center py-0.5 border-b border-primary/5">
              <span>backup_sri_2807.sql</span>
              <span className="text-success font-black">Success</span>
            </div>
            <div className="flex justify-between items-center py-0.5">
              <span>backup_sri_2707.sql</span>
              <span className="text-success font-black">Success</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
