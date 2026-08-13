import React, { useState } from 'react';
import { usePurchasingStore, GoodsReceipt as GRNType } from '../store/purchasingStore';
import { FileCheck, Plus, CheckCircle, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export const GoodsReceipt: React.FC = () => {
  const { purchaseOrders, goodsReceipts, receiveGoods } = usePurchasingStore();

  const openOrders = purchaseOrders.filter(o => o.status === 'Sent' || o.status === 'Approved');

  const [selectedPoId, setSelectedPoId] = useState('');
  const [receivedQty, setReceivedQty] = useState<number>(0);
  const [rejectedQty, setRejectedQty] = useState<number>(0);
  const [damagedQty, setDamagedQty] = useState<number>(0);
  const [damageReason, setDamageReason] = useState('');
  const [batchNumber, setBatchNumber] = useState('');

  const activePo = purchaseOrders.find(o => o.id === selectedPoId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPoId) {
      toast.error('Please select a purchase order.');
      return;
    }
    if (!batchNumber) {
      toast.error('Please enter a batch number.');
      return;
    }
    if (!receivedQty || receivedQty <= 0) {
      toast.error('Received quantity must be greater than 0.');
      return;
    }
    if (!activePo) return;

    receiveGoods({
      poId: selectedPoId,
      supplierName: activePo.supplierName,
      item: activePo.item,
      orderedQty: activePo.quantity,
      receivedQty,
      rejectedQty,
      damagedQty,
      damageReason,
      batchNumber
    });

    toast.success(
      <div className="flex flex-col gap-1">
        <span className="font-black text-xs text-slate-805 uppercase tracking-wider block">
          GRN Generated Successfully
        </span>
        <span className="text-[9.5px] text-textColor font-medium">
          Inventory stock updated (+{receivedQty} units). Supplier invoice posted to Finance.
        </span>
      </div>
    );

    // Reset
    setSelectedPoId('');
    setReceivedQty(0);
    setRejectedQty(0);
    setDamagedQty(0);
    setDamageReason('');
    setBatchNumber('');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Goods Receipt Note (GRN) & Inspections
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Receive kitchen supplies, audit damaged items, expire batch numbers, and increment inventories
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* GRN receiving form */}
        <form onSubmit={handleSubmit} className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div>
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
              Generate Goods Receipt (GRN)
            </h4>
            <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-0.5">
              Quality inspect received raw items
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Select Sent Purchase Order</label>
            <select
              value={selectedPoId}
              onChange={(e) => {
                const poId = e.target.value;
                setSelectedPoId(poId);
                const poObj = purchaseOrders.find(o => o.id === poId);
                if (poObj) {
                  setReceivedQty(poObj.quantity);
                  setBatchNumber(`BAT-${poObj.item.substring(0, 3).toUpperCase()}-${Math.round(Math.random() * 900 + 100)}`);
                }
              }}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="">Select PO...</option>
              {openOrders.map(o => (
                <option key={o.id} value={o.id}>{o.id} - {o.supplierName} ({o.item} x {o.quantity})</option>
              ))}
            </select>
          </div>

          {activePo && (
            <div className="p-3.5 bg-slate-50 border border-primary/5 rounded-xl flex flex-col gap-1.5 text-[9.5px] font-bold text-textColor-light">
              <div className="flex justify-between">
                <span>Ordered Item:</span>
                <span className="text-slate-805 font-black">{activePo.item}</span>
              </div>
              <div className="flex justify-between">
                <span>Target Quantity:</span>
                <span className="text-slate-805 font-black">{activePo.quantity} units</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Received Qty</label>
              <input
                type="number"
                value={receivedQty || ''}
                onChange={(e) => setReceivedQty(Number(e.target.value))}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Rejected Qty</label>
              <input
                type="number"
                value={rejectedQty || ''}
                onChange={(e) => setRejectedQty(Number(e.target.value))}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Damaged Qty</label>
              <input
                type="number"
                value={damagedQty || ''}
                onChange={(e) => setDamagedQty(Number(e.target.value))}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Damage Reason (If any)</label>
            <input
              type="text"
              value={damageReason}
              onChange={(e) => setDamageReason(e.target.value)}
              placeholder="E.g. squashed during transit"
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Batch Number</label>
            <input
              type="text"
              value={batchNumber}
              onChange={(e) => setBatchNumber(e.target.value)}
              placeholder="E.g. BAT-MILK-902"
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-premium outline-none mt-1"
          >
            Generate GRN Receipts
          </button>
        </form>

        {/* GRN received logs table */}
        <div className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <FileCheck className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Goods Received Notes (GRN) History
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">GRN ID</th>
                  <th className="py-2.5">Supplier</th>
                  <th className="py-2.5 text-center">Item</th>
                  <th className="py-2.5 text-center">Received Qty</th>
                  <th className="py-2.5 text-center">Damaged / Rejected</th>
                  <th className="py-2.5 text-right pr-4">Batch Number</th>
                </tr>
              </thead>
              <tbody>
                {goodsReceipts.map((g) => (
                  <tr key={g.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4 text-slate-805 font-extrabold">{g.id}</td>
                    <td className="py-3 text-slate-805 font-black">{g.supplierName}</td>
                    <td className="py-3 text-center text-textColor-muted">{g.item}</td>
                    <td className="py-3 text-center text-success font-black">{g.receivedQty} units</td>
                    <td className="py-3 text-center text-danger font-semibold">
                      {g.damagedQty > 0 || g.rejectedQty > 0 ? `${g.damagedQty} damaged / ${g.rejectedQty} rejected` : 'None'}
                    </td>
                    <td className="py-3 text-right pr-4 font-mono text-primary uppercase">{g.batchNumber}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
