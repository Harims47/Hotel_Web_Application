import React, { useState } from 'react';
import { useFinanceStore, ExpenseItem } from '../store/financeStore';
import { Calendar, Plus, Check, X, ShieldAlert } from 'lucide-react';
import { toast } from 'sonner';

export const ExpensesLedger: React.FC = () => {
  const { expenses, addExpense, approveExpense, rejectExpense } = useFinanceStore();

  const [category, setCategory] = useState<ExpenseItem['category']>('Miscellaneous');
  const [amount, setAmount] = useState<number>(0);
  const [description, setDescription] = useState<string>('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) {
      toast.error('Please enter amount and description.');
      return;
    }

    addExpense({
      category,
      amount,
      description,
      date: new Date().toISOString().split('T')[0],
      enteredBy: 'Manager'
    });

    toast.success(`Expense entry logged: ₹${amount.toLocaleString()} for ${category}. Pending approval.`);
    setAmount(0);
    setDescription('');
  };

  const handleApprove = (id: string, amount: number) => {
    approveExpense(id);
    toast.success(`Expense of ₹${amount.toLocaleString()} approved and debited from cash drawer shift.`);
  };

  const handleReject = (id: string) => {
    rejectExpense(id);
    toast.error(`Expense entry rejected.`);
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Operating Expenses (OPEX) Ledger
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Log utility charges, rent, repairs, and kitchen inventory purchases with approval control
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Entry Form */}
        <form onSubmit={handleAdd} className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div>
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
              Record Operating Expense
            </h4>
            <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-0.5">
              Add new cost allocation item
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Cost Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="Utility Bills">Utility Bills</option>
              <option value="Rent">Rent</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Cleaning">Cleaning</option>
              <option value="Kitchen Supplies">Kitchen Supplies</option>
              <option value="Fuel">Fuel</option>
              <option value="Marketing">Marketing</option>
              <option value="Miscellaneous">Miscellaneous</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Amount (₹)</label>
            <input
              type="number"
              value={amount || ''}
              onChange={(e) => setAmount(Number(e.target.value))}
              placeholder="Enter amount..."
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter details..."
              className="h-16 p-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-premium outline-none mt-1"
          >
            Submit Expense Entry
          </button>
        </form>

        {/* Expenses List with approvals */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <ShieldAlert className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Expense approvals & logs
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">Category</th>
                  <th className="py-2.5">Details</th>
                  <th className="py-2.5 text-center">Amount</th>
                  <th className="py-2.5 text-center">Entered By</th>
                  <th className="py-2.5 text-center">Status</th>
                  <th className="py-2.5 text-right pr-6">Approvals</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((e) => (
                  <tr key={e.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4 text-slate-800 font-extrabold">{e.category}</td>
                    <td className="py-3 text-slate-700 font-bold max-w-[150px] truncate" title={e.description}>
                      {e.description}
                    </td>
                    <td className="py-3 text-center text-slate-805 font-black">₹{e.amount.toLocaleString()}</td>
                    <td className="py-3 text-center text-textColor-muted font-semibold">{e.enteredBy}</td>
                    <td className="py-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[8.5px] font-black uppercase tracking-wider ${
                        e.status === 'Approved'
                          ? 'bg-success/10 text-success'
                          : e.status === 'Pending'
                          ? 'bg-amber-500/10 text-amber-605'
                          : 'bg-danger/10 text-danger'
                      }`}>
                        {e.status}
                      </span>
                    </td>
                    <td className="py-3 text-right pr-6">
                      {e.status === 'Pending' ? (
                        <div className="flex gap-1.5 justify-end">
                          <button
                            onClick={() => handleReject(e.id)}
                            className="w-7 h-7 bg-white border border-danger/10 hover:bg-danger/5 rounded-lg flex items-center justify-center text-danger outline-none"
                            title="Reject"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleApprove(e.id, e.amount)}
                            className="w-7 h-7 bg-success text-white rounded-lg flex items-center justify-center outline-none shadow-sm"
                            title="Approve"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-[8.5px] font-black text-textColor-light uppercase select-none mr-2">Cleared</span>
                      )}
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
