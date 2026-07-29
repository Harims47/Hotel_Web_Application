import React from 'react';
import { useMenuStore } from '../store/menuStore';
import { 
  FolderHeart, 
  UtensilsCrossed, 
  Leaf, 
  TrendingUp, 
  TrendingDown,
  Sparkles, 
  AlertCircle, 
  PlusCircle, 
  CameraOff, 
  IndianRupee,
  Activity
} from 'lucide-react';

export const MenuDashboard: React.FC = () => {
  const categories = useMenuStore((state) => state.categories);
  const foodItems = useMenuStore((state) => state.foodItems);

  // Store Analytics metrics
  const getMostSold = useMenuStore((state) => state.getMostSold);
  const getLeastSold = useMenuStore((state) => state.getLeastSold);
  const getOutOfStockItems = useMenuStore((state) => state.getOutOfStockItems);
  const getRecentlyAdded = useMenuStore((state) => state.getRecentlyAdded);
  const getNeedsImage = useMenuStore((state) => state.getNeedsImage);
  const getPopularCategory = useMenuStore((state) => state.getPopularCategory);
  const getRevenueSummary = useMenuStore((state) => state.getRevenueSummary);

  const totalCategories = categories.length;
  const totalItems = foodItems.length;
  const vegItems = foodItems.filter((f) => f.veg).length;
  const nonVegItems = foodItems.filter((f) => !f.veg).length;
  const availableItems = foodItems.filter((f) => f.available).length;
  const outOfStockItems = foodItems.filter((f) => !f.available).length;
  const chefSpecials = foodItems.filter((f) => f.chefSpecial).length;
  const bestSellers = foodItems.filter((f) => f.bestSeller).length;

  const mostSold = getMostSold();
  const leastSold = getLeastSold();
  const outOfStockList = getOutOfStockItems();
  const recentlyAdded = getRecentlyAdded();
  const needsImageList = getNeedsImage();
  const popularCat = getPopularCategory();
  const revenue = getRevenueSummary();

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      {/* 1. Analytics KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total categories */}
        <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
              Total Categories
            </span>
            <h3 className="text-xl font-black text-textColor mt-1">{totalCategories}</h3>
            <p className="text-[9px] text-textColor-light font-bold mt-1">
              Active sub-menus
            </p>
          </div>
          <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0">
            <FolderHeart className="w-5 h-5" />
          </div>
        </div>

        {/* Total Menu Items */}
        <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
              Total Dishes
            </span>
            <h3 className="text-xl font-black text-textColor mt-1">{totalItems}</h3>
            <p className="text-[9px] text-textColor-light font-bold mt-1">
              {vegItems} Veg • {nonVegItems} Non-Veg
            </p>
          </div>
          <div className="p-3 bg-secondary/15 rounded-xl text-secondary shrink-0">
            <UtensilsCrossed className="w-5 h-5" />
          </div>
        </div>

        {/* Available Items */}
        <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
              Available Now
            </span>
            <h3 className="text-xl font-black text-success mt-1">{availableItems}</h3>
            <p className="text-[9px] text-textColor-light font-bold mt-1">
              {outOfStockItems} Items Out of Stock
            </p>
          </div>
          <div className="p-3 bg-success/10 rounded-xl text-success animate-pulse-subtle shrink-0">
            <Leaf className="w-5 h-5" />
          </div>
        </div>

        {/* Today Revenue */}
        <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
              Mock Today's Sale
            </span>
            <h3 className="text-xl font-black text-primary mt-1">₹{revenue.today.toLocaleString('en-IN')}</h3>
            <p className="text-[9px] text-textColor-light font-bold mt-1">
              Wk: ₹{revenue.week.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0">
            <IndianRupee className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* 2. Intelligent Analytical Insights Cards */}
      <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Insight Card 1: Most Sold & Popular Category */}
        <div className="bg-white rounded-2xl border border-primary/10 shadow-premium p-5 flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-primary/5 pb-2.5">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h4 className="text-xs font-black text-textColor uppercase tracking-wider">
              Top Selling Dishes
            </h4>
          </div>
          
          <div className="flex flex-col gap-2.5">
            {mostSold.map((m, idx) => (
              <div key={m.name} className="flex justify-between items-center text-xs font-bold text-textColor">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black text-textColor-light w-4">#{idx+1}</span>
                  <span>{m.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-textColor-muted font-semibold">{m.qty} sold</span>
                  <span className="text-primary font-black">₹{m.total}</span>
                </div>
              </div>
            ))}
          </div>

          {popularCat && (
            <div className="mt-3 bg-primary-50/30 p-3 rounded-xl border border-primary/5 flex items-center justify-between text-xs font-semibold">
              <span className="text-textColor-muted">Popular Category:</span>
              <span className="font-extrabold text-primary">{popularCat.name} ({popularCat.count} Items)</span>
            </div>
          )}
        </div>

        {/* Insight Card 2: Out of Stock & Least Sold */}
        <div className="bg-white rounded-2xl border border-primary/10 shadow-premium p-5 flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-primary/5 pb-2.5">
            <AlertCircle className="w-5 h-5 text-danger" />
            <h4 className="text-xs font-black text-textColor uppercase tracking-wider">
              Stock Warnings & Low Sales
            </h4>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[9px] font-extrabold uppercase text-textColor-muted tracking-wider block mb-1">
              Currently Out of Stock
            </span>
            {outOfStockList.length > 0 ? (
              outOfStockList.map((o) => (
                <div key={o.id} className="flex justify-between items-center text-xs font-bold text-textColor leading-none py-0.5">
                  <span className="truncate max-w-[150px]">{o.name}</span>
                  <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded bg-danger/10 text-danger uppercase">
                    Unavailable
                  </span>
                </div>
              ))
            ) : (
              <span className="text-[10px] text-textColor-light font-semibold italic">
                All food items are fully stocked!
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2 border-t border-primary/5 pt-3 mt-1.5">
            <span className="text-[9px] font-extrabold uppercase text-textColor-muted tracking-wider block mb-1">
              Slow Moving Items
            </span>
            {leastSold.map((l) => (
              <div key={l.name} className="flex justify-between items-center text-xs font-bold text-textColor leading-none py-0.5">
                <span>{l.name}</span>
                <span className="text-[10px] text-textColor-muted font-semibold">{l.qty} orders</span>
              </div>
            ))}
          </div>
        </div>

        {/* Insight Card 3: Recently Added & Visual Needs */}
        <div className="bg-white rounded-2xl border border-primary/10 shadow-premium p-5 flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-primary/5 pb-2.5">
            <Activity className="w-5 h-5 text-secondary" />
            <h4 className="text-xs font-black text-textColor uppercase tracking-wider">
              Recent Modifications & Audits
            </h4>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[9px] font-extrabold uppercase text-textColor-muted tracking-wider block mb-1">
              Recently Added Dishes
            </span>
            {recentlyAdded.map((r) => (
              <div key={r.id} className="flex justify-between items-center text-xs font-bold text-textColor leading-none py-0.5">
                <span className="truncate max-w-[150px]">{r.name}</span>
                <span className="text-[9px] font-extrabold text-primary">₹{r.price}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2 border-t border-primary/5 pt-3 mt-1.5">
            <span className="text-[9px] font-extrabold uppercase text-textColor-muted tracking-wider block mb-1">
              Needs Image (Audit)
            </span>
            {needsImageList.length > 0 ? (
              needsImageList.map((n) => (
                <div key={n.id} className="flex items-center gap-2 text-xs font-bold text-textColor leading-none py-0.5">
                  <CameraOff className="w-3.5 h-3.5 text-textColor-light" />
                  <span>{n.name}</span>
                </div>
              ))
            ) : (
              <span className="text-[10px] text-textColor-light font-semibold italic flex items-center gap-1.5">
                <span>📸</span>
                <span>All items have image coverage!</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default MenuDashboard;
