import React, { useState } from 'react';
import { useCRMStore } from '../store/crmStore';
import { Landmark, Plus, Ticket, HelpCircle } from 'lucide-react';
import { toast } from 'sonner';

export const RewardsCoupons: React.FC = () => {
  const { coupons, issueCoupon } = useCRMStore();

  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState<number>(10);
  const [expiryDate, setExpiryDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !code) {
      toast.error('Please enter coupon name and promo code.');
      return;
    }

    issueCoupon({
      name,
      code: code.toUpperCase(),
      discount,
      expiryDate: expiryDate || new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });

    toast.success(`Coupon promo "${code.toUpperCase()}" created and active.`);
    setName('');
    setCode('');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Promotional Rewards & Discount Coupons
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage guest birthday offers, seasonal meal discount vouchers, and coupon redemptions history
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Create Coupon form */}
        <form onSubmit={handleSubmit} className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div>
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider leading-none">
              Create Promotional Coupon
            </h4>
            <p className="text-[8.5px] text-textColor-light font-bold uppercase mt-0.5">
              Issue new discount promo code
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Coupon Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="E.g. Birthday Special Dessert"
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Promo Code</label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="E.g. BDAY10"
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Discount (%)</label>
              <input
                type="number"
                value={discount || ''}
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Expiry Date</label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-[10px] font-semibold focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-premium outline-none mt-1"
          >
            Create Coupon
          </button>
        </form>

        {/* Coupons List */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Ticket className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Active coupons & reward list
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">Coupon Name</th>
                  <th className="py-2.5">Code</th>
                  <th className="py-2.5 text-center">Discount Value</th>
                  <th className="py-2.5 text-center">Expiry</th>
                  <th className="py-2.5 text-right pr-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map((c) => (
                  <tr key={c.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4 text-slate-805 font-black">{c.name}</td>
                    <td className="py-3 text-primary font-mono font-black uppercase">{c.code}</td>
                    <td className="py-3 text-center text-slate-700 font-extrabold">{c.discount}% OFF</td>
                    <td className="py-3 text-center text-textColor-light">{c.expiryDate}</td>
                    <td className="py-3 text-right pr-4">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                        c.status === 'Active' ? 'bg-success/10 text-success' : 'bg-slate-100 text-textColor-muted'
                      }`}>
                        {c.status}
                      </span>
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
