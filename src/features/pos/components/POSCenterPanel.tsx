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

    return matchesSearch && matchesCategory && matchesDiet && item.available;
  });

  return (
    <div className="flex flex-col gap-3.5 select-none flex-1 min-h-0 h-full overflow-hidden">
      {/* 1. Menu heading & Search bar row */}
      <div className="space-y-3 pt-1 shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center justify-between sm:justify-start gap-2">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Menu <span className="text-slate-400 font-mono font-normal">({filteredItems.length} items)</span>
            </h3>
          </div>
          <div className="relative w-full sm:w-52">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search dishes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border rounded-xl pl-8 pr-3 py-2 sm:py-1.5 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 shadow-sm"
            />
          </div>
        </div>

        {/* 2. Category list slider with scroll buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const slider = document.getElementById('category-slider');
              if (slider) slider.scrollLeft -= 150;
            }}
            className="p-1 rounded-lg bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-hover shrink-0 shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left w-4 h-4">
              <path d="m15 18-6-6 6-6"></path>
            </svg>
          </button>
          
          <div
            id="category-slider"
            className="flex items-center gap-4 border-b border-slate-200 dark:border-dark-border pb-2 overflow-x-auto scroll-smooth custom-scrollbar flex-1"
          >
            {[
              { id: 'All', name: 'All Menu' },
              ...categories.map((c) => ({ id: c.name, name: c.name })),
            ].map((opt) => {
              const isActive = activeCategory === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveCategory(opt.id)}
                  className={`text-xs font-bold whitespace-nowrap pb-2 transition-all relative shrink-0 ${
                    isActive
                      ? 'text-red-600 dark:text-red-400 font-extrabold'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {opt.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600 rounded-full"></span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              const slider = document.getElementById('category-slider');
              if (slider) slider.scrollLeft += 150;
            }}
            className="p-1 rounded-lg bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-hover shrink-0 shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right w-4 h-4">
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* 4. Menu Food Grid (Independently Scrollable) */}
      <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
          {filteredItems.map((item) => {
            const itemQty = cartItems
              .filter((c) => c.id === item.id)
              .reduce((sum, c) => sum + c.quantity, 0);

            return (
              <div
                key={item.id}
                className="p-3.5 rounded-3xl bg-white dark:bg-dark-card border border-slate-200/90 dark:border-dark-border/80 hover:shadow-lg transition-all text-center space-y-2.5 flex flex-col justify-between shadow-sm group"
              >
                <div className="space-y-2" onClick={(e) => handleCardClick(e, item)}>
                  <img
                    alt={item.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full mx-auto object-cover shadow-md group-hover:scale-105 transition-transform"
                    src={item.image}
                  />
                  <h4 className="font-extrabold text-xs text-slate-900 dark:text-white leading-tight line-clamp-2 h-8 flex items-center justify-center">
                    {item.name}
                  </h4>
                  <p className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                    ₹{item.price}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-2 pt-1" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    disabled={itemQty === 0}
                    onClick={() => {
                      const match = cartItems.find((c) => c.id === item.id);
                      if (match) {
                        const key = getModifiersKey(match.selectedModifiers, match.notes);
                        updateQty(item.id, key, match.quantity - 1);
                      }
                    }}
                    className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center transition-all ${
                      itemQty > 0
                        ? 'bg-slate-100 dark:bg-dark-surface text-slate-700 dark:text-slate-200 hover:bg-slate-200'
                        : 'bg-slate-100 dark:bg-dark-surface/50 text-slate-300 dark:text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    -
                  </button>
                  <span className="font-mono text-xs font-black text-slate-900 dark:text-white w-4 text-center">
                    {itemQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const match = cartItems.find((c) => c.id === item.id);
                      if (match) {
                        const key = getModifiersKey(match.selectedModifiers, match.notes);
                        updateQty(item.id, key, match.quantity + 1);
                      } else {
                        addItem(item);
                      }
                    }}
                    className="w-7 h-7 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center justify-center transition-all shadow-sm shadow-red-600/25 active:scale-95"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="col-span-full bg-white border border-slate-200 dark:border-dark-border rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-3 select-none">
              <Coffee className="w-10 h-10 text-slate-400" />
              <p className="text-xs text-slate-500 font-bold">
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
