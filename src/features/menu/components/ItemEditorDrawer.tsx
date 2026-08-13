import React, { useState, useEffect } from 'react';
import { useMenuStore } from '../store/menuStore';
import { FoodItem, Variant, Modifier, AddOn } from '../types/menu';
import { Button } from '../../../components/ui/button';
import { X, Plus, Trash2, Camera, HelpCircle, Check, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

interface ItemEditorDrawerProps {
  item: FoodItem | null; // if null, we are adding a new dish
  onClose: () => void;
}

const DEFAULT_MODIFIERS = [
  { id: 'mod-1', name: 'Extra Ghee', price: 20, available: true },
  { id: 'mod-2', name: 'Extra Chutney', price: 0, available: true },
  { id: 'mod-3', name: 'Less Spice', price: 0, available: true },
  { id: 'mod-4', name: 'No Onion', price: 0, available: true },
  { id: 'mod-5', name: 'Parcel packing', price: 10, available: true },
];

const DEFAULT_ADDONS = [
  { id: 'add-1', name: 'Premium Rose Milk', price: 70, available: true },
  { id: 'add-2', name: 'Water Bottle (1L)', price: 20, available: true },
  { id: 'add-3', name: 'Veg Samosa (2 Pcs)', price: 40, available: true },
];

export const ItemEditorDrawer: React.FC<ItemEditorDrawerProps> = ({
  item,
  onClose,
}) => {
  const categories = useMenuStore((state) => state.categories);
  const addFoodItem = useMenuStore((state) => state.addFoodItem);
  const updateFoodItem = useMenuStore((state) => state.updateFoodItem);

  const isEditMode = !!item;

  const [activeTab, setActiveTab] = useState<'general' | 'pricing' | 'variants' | 'modifiers' | 'images'>('general');

  // Form Fields State
  const [name, setName] = useState('');
  const [tamilName, setTamilName] = useState('');
  const [category, setCategory] = useState('');
  const [subCategory, setSubCategory] = useState('');
  const [description, setDescription] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [prepTime, setPrepTime] = useState<number>(8);
  const [calories, setCalories] = useState<number>(200);
  const [image, setImage] = useState('');
  const [veg, setVeg] = useState(true);
  const [spicyLevel, setSpicyLevel] = useState<0 | 1 | 2 | 3>(1);
  const [available, setAvailable] = useState(true);
  const [bestSeller, setBestSeller] = useState(false);
  const [chefSpecial, setChefSpecial] = useState(false);
  const [todaySpecial, setTodaySpecial] = useState(false);
  const [recommended, setRecommended] = useState(false);
  const [healthy, setHealthy] = useState(false);
  const [festival, setFestival] = useState(false);

  // Lists configurations
  const [variants, setVariants] = useState<Variant[]>([]);
  const [modifiers, setModifiers] = useState<Modifier[]>([]);
  const [addOns, setAddOns] = useState<AddOn[]>([]);

  // Simulated crop state
  const [isCropping, setIsCropping] = useState(false);
  const [cropRatio, setCropRatio] = useState<'1:1' | '16:9' | '4:3'>('16:9');

  // Load existing item details
  useEffect(() => {
    if (item) {
      setName(item.name);
      setTamilName(item.tamilName || '');
      setCategory(item.category);
      setSubCategory(item.subCategory || '');
      setDescription(item.description || '');
      setShortDescription(item.shortDescription || '');
      setPrice(item.price);
      setPrepTime(item.prepTime);
      setCalories(item.calories || 200);
      setImage(item.image);
      setVeg(item.veg);
      setSpicyLevel(item.spicyLevel);
      setAvailable(item.available);
      setBestSeller(item.bestSeller || false);
      setChefSpecial(item.chefSpecial || false);
      setTodaySpecial(item.todaySpecial || false);
      setRecommended(item.recommended || false);
      setHealthy(item.healthy || false);
      setFestival(item.festival || false);
      setVariants(item.variants || []);
      setModifiers(item.modifiers || []);
      setAddOns(item.addOns || []);
    } else {
      // Clear forms for Add Mode
      setName('');
      setTamilName('');
      setCategory(categories[0]?.id || 'cat-breakfast');
      setSubCategory('');
      setDescription('');
      setShortDescription('');
      setPrice(0);
      setPrepTime(8);
      setCalories(200);
      setImage('https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=300&h=200&q=80');
      setVeg(true);
      setSpicyLevel(1);
      setAvailable(true);
      setBestSeller(false);
      setChefSpecial(false);
      setTodaySpecial(false);
      setRecommended(false);
      setHealthy(false);
      setFestival(false);
      setVariants([]);
      setModifiers([]);
      setAddOns([]);
    }
  }, [item, categories]);

  // Variants management
  const handleAddVariant = () => {
    const newVar: Variant = {
      id: `v-${Date.now()}`,
      name: 'Regular',
      price: price,
      prepTime: prepTime
    };
    setVariants([...variants, newVar]);
  };

  const handleUpdateVariant = (id: string, updated: Partial<Variant>) => {
    setVariants(variants.map((v) => (v.id === id ? { ...v, ...updated } : v)));
  };

  const handleRemoveVariant = (id: string) => {
    setVariants(variants.filter((v) => v.id !== id));
  };

  // Modifiers Management (Toggle checkboxes from list)
  const handleToggleModifierSelect = (mod: typeof DEFAULT_MODIFIERS[0]) => {
    if (modifiers.some((m) => m.name === mod.name)) {
      setModifiers(modifiers.filter((m) => m.name !== mod.name));
    } else {
      setModifiers([...modifiers, { ...mod, id: `mod-${Date.now()}` }]);
    }
  };

  // Add-ons Management (Toggle checkboxes from list)
  const handleToggleAddOnSelect = (add: typeof DEFAULT_ADDONS[0]) => {
    if (addOns.some((a) => a.name === add.name)) {
      setAddOns(addOns.filter((a) => a.name !== add.name));
    } else {
      setAddOns([...addOns, { ...add, id: `add-${Date.now()}` }]);
    }
  };

  // Simulated image upload and crop replacement
  const handleSimulateUpload = () => {
    const urls = [
      'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=300&h=200&q=80', // Dosa
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=300&h=200&q=80', // Pongal
      'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=300&h=200&q=80', // Vada
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&h=200&q=80', // Meals
      'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=300&h=200&q=80', // Coffee
    ];
    const pickedUrl = urls[Math.floor(Math.random() * urls.length)];
    setImage(pickedUrl);
    setIsCropping(true);
    toast.info('Image uploaded. Opening crop adjustments...');
  };

  const handleApplyCrop = () => {
    setIsCropping(false);
    toast.success(`Image cropped to aspect ratio ${cropRatio} successfully!`);
  };

  // Submit Handler
  const handleSaveItem = () => {
    if (!name.trim()) {
      toast.error('Please enter food item name');
      return;
    }
    if (price <= 0 && variants.length === 0) {
      toast.error('Please set base price or configure variants');
      return;
    }

    const payload: Omit<FoodItem, 'id'> = {
      name,
      tamilName,
      category,
      subCategory,
      description,
      shortDescription,
      price,
      prepTime,
      calories,
      image,
      veg,
      spicyLevel,
      available,
      bestSeller,
      chefSpecial,
      todaySpecial,
      recommended,
      healthy,
      festival,
      displayOrder: item ? item.displayOrder : foodItems.length + 1,
      variants,
      modifiers,
      addOns,
    };

    if (isEditMode && item) {
      updateFoodItem(item.id, payload);
      toast.success('Food item details updated');
    } else {
      addFoodItem(payload);
      toast.success('New food item added successfully');
    }
    onClose();
  };

  return (
    <div className="flex flex-col h-full bg-white relative select-none">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-primary/5 bg-[#FFF8F2]/10 shrink-0">
        <div>
          <h4 className="text-xs font-black text-textColor uppercase tracking-wider">
            {isEditMode ? 'Modify Food Details' : 'Configure New Dish'}
          </h4>
          <p className="text-[9px] text-textColor-light font-bold mt-0.5">
            {isEditMode ? name : 'Seeding parameters into central store'}
          </p>
        </div>
        <button onClick={onClose} className="text-textColor-light hover:text-primary outline-none">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs Header chips */}
      <div className="flex border-b border-primary/5 bg-[#FFF8F2]/30 p-1 shrink-0 scrollbar-none overflow-x-auto gap-0.5">
        {([
          { id: 'general', label: 'General' },
          { id: 'pricing', label: 'Pricing' },
          { id: 'variants', label: 'Variants' },
          { id: 'modifiers', label: 'Modifiers' },
          { id: 'images', label: 'Images' },
        ] as const).map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-3 py-2 rounded-lg text-[9px] font-extrabold uppercase transition-all whitespace-nowrap outline-none flex-1 text-center ${
              activeTab === t.id
                ? 'bg-white text-primary shadow-sm'
                : 'text-textColor-light hover:text-primary'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Form Content scroll body */}
      <div className="flex-grow overflow-y-auto p-4 flex flex-col gap-4 scrollbar-thin">
        
        {/* TAB 1: General Info */}
        {activeTab === 'general' && (
          <div className="flex flex-col gap-3.5 animate-fadeIn text-xs font-semibold text-textColor-muted">
            <div className="flex flex-col gap-1">
              <label>Food Item Name (English) *</label>
              <input
                type="text"
                placeholder="e.g. Masala Dosa"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-9 px-2.5 rounded-lg border border-primary/10 bg-white font-semibold text-textColor focus:outline-none focus:border-primary/20 text-xs"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label>Tamil Translation Name</label>
              <input
                type="text"
                placeholder="e.g. மசாலா தோசை"
                value={tamilName}
                onChange={(e) => setTamilName(e.target.value)}
                className="h-9 px-2.5 rounded-lg border border-primary/10 bg-white font-semibold text-textColor focus:outline-none focus:border-primary/20 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label>Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="h-9 px-2 rounded-lg border border-primary/10 bg-white text-textColor font-bold focus:outline-none text-xs"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label>Sub Category / Tag</label>
                <input
                  type="text"
                  placeholder="e.g. Dosa, Gravy"
                  value={subCategory}
                  onChange={(e) => setSubCategory(e.target.value)}
                  className="h-9 px-2.5 rounded-lg border border-primary/10 bg-white font-semibold text-textColor focus:outline-none focus:border-primary/20 text-xs"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label>Chef Spiciness Level</label>
              <select
                value={spicyLevel}
                onChange={(e) => setSpicyLevel(parseInt(e.target.value) as any)}
                className="h-9 px-2 rounded-lg border border-primary/10 bg-white text-textColor font-bold focus:outline-none text-xs"
              >
                <option value={0}>🌶️ Mild / No Spice</option>
                <option value={1}>🌶️🌶️ Medium Spiced</option>
                <option value={2}>🌶️🌶️🌶️ Hot Chilli</option>
                <option value={3}>🌶️🌶️🌶️🌶️ Very Hot</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label>Full Description</label>
              <textarea
                placeholder="Spiced mashed potato crepe description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="p-2.5 rounded-lg border border-primary/10 bg-white font-semibold text-textColor focus:outline-none focus:border-primary/20 text-xs h-18 resize-none"
              />
            </div>

            {/* Diet toggle */}
            <div className="flex justify-between items-center py-2.5 border-b border-primary/5">
              <span>Is Vegetarian Dish?</span>
              <button
                type="button"
                onClick={() => setVeg(!veg)}
                className={`text-[9px] font-black uppercase px-3 py-1 rounded-lg border transition-all ${
                  veg
                    ? 'bg-success/5 border-success/20 text-success'
                    : 'bg-danger/5 border-danger/20 text-danger'
                }`}
              >
                {veg ? '🥬 Vegetarian' : '🥩 Non-Vegetarian'}
              </button>
            </div>

            {/* Special Badges Grid */}
            <div className="flex flex-col gap-2 mt-1">
              <span className="text-[10px] font-extrabold uppercase text-textColor-muted">
                Dine-In Special Tags
              </span>
              
              <div className="grid grid-cols-2 gap-2 text-[10px] font-bold text-textColor-muted">
                {[
                  { label: '⭐ Bestseller', state: bestSeller, toggle: setBestSeller },
                  { label: '🔥 Chef Special', state: chefSpecial, toggle: setChefSpecial },
                  { label: '🆕 Today\'s Special', state: todaySpecial, toggle: setTodaySpecial },
                  { label: '🎉 Festival Menu', state: festival, toggle: setFestival },
                  { label: '🥬 Healthy choice', state: healthy, toggle: setHealthy },
                  { label: '👍 Recommended', state: recommended, toggle: setRecommended },
                ].map((tag) => (
                  <button
                    key={tag.label}
                    type="button"
                    onClick={() => tag.toggle(!tag.state)}
                    className={`flex items-center gap-2 p-2 rounded-lg border text-left outline-none ${
                      tag.state
                        ? 'border-primary bg-primary/5 text-textColor'
                        : 'border-primary/10 bg-transparent text-textColor-muted'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center bg-white ${
                      tag.state ? 'bg-primary border-primary text-white' : 'border-primary/20'
                    }`}>
                      {tag.state && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </span>
                    <span>{tag.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Pricing Schedule */}
        {activeTab === 'pricing' && (
          <div className="flex flex-col gap-3.5 animate-fadeIn text-xs font-semibold text-textColor-muted">
            <div className="flex flex-col gap-1">
              <label>Normal Base Price (₹) *</label>
              <input
                type="number"
                placeholder="e.g. 120"
                value={price}
                onChange={(e) => setPrice(parseInt(e.target.value) || 0)}
                className="h-9 px-2.5 rounded-lg border border-primary/10 bg-white font-semibold text-textColor focus:outline-none focus:border-primary/20 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label>Prep Time (minutes)</label>
                <input
                  type="number"
                  placeholder="8"
                  value={prepTime}
                  onChange={(e) => setPrepTime(parseInt(e.target.value) || 0)}
                  className="h-9 px-2.5 rounded-lg border border-primary/10 bg-white font-semibold text-textColor focus:outline-none focus:border-primary/20 text-xs"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label>Calories index (Kcal)</label>
                <input
                  type="number"
                  placeholder="240"
                  value={calories}
                  onChange={(e) => setCalories(parseInt(e.target.value) || 0)}
                  className="h-9 px-2.5 rounded-lg border border-primary/10 bg-white font-semibold text-textColor focus:outline-none focus:border-primary/20 text-xs"
                />
              </div>
            </div>

            {/* Mock Pricing overrides reminder */}
            <div className="p-3.5 bg-primary-50/50 rounded-2xl border border-primary/10 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-textColor font-extrabold text-[11px] uppercase tracking-wider">
                  Central Shifts Pricing
                </span>
              </div>
              <p className="text-[10px] text-textColor-light font-bold leading-relaxed">
                Pricing configs automatically sync to Happy Hour schedules (15% discount applies 3 PM - 6 PM) and festival overrides without duplicate entries.
              </p>
            </div>
          </div>
        )}

        {/* TAB 3: Variants configurations */}
        {activeTab === 'variants' && (
          <div className="flex flex-col gap-3 animate-fadeIn text-xs font-semibold text-textColor-muted">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] font-extrabold uppercase text-textColor-muted">
                Food Portions & Variants
              </span>
              <button
                type="button"
                onClick={handleAddVariant}
                className="h-7 px-2.5 border border-primary text-primary text-[9px] font-black uppercase rounded-lg hover:bg-primary/5 flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                <span>Add Variant</span>
              </button>
            </div>

            {variants.length > 0 ? (
              <div className="flex flex-col gap-2">
                {variants.map((v) => (
                  <div key={v.id} className="p-3 border border-primary/5 rounded-xl bg-[#FFF8F2]/10 flex items-center justify-between gap-2.5">
                    <input
                      type="text"
                      value={v.name}
                      onChange={(e) => handleUpdateVariant(v.id, { name: e.target.value })}
                      className="h-7 w-20 px-1 rounded border border-primary/10 text-[10px] font-bold text-textColor text-center"
                      placeholder="Mini/Full"
                    />
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-[9px] font-bold text-textColor-light">₹</span>
                      <input
                        type="number"
                        value={v.price}
                        onChange={(e) => handleUpdateVariant(v.id, { price: parseInt(e.target.value) || 0 })}
                        className="h-7 w-14 px-1 rounded border border-primary/10 text-[10px] font-bold text-textColor text-center"
                        placeholder="Price"
                      />
                    </div>
                    <div className="flex items-center gap-1 min-w-0">
                      <input
                        type="number"
                        value={v.prepTime}
                        onChange={(e) => handleUpdateVariant(v.id, { prepTime: parseInt(e.target.value) || 0 })}
                        className="h-7 w-11 px-1 rounded border border-primary/10 text-[10px] font-bold text-textColor text-center"
                        placeholder="Mins"
                      />
                      <span className="text-[8px] font-bold text-textColor-light shrink-0">m</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveVariant(v.id)}
                      className="p-1.5 text-textColor-light hover:text-danger hover:bg-danger/5 rounded transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 border border-dashed border-primary/10 rounded-2xl text-center flex flex-col items-center justify-center gap-2">
                <HelpCircle className="w-6 h-6 text-textColor-light/40" />
                <p className="text-[10px] text-textColor-muted font-bold">
                  No variants defined. Item will sell at default base price.
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: Modifiers List */}
        {activeTab === 'modifiers' && (
          <div className="flex flex-col gap-4 animate-fadeIn text-xs font-semibold text-textColor-muted">
            {/* Modifiers checklist */}
            <div className="flex flex-col gap-2.5">
              <span className="text-[10px] font-extrabold uppercase text-textColor-muted">
                Modifiers Configuration (Checkboxes)
              </span>
              <div className="flex flex-col gap-1.5">
                {DEFAULT_MODIFIERS.map((mod) => {
                  const isChecked = modifiers.some((m) => m.name === mod.name);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => handleToggleModifierSelect(mod)}
                      className={`flex items-center justify-between p-2.5 rounded-xl border text-left outline-none transition-all ${
                        isChecked
                          ? 'border-primary bg-primary/5 text-textColor'
                          : 'border-primary/10 bg-transparent text-textColor-muted'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`w-4 h-4 rounded border flex items-center justify-center bg-white ${
                          isChecked ? 'bg-primary border-primary text-white' : 'border-primary/20'
                        }`}>
                          {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </span>
                        <span className="text-xs font-bold">{mod.name}</span>
                      </div>
                      <span className="text-xs font-extrabold text-primary">+₹{mod.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Addons checklist */}
            <div className="flex flex-col gap-2.5 border-t border-primary/5 pt-3">
              <span className="text-[10px] font-extrabold uppercase text-textColor-muted">
                Side Add-Ons Configuration
              </span>
              <div className="flex flex-col gap-1.5">
                {DEFAULT_ADDONS.map((add) => {
                  const isChecked = addOns.some((a) => a.name === add.name);
                  return (
                    <button
                      key={add.id}
                      type="button"
                      onClick={() => handleToggleAddOnSelect(add)}
                      className={`flex items-center justify-between p-2.5 rounded-xl border text-left outline-none transition-all ${
                        isChecked
                          ? 'border-primary bg-primary/5 text-textColor'
                          : 'border-primary/10 bg-transparent text-textColor-muted'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`w-4 h-4 rounded border flex items-center justify-center bg-white ${
                          isChecked ? 'bg-primary border-primary text-white' : 'border-primary/20'
                        }`}>
                          {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </span>
                        <span className="text-xs font-bold">{add.name}</span>
                      </div>
                      <span className="text-xs font-extrabold text-primary">+₹{add.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: Images & Crops */}
        {activeTab === 'images' && (
          <div className="flex flex-col gap-5 animate-fadeIn text-xs font-semibold text-textColor-muted">
            <span className="text-[10px] font-extrabold uppercase text-textColor-muted block">
              Simulated Image Crop Tool
            </span>

            {/* Image Preview Card */}
            <div className="relative w-full h-44 rounded-2xl overflow-hidden border border-primary/15 bg-[#FFF8F2]">
              <img
                src={image}
                alt="Upload Preview"
                className="w-full h-full object-cover"
              />
              
              {/* Crop grid simulator */}
              {isCropping && (
                <div className="absolute inset-0 bg-black/35 flex items-center justify-center z-10">
                  <div className="border border-dashed border-white/80 h-28 w-44 relative animate-scaleIn">
                    <span className="absolute -top-5 left-0 bg-black/60 text-white text-[8px] px-1 rounded uppercase">
                      Aspect Ratio {cropRatio}
                    </span>
                    {/* Grid Lines */}
                    <div className="absolute inset-y-0 left-1/3 right-1/3 border-x border-white/20 pointer-events-none" />
                    <div className="absolute inset-x-0 top-1/3 bottom-1/3 border-y border-white/20 pointer-events-none" />
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleSimulateUpload}
                className="absolute bottom-3 right-3 p-2 bg-primary text-white rounded-xl shadow-premium hover:bg-primary-dark transition-all flex items-center gap-1"
              >
                <Camera className="w-3.5 h-3.5" />
                <span className="text-[9px] font-extrabold uppercase">Upload / Swap Image</span>
              </button>
            </div>

            {isCropping && (
              <div className="flex flex-col gap-3.5 p-3.5 bg-[#FFF8F2]/30 border border-primary/5 rounded-2xl animate-fadeIn">
                <span className="text-[9px] font-extrabold uppercase text-textColor-muted">
                  Crop Aspect Ratio Presets
                </span>
                
                <div className="flex gap-2">
                  {(['16:9', '4:3', '1:1'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setCropRatio(r)}
                      className={`flex-1 py-1 text-[10px] font-extrabold border rounded-lg transition-all ${
                        cropRatio === r
                          ? 'bg-white border-primary text-primary shadow-sm'
                          : 'border-primary/10 bg-transparent text-textColor-light hover:border-primary/20'
                      }`}
                    >
                      {r} Ratio
                    </button>
                  ))}
                </div>
                
                <button
                  type="button"
                  onClick={handleApplyCrop}
                  className="w-full h-8.5 bg-primary text-white text-[9px] font-extrabold uppercase rounded-lg hover:bg-primary-dark mt-1 shadow-sm"
                >
                  Apply Crop Adjustments
                </button>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Settle save buttons */}
      <div className="p-4 border-t border-primary/5 bg-[#FFF8F2]/10 shrink-0 flex gap-2.5">
        <Button
          variant="outline"
          onClick={onClose}
          className="flex-1 rounded-xl h-11 text-xs font-extrabold"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSaveItem}
          className="flex-1 rounded-xl h-11 text-xs font-extrabold bg-primary text-white hover:bg-primary-dark"
        >
          {isEditMode ? 'Update Dish' : 'Create Dish'}
        </Button>
      </div>
    </div>
  );
};
export default ItemEditorDrawer;
