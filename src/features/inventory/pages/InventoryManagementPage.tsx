import React, { useState } from 'react';
import { useInventoryStore } from '../store/inventoryStore';
import { InventoryItem } from '../types/inventory';
import { PurchaseGRNEntry } from '../components/PurchaseGRNEntry';
import { SupplierDirectory } from '../components/SupplierDirectory';
import { StockAdjustments } from '../components/StockAdjustments';
import { StockTransfers } from '../components/StockTransfers';
import { WasteManagement } from '../components/WasteManagement';
import { StockAuditView } from '../components/StockAuditView';
import { InventoryReports } from '../components/InventoryReports';
import { InventoryItemDrawer } from '../components/InventoryItemDrawer';
import { 
  Boxes, Search, Plus, TrendingUp, AlertTriangle, 
  Calendar, Clock, ShieldAlert, Sparkles, Filter, Layers, List 
} from 'lucide-react';
import { toast } from 'sonner';

export const InventoryManagementPage: React.FC = () => {
  const items = useInventoryStore((state) => state.items);
  const purchases = useInventoryStore((state) => state.purchases);
  const activeTab = useInventoryStore((state) => state.activeTab);
  const setActiveTab = useInventoryStore((state) => state.setActiveTab);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Drawer states
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // GRN entry state
  const [isAddingGRN, setIsAddingGRN] = useState(false);
  const [grnSupplierId, setGrnSupplierId] = useState<string | null>(null);

  // Computed stats
  const totalValue = items.reduce((sum, item) => sum + (item.currentStock * item.averageCost), 0);
  const totalItemsCount = items.length;
  const lowStockCount = items.filter((i) => i.status === 'low').length;
  const criticalCount = items.filter((i) => i.status === 'critical').length;
  const outOfStockCount = items.filter((i) => i.status === 'out-of-stock').length;
  const expiringCount = 3; // seeded standard
  const todayPurchaseVal = purchases.reduce((sum, p) => sum + p.totalAmount, 0);

  const handleSelectItem = (item: InventoryItem) => {
    setSelectedItem(item);
    setIsDrawerOpen(true);
  };

  const handleDrawerQuickAction = (type: 'adjust' | 'transfer' | 'waste') => {
    setIsDrawerOpen(false);
    if (type === 'adjust') setActiveTab('adjustments');
    if (type === 'transfer') setActiveTab('transfers');
    if (type === 'waste') setActiveTab('waste');
  };

  const handleSelectSupplierForPurchase = (supplierId: string) => {
    setGrnSupplierId(supplierId);
    setIsAddingGRN(true);
  };

  const getFilteredItems = () => {
    return items.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const nameMatch = item.name.toLowerCase().includes(query);
        const skuMatch = item.sku.toLowerCase().includes(query);
        const codeMatch = item.barcode.includes(query);
        if (!nameMatch && !skuMatch && !codeMatch) return false;
      }
      return true;
    });
  };

  const filteredItems = getFilteredItems();

  const getStatusColor = (status: InventoryItem['status']) => {
    switch (status) {
      case 'healthy': return 'text-success bg-success/10 border-success/20';
      case 'low': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case 'critical': return 'text-danger bg-danger/10 border-danger/20';
      case 'out-of-stock': return 'text-white bg-danger border-none';
      default: return 'text-slate-600 bg-slate-100';
    }
  };

  return (
    <div className="p-6 flex flex-col gap-6 select-none bg-[#FFF8F2] min-h-screen">
      
      {/* 1. Header panel */}
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-xl font-black uppercase tracking-wider text-textColor flex items-center gap-2">
            <Boxes className="w-5 h-5 text-primary" />
            Inventory & Stock Management
          </h2>
          <p className="text-[10px] text-textColor-muted font-bold mt-0.5 uppercase">
            Sri Annapoorna Restaurant OS • Central Stores
          </p>
        </div>
        <button
          onClick={() => {
            setGrnSupplierId(null);
            setIsAddingGRN(true);
          }}
          className="h-10 px-4 bg-primary hover:bg-primary-dark text-white rounded-xl shadow-sm text-xs font-black uppercase tracking-wider flex items-center gap-1.5 outline-none"
        >
          <Plus className="w-4 h-4" />
          <span>New Goods Receipt (GRN)</span>
        </button>
      </div>

      {/* 2. Top KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 shrink-0">
        <div className="bg-white border border-primary/10 rounded-2xl px-3 py-3.5 shadow-sm flex flex-col justify-between min-h-[70px]">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-textColor-muted block">Stock Valuation</span>
          <h4 className="text-sm font-black text-slate-800 mt-1 leading-none">₹{totalValue.toLocaleString()}</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl px-3 py-3.5 shadow-sm flex flex-col justify-between min-h-[70px]">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-textColor-muted block">Total items</span>
          <h4 className="text-sm font-black text-slate-800 mt-1 leading-none">{totalItemsCount} Types</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl px-3 py-3.5 shadow-sm flex flex-col justify-between min-h-[70px]">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-amber-500 block">Low stock items</span>
          <h4 className="text-sm font-black text-amber-600 mt-1 leading-none">{lowStockCount} Items</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl px-3 py-3.5 shadow-sm flex flex-col justify-between min-h-[70px]">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-danger block">Out of Stock</span>
          <h4 className="text-sm font-black text-danger mt-1 leading-none">{outOfStockCount} Items</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl px-3 py-3.5 shadow-sm flex flex-col justify-between min-h-[70px]">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-primary block">Expiring soon</span>
          <h4 className="text-sm font-black text-primary mt-1 leading-none">{expiringCount} Items</h4>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl px-3 py-3.5 shadow-sm flex flex-col justify-between min-h-[70px]">
          <span className="text-[8.5px] font-black uppercase tracking-wider text-success block">Today's Purchases</span>
          <h4 className="text-sm font-black text-success mt-1 leading-none">₹{todayPurchaseVal.toLocaleString()}</h4>
        </div>
      </div>

      {/* 3. Dashboard widgets row (Fast moving, Expires, Consumption stats) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 shrink-0">
        <div className="bg-white border border-primary/10 rounded-2xl px-3 py-3 shadow-sm flex flex-col justify-between min-h-[78px]">
          <span className="text-[7.5px] font-black uppercase text-success tracking-wider block">🔥 Fast Moving Today</span>
          <h5 className="text-[11px] font-black text-slate-850 truncate mt-0.5">Ponni Rice (Super)</h5>
          <p className="text-[8px] font-bold text-textColor-muted mt-0.5 truncate">Deduction rate: 18kg/day</p>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl px-3 py-3 shadow-sm flex flex-col justify-between min-h-[78px]">
          <span className="text-[7.5px] font-black uppercase text-amber-500 tracking-wider block">⚠️ Needs Purchase Today</span>
          <h5 className="text-[11px] font-black text-slate-850 truncate mt-0.5">Tomato, Drumstick</h5>
          <p className="text-[8px] font-bold text-textColor-muted mt-0.5 truncate">Below safe thresholds</p>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl px-3 py-3 shadow-sm flex flex-col justify-between min-h-[78px]">
          <span className="text-[7.5px] font-black uppercase text-danger tracking-wider block">📅 Expiring Tomorrow</span>
          <h5 className="text-[11px] font-black text-slate-850 truncate mt-0.5">Full Cream Milk (Standard)</h5>
          <p className="text-[8px] font-bold text-textColor-muted mt-0.5 truncate">Expiry date: 2026-07-31</p>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl px-3 py-3 shadow-sm flex flex-col justify-between min-h-[78px]">
          <span className="text-[7.5px] font-black uppercase text-primary tracking-wider block">💰 Today's GRN Spent</span>
          <h5 className="text-[11px] font-black text-slate-850 truncate mt-0.5">Coimbatore Agro Farms</h5>
          <p className="text-[8px] font-bold text-textColor-muted mt-0.5 truncate">Pending payments logged</p>
        </div>
        <div className="bg-white border border-primary/10 rounded-2xl px-3 py-3 shadow-sm flex flex-col justify-between min-h-[78px]">
          <span className="text-[7.5px] font-black uppercase text-primary tracking-wider block">🍅 Consumption Rate</span>
          <h5 className="text-[11px] font-black text-slate-850 truncate mt-0.5">Rice 18kg • Milk 45ltr</h5>
          <p className="text-[8px] font-bold text-textColor-muted mt-0.5 truncate">Daily operational usage average</p>
        </div>
      </div>

      {/* 4. Tab selection switcher */}
      <div className="flex border-b border-primary/10 overflow-x-auto gap-2 select-none shrink-0 bg-white border border-primary/5 p-1 rounded-2xl shadow-sm">
        {[
          { id: 'overview', name: 'Stock Overview' },
          { id: 'suppliers', name: 'Suppliers Directory' },
          { id: 'adjustments', name: 'Adjustments' },
          { id: 'transfers', name: 'Stock Transfers' },
          { id: 'waste', name: 'Waste Tracker' },
          { id: 'audit', name: 'Audit Sheets' },
          { id: 'reports', name: 'Reports & Valuation' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setIsAddingGRN(false);
            }}
            className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all outline-none whitespace-nowrap ${
              activeTab === tab.id && !isAddingGRN
                ? 'bg-primary text-white shadow-sm font-black' 
                : 'text-textColor-muted hover:text-textColor hover:bg-slate-50'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* 5. Main Content Panel grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch min-h-0 flex-1">
        
        {/* Left main columns content */}
        <div className="lg:col-span-9 flex flex-col min-h-0">
          
          {isAddingGRN ? (
            <PurchaseGRNEntry onCancel={() => setIsAddingGRN(false)} />
          ) : (
            <>
              {activeTab === 'overview' && (
                <div className="bg-white border border-primary/10 rounded-2xl shadow-sm overflow-hidden flex flex-col flex-1 min-h-0">
                  {/* Search and Filters panel */}
                  <div className="p-5 border-b border-primary/5 flex flex-col xl:flex-row xl:items-center justify-between gap-5">
                    <div className="relative w-full xl:w-80 shrink-0">
                      <Search className="w-4 h-4 text-textColor-light absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search stock material SKU, name..."
                        className="h-10 w-full pl-9 pr-3.5 text-xs font-semibold bg-slate-50 border border-primary/10 rounded-xl focus:outline-none focus:border-primary shadow-inner"
                      />
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-1 max-w-full scrollbar-none">
                      {['All', 'Rice', 'Oils', 'Dairy', 'Vegetables', 'Non-Veg', 'Beverages', 'Disposables'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-4 py-2 rounded-lg text-[9.5px] font-black uppercase tracking-wider border transition-colors outline-none whitespace-nowrap ${
                            selectedCategory === cat 
                              ? 'bg-primary text-white border-primary shadow-sm'
                              : 'bg-white text-textColor border-primary/10 hover:border-primary/20'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Stock spreadsheet table grid */}
                  <div className="overflow-x-auto flex-1 min-h-0">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-[9.5px] font-black uppercase tracking-wider text-textColor-muted h-12 border-b border-primary/10 sticky top-0 z-10">
                          <th className="px-6">Item Details</th>
                          <th className="px-5">Category</th>
                          <th className="px-5">Current Stock</th>
                          <th className="px-5">Safety Stock</th>
                          <th className="px-5">Daily Usage</th>
                          <th className="px-5">Avg Cost</th>
                          <th className="px-6">Status</th>
                        </tr>
                      </thead>
                      <tbody className="font-extrabold text-slate-700 divide-y divide-primary/5">
                        {filteredItems.map((item) => (
                          <tr 
                            key={item.id}
                            onClick={() => handleSelectItem(item)}
                            className="hover:bg-slate-50/50 cursor-pointer h-16 transition-colors"
                          >
                            <td className="px-6 py-3 font-black text-slate-800">
                              {item.name}
                              <span className="block text-[8px] text-textColor-light font-bold uppercase tracking-wider mt-1">
                                SKU: {item.sku}
                              </span>
                            </td>
                            <td className="px-5 py-3">{item.category}</td>
                            <td className="px-5 py-3 font-mono font-black text-slate-800">
                              {item.currentStock} {item.unit}
                            </td>
                            <td className="px-5 py-3 font-mono text-slate-500 font-bold">
                              {item.minStock} {item.unit}
                            </td>
                            <td className="px-5 py-3 font-mono font-bold text-slate-700">{item.dailyUsageRate} {item.unit}</td>
                            <td className="px-5 py-3 font-bold text-slate-700">₹{item.averageCost}/{item.unit}</td>
                            <td className="px-6 py-3">
                              <span className={`px-2.5 py-1 rounded-lg border text-[8.5px] font-black uppercase tracking-wider ${getStatusColor(item.status)}`}>
                                {item.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'suppliers' && (
                <SupplierDirectory onSelectSupplierForPurchase={handleSelectSupplierForPurchase} />
              )}

              {activeTab === 'adjustments' && <StockAdjustments />}

              {activeTab === 'transfers' && <StockTransfers />}

              {activeTab === 'waste' && <WasteManagement />}

              {activeTab === 'audit' && <StockAuditView />}

              {activeTab === 'reports' && <InventoryReports />}
            </>
          )}

        </div>

        {/* Right operations panel column */}
        <div className="lg:col-span-3 flex flex-col gap-5 select-none shrink-0">
          
          {/* AI Recommendation panel */}
          <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="text-[9px] font-black uppercase text-primary tracking-wider">
                AI Stock Ordering recommendation
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="p-3.5 bg-primary/5 border border-primary/10 rounded-xl flex flex-col gap-2 text-[10px] font-bold">
                <div className="flex justify-between items-center gap-1.5 w-full">
                  <span className="text-slate-850 font-black text-[11px]">Onion 20kg</span>
                  <span className="text-[7.5px] font-black uppercase tracking-wider bg-red-50 text-danger border border-danger/10 px-1.5 py-0.5 rounded shrink-0">
                    Below Minimum
                  </span>
                </div>
                <p className="text-textColor-muted text-[9px] font-bold leading-normal mt-0.5">
                  Suggested purchase to cover next 7 days demand.
                </p>
              </div>

              <div className="p-3.5 bg-primary/5 border border-primary/10 rounded-xl flex flex-col gap-2 text-[10px] font-bold">
                <div className="flex justify-between items-center gap-1.5 w-full">
                  <span className="text-slate-850 font-black text-[11px]">Paneer 10kg</span>
                  <span className="text-[7.5px] font-black uppercase tracking-wider bg-amber-50 text-amber-600 border border-amber-500/10 px-1.5 py-0.5 rounded shrink-0">
                    Weekend Rush
                  </span>
                </div>
                <p className="text-textColor-muted text-[9px] font-bold leading-normal mt-0.5">
                  Seeded forecast checks expect increased Paneer Tikka order count on Friday.
                </p>
              </div>
            </div>
          </div>

          {/* Right Inventory alerts panel */}
          <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
              <AlertTriangle className="w-3.5 h-3.5 text-danger shrink-0" />
              <span className="text-[9px] font-black uppercase text-textColor tracking-wider">
                Critical Stock Warnings
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              <div className="p-3 bg-danger/5 border border-danger/25 rounded-xl text-[9px] font-black uppercase tracking-wider text-danger flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-danger animate-pulse shrink-0" />
                <span className="truncate">Drumsticks out of stock</span>
              </div>
              <div className="p-3 bg-danger/5 border border-danger/25 rounded-xl text-[9px] font-black uppercase tracking-wider text-danger flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-danger animate-pulse shrink-0" />
                <span className="truncate">Coimbatore Tomatoes critical</span>
              </div>
              <div className="p-3 bg-amber-500/5 border border-amber-500/25 rounded-xl text-[9px] font-black uppercase tracking-wider text-amber-600 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
                <span className="truncate">Ghee Gold below minimum</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Detail Item Drawer */}
      {isDrawerOpen && selectedItem && (
        <InventoryItemDrawer
          item={selectedItem}
          onClose={() => setIsDrawerOpen(false)}
          onQuickAction={handleDrawerQuickAction}
        />
      )}

    </div>
  );
};
export default InventoryManagementPage;
