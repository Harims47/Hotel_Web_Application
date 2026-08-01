import React, { useState, useEffect } from 'react';
import { PageContainer } from '../../../components/layout/PageContainer';
import { POSLeftPanel } from '../components/POSLeftPanel';
import { POSCenterPanel } from '../components/POSCenterPanel';
import { POSRightPanel } from '../components/POSRightPanel';
import { useCartStore } from '../store/cartStore';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { Monitor, ShoppingBag, X, ArrowLeft } from 'lucide-react';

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

  return (
    <PageContainer className={`max-w-full relative ${isMobile || isTablet ? 'pb-20' : 'pb-0'}`}>
      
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
                  className="h-9 px-3 rounded-lg border border-primary/10 bg-brandBg/60 text-xs font-extrabold text-textColor focus:outline-none"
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
                <div className="flex justify-between items-center p-4 border-b border-primary/5 bg-brandBg/10 shrink-0">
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
              className="px-4 py-2 bg-brandBg/60 hover:bg-primary/5 text-textColor border border-primary/10 rounded-xl text-xs font-extrabold uppercase flex items-center gap-1.5 transition-colors outline-none"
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
                <div className="flex justify-between items-center p-4 border-b border-primary/5 bg-brandBg/10 shrink-0">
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
                <div className="flex justify-between items-center p-4 border-b border-primary/5 bg-brandBg/10 shrink-0">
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
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 items-stretch animate-fadeIn">
          {/* Left Column: Tables Map & Parked holds list */}
          <div className="lg:col-span-1 md:col-span-1">
            <POSLeftPanel />
          </div>

          {/* Center Column: Menu Grid */}
          <div className="lg:col-span-2 md:col-span-1">
            <POSCenterPanel />
          </div>

          {/* Right Column: Checkout Sidebar Panel */}
          <div className="lg:col-span-1 md:col-span-1">
            <POSRightPanel />
          </div>
        </div>
      )}
    </PageContainer>
  );
};
export default POSPage;
