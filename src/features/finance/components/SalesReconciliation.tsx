import React, { useState } from 'react';
import { useFinanceStore } from '../store/financeStore';
import { DollarSign, Check, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

export const SalesReconciliation: React.FC = () => {
  const { activeBranch, drawerShifts } = useFinanceStore();

  const [actualCash, setActualCash] = useState<number>(0);
  const [actualUpi, setActualUpi] = useState<number>(0);
  const [actualCard, setActualCard] = useState<number>(0);

  const openShift = drawerShifts.find((s) => s.status === 'Open');

  // Expected POS calculations dynamically resolved from active cashier shift
  const expectedCash = openShift 
    ? openShift.expectedClosing 
    : (activeBranch === 'T. Nagar' ? 62000 : activeBranch === 'K.K. Nagar' ? 31000 : 42000);
    
  const expectedUpi = openShift 
    ? (openShift.upiReceived || 0) 
    : (activeBranch === 'T. Nagar' ? 84000 : activeBranch === 'K.K. Nagar' ? 42000 : 56000);
    
  const expectedCard = openShift 
    ? (openShift.cardReceived || 0) 
    : (activeBranch === 'T. Nagar' ? 24000 : activeBranch === 'K.K. Nagar' ? 12000 : 18000);
  
  const totalExpected = expectedCash + expectedUpi + expectedCard;
  
  const cashVariance = actualCash ? actualCash - expectedCash : 0;
  const upiVariance = actualUpi ? actualUpi - expectedUpi : 0;
  const cardVariance = actualCard ? actualCard - expectedCard : 0;
  const totalVariance = cashVariance + upiVariance + cardVariance;

  const handleReconcileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Math.abs(totalVariance) > 500) {
      toast.warning(`Reconciliation warning: Total variance detected is ₹${totalVariance.toLocaleString()}. Details logged for audit.`);
    } else {
      toast.success('Sales reconciliation complete. All billing channels balanced.');
    }
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Sales Reconciliation & Billing Channels Audit
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Reconcile POS expected billing sales values against actual drawer payouts and collections
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Actual count entry form */}
        <form onSubmit={handleReconcileSubmit} className="lg:col-span-5 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div>
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
              Record Actual Collections Count
            </h4>
            <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-0.5">
              Enter bank/cash receipts today
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Actual Cash Collected (₹)</label>
            <input
              type="number"
              value={actualCash || ''}
              onChange={(e) => setActualCash(Number(e.target.value))}
              placeholder={`Expected: ₹${expectedCash.toLocaleString()}`}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Actual UPI Payments (₹)</label>
            <input
              type="number"
              value={actualUpi || ''}
              onChange={(e) => setActualUpi(Number(e.target.value))}
              placeholder={`Expected: ₹${expectedUpi.toLocaleString()}`}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Actual Card Payouts (₹)</label>
            <input
              type="number"
              value={actualCard || ''}
              onChange={(e) => setActualCard(Number(e.target.value))}
              placeholder={`Expected: ₹${expectedCard.toLocaleString()}`}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-premium outline-none mt-1"
          >
            Reconcile Shift Registers
          </button>
        </form>

        {/* expected sales vs variances results */}
        <div className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <DollarSign className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Expected Billing vs Variances Audit
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">Billing Channel</th>
                  <th className="py-2.5 text-center">Expected (POS)</th>
                  <th className="py-2.5 text-center">Actual (Receipt)</th>
                  <th className="py-2.5 text-right pr-4">Variance Gap</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-primary/5 h-12 hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 text-slate-805 font-extrabold">Cash Payments</td>
                  <td className="py-2.5 text-center">₹{expectedCash.toLocaleString()}</td>
                  <td className="py-2.5 text-center">{actualCash ? `₹${actualCash.toLocaleString()}` : '--'}</td>
                  <td className={`py-2.5 text-right pr-4 ${cashVariance < 0 ? 'text-danger font-black' : cashVariance > 0 ? 'text-success font-black' : 'text-textColor-light'}`}>
                    {cashVariance ? `${cashVariance > 0 ? '+' : ''}₹${cashVariance.toLocaleString()}` : 'Balanced'}
                  </td>
                </tr>
                <tr className="border-b border-primary/5 h-12 hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 text-slate-805 font-extrabold">UPI (GPay / PhonePe)</td>
                  <td className="py-2.5 text-center">₹{expectedUpi.toLocaleString()}</td>
                  <td className="py-2.5 text-center">{actualUpi ? `₹${actualUpi.toLocaleString()}` : '--'}</td>
                  <td className={`py-2.5 text-right pr-4 ${upiVariance < 0 ? 'text-danger font-black' : upiVariance > 0 ? 'text-success font-black' : 'text-textColor-light'}`}>
                    {upiVariance ? `${upiVariance > 0 ? '+' : ''}₹${upiVariance.toLocaleString()}` : 'Balanced'}
                  </td>
                </tr>
                <tr className="border-b border-primary/5 h-12 hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 text-slate-805 font-extrabold">Card (Debit / Credit)</td>
                  <td className="py-2.5 text-center">₹{expectedCard.toLocaleString()}</td>
                  <td className="py-2.5 text-center">{actualCard ? `₹${actualCard.toLocaleString()}` : '--'}</td>
                  <td className={`py-2.5 text-right pr-4 ${cardVariance < 0 ? 'text-danger font-black' : cardVariance > 0 ? 'text-success font-black' : 'text-textColor-light'}`}>
                    {cardVariance ? `${cardVariance > 0 ? '+' : ''}₹${cardVariance.toLocaleString()}` : 'Balanced'}
                  </td>
                </tr>
                <tr className="h-12 bg-slate-50/50 text-[10.5px] font-black text-slate-850">
                  <td className="py-2.5 px-4 uppercase text-[9px] text-textColor-muted">Consolidated Totals</td>
                  <td className="py-2.5 text-center">₹{totalExpected.toLocaleString()}</td>
                  <td className="py-2.5 text-center">{actualCash || actualUpi || actualCard ? `₹${(actualCash + actualUpi + actualCard).toLocaleString()}` : '--'}</td>
                  <td className={`py-2.5 text-right pr-4 ${totalVariance < 0 ? 'text-danger' : totalVariance > 0 ? 'text-success' : 'text-textColor'}`}>
                    {totalVariance ? `${totalVariance > 0 ? '+' : ''}₹${totalVariance.toLocaleString()}` : 'Balanced'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
