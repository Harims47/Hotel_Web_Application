import React, { useState } from 'react';
import { Landmark, ArrowUpRight, Flame } from 'lucide-react';
import { toast } from 'sonner';

export const MenuConfiguration: React.FC = () => {
  const [prepTime, setPrepTime] = useState(15);
  const [combosActive, setCombosActive] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Menu parameters & prep rules saved.');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Menu & prep rules configurations
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage target preparation timing constraints, kitchen dispatch lanes, and combos menu rules
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Prep inputs */}
        <form onSubmit={handleSave} className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Flame className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Enforced kitchen timings & categories
            </h4>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Default Preparation SLA Target (minutes)</label>
            <input
              type="number"
              value={prepTime}
              onChange={(e) => setPrepTime(Number(e.target.value))}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between border-t border-primary/5 pt-4 mt-1">
            <div>
              <span className="text-[10px] font-black text-slate-800 block uppercase">Enable combo discount rules</span>
              <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">Allow automatic POS combo suggestions</span>
            </div>
            <input
              type="checkbox"
              checked={combosActive}
              onChange={(e) => setCombosActive(e.target.checked)}
              className="w-4 h-4 text-primary focus:ring-primary rounded cursor-pointer"
            />
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-premium outline-none mt-1"
          >
            Save configurations
          </button>
        </form>

        {/* Categories checklist preview */}
        <div className="lg:col-span-6 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Landmark className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Active Kitchen stations lanes
            </h4>
          </div>

          <div className="flex flex-col gap-3.5 text-xs">
            <div className="flex justify-between items-center py-1 border-b border-primary/5">
              <span className="text-textColor-light font-bold">South India Tiffin Section</span>
              <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-success/10 text-success">Active</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-primary/5">
              <span className="text-textColor-light font-bold">Meals & Biryani Section</span>
              <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-success/10 text-success">Active</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-primary/5">
              <span className="text-textColor-light font-bold">Beverages & Traditional Coffee station</span>
              <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-success/10 text-success">Active</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
