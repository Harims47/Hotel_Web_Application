import React from 'react';
import { usePurchasingStore } from '../store/purchasingStore';
import { Award, Star, Truck, Check } from 'lucide-react';

export const VendorPerformance: React.FC = () => {
  const { suppliers } = usePurchasingStore();

  const sortedSuppliers = suppliers.slice().sort((a, b) => b.rating - a.rating);

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Supplier Scorecards & Compliance
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Evaluate supplier on-time delivery percentages, batch quality ratings, and response times
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Supplier Scorecards table grid */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Monthly Supplier Performance Rankings
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">Supplier Node</th>
                  <th className="py-2.5 text-center">On-Time Delivery %</th>
                  <th className="py-2.5 text-center">Quality Score</th>
                  <th className="py-2.5 text-center">Price Stability</th>
                  <th className="py-2.5 text-right pr-4">Composite Rating</th>
                </tr>
              </thead>
              <tbody>
                {sortedSuppliers.map((sup, idx) => (
                  <tr key={sup.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="w-4 text-textColor-muted font-black text-center">{idx + 1}</span>
                        <div>
                          <span className="text-slate-805 font-black block leading-none">{sup.name}</span>
                          <span className="text-[8px] text-textColor-muted font-bold block mt-1 uppercase">Terms: {sup.paymentTerms}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-center text-success font-extrabold">{sup.onTimePct}%</td>
                    <td className="py-3 text-center text-slate-800 font-extrabold">{sup.qualityScore}%</td>
                    <td className="py-3 text-center text-primary font-black">★ {sup.priceStability.toFixed(1)}</td>
                    <td className="py-3 text-right pr-4 font-black text-amber-500">★ {sup.rating.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quality inspect alerts and parameters */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Truck className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Procurement Audit Rules
            </h4>
          </div>

          <div className="flex flex-col gap-4 text-xs font-bold text-textColor">
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-black text-slate-800 block uppercase">Quality compliance check</span>
              <p className="text-[9px] text-textColor-light leading-relaxed">
                Raw goods (dairy & meats) must conform to local safety certifications and cold-chain logs.
              </p>
            </div>

            <div className="flex flex-col gap-1.5 border-t border-primary/5 pt-3.5">
              <span className="text-[10px] font-black text-slate-800 block uppercase">Price variation targets</span>
              <p className="text-[9px] text-textColor-light leading-relaxed">
                Price variations on primary goods (rice, spices) should not exceed 5% standard monthly caps.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
