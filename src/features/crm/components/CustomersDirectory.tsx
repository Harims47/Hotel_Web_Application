import React, { useState } from 'react';
import { useCRMStore, Customer } from '../store/crmStore';
import { Landmark, Search, Plus, Award, Star } from 'lucide-react';
import { toast } from 'sonner';

export const CustomersDirectory: React.FC = () => {
  const { customers, addPoints } = useCRMStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddPoints = (id: string, name: string) => {
    addPoints(id, 100);
    toast.success(`Loyalty points ledger updated: Added +100 points to ${name}.`);
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Diamond': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Platinum': return 'bg-blue-500/10 text-blue-600 border-blue-500/15';
      case 'Gold': return 'bg-amber-500/10 text-amber-600 border-amber-500/15';
      default: return 'bg-slate-100 text-textColor-muted border-slate-200';
    }
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      {/* Search inputs */}
      <div className="flex justify-between items-center gap-4 w-full">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-textColor-light absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guest name, tier, ID..."
            className="h-10 w-full pl-9 pr-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary shadow-sm"
          />
        </div>
      </div>

      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
          <Award className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Guest directory roster
          </h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
            <thead>
              <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                <th className="py-2.5 px-4">Guest profile</th>
                <th className="py-2.5">Contact Details</th>
                <th className="py-2.5 text-center">Membership tier</th>
                <th className="py-2.5 text-center">Points Balance</th>
                <th className="py-2.5 text-center">Lifetime spend</th>
                <th className="py-2.5 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((c) => (
                <tr key={c.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img src={c.photo} alt={c.name} className="w-8 h-8 rounded-full object-cover border border-primary/10 shrink-0" />
                      <div>
                        <span className="text-slate-805 font-black block leading-none">{c.name}</span>
                        <span className="text-[8px] text-textColor-muted font-bold block mt-1">ID: {c.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    <div>
                      <span className="text-slate-805 block">{c.email}</span>
                      <span className="text-[8px] text-textColor-muted font-bold block mt-1">+91 {c.phone}</span>
                    </div>
                  </td>
                  <td className="py-3 text-center">
                    <span className={`px-2 py-0.5 rounded border text-[8px] font-black uppercase tracking-wider ${getTierColor(c.tier)}`}>
                      {c.tier}
                    </span>
                  </td>
                  <td className="py-3 text-center text-primary font-black">{c.points} pts</td>
                  <td className="py-3 text-center text-slate-800 font-black">₹{c.lifetimeValue.toLocaleString()}</td>
                  <td className="py-3 text-right pr-6">
                    <button
                      onClick={() => handleAddPoints(c.id, c.name)}
                      className="h-8 px-3 bg-primary hover:bg-primary-dark text-white rounded-lg text-[8.5px] font-black uppercase tracking-wider flex items-center justify-center gap-1 shadow-premium outline-none ml-auto"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Points</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
