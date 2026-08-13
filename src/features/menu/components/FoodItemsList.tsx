import React, { useState } from 'react';
import { useMenuStore } from '../store/menuStore';
import { FoodItem } from '../types/menu';
import { 
  Search, 
  Plus, 
  Trash2, 
  Copy, 
  ToggleLeft, 
  ToggleRight,
  TrendingUp,
  FolderOpen,
  Edit2,
  Clock,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { toast } from 'sonner';

interface FoodItemsListProps {
  selectedCategoryId: string;
  onEditItem: (item: FoodItem) => void;
  onAddItemClick: () => void;
}

export const FoodItemsList: React.FC<FoodItemsListProps> = ({
  selectedCategoryId,
  onEditItem,
  onAddItemClick,
}) => {
  const categories = useMenuStore((state) => state.categories);
  const foodItems = useMenuStore((state) => state.foodItems);
  const deleteFoodItem = useMenuStore((state) => state.deleteFoodItem);
  const duplicateFoodItem = useMenuStore((state) => state.duplicateFoodItem);
  const updateFoodItem = useMenuStore((state) => state.updateFoodItem);

  // Bulk store actions
  const bulkUpdateAvailability = useMenuStore((state) => state.bulkUpdateAvailability);
  const bulkMoveCategory = useMenuStore((state) => state.bulkMoveCategory);
  const bulkUpdatePrice = useMenuStore((state) => state.bulkUpdatePrice);
  const bulkDelete = useMenuStore((state) => state.bulkDelete);

  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showBulkPricePanel, setShowBulkPricePanel] = useState(false);
  const [bulkPricePercent, setBulkPricePercent] = useState<number>(5);

  const getCategoryName = (catId: string) => {
    return categories.find((c) => c.id === catId)?.name || 'Default';
  };

  // Search filter supporting English and Tamil matchings
  const filteredItems = foodItems.filter((item) => {
    const isCategoryMatch = selectedCategoryId === 'all' || item.category === selectedCategoryId;
    
    const catName = getCategoryName(item.category);
    const matchesSearch = 
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      (item.tamilName && item.tamilName.includes(search)) ||
      item.price.toString().includes(search) ||
      catName.toLowerCase().includes(search.toLowerCase());

    return isCategoryMatch && matchesSearch;
  });

  const handleSelectToggle = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((x) => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleSelectAll = () => {
    if (selectedIds.length === filteredItems.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredItems.map((f) => f.id));
    }
  };

  const handleDeleteItem = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete food item "${name}"?`)) {
      deleteFoodItem(id);
      toast.success('Food item deleted');
    }
  };

  const handleDuplicateItem = (id: string) => {
    duplicateFoodItem(id);
    toast.success('Food item duplicated successfully');
  };

  const handleToggleItemAvailability = (item: FoodItem) => {
    updateFoodItem(item.id, { available: !item.available });
    toast.success(`${item.name} set to ${!item.available ? 'In Stock' : 'Out of Stock'}`);
  };

  // Bulk edit execution
  const handleBulkAvailability = (available: boolean) => {
    bulkUpdateAvailability(selectedIds, available);
    toast.success(`Updated availability for ${selectedIds.length} items`);
    setSelectedIds([]);
  };

  const handleBulkPriceAdjustment = () => {
    bulkUpdatePrice(selectedIds, bulkPricePercent);
    toast.success(`Adjusted prices for ${selectedIds.length} items by ${bulkPricePercent}%`);
    setSelectedIds([]);
    setShowBulkPricePanel(false);
  };

  const handleBulkMoveCategory = (catId: string) => {
    bulkMoveCategory(selectedIds, catId);
    toast.success(`Moved ${selectedIds.length} items to new category`);
    setSelectedIds([]);
  };

  const handleBulkDelete = () => {
    if (confirm(`Are you sure you want to delete the ${selectedIds.length} selected items?`)) {
      bulkDelete(selectedIds);
      toast.success(`Deleted ${selectedIds.length} items`);
      setSelectedIds([]);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-primary/10 shadow-premium p-4 flex flex-col h-auto md:h-[calc(100vh-14.5rem)] select-none relative overflow-hidden">
      
      {/* Header bar controls */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center border-b border-primary/5 pb-3 mb-3 shrink-0">
        <div>
          <h4 className="text-xs font-black text-textColor uppercase tracking-wider">
            Dishes & Food Grid
          </h4>
          <p className="text-[9px] text-textColor-light font-bold mt-0.5">
            Manage translations, prices & recipes
          </p>
        </div>

        <div className="flex gap-2 items-center">
          {/* Add Item trigger */}
          <button
            onClick={onAddItemClick}
            className="h-10 px-4 bg-primary text-white text-[10px] font-black uppercase rounded-xl hover:bg-primary-dark shadow-sm flex items-center gap-1.5 transition-colors outline-none"
          >
            <Plus className="w-4 h-4" />
            <span>Add Dish</span>
          </button>
        </div>
      </div>

      {/* Search filters row */}
      <div className="flex gap-2.5 mb-3 shrink-0">
        <div className="relative flex-1">
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-textColor-light/60">
            <Search className="w-3.5 h-3.5" />
          </span>
          <input
            type="text"
            placeholder="Search Masala, Dosa, மசாலா, Price or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-[10.5px] font-semibold rounded-xl border border-primary/10 bg-white focus:outline-none focus:border-primary/30 h-10 shadow-sm"
          />
        </div>

        {filteredItems.length > 0 && (
          <button
            onClick={handleSelectAll}
            className="px-2.5 border border-primary/10 hover:border-primary/20 bg-[#FFF8F2]/30 hover:bg-primary/5 text-[9px] font-extrabold text-textColor-muted rounded-lg transition-colors leading-none"
          >
            {selectedIds.length === filteredItems.length ? 'Clear Select' : 'Select All'}
          </button>
        )}
      </div>

      {/* Main food items scroll container grid */}
      <div className="flex-1 overflow-y-auto pr-1 pb-16 scrollbar-thin select-none">
        <div className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          
          {filteredItems.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col group select-none relative overflow-hidden ${
                  isSelected 
                    ? 'border-primary shadow-sm bg-primary-50/15'
                    : 'border-primary/10 hover:border-primary/20 hover:shadow-premium'
                } ${!item.available ? 'opacity-70' : ''}`}
                onClick={() => handleSelectToggle(item.id)}
              >
                
                {/* Image layout container (large image first!) */}
                <div className="relative w-full h-36 bg-[#FFF8F2]/25 overflow-hidden shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Checkbox select badge */}
                  <span className={`absolute top-2 left-2 h-5 w-5 rounded-md border flex items-center justify-center bg-white z-10 transition-all ${
                    isSelected ? 'bg-primary border-primary text-white shadow-sm' : 'border-black/20 bg-white/70'
                  }`}>
                    {isSelected && <span className="text-[10px] font-black leading-none">✓</span>}
                  </span>

                  {/* Veg tag */}
                  <span className={`absolute top-2 right-2 h-5 w-5 border-2 rounded flex items-center justify-center bg-white z-10 ${
                    item.veg ? 'border-success' : 'border-danger'
                  }`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${
                      item.veg ? 'bg-success' : 'bg-danger'
                    }`} />
                  </span>

                  {/* Bestseller/Chef specials banner */}
                  {item.bestSeller && (
                    <span className="absolute bottom-2 left-2 bg-amber-500 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded shadow-sm z-10 uppercase tracking-wider flex items-center gap-0.5">
                      ⭐ Bestseller
                    </span>
                  )}
                  {item.chefSpecial && !item.bestSeller && (
                    <span className="absolute bottom-2 left-2 bg-primary text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded shadow-sm z-10 uppercase tracking-wider">
                      👨🍳 Chef Spl
                    </span>
                  )}

                  {/* Stock Status available tag */}
                  <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-[8px] font-bold text-white px-2 py-0.5 rounded-lg select-none">
                    <span className={`h-1 w-1 rounded-full ${item.available ? 'bg-success animate-ping' : 'bg-danger'}`} />
                    <span>{item.available ? 'In Stock' : 'Out of Stock'}</span>
                  </div>

                  {/* Spiciness Level index overlay */}
                  {item.spicyLevel > 0 && (
                    <span className="absolute top-2 left-9 bg-danger text-white text-[8px] font-black px-1.5 py-0.5 rounded shadow-sm z-10 leading-none">
                      {'🔥'.repeat(item.spicyLevel)}
                    </span>
                  )}

                  {/* ======================================= */}
                  {/* Hover Quick Actions Overlays (Waits for hover) */}
                  {/* ======================================= */}
                  <div className="absolute inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-20" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => onEditItem(item)}
                      className="p-2 bg-white rounded-xl hover:bg-primary hover:text-white text-textColor-muted shadow-sm transition-all"
                      title="Edit Item Details"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDuplicateItem(item.id)}
                      className="p-2 bg-white rounded-xl hover:bg-primary hover:text-white text-textColor-muted shadow-sm transition-all"
                      title="Duplicate Item"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleToggleItemAvailability(item)}
                      className={`p-2 bg-white rounded-xl shadow-sm transition-all ${
                        item.available ? 'hover:bg-danger hover:text-white' : 'hover:bg-success hover:text-white'
                      }`}
                      title={item.available ? 'Disable (Out of stock)' : 'Enable (In stock)'}
                    >
                      {item.available ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => handleDeleteItem(item.id, item.name)}
                      className="p-2 bg-white rounded-xl hover:bg-danger hover:text-white text-textColor-muted shadow-sm transition-all"
                      title="Delete Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Text metrics details */}
                <div className="p-3 flex flex-col gap-1.5 flex-grow">
                  <div className="flex justify-between items-start gap-1">
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-textColor leading-tight truncate">
                        {item.name}
                      </h4>
                      {item.tamilName && (
                        <p className="text-[9px] text-textColor-muted truncate font-semibold mt-0.5">
                          {item.tamilName}
                        </p>
                      )}
                    </div>
                    <span className="text-[10px] font-black text-primary leading-none shrink-0 pt-0.5">
                      ₹{item.price}
                    </span>
                  </div>

                  {/* Bottom details indicator row */}
                  <div className="flex justify-between items-center border-t border-primary/5 pt-2 mt-auto text-[9px] font-bold text-textColor-muted leading-none">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-textColor-light" />
                      <span>{item.prepTime} mins</span>
                    </div>
                    <span className="text-[8px] font-extrabold uppercase px-1.5 py-0.5 bg-[#FFF8F2]/60 rounded text-textColor-light border border-primary/5">
                      {getCategoryName(item.category)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="py-20 text-center flex flex-col items-center justify-center gap-3">
            <FolderOpen className="w-9 h-9 text-textColor-light/40" />
            <p className="text-xs text-textColor-muted font-bold leading-none">
              No dishes found under this category filter.
            </p>
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* 5. Bulk Operations Control Bar (Pops up when ids > 0) */}
      {/* ======================================================== */}
      {selectedIds.length > 0 && (
        <div className="absolute bottom-0 left-0 right-0 bg-[#FFF8F2] border-t border-primary/10 shadow-premium p-3 flex flex-col gap-2 z-30 animate-slideUp select-none">
          <div className="flex justify-between items-center px-1">
            <span className="text-[10px] font-black text-textColor uppercase tracking-wider">
              Bulk Editor selected ({selectedIds.length} items)
            </span>
            <button
              onClick={() => setSelectedIds([])}
              className="text-[9px] text-primary font-black uppercase hover:underline outline-none"
            >
              Clear Selection
            </button>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            
            {/* Make Available / Unavailable */}
            <button
              onClick={() => handleBulkAvailability(true)}
              className="h-8 px-2.5 bg-white border border-success/30 text-success text-[9px] font-extrabold uppercase rounded-lg hover:bg-success/5 transition-colors"
            >
              In Stock
            </button>
            <button
              onClick={() => handleBulkAvailability(false)}
              className="h-8 px-2.5 bg-white border border-danger/30 text-danger text-[9px] font-extrabold uppercase rounded-lg hover:bg-danger/5 transition-colors"
            >
              Out Stock
            </button>

            <span className="text-primary/20 font-light px-0.5 text-xs">|</span>

            {/* Move Category dropdown */}
            <div className="relative">
              <select
                onChange={(e) => {
                  const val = e.target.value;
                  if (val) handleBulkMoveCategory(val);
                }}
                defaultValue=""
                className="h-8 px-2 rounded-lg border border-primary/10 bg-white text-[9.5px] font-extrabold text-textColor-muted focus:outline-none cursor-pointer"
              >
                <option value="" disabled>Move Category...</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    Move to {c.name}
                  </option>
                ))}
              </select>
            </div>

            <span className="text-primary/20 font-light px-0.5 text-xs">|</span>

            {/* Bulk Price edit triggers */}
            <div className="relative flex items-center gap-1 bg-white border border-primary/10 rounded-lg p-0.5 select-none">
              <input
                type="number"
                value={bulkPricePercent}
                onChange={(e) => setBulkPricePercent(parseInt(e.target.value) || 0)}
                className="h-7 w-12 px-1 text-[10.5px] font-bold text-center text-textColor bg-transparent focus:outline-none"
                placeholder="%"
              />
              <button
                onClick={handleBulkPriceAdjustment}
                className="h-7 px-2.5 bg-primary text-white text-[9px] font-extrabold uppercase rounded-md hover:bg-primary-dark transition-all flex items-center gap-0.5"
              >
                <TrendingUp className="w-3 h-3" />
                <span>Adjust %</span>
              </button>
            </div>

            {/* Bulk delete trigger */}
            <button
              onClick={handleBulkDelete}
              className="h-8 px-2.5 bg-danger text-white text-[9px] font-extrabold uppercase rounded-lg hover:bg-danger-dark transition-colors ml-auto flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default FoodItemsList;
