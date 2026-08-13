import React, { useState } from 'react';
import { useMenuStore } from '../store/menuStore';
import { Category } from '../types/menu';
import { Search, Plus, ArrowUp, ArrowDown, Edit3, Trash2, Layers } from 'lucide-react';
import { toast } from 'sonner';

interface CategoriesListProps {
  selectedCategoryId: string;
  onSelectCategory: (id: string) => void;
  onEditCategory: (cat: Category) => void;
  onAddCategoryClick: () => void;
}

export const CategoriesList: React.FC<CategoriesListProps> = ({
  selectedCategoryId,
  onSelectCategory,
  onEditCategory,
  onAddCategoryClick,
}) => {
  const categories = useMenuStore((state) => state.categories);
  const foodItems = useMenuStore((state) => state.foodItems);
  const deleteCategory = useMenuStore((state) => state.deleteCategory);
  const reorderCategories = useMenuStore((state) => state.reorderCategories);
  const updateCategory = useMenuStore((state) => state.updateCategory);

  const [search, setSearch] = useState('');

  const getItemsCount = (catId: string) => {
    return foodItems.filter((f) => f.category === catId).length;
  };

  // Reordering helpers
  const handleMoveUp = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    if (index === 0) return;
    const nextCats = [...categories];
    const temp = nextCats[index];
    nextCats[index] = nextCats[index - 1];
    nextCats[index - 1] = temp;
    reorderCategories(nextCats);
    toast.success('Category display order updated');
  };

  const handleMoveDown = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    if (index === categories.length - 1) return;
    const nextCats = [...categories];
    const temp = nextCats[index];
    nextCats[index] = nextCats[index + 1];
    nextCats[index + 1] = temp;
    reorderCategories(nextCats);
    toast.success('Category display order updated');
  };

  const handleDelete = (e: React.MouseEvent, id: string, name: string) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete category "${name}"? All items in this category will be reset.`)) {
      deleteCategory(id);
      toast.success('Category deleted');
    }
  };

  const handleToggleActive = (e: React.MouseEvent, cat: Category) => {
    e.stopPropagation();
    updateCategory(cat.id, { available: !cat.available });
    toast.success(`${cat.name} category status set to ${!cat.available ? 'Active' : 'Disabled'}`);
  };

  const filteredCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl border border-primary/10 shadow-premium p-4 flex flex-col h-auto md:h-[calc(100vh-14.5rem)] select-none">
      {/* Category Header */}
      <div className="flex justify-between items-center mb-3">
        <div>
          <h4 className="text-xs font-black text-textColor uppercase tracking-wider">
            Menu Categories
          </h4>
          <p className="text-[9px] text-textColor-light font-bold mt-0.5">
            Organize & sort menus
          </p>
        </div>
        <button
          onClick={onAddCategoryClick}
          className="h-10 px-3 bg-primary text-white text-[10px] font-black uppercase rounded-xl hover:bg-primary-dark shadow-sm flex items-center gap-1 transition-colors outline-none"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </div>

      {/* Category Search bar */}
      <div className="relative mb-3.5 shrink-0">
        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-textColor-light/60">
          <Search className="w-3.5 h-3.5" />
        </span>
        <input
          type="text"
          placeholder="Filter categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-8 pr-3 py-1.5 text-[10.5px] font-semibold rounded-xl border border-primary/10 bg-white focus:outline-none focus:border-primary/30 h-10 shadow-sm"
        />
      </div>

      {/* Categories scroll area */}
      <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-2.5 scrollbar-thin">
        {filteredCategories.map((cat, index) => {
          const itemsCount = getItemsCount(cat.id);
          const isSelected = selectedCategoryId === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 relative overflow-hidden group select-none flex flex-col gap-2.5 shrink-0 ${
                isSelected
                  ? 'border-primary bg-primary/5 shadow-sm ring-1 ring-primary/10'
                  : 'border-primary/10 bg-white hover:border-primary/20 hover:shadow-premium'
              }`}
            >
              {/* Card Title Header */}
              <div className="flex justify-between items-start gap-1.5">
                <div className="flex items-center gap-3 min-w-0">
                  {cat.image ? (
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#FFF8F2]/25 shrink-0 border border-primary/5">
                      <img src={cat.image} className="w-full h-full object-cover" />
                      <span className="absolute bottom-0.5 right-0.5 text-[9px] bg-white/95 rounded px-0.5 leading-none font-semibold border border-primary/5">{cat.emoji}</span>
                    </div>
                  ) : (
                    <span className="text-xl leading-none shrink-0" role="img" aria-label={cat.name}>
                      {cat.emoji}
                    </span>
                  )}
                  <div className="min-w-0">
                    <h5 className="text-[11.5px] font-black text-textColor truncate leading-tight group-hover:text-primary transition-colors">
                      {cat.name}
                    </h5>
                    <span className="text-[9px] text-textColor-muted font-bold block mt-1 leading-none">
                      {itemsCount} {itemsCount === 1 ? 'Item' : 'Items'}
                    </span>
                  </div>
                </div>

                {/* Move Actions Display on Hover */}
                <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => handleMoveUp(e, index)}
                    disabled={index === 0}
                    className="p-1 hover:bg-primary/10 rounded text-textColor-light hover:text-primary disabled:opacity-30 disabled:hover:bg-transparent"
                    title="Move Up"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => handleMoveDown(e, index)}
                    disabled={index === categories.length - 1}
                    className="p-1 hover:bg-primary/10 rounded text-textColor-light hover:text-primary disabled:opacity-30 disabled:hover:bg-transparent"
                    title="Move Down"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Status Row */}
              <div className="flex justify-between items-center border-t border-primary/5 pt-2 mt-1 select-none">
                <button
                  type="button"
                  onClick={(e) => handleToggleActive(e, cat)}
                  className={`text-[8.5px] font-black uppercase tracking-wider px-2 py-0.5 rounded-lg border transition-all ${
                    cat.available
                      ? 'bg-success/5 border-success/20 text-success'
                      : 'bg-danger/5 border-danger/20 text-danger'
                  }`}
                >
                  {cat.available ? 'Active' : 'Disabled'}
                </button>

                {/* Edit & Trash overlays */}
                <div className="flex gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditCategory(cat);
                    }}
                    className="p-1 border border-primary/10 rounded hover:bg-primary/5 text-textColor-light hover:text-primary transition-colors"
                    title="Edit Category Details"
                  >
                    <Edit3 className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => handleDelete(e, cat.id, cat.name)}
                    className="p-1 border border-primary/10 rounded hover:bg-danger/5 text-textColor-light hover:text-danger transition-colors"
                    title="Delete Category"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filteredCategories.length === 0 && (
          <div className="py-12 text-center flex flex-col items-center justify-center gap-2.5">
            <Layers className="w-7 h-7 text-textColor-light/45" />
            <p className="text-[10px] text-textColor-muted font-bold">
              No categories found.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
