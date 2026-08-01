import React, { useState } from 'react';
import { Landmark, ArrowUpRight, Scale } from 'lucide-react';
import { toast } from 'sonner';

export const TaxBilling: React.FC = () => {
  const [cgst, setCgst] = useState(2.5);
  const [sgst, setSgst] = useState(2.5);
  const [invPrefix, setInvPrefix] = useState('ANNAPOORNA-');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Tax rules & Billing configs parameters saved successfully.');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Tax & Billing Configurations
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Enforce CGST/SGST tax divisions rates, configure round-offs rules, and format invoice codes
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Tax rate inputs */}
        <form onSubmit={handleSave} className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Scale className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Enforced GST & Round-Off rules
            </h4>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">CGST Rate (%)</label>
              <input
                type="number"
                step="0.1"
                value={cgst}
                onChange={(e) => setCgst(Number(e.target.value))}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">SGST Rate (%)</label>
              <input
                type="number"
                step="0.1"
                value={sgst}
                onChange={(e) => setSgst(Number(e.target.value))}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Invoice Code Prefix</label>
            <input
              type="text"
              value={invPrefix}
              onChange={(e) => setInvPrefix(e.target.value)}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-premium outline-none mt-1"
          >
            Save configurations
          </button>
        </form>

        {/* GST description widget */}
        <div className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Landmark className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Restaurant GST rules
            </h4>
          </div>

          <div className="flex flex-col gap-3.5 text-xs">
            <div className="flex justify-between items-center py-1 border-b border-primary/5">
              <span className="text-textColor-light font-bold">Standard CGST</span>
              <span className="font-extrabold text-slate-800">{cgst}%</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-primary/5">
              <span className="text-textColor-light font-bold">Standard SGST</span>
              <span className="font-extrabold text-slate-800">{sgst}%</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-primary/5">
              <span className="text-textColor-light font-bold">Integrated GST (IGST)</span>
              <span className="font-extrabold text-slate-800">0%</span>
            </div>
            <div className="flex justify-between items-center pt-2 text-sm font-black text-slate-800">
              <span>Total Food Service GST</span>
              <span className="text-primary">{cgst + sgst}%</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
