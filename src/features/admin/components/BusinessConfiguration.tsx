import React, { useState } from 'react';
import { Landmark, ToggleLeft, ToggleRight } from 'lucide-react';
import { toast } from 'sonner';

export const BusinessConfiguration: React.FC = () => {
  const [dineIn, setDineIn] = useState(true);
  const [takeAway, setTakeAway] = useState(true);
  const [delivery, setDelivery] = useState(true);
  const [parcel, setParcel] = useState(true);

  const [serviceCharge, setServiceCharge] = useState(0);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Business parameters saved.');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Business Configurations & Order Types
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Configure enabled table/service channels, toggle parcel options, and declare service charges
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Dine modes checklist */}
        <form onSubmit={handleSave} className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Landmark className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Service Channels toggles
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 uppercase font-bold text-textColor-light text-[10px]">
            <div className="p-3 bg-slate-50 border border-primary/5 rounded-xl flex justify-between items-center">
              <span>Dine In Service</span>
              <button type="button" onClick={() => setDineIn(!dineIn)} className="text-primary focus:outline-none">
                {dineIn ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-slate-300" />}
              </button>
            </div>

            <div className="p-3 bg-slate-50 border border-primary/5 rounded-xl flex justify-between items-center">
              <span>Take Away Service</span>
              <button type="button" onClick={() => setTakeAway(!takeAway)} className="text-primary focus:outline-none">
                {takeAway ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-slate-300" />}
              </button>
            </div>

            <div className="p-3 bg-slate-50 border border-primary/5 rounded-xl flex justify-between items-center">
              <span>Delivery Service</span>
              <button type="button" onClick={() => setDelivery(!delivery)} className="text-primary focus:outline-none">
                {delivery ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-slate-300" />}
              </button>
            </div>

            <div className="p-3 bg-slate-50 border border-primary/5 rounded-xl flex justify-between items-center">
              <span>Parcel Charges</span>
              <button type="button" onClick={() => setParcel(!parcel)} className="text-primary focus:outline-none">
                {parcel ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-slate-300" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="h-10 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-premium outline-none mt-2"
          >
            Save configurations
          </button>
        </form>

        {/* Service fees details card */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[180px]">
          <div>
            <span className="text-[8.5px] font-black uppercase text-textColor-muted tracking-wider block">Service fees parameters</span>
            <p className="text-[9.5px] text-textColor-light mt-1.5 leading-relaxed font-semibold">
              Declare additional service charges values (applied on sub-total billing values in POS registers).
            </p>
          </div>

          <div className="flex flex-col gap-1.5 mt-4">
            <label className="text-[9px] font-black uppercase text-textColor-muted">Service Charge Rate (%)</label>
            <input
              type="number"
              value={serviceCharge}
              onChange={(e) => setServiceCharge(Number(e.target.value))}
              className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none"
            />
          </div>
        </div>

      </div>
    </div>
  );
};
