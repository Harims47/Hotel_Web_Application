import React from 'react';
import { useFinanceStore } from '../store/financeStore';
import { Landmark, ArrowUpRight, Scale } from 'lucide-react';

export const TaxesGST: React.FC = () => {
  const { activeBranch } = useFinanceStore();

  const revenue = activeBranch === 'T. Nagar' ? 185000 : activeBranch === 'K.K. Nagar' ? 95000 : 124850;
  
  // GST calculation targets
  const cgst = revenue * 0.025; // 2.5% SGST + 2.5% CGST = 5% Restaurant GST
  const sgst = revenue * 0.025;
  const totalGst = cgst + sgst;

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          GST Taxes & Audits Logs
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage restaurant tax accounts, SGST/CGST collections registers, and file returns logs
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Taxes breakdown card */}
        <div className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Landmark className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              GST Tax Collected Summary
            </h4>
          </div>

          <div className="flex flex-col gap-3.5 text-xs">
            <div className="flex justify-between items-center py-1 border-b border-primary/5">
              <span className="text-textColor-light font-bold">Central GST (CGST @ 2.5%)</span>
              <span className="font-extrabold text-slate-800">₹{Math.round(cgst).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-primary/5">
              <span className="text-textColor-light font-bold">State GST (SGST @ 2.5%)</span>
              <span className="font-extrabold text-slate-800">₹{Math.round(sgst).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-primary/5">
              <span className="text-textColor-light font-bold">Integrated GST (IGST)</span>
              <span className="font-extrabold text-slate-800">₹0</span>
            </div>
            <div className="flex justify-between items-center pt-2 text-sm font-black text-slate-800">
              <span>Total Tax Collected today</span>
              <span className="text-primary">₹{Math.round(totalGst).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* GST Filing Status logs */}
        <div className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Scale className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Tax returns filing milestones
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-xs font-bold text-textColor">
            <div className="flex justify-between items-center p-3 bg-slate-50 border border-primary/5 rounded-xl">
              <div>
                <span className="text-[10px] font-black text-slate-805 block">GSTIN Register (Monthly return)</span>
                <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">Month: July 2026</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider bg-success/10 text-success">
                Draft Saved
              </span>
            </div>

            <div className="flex justify-between items-center p-3 bg-slate-50 border border-primary/5 rounded-xl">
              <div>
                <span className="text-[10px] font-black text-slate-805 block">TCS Taxes (Food Aggregators GST)</span>
                <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">Swiggy & Zomato TCS deductions</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider bg-success/10 text-success">
                Reconciled
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
