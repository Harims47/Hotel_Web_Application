import React, { useState } from 'react';
import { usePurchasingStore, PurchaseRequest } from '../store/purchasingStore';
import { ShoppingCart, Plus, HelpCircle } from 'lucide-react';
import { toast } from 'sonner';

export const PurchaseRequests: React.FC = () => {
  const { purchaseRequests, createPurchaseRequest } = usePurchasingStore();

  const [item, setItem] = useState('');
  const [quantity, setQuantity] = useState<number>(0);
  const [unit, setUnit] = useState('kg');
  const [priority, setPriority] = useState<PurchaseRequest['priority']>('Medium');

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item || !quantity) {
      toast.error('Please fill in item name and quantity.');
      return;
    }

    createPurchaseRequest({
      item,
      quantity,
      unit,
      requestedBy: 'Head Chef Saravanan',
      department: 'Kitchen',
      priority
    });

    toast.success(`Purchase Request submitted for ${item} (${quantity}${unit}). Sent to Manager approvals queue.`);
    setItem('');
    setQuantity(0);
  };

  const getPriorityColor = (p: PurchaseRequest['priority']) => {
    switch (p) {
      case 'Urgent': return 'bg-danger/10 text-danger border-danger/15';
      case 'High': return 'bg-primary/10 text-primary border-primary/15';
      case 'Medium': return 'bg-blue-500/10 text-blue-600 border-blue-500/15';
      case 'Low': return 'bg-success/10 text-success border-success/15';
    }
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Purchase Requests Queue (PR)
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Submit raw ingredients replenishment requests, define safety priorities, and track approvals progress
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Create Request Form */}
        <form onSubmit={handleCreateRequest} className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div>
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
              Create Purchase Request
            </h4>
            <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-0.5">
              Replenish ingredients inventory
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Raw Material Item</label>
            <input
              type="text"
              value={item}
              onChange={(e) => setItem(e.target.value)}
              placeholder="E.g. Ponni Rice, Cardamom..."
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Quantity</label>
              <input
                type="number"
                value={quantity || ''}
                onChange={(e) => setQuantity(Number(e.target.value))}
                placeholder="Qty..."
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Unit</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none cursor-pointer"
              >
                <option value="kg">kilograms (kg)</option>
                <option value="ltr">liters (ltr)</option>
                <option value="pcs">pieces (pcs)</option>
                <option value="boxes">boxes</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Urgency Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as any)}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none cursor-pointer"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-premium outline-none mt-1"
          >
            Submit Request
          </button>
        </form>

        {/* Requests List */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <ShoppingCart className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Purchase Requests Queue
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">Request ID</th>
                  <th className="py-2.5">Replenishment Item</th>
                  <th className="py-2.5 text-center">Quantity</th>
                  <th className="py-2.5 text-center">Urgency</th>
                  <th className="py-2.5 text-center">Status</th>
                  <th className="py-2.5 text-right pr-4">Requested Date</th>
                </tr>
              </thead>
              <tbody>
                {purchaseRequests.map((req) => (
                  <tr key={req.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4 text-slate-805 font-extrabold">{req.id}</td>
                    <td className="py-3 text-slate-805 font-black">{req.item}</td>
                    <td className="py-3 text-center text-textColor-muted">{req.quantity} {req.unit}</td>
                    <td className="py-3 text-center">
                      <span className={`px-2 py-0.5 rounded border text-[8px] font-black uppercase tracking-wider ${getPriorityColor(req.priority)}`}>
                        {req.priority}
                      </span>
                    </td>
                    <td className="py-3 text-center text-slate-700 font-extrabold">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                        req.status === 'Converted to PO'
                          ? 'bg-success/15 text-success'
                          : 'bg-primary/10 text-primary'
                      }`}>
                        {req.status === 'Converted to PO' ? 'PO Generated' : req.status}
                      </span>
                    </td>
                    <td className="py-3 text-right pr-4 text-textColor-light font-semibold">{req.date}</td>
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
