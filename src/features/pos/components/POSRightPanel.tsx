import React, { useState, useEffect } from 'react';
import { useCartStore, getModifiersKey } from '../store/cartStore';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';
import { ModifierDialog } from './ModifierDialog';
import { KOTPreviewDialog } from './KOTPreviewDialog';
import { InvoicePreviewDialog } from './InvoicePreviewDialog';
import { PaymentDialog } from './PaymentDialog';
import { CartItem, Modifier, POSOrder } from '../types/pos';
import { Button } from '../../../components/ui/button';
import { toast } from 'sonner';
import { useInventoryStore } from '../../inventory/store/inventoryStore';
import { 
  Trash2, 
  Plus, 
  Minus, 
  MapPin, 
  Clock, 
  Coins, 
  ChevronRight, 
  Pause, 
  UtensilsCrossed 
} from 'lucide-react';

const REGULAR_CUSTOMERS = [
  { name: 'Suresh Kumar', phone: '9443012345' },
  { name: 'Anitha Raj', phone: '9894054321' },
  { name: 'Rajesh Kuppusamy', phone: '9600198765' },
  { name: 'Vignesh S.', phone: '9789245612' },
];

export const POSRightPanel: React.FC = () => {
  // Cart Zustand state
  const cartItems = useCartStore((state) => state.cartItems);
  const orderType = useCartStore((state) => state.orderType);
  const setOrderType = useCartStore((state) => state.setOrderType);
  const selectedTableId = useCartStore((state) => state.selectedTableId);
  const setSelectedTableId = useCartStore((state) => state.setSelectedTableId);
  const customerInfo = useCartStore((state) => state.customerInfo);
  const setCustomerInfo = useCartStore((state) => state.setCustomerInfo);

  // Cart Zustand actions
  const updateQty = useCartStore((state) => state.updateQty);
  const updateItemModifiers = useCartStore((state) => state.updateItemModifiers);
  const removeItem = useCartStore((state) => state.removeItem);
  const holdCart = useCartStore((state) => state.holdCart);
  const placeKOT = useCartStore((state) => state.placeKOT);
  const completePayment = useCartStore((state) => state.completePayment);

  // Restaurant Tax Settings & Tables list
  const taxConfig = useRestaurantStore((state) => state.taxConfig);
  const tablesMap = useRestaurantStore((state) => state.tables);

  const flatTablesList = Object.values(tablesMap).flat();

  // Modal Open states
  const [modifyingItem, setModifyingItem] = useState<CartItem | null>(null);
  const [activeKOTOrder, setActiveKOTOrder] = useState<POSOrder | null>(null);
  const [activeInvoiceOrder, setActiveInvoiceOrder] = useState<POSOrder | null>(null);
  const [activePaymentOrder, setActivePaymentOrder] = useState<POSOrder | null>(null);
  
  // Settings modifier percentage
  const [discountPercent, setDiscountPercent] = useState(0);

  // Keyboard Event Handlers for Shortcuts (F2, F3, F4, Ctrl+Enter)
  useEffect(() => {
    const handleShortcuts = (e: KeyboardEvent) => {
      // Avoid firing if they are typing inside inputs
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      if (e.key === 'F3') {
        e.preventDefault();
        holdCart();
      } else if (e.key === 'F4') {
        e.preventDefault();
        handleKOTClick();
      } else if (e.key === 'Enter' && e.ctrlKey) {
        e.preventDefault();
        handleBillClick();
      }
    };
    window.addEventListener('keydown', handleShortcuts);
    return () => window.removeEventListener('keydown', handleShortcuts);
  }, [cartItems, selectedTableId, orderType, customerInfo]);

  // Places KOT
  const handleKOTClick = () => {
    if (orderType === 'dine-in' && !selectedTableId) {
      toast.error('Please select a Table first');
      return;
    }
    const orderData = placeKOT();
    if (orderData) {
      setActiveKOTOrder(orderData);
    }
  };

  const handleConfirmKOT = () => {
    setActiveKOTOrder(null);
    toast.success('Kitchen order sent and thermal slip dispatched!');
  };

  // Generates Bill Preview
  const handleBillClick = (force = false) => {
    if (cartItems.length === 0) {
      toast.error('Cart is empty');
      return;
    }
    if (orderType === 'dine-in' && !selectedTableId) {
      toast.error('Please select a Table first');
      return;
    }

    // KOT validation: warn if Dine-In has unplaced items
    if (orderType === 'dine-in' && !force) {
      const hasUnplaced = cartItems.some((it) => !it.isKOTPlaced);
      if (hasUnplaced) {
        toast.warning('Wait! You have items in the cart that haven\'t been sent to the kitchen (KOT not placed).', {
          action: {
            label: 'Bill Anyway',
            onClick: () => handleBillClick(true),
          },
          duration: 6000,
        });
        return;
      }
    }

    // Prepare billing calculations for preview
    const subtotal = cartItems.reduce(
      (sum, item) =>
        sum + (item.price + item.selectedModifiers.reduce((s, m) => s + m.price, 0)) * item.quantity,
      0
    );

    const discountVal = subtotal * (discountPercent / 100);
    const billable = subtotal - discountVal;
    const cgst = billable * (taxConfig.cgst / 100);
    const sgst = billable * (taxConfig.sgst / 100);
    const serviceCharge = taxConfig.enableServiceCharge ? billable * (taxConfig.serviceChargePercent / 100) : 0;
    const total = billable + cgst + sgst + serviceCharge;

    const orderData: POSOrder = {
      id: `INV-${Math.floor(Math.random() * 90000) + 10000}`,
      type: orderType,
      tableId: selectedTableId,
      items: cartItems,
      subtotal,
      cgst,
      sgst,
      serviceCharge,
      discount: discountVal,
      total,
      status: 'billed',
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      customerInfo,
    };

    setActiveInvoiceOrder(orderData);
  };

  const handleConfirmBill = () => {
    // Progresses from Bill Preview to Checkout Payment Gateways
    if (activeInvoiceOrder) {
      setActivePaymentOrder(activeInvoiceOrder);
      setActiveInvoiceOrder(null);
    }
  };

  const handlePaymentSuccess = (paymentMethod: string) => {
    // Settle sale (inventory deduction happens canonically inside completePayment)
    completePayment(paymentMethod, discountPercent);
    setDiscountPercent(0);
    setActivePaymentOrder(null);
  };

  // Calculate cart prices dynamically for side visual display
  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum + (item.price + item.selectedModifiers.reduce((s, m) => s + m.price, 0)) * item.quantity,
    0
  );
  
  const discountVal = subtotal * (discountPercent / 100);
  const billableAmount = subtotal - discountVal;
  const cgst = billableAmount * (taxConfig.cgst / 100);
  const sgst = billableAmount * (taxConfig.sgst / 100);
  const serviceCharge = taxConfig.enableServiceCharge ? billableAmount * (taxConfig.serviceChargePercent / 100) : 0;
  const total = billableAmount + cgst + sgst + serviceCharge;

  const activeTable = selectedTableId ? flatTablesList.find((t) => t.id === selectedTableId) : null;
  const tableName = activeTable ? (activeTable.number.toLowerCase().includes('table') ? activeTable.number : `Table ${activeTable.number}`) : 'Counter';
  const tableCapacity = activeTable ? activeTable.capacity : 0;
  const orderNumberText = activeTable ? `Order #T-${activeTable.number}` : 'Order #F0001';

  return (
    <div className="p-5 rounded-3xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border space-y-4 shadow-sm sticky top-20 flex flex-col justify-between h-full select-none overflow-hidden">
      <div className="space-y-4 flex flex-col flex-1 min-h-0">
        {/* 1. TOP SECTION: Table Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-dark-border pb-3 shrink-0">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{tableName} Order Cart</h3>
            <p className="text-xs text-slate-400 font-mono">({tableCapacity} People Seated)</p>
          </div>
          <span className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300 text-[10px] font-mono font-bold shrink-0">{orderNumberText}</span>
        </div>

        {/* 2. MIDDLE SECTION: Scrollable Cart Items List */}
        <div className="space-y-3 flex-1 min-h-0 overflow-hidden flex flex-col">
          <h4 className="text-xs font-extrabold text-slate-900 dark:text-white shrink-0">Cart Items ({cartItems.length})</h4>
          
          <div className="space-y-2.5 overflow-y-auto custom-scrollbar pr-1 flex-1">
            {cartItems.map((item) => {
              const modifierKey = getModifiersKey(item.selectedModifiers, item.notes);
              const modifierTotal = item.selectedModifiers.reduce((sum, m) => sum + m.price, 0);
              const singlePrice = item.price + modifierTotal;
              const itemTotal = singlePrice * item.quantity;

              return (
                <div key={`${item.id}-${modifierKey}`} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50 dark:border-dark-border/50">
                  <div className="flex items-center gap-2 truncate">
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{item.quantity}x</span>
                    <span 
                      className="font-semibold text-slate-800 dark:text-slate-200 truncate cursor-pointer hover:text-red-500" 
                      onClick={() => setModifyingItem(item)}
                      title="Customize add-ons"
                    >
                      {item.name}
                    </span>
                    {!item.isKOTPlaced && (
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 shrink-0">NEW</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-mono font-bold text-slate-900 dark:text-white">₹{itemTotal}</span>
                    <button 
                      onClick={() => removeItem(item.id, modifierKey)} 
                      className="text-slate-400 hover:text-red-500 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}

            {cartItems.length === 0 && (
              <div className="py-14 text-center flex flex-col items-center justify-center gap-3">
                <UtensilsCrossed className="w-8 h-8 text-slate-400" />
                <p className="text-[10px] text-slate-500 font-bold leading-relaxed max-w-[130px]">
                  Cart is empty. Select menu items to build bill.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4 shrink-0 pt-2 bg-white dark:bg-dark-card border-t border-slate-100 dark:border-dark-border">
        {/* 3. CALCULATIONS SECTION: Subtotal, CGST+SGST, Total */}
        <div className="space-y-2 text-xs font-mono">
          <div className="flex justify-between text-slate-500">
            <span>Subtotal</span>
            <span className="font-bold text-slate-800 dark:text-slate-200">₹{subtotal}</span>
          </div>
          {discountPercent > 0 && (
            <div className="flex justify-between text-red-500">
              <span>Discount ({discountPercent}%)</span>
              <span className="font-bold">-₹{discountVal.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-slate-500">
            <span>Tax (5% GST)</span>
            <span className="font-bold text-slate-800 dark:text-slate-200">₹{Math.round(cgst + sgst)}</span>
          </div>
          {serviceCharge > 0 && (
            <div className="flex justify-between text-slate-500">
              <span>Service Charge</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">₹{Math.round(serviceCharge)}</span>
            </div>
          )}
          <div className="pt-2 border-t border-slate-100 dark:border-dark-border flex justify-between text-sm font-extrabold text-slate-900 dark:text-white">
            <span>Total Payable</span>
            <span className="font-mono text-slate-900 dark:text-white text-base">₹{Math.round(total)}</span>
          </div>
        </div>

        {/* 4. ACTIONS SECTION: Kitchen & Payment Buttons */}
        <div className="space-y-2.5">
          <button
            onClick={handleKOTClick}
            disabled={cartItems.length === 0}
            className="w-full py-3.5 rounded-2xl font-extrabold text-xs shadow-lg flex items-center justify-center gap-2 transition-all min-h-[48px] active:scale-95 bg-amber-500 hover:bg-amber-400 text-white shadow-amber-500/25 disabled:opacity-50 disabled:cursor-not-allowed animate-pulse"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send w-4 h-4"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path><path d="m21.854 2.147-10.94 10.939"></path></svg>
            SEND NEW ITEMS TO KITCHEN ({cartItems.filter(it => !it.isKOTPlaced).reduce((s, c) => s + c.quantity, 0)})
          </button>
          
          <button
            onClick={() => handleBillClick(false)}
            disabled={cartItems.length === 0}
            className="w-full py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs shadow-lg shadow-red-600/25 flex items-center justify-center gap-2 transition-all min-h-[48px] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-qr-code w-4 h-4"><rect width="5" height="5" x="3" y="3" rx="1"></rect><rect width="5" height="5" x="16" y="3" rx="1"></rect><rect width="5" height="5" x="3" y="16" rx="1"></rect><path d="M21 16h-3a2 2 0 0 0-2 2v3"></path><path d="M21 21v.01"></path><path d="M12 7v3a2 2 0 0 1-2 2H7"></path><path d="M3 12h.01"></path><path d="M12 3h.01"></path><path d="M12 16v.01"></path><path d="M16 12h1"></path><path d="M21 12v.01"></path><path d="M12 21v-1"></path></svg>
            Show Table Payment QR (₹{Math.round(total)})
          </button>
        </div>
      </div>

      {/* Modifiers Modal */}
      {modifyingItem && (
        <ModifierDialog
          item={modifyingItem}
          onClose={() => setModifyingItem(null)}
          onUpdate={(mods, nts) => {
            const originalKey = getModifiersKey(modifyingItem.selectedModifiers, modifyingItem.notes);
            updateItemModifiers(modifyingItem.id, originalKey, mods, nts);
            toast.success('Item customization updated');
          }}
        />
      )}

      {/* KOT Preview Modal */}
      {activeKOTOrder && (
        <KOTPreviewDialog
          order={activeKOTOrder}
          onClose={() => setActiveKOTOrder(null)}
          onConfirm={handleConfirmKOT}
        />
      )}

      {/* Invoice Preview Modal */}
      {activeInvoiceOrder && (
        <InvoicePreviewDialog
          order={activeInvoiceOrder}
          discountPercent={discountPercent}
          setDiscountPercent={setDiscountPercent}
          onClose={() => setActiveInvoiceOrder(null)}
          onConfirm={handleConfirmBill}
        />
      )}

      {/* Payment Screen Modal */}
      {activePaymentOrder && (
        <PaymentDialog
          order={activePaymentOrder}
          discountPercent={discountPercent}
          onClose={() => setActivePaymentOrder(null)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
};
