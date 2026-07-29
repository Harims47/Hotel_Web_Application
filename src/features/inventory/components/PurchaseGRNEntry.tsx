import React, { useState } from 'react';
import { useInventoryStore } from '../store/inventoryStore';
import { GRNInvoice, GRNInvoiceItem } from '../types/inventory';
import { Plus, Trash2, ArrowRight, ArrowLeft, CheckCircle, FileText } from 'lucide-react';
import { toast } from 'sonner';

interface PurchaseGRNEntryProps {
  onCancel: () => void;
}

type Step = 'supplier' | 'invoice' | 'items' | 'review';

export const PurchaseGRNEntry: React.FC<PurchaseGRNEntryProps> = ({ onCancel }) => {
  const suppliers = useInventoryStore((state) => state.suppliers);
  const items = useInventoryStore((state) => state.items);
  const receivePurchase = useInventoryStore((state) => state.receivePurchase);

  const [step, setStep] = useState<Step>('supplier');

  // GRN State
  const [supplierId, setSupplierId] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [invoiceDate, setInvoiceDate] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });
  const [grnItems, setGrnItems] = useState<GRNInvoiceItem[]>([]);

  // Item Line inputs
  const [selectedItemId, setSelectedItemId] = useState('');
  const [qty, setQty] = useState<number>(10);
  const [rate, setRate] = useState<number>(50);
  const [gstPct, setGstPct] = useState<number>(5);
  const [discount, setDiscount] = useState<number>(0);

  const activeSupplier = suppliers.find((s) => s.id === supplierId);

  const handleAddItem = () => {
    if (!selectedItemId) {
      toast.error('Please select an item.');
      return;
    }

    const alreadyExists = grnItems.some((gi) => gi.itemId === selectedItemId);
    if (alreadyExists) {
      toast.error('Item is already added to invoice. Remove and re-add to modify.');
      return;
    }

    const subTotal = qty * rate;
    const gstVal = subTotal * (gstPct / 100);
    const lineTotal = subTotal + gstVal - discount;

    const newItem: GRNInvoiceItem = {
      itemId: selectedItemId,
      quantity: qty,
      rate,
      gstPct,
      discount,
      total: Math.max(0, Math.round(lineTotal))
    };

    setGrnItems([...grnItems, newItem]);
    setSelectedItemId('');
    toast.success('Line item added.');
  };

  const handleRemoveItem = (itemId: string) => {
    setGrnItems(grnItems.filter((gi) => gi.itemId !== itemId));
    toast.info('Item removed.');
  };

  const getInvoiceTotal = () => {
    return grnItems.reduce((sum, gi) => sum + gi.total, 0);
  };

  const handleConfirmGRN = () => {
    if (grnItems.length === 0) {
      toast.error('Invoice items cannot be empty.');
      return;
    }

    const newInvoice: GRNInvoice = {
      id: `grn-${Date.now()}`,
      supplierId,
      invoiceNumber,
      date: invoiceDate,
      items: grnItems,
      totalAmount: getInvoiceTotal(),
      status: 'received'
    };

    receivePurchase(newInvoice);
    onCancel(); // return to main dashboard
  };

  return (
    <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm select-none animate-fadeIn flex flex-col gap-6">
      
      {/* GRN Step Indicator Wizard bar */}
      <div className="flex items-center justify-between border-b border-primary/5 pb-3">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-primary" />
          <span className="text-xs font-black uppercase text-textColor leading-none">
            Goods Receipt Purchase Wizard (GRN Entry)
          </span>
        </div>
        
        {/* Progress steps indicators */}
        <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-wider text-textColor-muted">
          <span className={step === 'supplier' ? 'text-primary' : ''}>1. Supplier</span>
          <ArrowRight className="w-2.5 h-2.5" />
          <span className={step === 'invoice' ? 'text-primary' : ''}>2. Invoice</span>
          <ArrowRight className="w-2.5 h-2.5" />
          <span className={step === 'items' ? 'text-primary' : ''}>3. Items</span>
          <ArrowRight className="w-2.5 h-2.5" />
          <span className={step === 'review' ? 'text-primary' : ''}>4. Review</span>
        </div>
      </div>

      {/* STEP 1: SUPPLIER SELECTION */}
      {step === 'supplier' && (
        <div className="flex flex-col gap-4 max-w-md mx-auto w-full py-6">
          <h4 className="text-center text-xs font-black uppercase text-textColor-light">
            Select Purchase Supplier
          </h4>
          <select
            value={supplierId}
            onChange={(e) => setSupplierId(e.target.value)}
            className="h-11 w-full px-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary shadow-sm"
          >
            <option value="">Choose Supplier...</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>{s.name} (GST: {s.gstNumber})</option>
            ))}
          </select>

          <button
            onClick={() => {
              if (!supplierId) {
                toast.error('Choose a supplier.');
                return;
              }
              setStep('invoice');
            }}
            className="h-11 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 outline-none mt-2"
          >
            <span>Continue to Invoice Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* STEP 2: INVOICE DETAILS */}
      {step === 'invoice' && (
        <div className="flex flex-col gap-4 max-w-md mx-auto w-full py-4">
          <h4 className="text-center text-xs font-black uppercase text-textColor-light mb-2">
            Enter Supplier Invoice Details
          </h4>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-black uppercase text-textColor-muted">Invoice Number</label>
            <input 
              type="text"
              value={invoiceNumber}
              onChange={(e) => setInvoiceNumber(e.target.value)}
              placeholder="e.g. GST-908123"
              className="h-11 w-full px-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary shadow-sm"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-black uppercase text-textColor-muted">Invoice Date</label>
            <input 
              type="date"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
              className="h-11 w-full px-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary shadow-sm"
            />
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={() => setStep('supplier')}
              className="flex-1 h-11 bg-slate-100 hover:bg-slate-200 text-textColor rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 outline-none"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => {
                if (!invoiceNumber) {
                  toast.error('Invoice number is required.');
                  return;
                }
                setStep('items');
              }}
              className="flex-1 h-11 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 outline-none"
            >
              <span>Items Grid</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: ITEMS GRID INPUT */}
      {step === 'items' && (
        <div className="flex flex-col gap-5">
          <span className="text-[9px] font-black uppercase text-textColor-muted tracking-wider block">
            Add Invoice Line Items
          </span>

          {/* Quick Line Form */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3.5 bg-slate-50 border border-primary/5 rounded-2xl p-4">
            <div className="flex flex-col gap-1 col-span-2 md:col-span-2">
              <label className="text-[9px] font-black uppercase text-textColor-light">Select Raw Material</label>
              <select
                value={selectedItemId}
                onChange={(e) => {
                  setSelectedItemId(e.target.value);
                  const found = items.find((i) => i.id === e.target.value);
                  if (found) {
                    setRate(found.averageCost);
                  }
                }}
                className="h-9 px-2 text-xs font-bold border border-primary/10 rounded-lg focus:outline-none"
              >
                <option value="">Select Stock Item...</option>
                {items.map((i) => (
                  <option key={i.id} value={i.id}>{i.name} ({i.unit})</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-black uppercase text-textColor-light">Quantity</label>
              <input 
                type="number" 
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="h-9 px-2 text-xs font-bold border border-primary/10 rounded-lg focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-black uppercase text-textColor-light">Rate (₹)</label>
              <input 
                type="number" 
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="h-9 px-2 text-xs font-bold border border-primary/10 rounded-lg focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-black uppercase text-textColor-light">GST %</label>
              <select 
                value={gstPct}
                onChange={(e) => setGstPct(Number(e.target.value))}
                className="h-9 px-2 text-xs font-bold border border-primary/10 rounded-lg focus:outline-none"
              >
                <option value={5}>5%</option>
                <option value={12}>12%</option>
                <option value={18}>18%</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-black uppercase text-textColor-light">Line Action</label>
              <button
                type="button"
                onClick={handleAddItem}
                className="h-9 bg-primary hover:bg-primary-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1 outline-none"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Item</span>
              </button>
            </div>
          </div>

          {/* GRN items list table */}
          {grnItems.length > 0 ? (
            <div className="border border-primary/10 rounded-2xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[9px] font-black uppercase tracking-wider text-textColor-muted h-10 border-b border-primary/10">
                    <th className="px-4">Material</th>
                    <th className="px-4">Qty</th>
                    <th className="px-4">Rate (₹)</th>
                    <th className="px-4">GST %</th>
                    <th className="px-4">Discount</th>
                    <th className="px-4">Total</th>
                    <th className="px-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="font-extrabold text-slate-700 divide-y divide-primary/5">
                  {grnItems.map((gi) => {
                    const item = items.find((i) => i.id === gi.itemId);
                    return (
                      <tr key={gi.itemId} className="h-11">
                        <td className="px-4 font-black">{item?.name}</td>
                        <td className="px-4">{gi.quantity} {item?.unit}</td>
                        <td className="px-4">₹{gi.rate}</td>
                        <td className="px-4">{gi.gstPct}%</td>
                        <td className="px-4">₹{gi.discount}</td>
                        <td className="px-4 font-black text-slate-800">₹{gi.total}</td>
                        <td className="px-4 text-center">
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(gi.itemId)}
                            className="text-danger hover:text-red-700 font-black outline-none"
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-primary/15 rounded-2xl p-6 text-center text-xs font-bold text-textColor-light">
              No items added to invoice grid. Use the line form above to build the invoice.
            </div>
          )}

          <div className="flex justify-between items-center mt-3 pt-3 border-t border-primary/5">
            <button
              onClick={() => setStep('invoice')}
              className="h-10 px-4 bg-slate-100 hover:bg-slate-200 text-textColor rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1 outline-none"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => {
                if (grnItems.length === 0) {
                  toast.error('Add at least one item.');
                  return;
                }
                setStep('review');
              }}
              className="h-10 px-5 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 outline-none"
            >
              <span>Review Invoice</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: REVIEW & CONFIRM */}
      {step === 'review' && (
        <div className="flex flex-col gap-5 max-w-md mx-auto w-full py-2">
          <h4 className="text-center text-xs font-black uppercase text-textColor-light border-b border-primary/5 pb-2">
            Final Invoice Review
          </h4>

          <div className="flex flex-col gap-2.5 text-[11px] font-bold text-textColor-light bg-slate-50 border border-primary/5 rounded-2xl p-4">
            <div className="flex justify-between">
              <span>Supplier Name:</span>
              <span className="font-extrabold text-slate-800">{activeSupplier?.name}</span>
            </div>
            <div className="flex justify-between">
              <span>Invoice Number:</span>
              <span className="font-extrabold text-slate-850">{invoiceNumber}</span>
            </div>
            <div className="flex justify-between">
              <span>Invoice Date:</span>
              <span className="font-extrabold text-slate-800">{invoiceDate}</span>
            </div>
            <div className="flex justify-between border-t border-primary/5 pt-2 mt-1.5 font-bold text-slate-850">
              <span>Items Count:</span>
              <span>{grnItems.length} categories</span>
            </div>
            <div className="flex justify-between text-xs font-black text-primary border-t border-primary/5 pt-2 mt-1">
              <span>Grand Total Amount:</span>
              <span className="text-sm font-black">₹{getInvoiceTotal().toLocaleString()}</span>
            </div>
          </div>

          <div className="flex gap-3.5">
            <button
              onClick={() => setStep('items')}
              className="flex-1 h-11 bg-slate-100 hover:bg-slate-200 text-textColor rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 outline-none"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={handleConfirmGRN}
              className="flex-1 h-11 bg-success hover:bg-success-dark text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 outline-none border-none shadow-sm"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Receive Stock</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
export default PurchaseGRNEntry;
