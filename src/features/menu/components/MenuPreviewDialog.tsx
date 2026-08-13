import React, { useState } from 'react';
import { useMenuStore } from '../store/menuStore';
import { FoodItem, Variant } from '../types/menu';
import { X, Search, Heart, ShoppingBag, Leaf, Flame, Clock } from 'lucide-react';
import { toast } from 'sonner';

interface MenuPreviewDialogProps {
  onClose: () => void;
}

export const MenuPreviewDialog: React.FC<MenuPreviewDialogProps> = ({ onClose }) => {
  const categories = useMenuStore((state) => state.categories);
  const foodItems = useMenuStore((state) => state.foodItems);

  const [activeCategory, setActiveCategory] = useState('All');
  const [dietFilter, setDietFilter] = useState<'all' | 'veg'>('all');
  const [search, setSearch] = useState('');

  // Selected item variants configuration popup inside phone mockup
  const [variantPopupItem, setVariantPopupItem] = useState<FoodItem | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);

  const getCategoryName = (catId: string) => {
    return categories.find((c) => c.id === catId)?.name || 'Default';
  };

  const filteredItems = foodItems.filter((item) => {
    const catName = getCategoryName(item.category);
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
      (item.tamilName && item.tamilName.includes(search));
    const matchesCategory = activeCategory === 'All' || catName === activeCategory;
    const matchesDiet = dietFilter === 'all' || item.veg;
    
    return item.available && matchesSearch && matchesCategory && matchesDiet;
  });

  const handleAddClick = (item: FoodItem) => {
    if (item.variants && item.variants.length > 0) {
      setVariantPopupItem(item);
      setSelectedVariant(item.variants[0]);
    } else {
      toast.success(`Mock Added ${item.name} to customer cart!`);
    }
  };

  const handleConfirmVariant = () => {
    if (variantPopupItem && selectedVariant) {
      toast.success(`Mock Added ${variantPopupItem.name} (${selectedVariant.name}) to customer cart!`);
      setVariantPopupItem(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 select-none animate-fadeIn">
      {/* Background click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative bg-slate-900/90 p-8 rounded-[48px] border border-white/10 shadow-2xl flex flex-col md:flex-row gap-8 items-center z-10 animate-scaleIn">
        
        {/* Info panel description */}
        <div className="text-white max-w-xs flex flex-col gap-4 text-center md:text-left select-none">
          <button 
            onClick={onClose} 
            className="self-center md:self-start h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center outline-none"
          >
            ✕
          </button>
          <div>
            <h3 className="text-lg font-black tracking-wider uppercase">Customer QR Menu</h3>
            <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest mt-1 text-primary">
              Live Preview Simulator
            </p>
          </div>
          <p className="text-xs text-white/70 leading-relaxed font-semibold">
            This simulator shows exactly how the digitized food menu renders on customers' mobile screens. Try switching categories, filtering vegetarian dishes, and selecting item variants.
          </p>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col gap-1.5 text-left">
            <span className="text-[9px] font-black text-white/50 uppercase tracking-wider block">QR Link Binds</span>
            <p className="text-[10px] text-white/80 font-bold leading-relaxed">
              • Instantly updates on guest scans<br/>
              • Auto Happy Hour price cuts<br/>
              • Tamil translations support
            </p>
          </div>
        </div>

        {/* ======================================================== */}
        {/* PHONE MOCKUP SHELL FRAME                                 */}
        {/* ======================================================== */}
        <div className="w-[310px] h-[580px] rounded-[38px] border-[7px] border-slate-950 bg-[#FFF8F2] overflow-hidden shadow-2xl relative flex flex-col text-slate-800">
          
          {/* Top Notch Status Bar */}
          <div className="h-7 bg-slate-950 flex items-center justify-between px-6 text-[9.5px] font-black text-white select-none shrink-0 relative">
            <span>07:45 PM</span>
            {/* Camera notch */}
            <div className="absolute left-1/2 -translate-x-1/2 w-16 h-3 bg-slate-950 rounded-b-xl top-0" />
            <div className="flex gap-1 items-center">
              <span>📶</span>
              <span>🔋 85%</span>
            </div>
          </div>

          {/* Restaurant QR Header */}
          <div className="bg-white border-b border-primary/5 p-3 shrink-0 flex flex-col gap-2 shadow-sm select-none">
            <div className="flex items-center justify-between gap-1">
              <div>
                <h4 className="text-[11.5px] font-black text-textColor leading-tight">
                  Sri Annapoorna
                </h4>
                <p className="text-[8px] text-textColor-muted font-bold mt-0.5">
                  Coimbatore Branch • Tamil Nadu
                </p>
              </div>
              <span className="text-xs">⭐ 4.8</span>
            </div>

            {/* Simulated Search bar inside phone */}
            <div className="relative">
              <span className="absolute left-2 top-1/2 -translate-y-1/2 text-textColor-light/60">
                <Search className="w-3 h-3" />
              </span>
              <input
                type="text"
                placeholder="Search food items..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-6.5 pr-2 py-1 text-[9.5px] font-semibold rounded bg-[#FFF8F2]/60 border border-primary/5 focus:outline-none focus:bg-white h-7 leading-none"
              />
            </div>

            {/* Diet Filter Switch inside phone */}
            <div className="flex items-center gap-1.5 self-start">
              <button
                onClick={() => setDietFilter(dietFilter === 'all' ? 'veg' : 'all')}
                className={`flex items-center gap-1 px-2 py-0.5 rounded border text-[8px] font-black uppercase transition-all ${
                  dietFilter === 'veg'
                    ? 'border-success bg-success/5 text-success'
                    : 'border-slate-200 bg-white text-slate-500'
                }`}
              >
                <Leaf className="w-2.5 h-2.5" />
                <span>Veg Only</span>
              </button>
            </div>
          </div>

          {/* Horizontally scrollable categories inside phone */}
          <div className="flex gap-1.5 overflow-x-auto p-2 scrollbar-none select-none bg-white shrink-0">
            {['All', ...categories.map((c) => c.name)].map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 py-1 rounded-full text-[8.5px] font-black uppercase transition-all whitespace-nowrap outline-none border ${
                    isActive
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'bg-[#FFF8F2]/30 text-textColor-muted border-primary/5 hover:border-primary/15'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Food items list viewport inside phone */}
          <div className="flex-1 overflow-y-auto p-2.5 flex flex-col gap-2.5 scrollbar-none">
            {filteredItems.map((item) => (
              <div 
                key={item.id} 
                className="bg-white rounded-xl border border-primary/5 p-2 flex items-center justify-between gap-2.5 shadow-sm relative overflow-hidden"
              >
                {/* Text Details */}
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-1">
                    <span className={`h-2.5 w-2.5 border rounded-sm flex items-center justify-center shrink-0 bg-white ${
                      item.veg ? 'border-success' : 'border-danger'
                    }`}>
                      <span className={`h-1 w-1 rounded-full ${item.veg ? 'bg-success' : 'bg-danger'}`} />
                    </span>
                    {item.bestSeller && (
                      <span className="text-[7px] font-black text-amber-500 uppercase leading-none">
                        Best Seller
                      </span>
                    )}
                  </div>

                  <h5 className="text-[10px] font-black text-textColor leading-tight mt-1 truncate">
                    {item.name}
                  </h5>
                  {item.tamilName && (
                    <p className="text-[8px] text-textColor-muted truncate font-semibold">
                      {item.tamilName}
                    </p>
                  )}
                  <span className="text-[9.5px] font-black text-primary block mt-1 leading-none">
                    ₹{item.price}
                  </span>
                </div>

                {/* Visual Image container & Add trigger */}
                <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-[#FFF8F2]/25 shrink-0 select-none">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Add action bubble */}
                  <button
                    onClick={() => handleAddClick(item)}
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-white text-primary text-[8.5px] font-black px-2 py-0.5 rounded shadow-premium border border-primary/25 hover:bg-primary hover:text-white transition-all uppercase leading-none"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}

            {filteredItems.length === 0 && (
              <div className="py-20 text-center flex flex-col items-center justify-center gap-2">
                <span className="text-xl">🍽️</span>
                <p className="text-[9px] text-textColor-muted font-bold">No dishes matching active filters.</p>
              </div>
            )}
          </div>

          {/* Bottom navigation sheet inside phone mockup */}
          {variantPopupItem && (
            <div className="absolute inset-0 bg-black/40 backdrop-blur-xs z-30 flex flex-col justify-end animate-fadeIn">
              <div className="absolute inset-0" onClick={() => setVariantPopupItem(null)} />
              
              {/* Variant choice sheet */}
              <div className="relative bg-white rounded-t-2xl p-4 flex flex-col gap-3 animate-slideUp z-10 select-none text-slate-800">
                <div className="flex justify-between items-center pb-2 border-b border-primary/5">
                  <div>
                    <h5 className="text-[10.5px] font-black text-textColor">Customize "{variantPopupItem.name}"</h5>
                    <p className="text-[8px] text-textColor-light font-bold">Choose portion sizes</p>
                  </div>
                  <button onClick={() => setVariantPopupItem(null)} className="text-xs text-textColor-light">
                    ✕
                  </button>
                </div>

                <div className="flex flex-col gap-1.5">
                  {variantPopupItem.variants.map((v) => {
                    const isSelected = selectedVariant?.id === v.id;
                    return (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariant(v)}
                        className={`flex items-center justify-between p-2.5 rounded-lg border text-left outline-none ${
                          isSelected
                            ? 'border-primary bg-primary/5 text-textColor'
                            : 'border-primary/10 bg-transparent text-textColor-muted'
                        }`}
                      >
                        <span className="text-[10px] font-bold">{v.name} portion</span>
                        <span className="text-[10px] font-black text-primary">₹{v.price}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={handleConfirmVariant}
                  className="w-full h-8 bg-primary text-white text-[9px] font-black uppercase rounded-lg hover:bg-primary-dark shadow-sm leading-none"
                >
                  Add Option to Cart
                </button>
              </div>
            </div>
          )}

          {/* Phone Bottom Pill bar */}
          <div className="h-5 bg-slate-900 flex items-center justify-center shrink-0 relative select-none">
            <div className="w-24 h-1 bg-white/40 rounded-full" />
          </div>
        </div>

      </div>
    </div>
  );
};
export default MenuPreviewDialog;
