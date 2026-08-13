import React, { useState } from 'react';
import { useInventoryStore } from '../store/inventoryStore';
import { Trash2, AlertTriangle, ShieldAlert } from 'lucide-react';
import { toast } from 'sonner';

export const WasteManagement: React.FC = () => {
  const items = useInventoryStore((state) => state.items);
  const wasteLogs = useInventoryStore((state) => state.wasteLogs);
  const logWaste = useInventoryStore((state) => state.logWaste);

  const [itemId, setItemId] = useState('');
  const [qty, setQty] = useState<number>(2);
  const [reason, setReason] = useState<'expired' | 'damaged' | 'spoilage' | 'dropped'>('spoilage');

  // Calculates stats
  const totalWasteCost = wasteLogs.reduce((sum, w) => sum + w.costImpact, 0);
  
  // Find top waste item
  const getTopWasteItem = () => {
    if (wasteLogs.length === 0) return { name: 'None', cost: 0 };
    const costsMap: { [name: string]: number } = {};
    wasteLogs.forEach((w) => {
      const item = items.find((i) => i.id === w.itemId);
      if (item) {
        costsMap[item.name] = (costsMap[item.name] || 0) + w.costImpact;
      }
    });
    let topName = 'None';
    let topCost = 0;
    Object.entries(costsMap).forEach(([name, cost]) => {
      if (cost > topCost) {
        topCost = cost;
        topName = name;
      }
    });
    return { name: topName, cost: topCost };
  };

  const topWaste = getTopWasteItem();

  const handleWasteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemId) {
      toast.error('Select stock item to log waste.');
      return;
    }

    const matchedItem = items.find((i) => i.id === itemId);
    if (!matchedItem) return;

    const costImpact = Math.round(qty * matchedItem.averageCost);

    logWaste({
      itemId,
      qty,
      costImpact,
      reason
    });

    setItemId('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 select-none animate-fadeIn">
      
      {/* Upper Analytics widgets */}
      <div className="lg:col-span-12 grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-white border border-primary/10 rounded-2xl px-5 py-4 shadow-sm flex flex-col justify-between min-h-[76px]">
          <span className="text-[9px] font-black uppercase text-textColor-muted block">Today's Waste Cost</span>
          <h4 className="text-sm font-black text-danger mt-1.5 leading-none">₹{totalWasteCost.toLocaleString()}</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl px-5 py-4 shadow-sm flex flex-col justify-between min-h-[76px]">
          <span className="text-[9px] font-black uppercase text-textColor-muted block">Top Waste Item</span>
          <h4 className="text-sm font-black text-slate-800 mt-1.5 leading-none truncate max-w-[200px]" title={topWaste.name}>
            {topWaste.name}
          </h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl px-5 py-4 shadow-sm col-span-2 md:col-span-1 flex flex-col justify-between min-h-[76px]">
          <span className="text-[9px] font-black uppercase text-textColor-muted block">Primary Cost Reason</span>
          <h4 className="text-xs font-black text-amber-500 mt-1.5 uppercase tracking-wider leading-none">
            {wasteLogs.length > 0 ? wasteLogs[wasteLogs.length - 1].reason : 'No Records'}
          </h4>
        </div>
      </div>

      {/* Left panel Form */}
      <form onSubmit={handleWasteSubmit} className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div>
          <h4 className="text-xs font-black uppercase tracking-wider text-textColor leading-none">
            Log Waste Entry
          </h4>
          <p className="text-[9px] text-textColor-light font-bold mt-0.5 uppercase">
            Track product spoilage & expired ingredients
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
              <option key={i.id} value={i.id}>{i.name} (Cost: ₹{i.averageCost}/{i.unit})</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-black uppercase text-textColor-muted">Waste Reason</label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value as any)}
              className="h-10 px-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
            >
              <option value="spoilage">🍇 Spoilage</option>
              <option value="expired">📅 Expired</option>
              <option value="damaged">⚠️ Damaged</option>
              <option value="dropped">🧹 Dropped/Spilled</option>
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

        <button
          type="submit"
          className="h-11 bg-danger hover:bg-red-700 text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 outline-none shadow-sm mt-2 border-none"
        >
          <Trash2 className="w-4 h-4 text-white" />
          <span>Log Spoilage Waste</span>
        </button>

      </form>

      {/* Right panel Waste Logs history timeline */}
      <div className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 border-b border-primary/5 pb-3">
          <AlertTriangle className="w-4 h-4 text-primary" />
          <span className="text-xs font-black uppercase tracking-wider text-textColor leading-none">
            Wastage audit sheet ({wasteLogs.length} records)
          </span>
        </div>

        {wasteLogs.length > 0 ? (
          <div className="flex flex-col gap-3 max-h-[320px] overflow-y-auto pr-1 scrollbar-thin">
            {wasteLogs.slice().reverse().map((w) => {
              const item = items.find((i) => i.id === w.itemId);
              return (
                <div key={w.id} className="bg-[#FFF8F2]/20 border border-primary/5 rounded-xl p-3.5 flex flex-col gap-1.5">
                  <div className="flex justify-between items-start text-xs">
                    <span className="font-black text-slate-800">{item?.name}</span>
                    <span className="text-[10px] font-black text-slate-500">{w.date}</span>
                  </div>
                  <div className="flex justify-between text-[9px] font-extrabold uppercase tracking-wider">
                    <span className="text-danger font-black">
                      {w.reason.toUpperCase()} ({w.qty} {item?.unit})
                    </span>
                    <span className="text-danger font-black">
                      Cost impact: -₹{w.costImpact}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-slate-50 border border-dashed border-primary/15 rounded-2xl p-8 text-center text-xs font-bold text-textColor-light my-auto">
            No waste logs registered in this session.
          </div>
        )}
      </div>

    </div>
  );
};
export default WasteManagement;
