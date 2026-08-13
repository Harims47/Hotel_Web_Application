import React, { useState, useEffect } from 'react';
import { PageContainer } from '../../../components/layout/PageContainer';
import { useMenuStore } from '../store/menuStore';
import { Category, FoodItem } from '../types/menu';
import { MenuDashboard } from '../components/MenuDashboard';
import { CategoriesList } from '../components/CategoriesList';
import { FoodItemsList } from '../components/FoodItemsList';
import { ItemEditorDrawer } from '../components/ItemEditorDrawer';
import { MenuPreviewDialog } from '../components/MenuPreviewDialog';
import { Button } from '../../../components/ui/button';
import { 
  Plus, 
  Download, 
  Upload, 
  Eye, 
  FileSpreadsheet, 
  FileText, 
  FileDown, 
  X, 
  ChevronRight, 
  ArrowLeft,
  Settings
} from 'lucide-react';
import { toast } from 'sonner';

export const MenuManagementPage: React.FC = () => {
  // Screen width state for adaptive render boundaries
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1200;
  const isDesktop = windowWidth >= 1200;

  const categories = useMenuStore((state) => state.categories);
  const foodItems = useMenuStore((state) => state.foodItems);
  const addCategory = useMenuStore((state) => state.addCategory);
  const updateCategory = useMenuStore((state) => state.updateCategory);

  // States
  const [selectedCategoryId, setSelectedCategoryId] = useState('cat-breakfast');
  const [editingItem, setEditingItem] = useState<FoodItem | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Mobile guided steps
  const [mobileStep, setMobileStep] = useState<'categories' | 'foodItems'>('categories');

  // Category Edit Modal
  const [selectedCategoryToEdit, setSelectedCategoryToEdit] = useState<Category | null>(null);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  
  // Category Form Fields
  const [catName, setCatName] = useState('');
  const [catEmoji, setCatEmoji] = useState('🍽');
  const [catDescription, setCatDescription] = useState('');
  const [catImage, setCatImage] = useState('');

  // Handle Edit Category Trigger
  const handleEditCategory = (cat: Category) => {
    setSelectedCategoryToEdit(cat);
    setCatName(cat.name);
    setCatEmoji(cat.emoji);
    setCatDescription(cat.description || '');
    setCatImage(cat.image || '');
    setIsCategoryModalOpen(true);
  };

  const handleAddCategoryClick = () => {
    setSelectedCategoryToEdit(null);
    setCatName('');
    setCatEmoji('🍽');
    setCatDescription('');
    setCatImage('https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=300&h=200&q=80');
    setIsCategoryModalOpen(true);
  };

  const handleSaveCategory = () => {
    if (!catName.trim()) {
      toast.error('Please enter category name');
      return;
    }
    const payload = {
      name: catName,
      emoji: catEmoji,
      description: catDescription,
      image: catImage,
      displayOrder: selectedCategoryToEdit ? selectedCategoryToEdit.displayOrder : categories.length + 1,
      available: selectedCategoryToEdit ? selectedCategoryToEdit.available : true,
    };

    if (selectedCategoryToEdit) {
      updateCategory(selectedCategoryToEdit.id, payload);
      toast.success('Category details updated');
    } else {
      addCategory(payload);
      toast.success('New category created');
    }
    setIsCategoryModalOpen(false);
  };

  // Item Editor Drawer handles
  const handleAddItem = () => {
    setEditingItem(null);
    setIsEditorOpen(true);
  };

  const handleEditItem = (item: FoodItem) => {
    setEditingItem(item);
    setIsEditorOpen(true);
  };

  // Mock Import / Export triggers
  const handleImportMock = () => {
    toast.info('Simulating Excel import operations...', { duration: 1500 });
    setTimeout(() => {
      toast.success('14 New food items parsed and synced to central database!');
    }, 1800);
  };

  const handleExportMock = (format: 'xls' | 'csv' | 'pdf') => {
    toast.info(`Preparing menu sheet export in ${format.toUpperCase()} format...`, { duration: 1500 });
    setTimeout(() => {
      toast.success(`DineFlow_Menu_DB.${format} successfully compiled and downloaded!`);
    }, 1800);
  };

  return (
    <PageContainer className="max-w-full relative">
      
      {/* Page Header and actions */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between border-b border-primary/5 pb-4 mb-4 select-none">
        <div>
          <h2 className="text-sm font-black text-textColor uppercase tracking-wider">
            Menu Management Console
          </h2>
          <p className="text-[10px] text-textColor-light font-bold mt-0.5">
            Single Source of Truth (SOT) for pos, kitchen, and inventory
          </p>
        </div>

        {/* Global Import/Export & Previews */}
        <div className="flex flex-wrap gap-2">
          {/* Customer Preview button */}
          <button
            onClick={() => setIsPreviewOpen(true)}
            className="h-9 px-3 border border-primary/20 hover:border-primary/30 bg-primary/5 hover:bg-primary/10 text-primary text-[10px] font-black uppercase rounded-lg flex items-center gap-1.5 transition-colors outline-none"
            title="Scan customer menu preview"
          >
            <Eye className="w-4 h-4" />
            <span>QR Menu Preview</span>
          </button>

          {/* Import */}
          <button
            onClick={handleImportMock}
            className="h-9 px-3 border border-primary/10 hover:border-primary/20 bg-[#FFF8F2]/40 hover:bg-primary/5 text-textColor-light hover:text-primary text-[10px] font-black uppercase rounded-lg flex items-center gap-1.5 transition-colors outline-none"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import Excel</span>
          </button>

          {/* Export selectors */}
          <div className="flex border border-primary/10 rounded-lg p-0.5 bg-[#FFF8F2]/40 select-none">
            <button
              onClick={() => handleExportMock('xls')}
              className="h-8 px-2 text-[9px] font-extrabold text-textColor-muted hover:text-primary hover:bg-white rounded transition-colors flex items-center gap-1"
            >
              <FileSpreadsheet className="w-3 h-3 text-success" />
              <span>XLS</span>
            </button>
            <div className="w-px h-4 bg-primary/10 my-auto" />
            <button
              onClick={() => handleExportMock('csv')}
              className="h-8 px-2 text-[9px] font-extrabold text-textColor-muted hover:text-primary hover:bg-white rounded transition-colors flex items-center gap-1"
            >
              <FileText className="w-3 h-3 text-textColor-light" />
              <span>CSV</span>
            </button>
            <div className="w-px h-4 bg-primary/10 my-auto" />
            <button
              onClick={() => handleExportMock('pdf')}
              className="h-8 px-2 text-[9px] font-extrabold text-textColor-muted hover:text-primary hover:bg-white rounded transition-colors flex items-center gap-1"
            >
              <FileDown className="w-3 h-3 text-danger" />
              <span>PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Analytics dashboard widgets at the top */}
      <div className="mb-5 shrink-0 select-none">
        <MenuDashboard />
      </div>

      {/* ======================================================== */}
      {/* A. DESKTOP & TABLET VIEW LAYOUT: Visual Columns Grid     */}
      {/* ======================================================== */}
      {!isMobile && (
        <div className="flex gap-6 items-stretch relative">
          
          {/* Left panel: Categories selector (w-80 fixed) */}
          <div className="w-80 shrink-0">
            <CategoriesList
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={setSelectedCategoryId}
              onEditCategory={handleEditCategory}
              onAddCategoryClick={handleAddCategoryClick}
            />
          </div>

          {/* Right panel: Food Items list (takes remaining width) */}
          <div className="flex-1 min-w-0">
            <FoodItemsList
              selectedCategoryId={selectedCategoryId}
              onEditItem={handleEditItem}
              onAddItemClick={handleAddItem}
            />
          </div>

          {/* Slide-in right drawer editor on Desktop and Tablet */}
          {isEditorOpen && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-end animate-fadeIn">
              <div className="absolute inset-0" onClick={() => setIsEditorOpen(false)} />
              
              <div className="relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col animate-slideInRight z-10">
                <ItemEditorDrawer
                  item={editingItem}
                  onClose={() => setIsEditorOpen(false)}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* C. MOBILE VIEW LAYOUT (<768px): Vertical Stacked Flow   */}
      {/* ======================================================== */}
      {isMobile && (
        <div className="flex flex-col gap-4 w-full">
          
          {/* Horizontal Category Selector Cards at the top */}
          <div className="flex gap-2.5 overflow-x-auto pb-1.5 scrollbar-none shrink-0 bg-white p-3 rounded-2xl border border-primary/10 shadow-sm">
            {categories.map((cat) => {
              const isSelected = selectedCategoryId === cat.id;
              const itemsCount = foodItems.filter((f) => f.category === cat.id).length;
              return (
                <div
                  key={cat.id}
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border cursor-pointer transition-all shrink-0 select-none ${
                    isSelected
                      ? 'border-primary bg-primary/5 text-textColor font-extrabold shadow-sm'
                      : 'border-primary/10 bg-white text-textColor-muted font-semibold'
                  }`}
                >
                  <img src={cat.image} className="w-6 h-6 rounded-md object-cover shrink-0" />
                  <span className="text-[10px] whitespace-nowrap">{cat.name} ({itemsCount})</span>
                </div>
              );
            })}
          </div>

          {/* Dishes list grid */}
          <div className="w-full">
            <FoodItemsList
              selectedCategoryId={selectedCategoryId}
              onEditItem={handleEditItem}
              onAddItemClick={handleAddItem}
            />
          </div>

          {/* Category Configurations Action strip */}
          <div className="flex justify-between items-center bg-white p-3.5 rounded-2xl border border-primary/10 shadow-sm mb-2 select-none">
            <span className="text-[10px] font-black uppercase text-textColor-muted">
              Add New Custom Category
            </span>
            <button
              onClick={handleAddCategoryClick}
              className="h-8 px-3 bg-[#FFF8F2]/60 hover:bg-primary/5 text-primary text-[9px] font-extrabold uppercase rounded-lg border border-primary/10 transition-colors"
            >
              + Create Category
            </button>
          </div>

          {/* Screen 3: Bottom Sheet Editor Drawer on Mobile */}
          {isEditorOpen && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex flex-col justify-end animate-fadeIn">
              <div className="absolute inset-0" onClick={() => setIsEditorOpen(false)} />
              
              <div className="bg-white rounded-t-3xl max-h-[85vh] flex flex-col overflow-hidden animate-slideUp relative z-10">
                <div className="flex-1 overflow-y-auto">
                  <ItemEditorDrawer
                    item={editingItem}
                    onClose={() => setIsEditorOpen(false)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. Category Add/Edit Modal (Common to all viewports)     */}
      {/* ======================================================== */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn select-none text-xs font-semibold text-textColor-muted">
          <div className="bg-white rounded-2xl border border-primary/10 shadow-premium w-full max-w-sm overflow-hidden animate-scaleIn">
            <div className="flex justify-between items-center p-4 border-b border-primary/5 bg-[#FFF8F2]/10">
              <span className="text-xs font-black text-textColor uppercase">
                {selectedCategoryToEdit ? 'Modify Category' : 'Create Category'}
              </span>
              <button onClick={() => setIsCategoryModalOpen(false)} className="text-textColor-light hover:text-primary outline-none">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <div className="grid grid-cols-4 gap-2">
                <div className="flex flex-col gap-1 col-span-1">
                  <label>Emoji</label>
                  <input
                    type="text"
                    value={catEmoji}
                    onChange={(e) => setCatEmoji(e.target.value)}
                    className="h-9 text-center rounded-lg border border-primary/10 bg-white font-black text-textColor focus:outline-none focus:border-primary/20 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1 col-span-3">
                  <label>Category Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Chinese"
                    value={catName}
                    onChange={(e) => setCatName(e.target.value)}
                    className="h-9 px-2.5 rounded-lg border border-primary/10 bg-white font-semibold text-textColor focus:outline-none focus:border-primary/20 text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label>Description</label>
                <input
                  type="text"
                  placeholder="Authentic tandoori breads..."
                  value={catDescription}
                  onChange={(e) => setCatDescription(e.target.value)}
                  className="h-9 px-2.5 rounded-lg border border-primary/10 bg-white font-semibold text-textColor focus:outline-none focus:border-primary/20 text-xs"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label>Category Image URL</label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={catImage}
                  onChange={(e) => setCatImage(e.target.value)}
                  className="h-9 px-2.5 rounded-lg border border-primary/10 bg-white font-semibold text-textColor focus:outline-none focus:border-primary/20 text-[10px]"
                />
              </div>

              <div className="flex gap-2 pt-3 border-t border-primary/5 mt-1.5">
                <Button
                  variant="outline"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="flex-1 rounded-xl h-10 text-xs font-extrabold"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveCategory}
                  className="flex-1 rounded-xl h-10 text-xs font-extrabold bg-primary text-white hover:bg-primary-dark"
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. Customer Simulator Dialog                            */}
      {/* ======================================================== */}
      {isPreviewOpen && (
        <MenuPreviewDialog onClose={() => setIsPreviewOpen(false)} />
      )}

    </PageContainer>
  );
};
export default MenuManagementPage;
