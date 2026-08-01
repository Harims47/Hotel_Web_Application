import React, { useState } from 'react';
import { usePurchasingStore, Supplier } from '../store/purchasingStore';
import { Truck, Search, Phone, Landmark, Star, Eye } from 'lucide-react';
import { toast } from 'sonner';

export const SuppliersDirectory: React.FC = () => {
  const { suppliers } = usePurchasingStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);

  const filteredSuppliers = suppliers.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      {/* Search Row */}
      <div className="flex justify-between items-center gap-4 w-full">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-textColor-light absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search supplier, contact, ID..."
            className="h-10 w-full pl-9 pr-3 text-xs font-semibold bg-white border border-primary/10 rounded-xl focus:outline-none focus:border-primary shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSuppliers.map((sup) => (
          <div
            key={sup.id}
            className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 hover:shadow-premium transition-all duration-200"
          >
            <div className="flex justify-between items-start border-b border-primary/5 pb-2.5">
              <div>
                <h4 className="text-xs font-black text-slate-800 leading-none">{sup.name}</h4>
                <span className="text-[8px] text-textColor-muted font-bold block uppercase mt-1">ID: {sup.id}</span>
              </div>
              <div className="flex items-center gap-0.5 text-amber-500 text-xs font-black">
                ★ {sup.rating.toFixed(1)}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 text-[9px] font-bold text-textColor-light">
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>+91 {sup.phone}</span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Landmark className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>GST: {sup.gstin}</span>
              </div>
              <div className="flex justify-between items-center border-t border-primary/5 pt-2.5 mt-1">
                <span>Terms</span>
                <span className="text-slate-850 font-black">{sup.paymentTerms}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Outstanding Dues</span>
                <span className="text-danger font-black">₹{sup.balance.toLocaleString()}</span>
              </div>
            </div>

            {/* Compliance metrics summary inside cards */}
            <div className="border-t border-primary/5 pt-3 flex justify-between text-[8px] font-black uppercase text-textColor-light tracking-wider">
              <span>On-Time: {sup.onTimePct}%</span>
              <span>Quality: {sup.qualityScore}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
