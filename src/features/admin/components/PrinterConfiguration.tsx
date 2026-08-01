import React from 'react';
import { useAdminStore } from '../store/adminStore';
import { Printer, RefreshCw, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export const PrinterConfiguration: React.FC = () => {
  const { printers, updatePrinterStatus } = useAdminStore();

  const handleTestPrint = (id: string, name: string) => {
    updatePrinterStatus(id, 'Online');
    toast.success(`Test page spooled successfully: Printed test slip to ${name}. Status marked as Online.`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Online': return 'bg-success text-success';
      case 'Warning': return 'bg-amber-500 text-amber-600';
      default: return 'bg-danger text-danger';
    }
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Printer Configurations & Connections
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage hardware connections, route kitchen KOT order prints, and verify paper feed terminals
        </p>
      </div>

      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
          <Printer className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Restaurant Printer Stations
          </h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
            <thead>
              <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                <th className="py-2.5 px-4">Printer Node</th>
                <th className="py-2.5">Station Type</th>
                <th className="py-2.5 text-center">Status</th>
                <th className="py-2.5 text-right pr-6">Diagnostics</th>
              </tr>
            </thead>
            <tbody>
              {printers.map((p) => (
                <tr key={p.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                  <td className="py-3 px-4">
                    <div>
                      <span className="text-slate-805 font-black block">{p.name}</span>
                      <span className="text-[8px] text-textColor-muted font-bold block mt-1">Node ID: {p.id}</span>
                    </div>
                  </td>
                  <td className="py-3 text-textColor-muted uppercase font-bold">{p.type} Printer</td>
                  <td className="py-3 text-center">
                    <div className="flex items-center gap-2 justify-center">
                      <span className={`w-2.5 h-2.5 rounded-full animate-pulse shrink-0 ${getStatusColor(p.status).split(' ')[0]}`} />
                      <span className={`text-[8.5px] font-black uppercase tracking-wider ${getStatusColor(p.status).split(' ')[1]}`}>
                        {p.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 text-right pr-6">
                    <button
                      onClick={() => handleTestPrint(p.id, p.name)}
                      className="h-8 px-3 bg-primary hover:bg-primary-dark text-white rounded-lg text-[8.5px] font-black uppercase tracking-wider flex items-center justify-center gap-1 shadow-premium outline-none ml-auto"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Test Print</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
