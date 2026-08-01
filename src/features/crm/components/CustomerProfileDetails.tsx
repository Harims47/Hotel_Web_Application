import React, { useState } from 'react';
import { useCRMStore, Customer } from '../store/crmStore';
import { Landmark, ArrowUpRight, Compass, ShieldAlert, Heart, Calendar } from 'lucide-react';

export const CustomerProfileDetails: React.FC = () => {
  const { customers } = useCRMStore();
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');

  const activeCustomer = customers.find(c => c.id === selectedCustomerId) || customers[0];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      {/* Selector dropdown */}
      <div className="flex items-center gap-2">
        <label className="text-[10px] font-black uppercase text-textColor-muted">Select Customer Profile:</label>
        <select
          value={selectedCustomerId}
          onChange={(e) => setSelectedCustomerId(e.target.value)}
          className="h-10 px-3 bg-white border border-primary/10 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary cursor-pointer"
        >
          {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.tier})</option>)}
        </select>
      </div>

      {activeCustomer && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Personal details card */}
          <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col items-center gap-4 text-center">
            <img
              src={activeCustomer.photo}
              alt={activeCustomer.name}
              className="w-16 h-16 rounded-full border-2 border-primary object-cover shrink-0"
            />
            <div>
              <h4 className="text-sm font-black text-slate-805 leading-none">{activeCustomer.name}</h4>
              <span className="text-[8.5px] text-textColor-muted font-bold block mt-1 uppercase">ID: {activeCustomer.id} | Tier: {activeCustomer.tier}</span>
            </div>

            <div className="w-full flex flex-col gap-2 border-t border-primary/5 pt-3.5 text-xs text-textColor-light font-bold">
              <div className="flex justify-between items-center text-[10px]">
                <span>Contact Email:</span>
                <span className="text-slate-805 font-medium">{activeCustomer.email}</span>
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span>Contact Phone:</span>
                <span className="text-slate-805 font-medium">+91 {activeCustomer.phone}</span>
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span>Membership points:</span>
                <span className="text-primary font-black">{activeCustomer.points} pts</span>
              </div>
            </div>
          </div>

          {/* Visit histories & dining preferences */}
          <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
              <Heart className="w-4 h-4 text-primary shrink-0" />
              <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
                Dining preferences & Notes
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[10px] font-bold text-textColor-light uppercase">
              <div className="p-3.5 bg-slate-50 border border-primary/5 rounded-xl">
                <span className="text-[8.5px] text-textColor-muted font-bold block mb-1">Favorite Dish Choice</span>
                <span className="text-slate-805 font-black">{activeCustomer.favoriteDish}</span>
              </div>

              <div className="p-3.5 bg-slate-50 border border-primary/5 rounded-xl">
                <span className="text-[8.5px] text-textColor-muted font-bold block mb-1">Preferred Seating Table</span>
                <span className="text-slate-805 font-black">{activeCustomer.preferredTable}</span>
              </div>

              <div className="p-3.5 bg-slate-50 border border-primary/5 rounded-xl">
                <span className="text-[8.5px] text-textColor-muted font-bold block mb-1">Visit Metrics count</span>
                <span className="text-slate-805 font-black">{activeCustomer.totalVisits} Total visits</span>
              </div>

              <div className="p-3.5 bg-slate-50 border border-primary/5 rounded-xl">
                <span className="text-[8.5px] text-textColor-muted font-bold block mb-1">Dining Frequency average</span>
                <span className="text-slate-805 font-black">₹{activeCustomer.avgSpend.toLocaleString()} spend per bill</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
