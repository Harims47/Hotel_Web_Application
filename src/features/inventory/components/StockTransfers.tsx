import React, { useState } from 'react';
import { useInventoryStore } from '../store/inventoryStore';
import { Plus, CheckCircle, Move, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export const StockTransfers: React.FC = () => {
  const items = useInventoryStore((state) => state.items);
  const transfers = useInventoryStore((state) => state.transfers);
  const transferStock = useInventoryStore((state) => state.transferStock);

  const [itemId, setItemId] = useState('');
  const [qty, setQty] = useState<number>(5);
  const [source, setSource] = useState<'Store Room' | 'Kitchen' | 'Bakery' | 'Beverage Counter'>('Store Room');
  const [target, setTarget] = useState<'Store Room' | 'Kitchen' | 'Bakery' | 'Beverage Counter'>('Kitchen');

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemId) {
      toast.error('Select stock item to transfer.');
      return;
    }
    if (source === target) {
      toast.error('Source and target locations cannot be the same.');
      return;
    }

    transferStock({
      itemId,
      qty,
      source,
      target,
      status: 'completed'
    });

    setItemId('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 select-none animate-fadeIn">
      
      {/* Left panel Form */}
      <form onSubmit={handleTransferSubmit} className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div>
          <h4 className="text-xs font-black uppercase tracking-wider text-textColor leading-none">
            New Stock Movement Entry
          </h4>
          <p className="text-[9px] text-textColor-light font-bold mt-0.5 uppercase">
            Internal transfer between counters & branches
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

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-black uppercase text-textColor-muted">Transfer Quantity</label>
          <input 
            type="number" 
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            min={1}
            className="h-10 px-3 text-xs font-semibold border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-black uppercase text-textColor-muted">Source Location</label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value as any)}
              className="h-10 px-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
            >
              <option value="Store Room">📦 Store Room</option>
              <option value="Kitchen">🍳 Kitchen</option>
              <option value="Bakery">🍰 Bakery</option>
              <option value="Beverage Counter">☕ Beverage Counter</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-black uppercase text-textColor-muted">Target Location</label>
            <select
              value={target}
              onChange={(e) => setTarget(e.target.value as any)}
              className="h-10 px-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
            >
              <option value="Kitchen">🍳 Kitchen</option>
              <option value="Store Room">📦 Store Room</option>
              <option value="Bakery">🍰 Bakery</option>
              <option value="Beverage Counter">☕ Beverage Counter</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="h-11 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 outline-none shadow-sm mt-2 border-none"
        >
          <Move className="w-4 h-4 text-white" />
          <span>Confirm Stock Transfer</span>
        </button>

      </form>

      {/* Right panel Transfers history timeline */}
      <div className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 border-b border-primary/5 pb-3">
          <RefreshCw className="w-4 h-4 text-primary" />
          <span className="text-xs font-black uppercase tracking-wider text-textColor leading-none">
            Active transfers history ({transfers.length} records)
          </span>
        </div>

        {transfers.length > 0 ? (
          <div className="flex flex-col gap-3 max-h-[420px] overflow-y-auto pr-1 scrollbar-thin">
            {transfers.slice().reverse().map((trn) => {
              const item = items.find((i) => i.id === trn.itemId);
              return (
                <div key={trn.id} className="bg-[#FFF8F2]/20 border border-primary/5 rounded-xl p-3.5 flex flex-col gap-1.5">
                  <div className="flex justify-between items-start text-xs">
                    <span className="font-black text-slate-800">{item?.name}</span>
                    <span className="text-[10px] font-black text-slate-500">{trn.date}</span>
                  </div>
                  <div className="flex justify-between text-[9px] font-extrabold uppercase tracking-wider">
                    <span className="text-primary flex items-center gap-1">
                      {trn.source} ➔ {trn.target}
                    </span>
                    <span className="text-success font-black">
                      {trn.status.toUpperCase()} ({trn.qty} {item?.unit})
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-slate-50 border border-dashed border-primary/15 rounded-2xl p-8 text-center text-xs font-bold text-textColor-light my-auto">
            No stock transfers logged in this session yet.
          </div>
        )}
      </div>

    </div>
  );
};
export default StockTransfers;
