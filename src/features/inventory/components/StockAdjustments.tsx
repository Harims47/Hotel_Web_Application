import React, { useState } from 'react';
import { useInventoryStore } from '../store/inventoryStore';
import { Plus, CheckCircle, ShieldAlert, History } from 'lucide-react';
import { toast } from 'sonner';

export const StockAdjustments: React.FC = () => {
  const items = useInventoryStore((state) => state.items);
  const adjustments = useInventoryStore((state) => state.adjustments);
  const adjustStock = useInventoryStore((state) => state.adjustStock);

  const [itemId, setItemId] = useState('');
  const [type, setType] = useState<'increase' | 'decrease' | 'damage' | 'spoilage' | 'correction'>('correction');
  const [qty, setQty] = useState<number>(5);
  const [reason, setReason] = useState('Manual audit discrepancy correction');
  const [remarks, setRemarks] = useState('');
  const [approvedBy, setApprovedBy] = useState('Manager Hari');

  const handleAdjustSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemId) {
      toast.error('Select stock item to adjust.');
      return;
    }

    adjustStock({
      itemId,
      type,
      qty,
      reason,
      remarks,
      approvedBy
    });

    setItemId('');
    setRemarks('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 select-none animate-fadeIn">
      
      {/* Left panel Form */}
      <form onSubmit={handleAdjustSubmit} className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div>
          <h4 className="text-xs font-black uppercase tracking-wider text-textColor leading-none">
            New Stock Adjustment Entry
          </h4>
          <p className="text-[9px] text-textColor-light font-bold mt-0.5 uppercase">
            Recalibrate stock counters • Manager approvals
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-black uppercase text-textColor-muted">Select Item</label>
          <select
            value={itemId}
            onChange={(e) => setItemId(e.target.value)}
            className="h-10 px-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
            required
          >
            <option value="">Select Material...</option>
            {items.map((i) => (
              <option key={i.id} value={i.id}>{i.name} ({i.currentStock} {i.unit} in stock)</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-black uppercase text-textColor-muted">Adjustment Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="h-10 px-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
            >
              <option value="increase">➕ Increase Stock</option>
              <option value="decrease">➖ Decrease Stock</option>
              <option value="damage">⚠️ Damage logged</option>
              <option value="spoilage">🍇 Spoilage logged</option>
              <option value="correction">🔧 Correction</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-black uppercase text-textColor-muted">Quantity</label>
            <input 
              type="number" 
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              min={1}
              className="h-10 px-3 text-xs font-semibold border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-black uppercase text-textColor-muted">Reason Statement</label>
          <input 
            type="text" 
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="e.g. Audit correction, spoilage during transport"
            className="h-10 px-3 text-xs font-semibold border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-black uppercase text-textColor-muted">Authorized Approver</label>
          <input 
            type="text" 
            value={approvedBy}
            onChange={(e) => setApprovedBy(e.target.value)}
            className="h-10 px-3 text-xs font-semibold border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-black uppercase text-textColor-muted">Remarks (Optional)</label>
          <textarea
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder="Add specific notes..."
            className="h-16 p-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary resize-none"
          />
        </div>

        {/* Manager Approval badge info */}
        <div className="p-3 bg-primary/5 border border-primary/10 rounded-xl text-[9px] font-black uppercase tracking-wider text-primary flex items-center gap-1.5 leading-none mt-1">
          <ShieldAlert className="w-4 h-4 text-primary shrink-0" />
          <span>Requires General Manager Auth for adjustments exceeding ₹2000 value</span>
        </div>

        <button
          type="submit"
          className="h-11 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 outline-none shadow-sm mt-1"
        >
          <CheckCircle className="w-4 h-4" />
          <span>Apply Adjustment</span>
        </button>

      </form>

      {/* Right panel Adjustment timeline log */}
      <div className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 border-b border-primary/5 pb-3">
          <History className="w-4 h-4 text-primary" />
          <span className="text-xs font-black uppercase tracking-wider text-textColor leading-none">
            Adjustments Audit log ({adjustments.length} records)
          </span>
        </div>

        {adjustments.length > 0 ? (
          <div className="flex flex-col gap-3.5 max-h-[420px] overflow-y-auto pr-1 scrollbar-thin">
            {adjustments.slice().reverse().map((adj) => {
              const item = items.find((i) => i.id === adj.itemId);
              return (
                <div key={adj.id} className="bg-[#FFF8F2]/20 border border-primary/5 rounded-xl p-3.5 flex flex-col gap-1.5">
                  <div className="flex justify-between items-start text-xs">
                    <span className="font-black text-slate-800">{item?.name}</span>
                    <span className="text-[10px] font-black text-slate-500">{adj.date}</span>
                  </div>
                  <div className="flex justify-between text-[9px] font-extrabold uppercase tracking-wider">
                    <span className={adj.type === 'increase' ? 'text-success' : 'text-danger'}>
                      Type: {adj.type.toUpperCase()} ({adj.qty} {item?.unit})
                    </span>
                    <span className="text-textColor-light">
                      Approved: {adj.approvedBy}
                    </span>
                  </div>
                  <p className="text-[10px] font-bold text-textColor-muted italic mt-0.5">
                    " {adj.reason} "
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-slate-50 border border-dashed border-primary/15 rounded-2xl p-8 text-center text-xs font-bold text-textColor-light my-auto">
            No stock corrections logged in this session yet.
          </div>
        )}
      </div>

    </div>
  );
};
export default StockAdjustments;
