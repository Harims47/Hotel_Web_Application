import React, { useState, useEffect } from 'react';
import { PageContainer } from '../../../components/layout/PageContainer';
import { POSLeftPanel } from '../components/POSLeftPanel';
import { POSCenterPanel } from '../components/POSCenterPanel';
import { POSRightPanel } from '../components/POSRightPanel';
import { useCartStore } from '../store/cartStore';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { useKitchenStore } from '../../kitchen/store/kitchenStore';
import { Monitor, ShoppingBag, X, ArrowLeft, Bell, ChevronLeft, ChevronRight, Play } from 'lucide-react';

export const POSPage: React.FC = () => {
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

  // Toggle state for cart drawer (Tablet / Mobile)
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLeftDrawerOpen, setIsLeftDrawerOpen] = useState(false);

  // Cart & Restaurant state
  const cartItems = useCartStore((state) => state.cartItems);
  const selectedTableId = useCartStore((state) => state.selectedTableId);
  const setSelectedTableId = useCartStore((state) => state.setSelectedTableId);
  const orderType = useCartStore((state) => state.orderType);
  const setOrderType = useCartStore((state) => state.setOrderType);
  const tables = useRestaurantStore((state) => state.tables);
  const taxConfig = useRestaurantStore((state) => state.taxConfig);

  // Math totals calculation
  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum + (item.price + item.selectedModifiers.reduce((s, m) => s + m.price, 0)) * item.quantity,
    0
  );
  const cgst = subtotal * (taxConfig.cgst / 100);
  const sgst = subtotal * (taxConfig.sgst / 100);
  const serviceCharge = taxConfig.enableServiceCharge ? subtotal * (taxConfig.serviceChargePercent / 100) : 0;
  const total = subtotal + cgst + sgst + serviceCharge;
  const totalItemsCount = cartItems.reduce((s, c) => s + c.quantity, 0);

  // Determine Table name
  let tableName = 'Takeaway';
  if (orderType === 'dine-in' && selectedTableId) {
    for (const tbls of Object.values(tables)) {
      const found = tbls.find((t) => t.id === selectedTableId);
      if (found) {
        tableName = found.number;
        break;
      }
    }
  } else if (orderType === 'delivery') {
    tableName = 'Delivery';
  }

  // Handle mobile/tablet flow table resets
  const handleResetTable = () => {
    setSelectedTableId(null);
    setOrderType('dine-in');
  };

  const scrollRef = React.useRef<HTMLDivElement>(null);

  const handleScrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft -= 250;
    }
  };

  const handleScrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft += 250;
    }
  };

  const floors = useRestaurantStore((state) => state.floors);
  const tablesMap = useRestaurantStore((state) => state.tables);
  const activeFloorId = floors[0]?.id || '';
  const activeFloorTables = activeFloorId ? tablesMap[activeFloorId] || [] : [];

  // Kitchen store actions
  const kdsTickets = useKitchenStore((state) => state.tickets);
  const updateTicketStatus = useKitchenStore((state) => state.updateTicketStatus);
  const readyTickets = kdsTickets.filter((t) => t.status === 'ready' && t.orderType === 'dine-in');

  const handlePickupAll = () => {
    readyTickets.forEach((t) => {
      updateTicketStatus(t.id, 'completed');
    });
    toast.success('All ready tickets picked up.');
  };

  const handleTestAlert = () => {
    // Add a mockup ready ticket to the kitchen store to trigger pickup banner
    const kitchenStore = useKitchenStore.getState();
    const mockTicket = {
      id: `mock-ticket-${Date.now()}`,
      orderNumber: `${Math.floor(1000 + Math.random() * 9000)}`,
      tableName: activeFloorTables[0]?.number || '01',
      orderType: 'dine-in' as const,
      customerName: 'Test Guest',
      captain: 'Captain Hari',
      branch: 'Gandhipuram',
      timestamp: new Date().toISOString(),
      elapsedSeconds: 0,
      priority: 'normal' as const,
      estimatedPrepMinutes: 10,
      status: 'ready' as const,
      specialFlags: [],
      items: [{ name: 'NS Special Burger', quantity: 2, modifiers: [], notes: '', station: 'main-kitchen' as const }]
    };
    
    // Manually push to store
    useKitchenStore.setState({
      tickets: [mockTicket, ...kitchenStore.tickets]
    });
    toast.success('Simulated ready KOT for Table ' + mockTicket.tableName);
  };

  const handleTableClick = (tableId: string) => {
    setOrderType('dine-in');
    setSelectedTableId(tableId);
  };

  return (
    <PageContainer className={`max-w-none h-[calc(100vh-4rem)] overflow-hidden flex flex-col p-3 sm:p-4 lg:p-4 gap-3 relative ${isMobile || isTablet ? 'pb-20' : 'pb-0'}`}>
      
      {/* 1. Header (Shortcuts hidden on tablet & mobile) */}
      <div className="flex items-center justify-between border-b border-primary/5 pb-2.5 mb-2.5 select-none">
        <div className="flex items-center gap-2">
          <Monitor className="w-5 h-5 text-primary animate-pulse" />
          <h2 className="text-sm font-extrabold text-textColor uppercase tracking-wider">
            POS Billing Terminal
          </h2>
        </div>
        {isDesktop && (
          <div className="flex gap-2.5 text-[9px] font-extrabold text-textColor-light uppercase tracking-wider">
            <span>Shortcuts: F1 Search • F3 Hold • F4 KOT • Ctrl+Enter Bill</span>
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* A. MOBILE VIEW LAYOUT: Guided touch sheet workflows      */}
      {/* ======================================================== */}
      {isMobile && (
        <div className="flex flex-col gap-2 w-full">
          
          {/* STEP 1 & 2: Select Floor & Seated Table Grid (Full Screen Width) */}
          {orderType === 'dine-in' && !selectedTableId ? (
            <div className="flex flex-col gap-3.5 w-full animate-fadeIn">
              <div className="flex justify-between items-center bg-white border border-primary/10 rounded-xl p-3.5 shadow-sm">
                <span className="text-[11px] font-extrabold text-textColor uppercase tracking-wider">
                  Select Seated Table to Start Order
                </span>
                
                {/* Fast Selector to bypass seating grid directly */}
                <select
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value as any)}
                  className="h-9 px-3 rounded-lg border border-primary/10 bg-[#FFF8F2]/60 text-xs font-extrabold text-textColor focus:outline-none"
                >
                  <option value="dine-in">Dine-In Seating Map</option>
                  <option value="takeaway">Takeaway Counter Ticket</option>
                  <option value="delivery">Home Delivery Courier</option>
                </select>
              </div>
              
              <div className="w-full">
                <POSLeftPanel />
              </div>
            </div>
          ) : (
            
            /* STEP 3: Browse Food Menu (Full Screen Width) */
            <div className="flex flex-col gap-3 w-full animate-fadeIn">
              
              {/* Back selector helper banner */}
              <div className="flex justify-between items-center bg-primary/10 border border-primary/15 p-2.5 px-4 rounded-xl shadow-sm">
                <div className="flex items-center gap-2 text-xs font-extrabold text-textColor">
                  <span>🪑 Bound Table:</span>
                  <span className="text-primary font-black px-2.5 py-0.5 bg-white border border-primary/15 rounded-lg text-xs leading-none">
                    {tableName}
                  </span>
                </div>
                <button
                  onClick={handleResetTable}
                  className="text-[10px] font-black text-primary hover:text-primary-dark transition-colors flex items-center gap-1 uppercase"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Change Table</span>
                </button>
              </div>

              <div className="w-full">
                <POSCenterPanel />
              </div>
            </div>
          )}

          {/* Sticky Full-width Bottom Action Bar (Mobile only drawer hook) */}
          {cartItems.length > 0 && !isCartOpen && (
            <div 
              onClick={() => setIsCartOpen(true)}
              className="fixed bottom-0 left-0 right-0 z-40 bg-primary text-white h-14 flex items-center justify-between px-6 shadow-premium select-none cursor-pointer border-t border-white/10 hover:bg-primary-dark transition-colors animate-fadeIn"
            >
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-white" />
                <span className="text-xs font-black">
                  🛒 {totalItemsCount} {totalItemsCount === 1 ? 'Item' : 'Items'} • ₹{Math.round(total)}
                </span>
              </div>
              <span className="text-xs font-black uppercase tracking-wider flex items-center gap-1">
                <span>View Order</span>
                <span>→</span>
              </span>
            </div>
          )}

          {/* MOBILE SHEET OVERLAY (Slide-up Bottom Sheet Drawer) */}
          {isCartOpen && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex flex-col justify-end animate-fadeIn">
              <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />
              
              <div className="bg-white rounded-t-3xl max-h-[85vh] flex flex-col overflow-hidden animate-slideUp relative z-10">
                <div className="flex justify-between items-center p-4 border-b border-primary/5 bg-[#FFF8F2]/10 shrink-0">
                  <div>
                    <span className="text-xs font-extrabold text-textColor uppercase tracking-wider">
                      Review Cart Items
                    </span>
                    <p className="text-[9px] text-textColor-light font-bold mt-0.5">Bound Seating: {tableName}</p>
                  </div>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="text-textColor-light hover:text-primary outline-none text-xs font-bold flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-primary/10"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Back to Menu</span>
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto">
                  <POSRightPanel />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* B. TABLET PORTRAIT VIEW LAYOUT: Dual Slide-out Drawers   */}
      {/* ======================================================== */}
      {isTablet && (
        <div className="flex flex-col gap-3 w-full animate-fadeIn">
          {/* Top controller bar for drawers triggers */}
          <div className="flex justify-between items-center bg-white border border-primary/10 rounded-xl p-3 shadow-sm select-none">
            <button
              onClick={() => setIsLeftDrawerOpen(true)}
              className="px-4 py-2 bg-[#FFF8F2]/60 hover:bg-primary/5 text-textColor border border-primary/10 rounded-xl text-xs font-extrabold uppercase flex items-center gap-1.5 transition-colors outline-none"
            >
              <span>🪑 Floor Seating:</span>
              <span className="text-primary font-black">{tableName}</span>
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-extrabold uppercase flex items-center gap-1.5 transition-colors shadow-premium outline-none"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart ({totalItemsCount} items) • ₹{Math.round(total)}</span>
            </button>
          </div>

          {/* Main Content Area: Food Grid */}
          <div className="w-full">
            <POSCenterPanel />
          </div>

          {/* Tablet Left Drawer (Seating Plan) */}
          {isLeftDrawerOpen && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-start animate-fadeIn">
              <div className="absolute inset-0" onClick={() => setIsLeftDrawerOpen(false)} />
              
              <div className="relative w-full max-w-sm h-full bg-white shadow-2xl flex flex-col animate-slideInLeft z-10">
                <div className="flex justify-between items-center p-4 border-b border-primary/5 bg-[#FFF8F2]/10 shrink-0">
                  <span className="text-xs font-extrabold text-textColor uppercase tracking-wider">
                    Table Seating Layout
                  </span>
                  <button 
                    onClick={() => setIsLeftDrawerOpen(false)}
                    className="text-textColor-light hover:text-primary outline-none text-xs font-bold flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-primary/10"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Back to Menu</span>
                  </button>
                </div>
                <div className="flex-1 overflow-hidden">
                  <POSLeftPanel />
                </div>
              </div>
            </div>
          )}

          {/* Tablet Right Drawer (Cart Summary) */}
          {isCartOpen && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-end animate-fadeIn">
              <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />
              
              <div className="relative w-full max-w-sm h-full bg-white shadow-2xl flex flex-col animate-slideInRight z-10">
                <div className="flex justify-between items-center p-4 border-b border-primary/5 bg-[#FFF8F2]/10 shrink-0">
                  <div>
                    <span className="text-xs font-extrabold text-textColor uppercase tracking-wider">
                      Review Cart Items
                    </span>
                    <p className="text-[9px] text-textColor-light font-bold mt-0.5">Seated: {tableName}</p>
                  </div>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="text-textColor-light hover:text-primary outline-none text-xs font-bold flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-primary/10"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Back to Menu</span>
                  </button>
                </div>
                <div className="flex-1 overflow-hidden">
                  <POSRightPanel />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* B. DESKTOP VIEW LAYOUT (1200px+): Full Pinned 3-Columns  */}
      {/* ======================================================== */}
      {isDesktop && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0 overflow-hidden animate-fadeIn">
          {/* Left Column: Alerts, Tables Scroll, and Menu Grid */}
          <div className="lg:col-span-8 space-y-6 h-full overflow-hidden flex flex-col">
            
            {/* 1. PICKUP READY Green Alert Bar */}
            {readyTickets.length > 0 && (
              <div className="p-2.5 sm:p-3 rounded-2xl bg-emerald-600 text-white shadow-xl border border-emerald-400 flex items-center justify-between gap-2 animate-pulse shrink-0">
                <div className="flex items-center gap-2.5 min-w-0 cursor-pointer flex-1">
                  <div className="h-8 w-8 rounded-xl bg-white text-emerald-600 font-black flex items-center justify-center shrink-0 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell w-4 h-4 text-emerald-600 animate-bounce"><path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path></svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-black text-xs text-white">PICKUP READY ({readyTickets.length}):</span>
                      <div className="flex items-center gap-1 overflow-hidden">
                        {Array.from(new Set(readyTickets.map((t) => t.tableName))).map((tbl) => (
                          <span key={tbl} className="px-2 py-0.5 rounded-md text-[10px] font-black bg-amber-400 text-slate-900 font-mono shrink-0">
                            {tbl.toLowerCase().includes('table') ? tbl : `Table ${tbl}`}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => toast.info('KOT detail preview opened')}
                    className="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-extrabold text-xs flex items-center gap-1"
                  >
                    <span>View ({readyTickets.length})</span>
                  </button>
                  <button
                    onClick={handlePickupAll}
                    className="px-3 py-1.5 rounded-xl bg-white text-emerald-800 font-black text-xs shadow-md transition-all active:scale-95 flex items-center gap-1"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-3.5 h-3.5 text-emerald-600"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                    <span>Pickup All</span>
                  </button>
                </div>
              </div>
            )}

            {/* 2. Horizontal Scrollable Tables Bar: Order Line */}
            <div className="space-y-3 shrink-0">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Order Line ({activeFloorTables.length} Tables)</h3>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handleTestAlert}
                    className="px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/40 text-[10px] font-extrabold flex items-center gap-1 hover:bg-emerald-100 transition-all"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell w-3 h-3 text-emerald-500"><path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path></svg>
                    <span>+ Test Alert</span>
                  </button>
                  <button
                    onClick={handleScrollLeft}
                    className="p-1.5 rounded-xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-hover shadow-sm transition-all active:scale-95"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left w-4 h-4"><path d="m15 18-6-6 6-6"></path></svg>
                  </button>
                  <button
                    onClick={handleScrollRight}
                    className="p-1.5 rounded-xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-hover shadow-sm transition-all active:scale-95"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right w-4 h-4"><path d="m9 18 6-6-6-6"></path></svg>
                  </button>
                </div>
              </div>

              <div
                ref={scrollRef}
                className="flex items-center gap-3 overflow-x-auto pb-2 scroll-smooth custom-scrollbar"
              >
                {activeFloorTables.map((table) => {
                  const isSelected = selectedTableId === table.id;
                  
                  // Read current table items from local table carts session
                  const storedCarts = JSON.parse(localStorage.getItem('dineflow_table_carts') || '{}');
                  const tableCart = storedCarts[table.id] || [];
                  const itemCount = tableCart.reduce((sum: number, item: any) => sum + item.quantity, 0);
                  
                  // Compute status badge
                  let badgeLabel = 'Available';
                  let badgeStyle = 'bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300';
                  
                  if (isSelected && cartItems.length > 0) {
                    const hasNew = cartItems.some((it) => !it.isKOTPlaced);
                    badgeLabel = hasNew ? 'New Items' : 'In Progress';
                    badgeStyle = hasNew ? 'text-white bg-blue-500' : 'text-white bg-amber-500';
                  } else if (table.status === 'occupied') {
                    const hasNew = tableCart.some((it: any) => !it.isKOTPlaced);
                    badgeLabel = hasNew ? 'New Items' : 'In Progress';
                    badgeStyle = hasNew ? 'text-white bg-blue-500' : 'text-white bg-amber-500';
                  } else if (table.status === 'reserved') {
                    badgeLabel = 'Reserved';
                    badgeStyle = 'bg-amber-100 text-amber-700 border border-amber-200/50';
                  }

                  const tableNameText = table.number.toLowerCase().includes('table') ? table.number : `Table ${table.number}`;

                  return (
                    <button
                      key={table.id}
                      onClick={() => handleTableClick(table.id)}
                      className={`p-3.5 rounded-2xl border text-left shrink-0 w-44 transition-all space-y-2 shadow-sm ${
                        isSelected
                          ? 'border-red-500 ring-2 ring-red-500/20 bg-white dark:bg-dark-card'
                          : 'bg-white dark:bg-dark-card border-slate-200 dark:border-dark-border/80 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-xs text-slate-900 dark:text-white">
                          {tableNameText}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          Item: {isSelected ? totalItemsCount : itemCount}x
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                          ({table.capacity} People)
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${badgeStyle}`}>
                          {badgeLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Menu Grid */}
            <div className="flex-1 overflow-hidden flex flex-col">
              <POSCenterPanel />
            </div>
          </div>

          {/* Right Column: Checkout Sidebar Panel */}
          <div className="lg:col-span-4 h-full overflow-hidden">
            <POSRightPanel />
          </div>
        </div>
      )}
    </PageContainer>
  );
};
export default POSPage;
