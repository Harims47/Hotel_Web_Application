import React, { useState } from 'react';
import { useInventoryStore } from '../store/inventoryStore';
import { Supplier } from '../types/inventory';
import { Phone, Mail, Award, AlertTriangle, Plus, Star, MapPin } from 'lucide-react';
import { toast } from 'sonner';

interface SupplierDirectoryProps {
  onSelectSupplierForPurchase: (supplierId: string) => void;
}

export const SupplierDirectory: React.FC<SupplierDirectoryProps> = ({
  onSelectSupplierForPurchase
}) => {
  const suppliers = useInventoryStore((state) => state.suppliers);
  const addSupplier = useInventoryStore((state) => state.addSupplier);

  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [gstNumber, setGstNumber] = useState('');
  const [delRating, setDelRating] = useState(5);
  const [prcRating, setPrcRating] = useState(4);
  const [qtyRating, setQtyRating] = useState(5);

  const handleCreateSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contact) {
      toast.error('Supplier name and contact are required.');
      return;
    }

    addSupplier({
      name,
      contact,
      gstNumber: gstNumber || '33AABCC0000Z1Z0',
      rating: {
        delivery: delRating,
        price: prcRating,
        quality: qtyRating
      }
    });

    setIsAdding(false);
    setName('');
    setContact('');
    setGstNumber('');
  };

  const handleMockAction = (type: 'call' | 'email', contactInfo: string) => {
    toast.success(`Mocking ${type === 'call' ? 'phone call' : 'email'} trigger to ${contactInfo}`);
  };

  return (
    <div className="flex flex-col gap-5 select-none animate-fadeIn">
      
      {/* Header controls */}
      <div className="flex justify-between items-center bg-white border border-primary/10 rounded-2xl px-6 py-4 shadow-sm">
        <div>
          <h4 className="text-xs font-black uppercase tracking-wider text-textColor leading-none">
            Supplier Operations Directory ({suppliers.length} active suppliers)
          </h4>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="h-9 px-3 bg-primary hover:bg-primary-dark text-white rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 outline-none"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{isAdding ? 'Show Supplier Cards' : 'Add Supplier'}</span>
        </button>
      </div>

      {isAdding ? (
        <form onSubmit={handleCreateSupplier} className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm max-w-md mx-auto w-full flex flex-col gap-4">
          <h5 className="text-center text-xs font-black uppercase text-textColor-light">
            New Supplier Register Form
          </h5>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-black uppercase text-textColor-muted">Supplier Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Coimbatore Agri Farms"
              className="h-10 px-3 text-xs font-semibold border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-black uppercase text-textColor-muted">Contact Info</label>
            <input 
              type="tel" 
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="e.g. 9843011223"
              className="h-10 px-3 text-xs font-semibold border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-black uppercase text-textColor-muted">GST Identification (GSTIN)</label>
            <input 
              type="text" 
              value={gstNumber}
              onChange={(e) => setGstNumber(e.target.value)}
              placeholder="e.g. 33AABCC1234F1Z1"
              className="h-10 px-3 text-xs font-semibold border border-primary/10 rounded-xl focus:outline-none focus:border-primary"
            />
          </div>

          {/* Performance slider inputs */}
          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3 flex flex-col gap-2">
            <span className="text-[9px] font-black uppercase text-textColor-muted tracking-wider block">
              Confidence performance ratings
            </span>
            <div className="grid grid-cols-3 gap-2 text-[9px] font-bold text-textColor-light">
              <div className="flex flex-col gap-0.5">
                <span>Delivery (1-5)</span>
                <input type="number" min={1} max={5} value={delRating} onChange={(e) => setDelRating(Number(e.target.value))} className="h-8 border border-primary/10 rounded px-1.5 focus:outline-none" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span>Price (1-5)</span>
                <input type="number" min={1} max={5} value={prcRating} onChange={(e) => setPrcRating(Number(e.target.value))} className="h-8 border border-primary/10 rounded px-1.5 focus:outline-none" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span>Quality (1-5)</span>
                <input type="number" min={1} max={5} value={qtyRating} onChange={(e) => setQtyRating(Number(e.target.value))} className="h-8 border border-primary/10 rounded px-1.5 focus:outline-none" />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="h-10 w-full bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider outline-none mt-1"
          >
            Save Supplier Details
          </button>
        </form>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suppliers.map((sup) => (
            <div 
              key={sup.id}
              className="bg-white border border-primary/10 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-sm hover:shadow-premium transition-all"
            >
              <div className="flex justify-between items-start gap-3 w-full">
                <div className="flex-1 min-w-0">
                  <h5 className="text-xs font-black text-slate-800 leading-snug truncate" title={sup.name}>
                    {sup.name}
                  </h5>
                  <p className="text-[8.5px] font-bold text-textColor-muted mt-1 uppercase tracking-wider">
                    GSTIN: {sup.gstNumber}
                  </p>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-0.5 bg-primary/10 border border-primary/15 rounded-lg text-primary text-[8.5px] font-black uppercase tracking-wider shrink-0 select-none">
                  ★ {((sup.rating.delivery + sup.rating.price + sup.rating.quality) / 3).toFixed(1)}
                </div>
              </div>

              {/* Spends outstanding statistics */}
              <div className="grid grid-cols-2 gap-4 bg-slate-50 border border-primary/5 p-3.5 rounded-xl">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[8.5px] text-textColor-light font-bold">Outstanding (₹)</span>
                  <span className="text-xs font-black text-slate-800">
                    ₹{sup.outstandingAmount.toLocaleString()}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 text-right">
                  <span className="text-[8.5px] text-textColor-light font-bold">Last Purchase</span>
                  <span className="text-[10px] font-black text-slate-700">
                    {sup.lastPurchaseDate || 'Never'}
                  </span>
                </div>
              </div>

              {/* Delivery performance stars widgets */}
              <div className="flex flex-col gap-2 text-[9.5px] font-bold text-textColor-light border-t border-primary/5 pt-3">
                <div className="flex justify-between items-center gap-2">
                  <span>Delivery Speed (Lead: {sup.avgDeliveryHrs}h)</span>
                  <div className="flex gap-0.5 text-amber-500 shrink-0">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className={`w-3.5 h-3.5 ${idx < sup.rating.delivery ? 'fill-current' : 'text-slate-200'}`} />
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span>Price Competitiveness</span>
                  <div className="flex gap-0.5 text-amber-500 shrink-0">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className={`w-3.5 h-3.5 ${idx < sup.rating.price ? 'fill-current' : 'text-slate-200'}`} />
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span>Quality Index (Late: {sup.lateDeliveriesCount})</span>
                  <div className="flex gap-0.5 text-amber-500 shrink-0">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className={`w-3.5 h-3.5 ${idx < sup.rating.quality ? 'fill-current' : 'text-slate-200'}`} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Supplier triggers actions */}
              <div className="flex gap-3.5 border-t border-primary/5 pt-3.5 mt-1">
                <button 
                  onClick={() => handleMockAction('call', sup.contact)}
                  className="flex-1 h-8.5 bg-slate-50 border border-primary/10 hover:bg-slate-100 rounded-lg text-[9px] font-black uppercase tracking-wider text-textColor flex items-center justify-center gap-1.5 outline-none"
                >
                  <Phone className="w-3.5 h-3.5 text-primary" />
                  <span>Call</span>
                </button>
                <button 
                  onClick={() => onSelectSupplierForPurchase(sup.id)}
                  className="flex-1 h-8.5 bg-success hover:bg-success-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 outline-none"
                >
                  <Plus className="w-3.5 h-3.5 fill-white" />
                  <span>New GRN</span>
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
export default SupplierDirectory;
