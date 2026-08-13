import React, { useState } from 'react';
import { useInventoryStore } from '../store/inventoryStore';
import { CheckCircle2, AlertCircle, FileText } from 'lucide-react';
import { toast } from 'sonner';

export const StockAuditView: React.FC = () => {
  const items = useInventoryStore((state) => state.items);
  const commitAudit = useInventoryStore((state) => state.commitAudit);
  const audits = useInventoryStore((state) => state.audits);

  const [auditCounts, setAuditCounts] = useState<{ [itemId: string]: number }>({});

  const handlePhysicalCountChange = (itemId: string, val: number) => {
    setAuditCounts({
      ...auditCounts,
      [itemId]: Math.max(0, val)
    });
  };

  const handleCommitItemAudit = (itemId: string, systemCount: number) => {
    const physical = auditCounts[itemId];
    if (physical === undefined) {
      toast.error('Please enter physical count before committing audit.');
      return;
    }

    commitAudit({
      itemId,
      systemCount,
      physicalCount: physical,
      approvedBy: 'Manager Hari'
    });

    toast.success('Stock count calibrated successfully!');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 select-none animate-fadeIn">
      
      {/* Left panel spreadsheet */}
      <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div>
          <h4 className="text-xs font-black uppercase tracking-wider text-textColor leading-none">
            Physical Stock Audit Sheets
          </h4>
          <p className="text-[9px] text-textColor-light font-bold mt-0.5 uppercase">
            Correlate system counters with physical counts
          </p>
        </div>

        <div className="overflow-x-auto border border-primary/10 rounded-2xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[9px] font-black uppercase tracking-wider text-textColor-muted h-11 border-b border-primary/10">
                <th className="px-4">Material</th>
                <th className="px-4">System Count</th>
                <th className="px-4">Physical Count Input</th>
                <th className="px-4">Variance %</th>
                <th className="px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="font-extrabold text-slate-700 divide-y divide-primary/5">
              {items.map((item) => {
                const physical = auditCounts[item.id] !== undefined ? auditCounts[item.id] : item.currentStock;
                const diff = physical - item.currentStock;
                const variancePct = item.currentStock > 0 ? (diff / item.currentStock) * 100 : 0;

                return (
                  <tr key={item.id} className="h-14">
                    <td className="px-4 font-black">
                      {item.name}
                      <span className="block text-[8px] text-textColor-light font-bold uppercase mt-0.5">
                        Category: {item.category}
                      </span>
                    </td>
                    <td className="px-4 font-mono text-slate-600">
                      {item.currentStock} {item.unit}
                    </td>
                    <td className="px-4">
                      <input 
                        type="number" 
                        value={auditCounts[item.id] !== undefined ? auditCounts[item.id] : ''}
                        onChange={(e) => handlePhysicalCountChange(item.id, Number(e.target.value))}
                        placeholder={`${item.currentStock}`}
                        className="h-8 w-24 px-2 text-xs font-bold border border-primary/10 rounded focus:outline-none focus:border-primary"
                      />
                    </td>
                    <td className="px-4">
                      <span className={`font-mono text-[10px] ${diff === 0 ? 'text-slate-500' : diff > 0 ? 'text-success' : 'text-danger'}`}>
                        {diff === 0 ? '0%' : `${diff > 0 ? '+' : ''}${variancePct.toFixed(1)}%`}
                      </span>
                    </td>
                    <td className="px-4 text-center">
                      <button
                        onClick={() => handleCommitItemAudit(item.id, item.currentStock)}
                        className="h-7 px-3 bg-success hover:bg-success-dark text-white rounded text-[9px] font-black uppercase tracking-wider outline-none border-none"
                      >
                        Approve
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right panel Audit Logs Timeline */}
      <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 border-b border-primary/5 pb-3">
          <FileText className="w-4 h-4 text-primary" />
          <span className="text-xs font-black uppercase tracking-wider text-textColor leading-none">
            Recent Audit Commit Logs
          </span>
        </div>

        {audits.length > 0 ? (
          <div className="flex flex-col gap-3.5 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
            {audits.slice().reverse().map((aud) => {
              const item = items.find((i) => i.id === aud.itemId);
              return (
                <div key={aud.id} className="bg-[#FFF8F2]/25 border border-primary/5 rounded-xl p-3 flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="font-extrabold text-slate-800">{item?.name}</span>
                    <span className="text-textColor-light">{aud.date}</span>
                  </div>
                  <div className="flex justify-between text-[9px] font-extrabold uppercase">
                    <span className="text-textColor-muted">
                      Phys: {aud.physicalCount} / Sys: {aud.systemCount}
                    </span>
                    <span className={aud.variancePct >= 0 ? 'text-success' : 'text-danger'}>
                      Var: {aud.variancePct.toFixed(1)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-[10px] text-textColor-light font-bold italic my-auto text-center">
            No audits committed recently.
          </p>
        )}
      </div>

    </div>
  );
};
export default StockAuditView;
