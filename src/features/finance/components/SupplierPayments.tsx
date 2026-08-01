import React from 'react';
import { useFinanceStore } from '../store/financeStore';
import { Truck, Check, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export const SupplierPayments: React.FC = () => {
  const { supplierInvoices, paySupplierInvoice } = useFinanceStore();

  const handlePay = (id: string, name: string) => {
    paySupplierInvoice(id);
    toast.success(`Supplier invoice processed: Paid ₹${supplierInvoices.find(i => i.id === id)?.amount.toLocaleString()} to ${name}.`);
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Supplier Invoices & Payables
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage raw material supplier bills, pay outstanding invoices, and review payment history
        </p>
      </div>

      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
          <Truck className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Supplier Ledger & Payables Checklist
          </h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
            <thead>
              <tr className="border-b border-primary/10 uppercase text-[8.5px] text-textColor-muted">
                <th className="py-2.5 px-4">Invoice ID</th>
                <th className="py-2.5">Supplier Name</th>
                <th className="py-2.5 text-center">Category</th>
                <th className="py-2.5 text-center">Due Date</th>
                <th className="py-2.5 text-center">Amount Due</th>
                <th className="py-2.5 text-center">Status</th>
                <th className="py-2.5 text-right pr-6">Action</th>
              </tr>
            </thead>
            <tbody>
              {supplierInvoices.map((inv) => (
                <tr key={inv.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                  <td className="py-3 px-4 text-slate-800 font-extrabold">{inv.id}</td>
                  <td className="py-3 text-slate-800 font-black">{inv.supplierName}</td>
                  <td className="py-3 text-center text-textColor-muted">{inv.category}</td>
                  <td className="py-3 text-center text-textColor-light font-semibold">{inv.dueDate}</td>
                  <td className="py-3 text-center text-slate-800 font-black">
                    ₹{inv.amount.toLocaleString()}
                  </td>
                  <td className="py-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                      inv.status === 'Paid'
                        ? 'bg-success/10 text-success'
                        : inv.status === 'Overdue'
                        ? 'bg-danger/10 text-danger animate-pulse'
                        : 'bg-amber-500/10 text-amber-600'
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3 text-right pr-6">
                    {inv.status !== 'Paid' ? (
                      <button
                        onClick={() => handlePay(inv.id, inv.supplierName)}
                        className="h-8 px-3 bg-primary hover:bg-primary-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1 shadow-premium outline-none ml-auto"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Pay</span>
                      </button>
                    ) : (
                      <span className="text-[8.5px] font-black text-textColor-light uppercase select-none mr-3">Cleared</span>
                    )}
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
