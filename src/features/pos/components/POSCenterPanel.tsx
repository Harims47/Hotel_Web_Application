import React, { useState, useRef, useEffect } from 'react';
import { useCartStore, getModifiersKey } from '../store/cartStore';
import { useMenuStore } from '../../menu/store/menuStore';
import { FoodItem } from '../../menu/types/menu';
import { Search, Star, Clock, Coffee } from 'lucide-react';

const CATEGORY_ICONS: { [key: string]: { emoji: string; label: string } } = {
  All: { emoji: '📂', label: 'All' },
  Breakfast: { emoji: '🍽', label: 'Breakfast' },
  Meals: { emoji: '🥘', label: 'Meals' },
  Dinner: { emoji: '🍛', label: 'Dinner' },
  Beverages: { emoji: '🥤', label: 'Beverages' },
  Desserts: { emoji: '🍰', label: 'Desserts' },
};

export const POSCenterPanel: React.FC = () => {
  // Store values
  const categories = useMenuStore((state) => state.categories);
  const foodItems = useMenuStore((state) => state.foodItems);

  const addItem = useCartStore((state) => state.addItem);
  const cartItems = useCartStore((state) => state.cartItems);
  const updateQty = useCartStore((state) => state.updateQty);

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Breakfast' | 'Meals' | 'Dinner' | 'Beverages' | 'Desserts'>('All');
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  
  // Float fly element state
  const [flies, setFlies] = useState<{ id: number; x: number; y: number }[]>([]);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Focus search input on F1
  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if (e.key === 'F1') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const handleCardClick = (e: React.MouseEvent, item: FoodItem) => {
    const flyId = Date.now() + Math.random();
    setFlies((prev) => [...prev, { id: flyId, x: e.clientX, y: e.clientY }]);
    setTimeout(() => {
      setFlies((prev) => prev.filter((f) => f.id !== flyId));
    }, 650);
    addItem(item);
  };

  const handlePopularClick = (e: React.MouseEvent, itemId: string) => {
    const matched = foodItems.find((m) => m.id === itemId);
    if (matched) {
      const flyId = Date.now() + Math.random();
      setFlies((prev) => [...prev, { id: flyId, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setFlies((prev) => prev.filter((f) => f.id !== flyId));
      }, 650);
      addItem(matched);
    }
  };

  // Filter Logic based on Central Menu Store
  const popularItems = foodItems.filter((f) => f.bestSeller && f.available);

  const filteredItems = foodItems.filter((item) => {
    const matchedCategory = categories.find((c) => c.id === item.category);
    const catName = matchedCategory ? matchedCategory.name : '';

    const matchesSearch = 
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      (item.tamilName && item.tamilName.includes(search)) ||
      item.price.toString().includes(search) ||
      catName.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = activeCategory === 'All' || catName === activeCategory;
    
    const matchesDiet = 
      dietFilter === 'all' || 
      (dietFilter === 'veg' && item.veg) || 
      (dietFilter === 'non-veg' && !item.veg);

    return matchesSearch && matchesCategory && matchesDiet;
  });

  return (
    <div className="flex flex-col gap-4 select-none h-[calc(100vh-10rem)]">
      {/* 1. Search & Diet Filters bar */}
      <div className="bg-white p-3.5 rounded-2xl border border-primary/10 shadow-premium flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-textColor-light/60">
            <Search className="w-4 h-4" />
          </span>
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search food items... (F1)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs font-semibold rounded-xl border border-primary/10 focus:outline-none focus:border-primary/30 h-10 shadow-sm"
          />
        </div>

        {/* Diet filter toggles (All, Veg, Non-Veg) */}
        <div className="flex gap-1 p-1 bg-brandBg/60 border border-primary/5 rounded-xl self-stretch sm:self-auto">
          {([
            { id: 'all', label: 'All' },
            { id: 'veg', label: 'Veg' },
            { id: 'non-veg', label: 'Non-Veg' },
          ] as const).map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDietFilter(d.id)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase transition-all outline-none ${
                dietFilter === d.id
                  ? 'bg-white text-primary shadow-sm border border-primary/5'
                  : 'text-textColor-light hover:text-primary'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Frequently Ordered Favorites list (Horizontally Scrollable) */}
      {popularItems.length > 0 && (
        <div className="bg-white p-3 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-2">
          <span className="text-[9px] font-extrabold uppercase tracking-wider text-textColor-muted px-1.5">
            Frequently Ordered
          </span>
          <div className="flex flex-nowrap overflow-x-auto gap-2 px-1 scrollbar-none pb-0.5">
            {popularItems.map((fav) => (
              <button
                key={fav.id}
                type="button"
                onClick={(e) => handlePopularClick(e, fav.id)}
                className="flex items-center gap-1.5 px-3 py-2 border border-primary/10 hover:border-primary/20 bg-brandBg/30 hover:bg-primary/5 text-[10px] font-bold text-textColor rounded-xl transition-all duration-150 outline-none shrink-0"
              >
                <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                <span>{fav.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 3. Category selector Tabs with Icons (Touch-friendly & Sticky wrapper) */}
      <div className="flex gap-2.5 overflow-x-auto pb-1.5 scrollbar-none select-none shrink-0">
        {['All', 'Breakfast', 'Meals', 'Dinner', 'Beverages', 'Desserts'].map((cat) => {
          const catData = CATEGORY_ICONS[cat] || { emoji: '📂', label: cat };
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat as any)}
              className={`px-5 py-2 rounded-full text-xs font-extrabold transition-all whitespace-nowrap outline-none flex items-center justify-center gap-1.5 border shadow-sm ${
                activeCategory === cat
                  ? 'bg-primary text-white border-primary shadow-premium'
                  : 'bg-white text-textColor-muted border-primary/10 hover:border-primary/25 hover:text-primary'
              }`}
            >
              <span className="text-xs leading-none shrink-0">{catData.emoji}</span>
              <span className="leading-none">{catData.label}</span>
            </button>
          );
        })}
      </div>

      {/* 4. Menu Food Grid (Independently Scrollable) */}
      <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin">
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-5">
          {filteredItems.map((item) => {
            const itemQty = cartItems
              .filter((c) => c.id === item.id)
              .reduce((sum, c) => sum + c.quantity, 0);

            return (
              <div
                key={item.id}
                onClick={(e) => handleCardClick(e, item)}
                className={`bg-white p-3 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col gap-2.5 group select-none relative overflow-hidden ${
                  !item.available 
                    ? 'opacity-50 pointer-events-none border-primary/5 bg-gray-50/50' 
                    : 'hover:border-primary/20 hover:shadow-premium'
                }`}
              >
                {/* Image with overlay tags */}
                <div className="relative w-full h-28 rounded-xl overflow-hidden bg-brandBg/25 shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Bestseller Badge */}
                  {item.bestSeller && (
                    <span className="absolute top-2 right-2 bg-amber-500 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded shadow-sm z-10 flex items-center gap-0.5 uppercase tracking-wider animate-pulse-subtle">
                      ★ Bestseller
                    </span>
                  )}

                  {/* Veg/Non-Veg marker badge */}
                  <span className={`absolute top-2 left-2 h-5 w-5 border-2 rounded flex items-center justify-center bg-white z-10 ${
                    item.veg ? 'border-success' : 'border-danger'
                  }`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${
                      item.veg ? 'bg-success' : 'bg-danger'
                    }`} />
                  </span>

                  {/* Stock Availability indicator */}
                  <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-[8px] font-bold text-white px-2 py-0.5 rounded-lg select-none">
                    <span className={`h-1 w-1 rounded-full ${item.available ? 'bg-success animate-ping' : 'bg-danger'}`} />
                    <span>{item.available ? 'Available' : 'Out of Stock'}</span>
                  </div>

                  {/* Prep timings overlay tag */}
                  <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-[9px] font-bold text-white px-2 py-0.5 rounded-lg select-none">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{item.prepTime}m</span>
                  </div>
                </div>

                {/* Text Description */}
                <div className="flex justify-between items-end">
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-textColor leading-tight group-hover:text-primary transition-colors block truncate">
                      {item.name}
                    </h4>
                    {item.tamilName && (
                      <p className="text-[9px] text-textColor-muted truncate font-semibold mt-0.5">
                        {item.tamilName}
                      </p>
                    )}
                    <span className="text-[10px] font-extrabold text-primary mt-1.5 block leading-none">
                      ₹{item.price}
                    </span>
                  </div>

                  {itemQty > 0 ? (
                    <div 
                      className="flex items-center gap-1 bg-primary text-white rounded-lg p-0.5 h-7 shadow-sm border border-primary"
                      onClick={(e) => e.stopPropagation()} // Prevent double clicks
                    >
                      <button
                        type="button"
                        onClick={() => {
                          const match = cartItems.find((c) => c.id === item.id);
                          if (match) {
                            const key = getModifiersKey(match.selectedModifiers, match.notes);
                            updateQty(item.id, key, match.quantity - 1);
                          }
                        }}
                        className="px-2 py-0.5 hover:bg-primary-dark rounded text-[10px] font-black outline-none select-none"
                      >
                        -
                      </button>
                      <span className="text-[10px] font-extrabold w-4 text-center select-none">{itemQty}</span>
                      <button
                        type="button"
                        onClick={() => addItem(item)}
                        className="px-2 py-0.5 hover:bg-primary-dark rounded text-[10px] font-black outline-none select-none"
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <span className="h-6.5 px-2 bg-primary/5 text-primary text-[10px] font-extrabold rounded-lg flex items-center justify-center border border-primary/10 select-none group-hover:bg-primary group-hover:text-white transition-colors duration-150 leading-none">
                      Add +
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="col-span-full bg-white border border-primary/10 rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-3 select-none">
              <Coffee className="w-10 h-10 text-textColor-light/50" />
              <p className="text-xs text-textColor-muted font-bold">
                No items match your active filters or search string.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Floating cart micro-interactions fly overlay */}
      {flies.map((f) => (
        <div
          key={f.id}
          className="fixed pointer-events-none z-50 text-base animate-float-cart select-none"
          style={{
            left: f.x,
            top: f.y,
          }}
        >
          🍛
        </div>
      ))}
    </div>
  );
};
export default POSCenterPanel;
