import React, { useState } from 'react';
import { useFinanceStore, CashDrawerShift } from '../store/financeStore';
import { Banknote, ShieldAlert, Key, Lock, Check } from 'lucide-react';
import { toast } from 'sonner';

export const CashManagement: React.FC = () => {
  const { drawerShifts, openDrawerShift, closeDrawerShift } = useFinanceStore();

  const [openingBal, setOpeningBal] = useState<number>(0);
  const [actualClosing, setActualClosing] = useState<number>(0);
  const [selectedShift, setSelectedShift] = useState<CashDrawerShift['shift']>('Morning');

  const openShift = drawerShifts.find(s => s.status === 'Open');

  const handleOpenDrawer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!openingBal) {
      toast.error('Please enter opening cash balance.');
      return;
    }
    openDrawerShift(selectedShift, openingBal);
    toast.success(`Drawer shift "${selectedShift}" opened successfully with ₹${openingBal.toLocaleString()} cash.`);
    setOpeningBal(0);
  };

  const handleCloseDrawer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!openShift) return;
    if (!actualClosing) {
      toast.error('Please enter actual closing cash count.');
      return;
    }
    
    closeDrawerShift(openShift.id, actualClosing);
    const expected = openShift.openingBalance + openShift.cashReceived - openShift.cashPaid;
    const diff = actualClosing - expected;
    
    if (diff === 0) {
      toast.success('Drawer shift closed successfully. Cash count balanced.');
    } else {
      toast.warning(`Drawer shift closed. Variance of ₹${diff.toLocaleString()} detected.`);
    }
    setActualClosing(0);
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Cash Drawer & Shifts Management
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage cash registers, shifts opening balances, actual payouts, and closing cash counts
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Open/Close Shift Drawer Actions */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {openShift ? (
            /* Close Drawer Shift form */
            <form onSubmit={handleCloseDrawer} className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
              <div>
                <span className="text-[8px] font-black uppercase tracking-wider bg-primary/10 text-primary px-2 py-0.5 rounded">
                  Active Shift: {openShift.shift}
                </span>
                <h4 className="text-xs font-black uppercase text-textColor tracking-wider mt-2.5 leading-none">
                  Close Active Cash Drawer Shift
                </h4>
                <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-1">
                  Reconcile closing physical cash count
                </p>
              </div>

              <div className="flex flex-col gap-1 text-[9px] font-bold text-textColor-light">
                <div className="flex justify-between items-center py-0.5">
                  <span>Opening Balance</span>
                  <span className="text-slate-800 font-extrabold">₹{openShift.openingBalance.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-0.5">
                  <span>Cash Inflow Today</span>
                  <span className="text-success font-black">+₹{openShift.cashReceived.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-0.5">
                  <span>Cash Outflow Today</span>
                  <span className="text-danger font-black">-₹{openShift.cashPaid.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center border-t border-primary/5 pt-2 mt-1.5 text-[10.5px] font-black text-slate-850">
                  <span>Expected Drawer Cash</span>
                  <span>₹{(openShift.openingBalance + openShift.cashReceived - openShift.cashPaid).toLocaleString()}</span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 border-t border-primary/5 pt-3.5">
                <label className="text-[9px] font-black uppercase text-textColor-muted">Actual Closing Cash Count (₹)</label>
                <input
                  type="number"
                  value={actualClosing || ''}
                  onChange={(e) => setActualClosing(Number(e.target.value))}
                  placeholder="Enter physical cash count..."
                  className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="h-10 w-full bg-danger hover:bg-danger-dark text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-premium outline-none mt-1"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Close Shift Drawer</span>
              </button>
            </form>
          ) : (
            /* Open Drawer Shift form */
            <form onSubmit={handleOpenDrawer} className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
              <div>
                <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
                  Open Cash Drawer Shift
                </h4>
                <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-0.5">
                  Set starting drawer shift cash
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase text-textColor-muted">Select Shift Slot</label>
                <select
                  value={selectedShift}
                  onChange={(e) => setSelectedShift(e.target.value as any)}
                  className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary cursor-pointer"
                >
                  <option value="Morning">Morning Shift</option>
                  <option value="Lunch">Lunch Shift</option>
                  <option value="Evening">Evening Shift</option>
                  <option value="Night">Night Shift</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase text-textColor-muted">Opening Balance (₹)</label>
                <input
                  type="number"
                  value={openingBal || ''}
                  onChange={(e) => setOpeningBal(Number(e.target.value))}
                  placeholder="Enter opening cash..."
                  className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="h-10 w-full bg-success hover:bg-success-dark text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-premium outline-none mt-1"
              >
                <Key className="w-3.5 h-3.5" />
                <span>Open Drawer Shift</span>
              </button>
            </form>
          )}
        </div>

        {/* Drawer shifts history */}
        <div className="lg:col-span-7 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Banknote className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Shift-wise Cash Summary Logs
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">Shift Name</th>
                  <th className="py-2.5 text-center">Opening Cash</th>
                  <th className="py-2.5 text-center">Cash Inflows</th>
                  <th className="py-2.5 text-center">Closing Balance</th>
                  <th className="py-2.5 text-center">Status</th>
                  <th className="py-2.5 text-right pr-4">Variance</th>
                </tr>
              </thead>
              <tbody>
                {drawerShifts.map((s) => (
                  <tr key={s.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4 text-slate-805 font-extrabold">{s.shift}</td>
                    <td className="py-3 text-center text-slate-700">₹{s.openingBalance.toLocaleString()}</td>
                    <td className="py-3 text-center text-success font-extrabold">+₹{s.cashReceived.toLocaleString()}</td>
                    <td className="py-3 text-center text-slate-805 font-black">
                      {s.status === 'Closed' ? `₹${s.actualClosing.toLocaleString()}` : 'Active...'}
                    </td>
                    <td className="py-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                        s.status === 'Closed'
                          ? 'bg-slate-100 text-textColor-muted'
                          : 'bg-success/10 text-success'
                      }`}>
                        {s.status}
                      </span>
                    </td>
                    <td className={`py-3 text-right pr-4 ${s.variance < 0 ? 'text-danger font-black' : s.variance > 0 ? 'text-success font-black' : 'text-textColor-light'}`}>
                      {s.variance ? `${s.variance > 0 ? '+' : ''}₹${s.variance.toLocaleString()}` : 'Balanced'}
                    </td>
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
