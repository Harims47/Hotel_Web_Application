import React, { useState } from 'react';
import { usePurchasingStore, PurchaseOrder } from '../store/purchasingStore';
import { Calendar, Plus, Printer, X, FileText, Send } from 'lucide-react';
import { toast } from 'sonner';

export const PurchaseOrders: React.FC = () => {
  const { purchaseOrders, suppliers, createPurchaseOrder } = usePurchasingStore();

  const [supplierName, setSupplierName] = useState('ABC Dairy');
  const [item, setItem] = useState('');
  const [quantity, setQuantity] = useState<number>(0);
  const [rate, setRate] = useState<number>(0);
  const [gst, setGst] = useState<number>(5); // 5% standard raw food GST
  const [discount, setDiscount] = useState<number>(0);
  const [expectedDelivery, setExpectedDelivery] = useState('');

  const [selectedPo, setSelectedPo] = useState<PurchaseOrder | null>(null);

  const handleCreatePo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item || !quantity || !rate) {
      toast.error('Please fill in item, quantity and rate.');
      return;
    }

    createPurchaseOrder({
      supplierName,
      item,
      quantity,
      rate,
      gst,
      discount,
      expectedDelivery: expectedDelivery || new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });

    toast.success(`Purchase Order created successfully for ${item}. Status marked as 'Sent' to ${supplierName}.`);
    setItem('');
    setQuantity(0);
    setRate(0);
  };

  const handlePrint = (poId: string) => {
    toast.success(`Sent PO-${poId} request to printing spooler (Mock).`);
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Purchase Orders (PO) Registry
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage dispatched purchase orders, pricing terms, taxes, and expected delivery calendars
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Create PO Form */}
        <form onSubmit={handleCreatePo} className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div>
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
              Dispatched Purchase Order
            </h4>
            <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-0.5">
              Draft new supplier terms
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Supplier Node</label>
            <select
              value={supplierName}
              onChange={(e) => setSupplierName(e.target.value)}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary cursor-pointer"
            >
              {suppliers.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Raw Material Item</label>
            <input
              type="text"
              value={item}
              onChange={(e) => setItem(e.target.value)}
              placeholder="E.g. Ponni Rice, Tomatoes..."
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
              <label className="text-[9px] font-black uppercase text-textColor-muted">Rate (₹)</label>
              <input
                type="number"
                value={rate || ''}
                onChange={(e) => setRate(Number(e.target.value))}
                placeholder="Rate..."
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">GST %</label>
              <input
                type="number"
                value={gst}
                onChange={(e) => setGst(Number(e.target.value))}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Discount %</label>
              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-premium outline-none mt-1"
          >
            Create & Send PO
          </button>
        </form>

        {/* PO List */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <FileText className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Purchase Orders dispatched logs
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">PO ID</th>
                  <th className="py-2.5">Supplier Name</th>
                  <th className="py-2.5 text-center">Item</th>
                  <th className="py-2.5 text-center">Total Price (GST inc)</th>
                  <th className="py-2.5 text-center">Status</th>
                  <th className="py-2.5 text-right pr-6">Action</th>
                </tr>
              </thead>
              <tbody>
                {purchaseOrders.map((o) => (
                  <tr key={o.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4 text-slate-805 font-extrabold">{o.id}</td>
                    <td className="py-3 text-slate-805 font-black">{o.supplierName}</td>
                    <td className="py-3 text-center text-textColor-muted">{o.item} (x{o.quantity})</td>
                    <td className="py-3 text-center text-slate-800 font-black">₹{o.total.toLocaleString()}</td>
                    <td className="py-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                        o.status === 'Completed'
                          ? 'bg-success/10 text-success'
                          : o.status === 'Sent'
                          ? 'bg-primary/10 text-primary'
                          : 'bg-slate-100 text-textColor-muted'
                      }`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3 text-right pr-6 flex gap-2 justify-end mt-2">
                      <button
                        onClick={() => setSelectedPo(o)}
                        className="w-8 h-8 bg-slate-50 border border-primary/10 hover:bg-slate-100 rounded-lg flex items-center justify-center text-textColor outline-none"
                        title="Preview PO details"
                      >
                        <EyeIcon className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handlePrint(o.id)}
                        className="w-8 h-8 bg-primary hover:bg-primary-dark text-white rounded-lg flex items-center justify-center outline-none shadow-sm"
                        title="Print PO PDF"
                      >
                        <Printer className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* PO Preview Drawer Modal overlay */}
      {selectedPo && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center animate-fadeIn select-none">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setSelectedPo(null)} />
          <div className="bg-white border border-primary/10 rounded-2xl p-6 shadow-2xl w-full max-w-md flex flex-col gap-4 relative z-10 mx-4 font-bold text-textColor">
            <div className="flex justify-between items-start border-b border-primary/5 pb-2.5">
              <div>
                <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
                  Purchase Order Preview
                </h4>
                <span className="text-[8px] text-textColor-muted font-bold block uppercase mt-1">PO ID: {selectedPo.id} | Date: {selectedPo.date}</span>
              </div>
              <button
                onClick={() => setSelectedPo(null)}
                className="w-6 h-6 rounded-full bg-slate-50 border border-primary/10 flex items-center justify-center text-textColor-muted hover:text-textColor outline-none"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex flex-col gap-3 text-[10px] font-bold text-textColor-light">
              <div className="flex justify-between">
                <span>Supplier:</span>
                <span className="text-slate-805 font-black">{selectedPo.supplierName}</span>
              </div>
              <div className="flex justify-between">
                <span>Raw Material Item:</span>
                <span className="text-slate-805 font-black">{selectedPo.item}</span>
              </div>
              <div className="flex justify-between">
                <span>Quantity:</span>
                <span className="text-slate-805 font-black">{selectedPo.quantity} units</span>
              </div>
              <div className="flex justify-between">
                <span>Rate per unit:</span>
                <span className="text-slate-805 font-black">₹{selectedPo.rate}</span>
              </div>
              <div className="flex justify-between border-t border-primary/5 pt-2.5 mt-1 text-[11px] font-black text-slate-850">
                <span>Total Amount (Inc. GST {selectedPo.gst}%):</span>
                <span className="text-primary text-sm font-black">₹{selectedPo.total.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => {
                handlePrint(selectedPo.id);
                setSelectedPo(null);
              }}
              className="h-10 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-premium outline-none mt-2"
            >
              <Printer className="w-4 h-4" />
              <span>Confirm Printing Spooler</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Simple inline helper icon for preview view
const EyeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
