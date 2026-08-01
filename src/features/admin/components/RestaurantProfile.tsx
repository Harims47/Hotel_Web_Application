import React, { useState } from 'react';
import { Landmark, Compass, Award } from 'lucide-react';
import { toast } from 'sonner';

export const RestaurantProfile: React.FC = () => {
  const [gstin, setGstin] = useState('33AAAAA1111A1Z1');
  const [fssai, setFssai] = useState('12423002000456');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Restaurant Profile settings parameters saved.');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Restaurant Legal Profile & Licenses
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage brand details, GSTIN tax registration registers, and FSSAI safety food licenses
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Profile Inputs */}
        <form onSubmit={handleSave} className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Landmark className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Legal Identity parameters
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Registered Brand Name</label>
              <input
                type="text"
                defaultValue="Sri Annapoorna Restaurant OS"
                disabled
                className="h-10 px-3 bg-slate-50 border border-primary/10 rounded-xl text-xs font-semibold text-textColor-muted"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">Branch Code</label>
              <input
                type="text"
                defaultValue="HQ-CBE-01"
                disabled
                className="h-10 px-3 bg-slate-50 border border-primary/10 rounded-xl text-xs font-semibold text-textColor-muted"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 border-t border-primary/5 pt-3.5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">GSTIN Register Code</label>
              <input
                type="text"
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black uppercase text-textColor-muted">FSSAI Safety License Number</label>
              <input
                type="text"
                value={fssai}
                onChange={(e) => setFssai(e.target.value)}
                className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="h-10 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-premium outline-none mt-2"
          >
            Save configurations
          </button>
        </form>

        {/* Currency details card */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[220px]">
          <div>
            <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5 mb-4">
              <Compass className="w-4 h-4 text-primary shrink-0" />
              <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
                Locale & Currency settings
              </h4>
            </div>

            <div className="flex flex-col gap-3.5 text-[9.5px] font-bold text-textColor-light uppercase tracking-wider">
              <div className="flex justify-between items-center">
                <span>Default Currency</span>
                <span className="text-slate-805 font-black">Indian Rupee (INR - ₹)</span>
              </div>
              <div className="flex justify-between items-center border-t border-primary/5 pt-2.5">
                <span>Timezone</span>
                <span className="text-slate-805 font-black">Asia/Kolkata (IST - UTC+5:30)</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-50 border border-primary/5 rounded-xl flex items-center gap-2 text-[9px] font-bold text-textColor-light uppercase mt-4">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <span>FSSAI certified food safety standards</span>
          </div>
        </div>

      </div>
    </div>
  );
};
