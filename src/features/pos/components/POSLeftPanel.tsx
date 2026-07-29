import React, { useState, useEffect } from 'react';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { useCartStore } from '../store/cartStore';
import { FloorConfig, TableConfig } from '../../restaurant/types/setup';
import { Layers, Pause, History, Grid, Users, Trash2, Printer, X, Clock, User, Coins } from 'lucide-react';
import { toast } from 'sonner';

export const POSLeftPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tables' | 'held' | 'recent'>('tables');
  
  // Restaurant store
  const floors = useRestaurantStore((state) => state.floors);
  const tablesMap = useRestaurantStore((state) => state.tables);
  const activeBranchCode = useRestaurantStore((state) => state.activeBranchCode);
  const updateTable = useRestaurantStore((state) => state.updateTable);
  
  // Cart store
  const selectedTableId = useCartStore((state) => state.selectedTableId);
  const setSelectedTableId = useCartStore((state) => state.setSelectedTableId);
  const setOrderType = useCartStore((state) => state.setOrderType);
  
  const heldCarts = useCartStore((state) => state.heldCarts);
  const resumeCart = useCartStore((state) => state.resumeCart);
  const deleteHeldCart = useCartStore((state) => state.deleteHeldCart);
  
  const recentOrders = useCartStore((state) => state.recentOrders);

  // Active Floor Selection
  const [activeFloorId, setActiveFloorId] = useState<string>('');
  
  // Table popup modal
  const [viewTableInfo, setViewTableInfo] = useState<TableConfig | null>(null);

  useEffect(() => {
    if (floors.length > 0 && !activeFloorId) {
      setActiveFloorId(floors[0].id);
    }
  }, [floors, activeFloorId]);

  const activeFloorTables = activeFloorId ? tablesMap[activeFloorId] || [] : [];

  const handleTableSelect = (table: TableConfig) => {
    if (table.status === 'cleaning') {
      toast.warning('Table is currently being cleaned');
      return;
    }
    if (table.status === 'occupied') {
      setViewTableInfo(table);
      return;
    }
    setOrderType('dine-in');
    setSelectedTableId(table.id);
  };

  const handleOpenOccupiedCart = () => {
    if (viewTableInfo) {
      setOrderType('dine-in');
      setSelectedTableId(viewTableInfo.id);
      setViewTableInfo(null);
      toast.success(`Loaded Table ${viewTableInfo.number} active cart`);
    }
  };

  const handleReleaseTable = () => {
    if (viewTableInfo && activeFloorId) {
      updateTable(activeFloorId, viewTableInfo.id, { status: 'available' });
      setViewTableInfo(null);
      toast.info('Table status reset to Available');
    }
  };

  const getTableColor = (table: TableConfig) => {
    const isSelected = selectedTableId === table.id;
    if (isSelected) {
      return 'border-primary bg-primary/10 text-primary ring-4 ring-primary/30 ring-offset-1 scale-[1.03] shadow-premium font-extrabold z-10';
    }
    
    switch (table.status) {
      case 'available':
        return 'border-success/35 bg-success/5 text-success-dark hover:bg-success/10 hover:border-success/50';
      case 'occupied':
        return 'border-danger/35 bg-danger/5 text-danger-dark hover:bg-danger/10 hover:border-danger/50 shadow-sm';
      case 'reserved':
        return 'border-secondary/35 bg-secondary/5 text-secondary-dark hover:bg-secondary/10 hover:border-secondary/50';
      case 'cleaning':
        return 'border-blue-500/25 bg-blue-500/5 text-blue-600';
      default:
        return 'border-primary/10 bg-white text-textColor';
    }
  };

  const handleReprintMock = (orderId: string) => {
    toast.success(`INV ${orderId} receipt reprinted to thermal billing printer.`);
  };

  return (
    <div className="bg-white rounded-2xl border border-primary/10 shadow-premium flex flex-col h-[calc(100vh-10rem)] select-none relative overflow-hidden">
      {/* Switcher Tab Headers */}
      <div className="grid grid-cols-3 border-b border-primary/5 p-1 bg-brandBg/20 rounded-t-2xl">
        <button
          onClick={() => setActiveTab('tables')}
          className={`py-2 text-[10px] uppercase tracking-wider font-extrabold rounded-xl transition-all flex flex-col items-center gap-1 outline-none ${
            activeTab === 'tables' ? 'bg-white text-primary shadow-sm' : 'text-textColor-muted hover:text-primary'
          }`}
        >
          <Grid className="w-3.5 h-3.5" />
          <span>Tables</span>
        </button>
        <button
          onClick={() => setActiveTab('held')}
          className={`py-2 text-[10px] uppercase tracking-wider font-extrabold rounded-xl transition-all flex flex-col items-center gap-1 relative outline-none ${
            activeTab === 'held' ? 'bg-white text-primary shadow-sm' : 'text-textColor-muted hover:text-primary'
          }`}
        >
          <Pause className="w-3.5 h-3.5" />
          <span>Holds ({heldCarts.length})</span>
          {heldCarts.length > 0 && (
            <span className="absolute top-1 right-3 h-2 w-2 rounded-full bg-danger animate-pulse" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('recent')}
          className={`py-2 text-[10px] uppercase tracking-wider font-extrabold rounded-xl transition-all flex flex-col items-center gap-1 outline-none ${
            activeTab === 'recent' ? 'bg-white text-primary shadow-sm' : 'text-textColor-muted hover:text-primary'
          }`}
        >
          <History className="w-3.5 h-3.5" />
          <span>Invoices</span>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="flex-1 overflow-y-auto p-3 scrollbar-thin">
        {activeTab === 'tables' && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            {/* Floor selector slider */}
            <div className="flex gap-1 overflow-x-auto pb-1.5 scrollbar-none">
              {floors.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFloorId(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-[9px] font-extrabold uppercase shrink-0 transition-colors ${
                    activeFloorId === f.id
                      ? 'bg-primary/10 text-primary border border-primary/20 animate-pulse-subtle'
                      : 'border border-primary/5 bg-brandBg/10 text-textColor-muted hover:text-primary'
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>

            {/* Tables Grid */}
            <div className="grid grid-cols-2 xs:grid-cols-3 gap-2.5">
              {activeFloorTables.map((table) => (
                <button
                  key={table.id}
                  onClick={() => handleTableSelect(table)}
                  className={`min-h-[72px] p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center select-none outline-none ${getTableColor(
                    table
                  )}`}
                >
                  <span className="text-xs font-extrabold block truncate w-full">
                    {table.number}
                  </span>
                  
                  {table.status === 'occupied' ? (
                    <div className="flex flex-col items-center gap-0.5 w-full leading-none mt-0.5">
                      <span className="text-[10px] font-extrabold text-danger-dark">₹480</span>
                      <span className="text-[7px] font-extrabold text-textColor-muted">34m ago</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-0.5 text-[8px] font-bold opacity-80">
                        <span>👥 {table.capacity} Guests</span>
                      </div>
                      <span className="text-[7px] font-extrabold uppercase tracking-wider block opacity-70">
                        {table.status}
                      </span>
                    </>
                  )}
                </button>
              ))}

              {activeFloorTables.length === 0 && (
                <div className="col-span-full py-10 text-center flex flex-col items-center justify-center gap-2">
                  <Layers className="w-6 h-6 text-textColor-light/50" />
                  <p className="text-[10px] text-textColor-muted font-bold">No tables defined for this floor.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'held' && (
          <div className="flex flex-col gap-3 animate-fadeIn">
            {heldCarts.map((h) => (
              <div
                key={h.id}
                className="p-3 border border-primary/5 rounded-xl bg-brandBg/15 flex items-center justify-between group"
              >
                <div>
                  <p className="text-xs font-bold text-textColor">{h.label}</p>
                  <p className="text-[9px] text-textColor-muted mt-1 leading-none">
                    Items: {h.items.reduce((s, it) => s + it.quantity, 0)} • {h.timestamp}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => resumeCart(h.id)}
                    className="px-2.5 py-1.5 bg-primary text-white text-[9px] font-bold rounded-lg hover:bg-primary-dark transition-colors shadow-sm"
                  >
                    Resume
                  </button>
                  <button
                    onClick={() => deleteHeldCart(h.id)}
                    className="p-1.5 border border-primary/10 rounded-lg hover:bg-danger/5 text-textColor-light hover:text-danger transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}

            {heldCarts.length === 0 && (
              <div className="py-12 text-center flex flex-col items-center justify-center gap-2">
                <Pause className="w-8 h-8 text-textColor-light/40" />
                <p className="text-[10px] text-textColor-muted font-bold leading-relaxed max-w-[130px]">
                  No parked/held carts. Click "Hold" in cart to park orders.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'recent' && (
          <div className="flex flex-col gap-3 animate-fadeIn">
            {recentOrders.map((o) => (
              <div
                key={o.id}
                className="p-3 border border-primary/5 rounded-xl bg-brandBg/15 flex items-center justify-between group"
              >
                <div>
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="text-xs font-bold text-textColor">{o.id}</span>
                    <span className="text-[7px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                      {o.tableName || 'Takeaway'}
                    </span>
                  </div>
                  <p className="text-[9px] text-textColor-muted mt-1.5 font-bold leading-none">
                    Total: <strong className="text-textColor">₹{Math.round(o.total)}</strong> • {o.timestamp}
                  </p>
                </div>
                <button
                  onClick={() => handleReprintMock(o.id)}
                  className="p-1.5 border border-primary/10 rounded-lg hover:bg-primary/5 text-textColor-light hover:text-primary transition-colors opacity-0 group-hover:opacity-100"
                  title="Reprint Receipt"
                >
                  <Printer className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {recentOrders.length === 0 && (
              <div className="py-12 text-center flex flex-col items-center justify-center gap-2">
                <History className="w-8 h-8 text-textColor-light/40" />
                <p className="text-[10px] text-textColor-muted font-bold leading-relaxed max-w-[130px]">
                  No completed invoices logged yet. Settle payments to record sales.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Occupied Table Details Popup Modal */}
      {viewTableInfo && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-primary/10 shadow-premium w-full max-w-sm overflow-hidden animate-scaleIn flex flex-col">
            <div className="flex justify-between items-center p-4 border-b border-primary/5 bg-brandBg/10">
              <div>
                <h4 className="text-xs font-extrabold text-textColor">Table Details</h4>
                <p className="text-[9px] font-extrabold text-primary uppercase mt-0.5">
                  {viewTableInfo.number} • Seated Active Session
                </p>
              </div>
              <button onClick={() => setViewTableInfo(null)} className="text-textColor-light hover:text-primary outline-none">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 flex flex-col gap-4 text-xs font-semibold text-textColor-muted">
              <div className="flex justify-between items-center py-1 border-b border-primary/5">
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-primary" />
                  <span>Seated Guests</span>
                </div>
                <span className="text-textColor font-bold">👥 {viewTableInfo.capacity} Guests</span>
              </div>
              
              <div className="flex justify-between items-center py-1 border-b border-primary/5">
                <div className="flex items-center gap-1.5">
                  <User className="w-4 h-4 text-primary" />
                  <span>Assigned Waiter</span>
                </div>
                <span className="text-textColor font-bold">Muthvel S. (Captain)</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-primary/5">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>Time Occupied</span>
                </div>
                <span className="text-textColor font-bold">34 Mins Ago</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-primary/5">
                <div className="flex items-center gap-1.5">
                  <Coins className="w-4 h-4 text-primary" />
                  <span>Running Total</span>
                </div>
                <span className="text-primary font-extrabold text-sm">₹480.00</span>
              </div>

              <div className="flex flex-col gap-1.5 mt-1 bg-brandBg/20 p-3 rounded-xl border border-primary/5">
                <span className="text-[9px] font-extrabold uppercase text-textColor-muted tracking-wider block">
                  Last Dispatched Orders
                </span>
                <p className="text-[10px] text-textColor font-bold">
                  • 2x Ceylon Parotta (KOT-1102)<br/>
                  • 1x Filter Coffee (KOT-1102)<br/>
                  • 1x Pineapple Kesari (KOT-1105)
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-4 border-t border-primary/5 mt-2">
                <button
                  onClick={handleOpenOccupiedCart}
                  className="w-full h-10 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-dark transition-colors shadow-sm flex items-center justify-center gap-1"
                >
                  <Grid className="w-4 h-4" />
                  <span>Open Cart / Add Items</span>
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleReleaseTable}
                    className="h-9.5 border border-danger/20 bg-danger/5 hover:bg-danger/10 text-danger text-[10px] font-bold rounded-xl transition-all"
                  >
                    Void & Free Table
                  </button>
                  <button
                    onClick={() => setViewTableInfo(null)}
                    className="h-9.5 border border-primary/10 hover:bg-primary-50/20 text-textColor-muted text-[10px] font-bold rounded-xl transition-all"
                  >
                    Close Dialog
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default POSLeftPanel;
