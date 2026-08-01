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
    // Settle sale, deduct raw ingredients
    cartItems.forEach((item) => {
      useInventoryStore.getState().deductIngredientsForOrder(item.name, item.quantity);
    });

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

  return (
    <div className="bg-white rounded-2xl border border-primary/10 shadow-premium flex flex-col h-[calc(100vh-10rem)] select-none justify-between overflow-hidden">
      
      {/* 1. TOP SECTION: Unified Compact Order Header (Customer, Type, Table) */}
      <div className="flex flex-col gap-2 p-2 border-b border-primary/5 select-none shrink-0 bg-white shadow-sm">
        
        {/* Row 1: The ultra-compact selector line: 👤 Customer ▼ | 🍽 Order Type ▼ | 🪑 Table ▼ */}
        <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-extrabold text-textColor-muted">
          
          {/* Customer select chip */}
          <div className="relative flex items-center">
            <select
              value={customerInfo.type}
              onChange={(e) => {
                const type = e.target.value as 'walk-in' | 'existing' | 'new';
                if (type === 'walk-in') {
                  setCustomerInfo({ type, name: 'Walk-In Guest', phone: '' });
                } else if (type === 'existing') {
                  setCustomerInfo({ type, name: REGULAR_CUSTOMERS[0].name, phone: REGULAR_CUSTOMERS[0].phone });
                } else {
                  setCustomerInfo({ type, name: '', phone: '' });
                }
              }}
              className="h-7 px-1.5 rounded-lg bg-brandBg/60 border border-primary/10 text-textColor font-extrabold focus:outline-none cursor-pointer hover:text-primary transition-colors leading-none"
            >
              <option value="walk-in">👤 Walk-in ▼</option>
              <option value="existing">👤 Regular ▼</option>
              <option value="new">👤 New ▼</option>
            </select>
          </div>

          <span className="text-primary/20 font-light select-none">|</span>

          {/* Order Type select chip */}
          <div className="relative flex items-center">
            <select
              value={orderType}
              onChange={(e) => {
                const type = e.target.value as any;
                setOrderType(type);
                if (type !== 'dine-in') setSelectedTableId(null);
              }}
              className="h-7 px-1.5 rounded-lg bg-brandBg/60 border border-primary/10 text-textColor font-extrabold focus:outline-none cursor-pointer hover:text-primary transition-colors leading-none"
            >
              <option value="dine-in">🍽 Dine-In ▼</option>
              <option value="takeaway">🥡 Takeaway ▼</option>
              <option value="delivery">🛵 Delivery ▼</option>
            </select>
          </div>

          {orderType === 'dine-in' && (
            <>
              <span className="text-primary/20 font-light select-none">|</span>
              {/* Table select chip */}
              <div className="relative flex items-center">
                <select
                  value={selectedTableId || ''}
                  onChange={(e) => setSelectedTableId(e.target.value || null)}
                  className="h-7 px-1.5 rounded-lg bg-brandBg/60 border border-primary/10 text-textColor font-extrabold focus:outline-none cursor-pointer hover:text-primary transition-colors leading-none"
                >
                  <option value="">🪑 Select Table ▼</option>
                  {flatTablesList.map((t) => (
                    <option key={t.id} value={t.id}>
                      🪑 {t.number} ({t.status === 'occupied' ? 'Occupied' : 'Free'})
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}
        </div>

        {/* Row 2: Compact Secondary Details (inputs for Regular phone, New name, Pickup, Delivery) */}
        {(customerInfo.type !== 'walk-in' || orderType !== 'dine-in') && (
          <div className="flex flex-col gap-1.5 p-1.5 bg-brandBg/10 border border-primary/5 rounded-lg mt-0.5 animate-fadeIn">
            {/* Customer Inputs */}
            {customerInfo.type === 'existing' && (
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-bold text-textColor-muted">Select Phone:</span>
                <select
                  value={customerInfo.phone}
                  onChange={(e) => {
                    const found = REGULAR_CUSTOMERS.find((c) => c.phone === e.target.value);
                    if (found) setCustomerInfo({ name: found.name, phone: found.phone });
                  }}
                  className="h-6.5 flex-1 px-1.5 rounded border border-primary/10 bg-white text-[9px] font-bold text-textColor focus:outline-none"
                >
                  {REGULAR_CUSTOMERS.map((c) => (
                    <option key={c.phone} value={c.phone}>
                      {c.name} ({c.phone})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {customerInfo.type === 'new' && (
              <div className="grid grid-cols-2 gap-1.5">
                <input
                  type="text"
                  placeholder="Guest Name"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ name: e.target.value })}
                  className="h-6.5 px-1.5 text-[9px] font-bold rounded border border-primary/10 bg-white focus:outline-none focus:border-primary/30"
                />
                <input
                  type="text"
                  placeholder="Mobile Phone"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ phone: e.target.value })}
                  className="h-6.5 px-1.5 text-[9px] font-bold rounded border border-primary/10 bg-white focus:outline-none focus:border-primary/30"
                />
              </div>
            )}

            {/* Takeaway Pickup */}
            {orderType === 'takeaway' && (
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-[9px] font-bold text-textColor-muted">Pickup Time:</span>
                <input
                  type="text"
                  placeholder="e.g. 07:30 PM"
                  value={customerInfo.pickupTime || ''}
                  onChange={(e) => setCustomerInfo({ pickupTime: e.target.value })}
                  className="h-6.5 w-32 px-1.5 text-[9px] font-bold rounded border border-primary/10 bg-white text-textColor focus:outline-none text-right"
                />
              </div>
            )}

            {/* Delivery Details */}
            {orderType === 'delivery' && (
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-[9px] font-bold text-textColor-muted">Courier:</span>
                  <select
                    value={customerInfo.deliveryPartner || 'Swiggy'}
                    onChange={(e) => setCustomerInfo({ deliveryPartner: e.target.value })}
                    className="h-6.5 w-28 px-1 rounded border border-primary/10 bg-white text-[9px] font-bold text-textColor focus:outline-none"
                  >
                    <option value="Swiggy">Swiggy Partner</option>
                    <option value="Zomato">Zomato Delivery</option>
                    <option value="Self Delivery">Self Courier</option>
                  </select>
                </div>
                <input
                  type="text"
                  placeholder="Delivery Street Address"
                  value={customerInfo.address || ''}
                  onChange={(e) => setCustomerInfo({ address: e.target.value })}
                  className="w-full h-6.5 px-1.5 text-[9px] font-semibold rounded border border-primary/10 bg-white text-textColor focus:outline-none"
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* 2. MIDDLE SECTION: Order Items list (Independently scrollable - maximum height priority) */}
      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2 scrollbar-thin bg-brandBg/5">
        <span className="text-[9px] font-extrabold uppercase tracking-wider text-textColor-muted px-0.5">
          Order Items ({cartItems.reduce((s, it) => s + it.quantity, 0)})
        </span>
        
        <div className="space-y-2">
          {cartItems.map((item) => {
            const modifierKey = getModifiersKey(item.selectedModifiers, item.notes);
            const modifierTotal = item.selectedModifiers.reduce((sum, m) => sum + m.price, 0);
            const singleTotal = item.price + modifierTotal;

            return (
              <div
                key={`${item.id}-${modifierKey}`}
                className="flex flex-col gap-1.5 p-3 rounded-xl border border-primary/5 bg-white hover:border-primary/15 transition-all select-none shadow-sm"
              >
                <div className="flex justify-between items-start gap-2">
                  <div
                    className="min-w-0 cursor-pointer"
                    onClick={() => setModifyingItem(item)}
                    title="Click to modify add-ons"
                  >
                    <p className="text-xs font-bold text-textColor leading-tight hover:text-primary transition-colors truncate">
                      {item.name}
                    </p>
                    <p className="text-[10px] text-textColor-muted mt-0.5 font-bold">
                      ₹{singleTotal}
                    </p>
                  </div>

                  <button
                    onClick={() => removeItem(item.id, modifierKey)}
                    className="p-1 text-textColor-light hover:text-danger rounded transition-colors shrink-0 outline-none"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Modifiers List badge */}
                {item.selectedModifiers.length > 0 && (
                  <span className="text-[8px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded italic w-max max-w-full truncate leading-none">
                    {item.selectedModifiers.map(m => m.name).join(', ')}
                  </span>
                )}
                {item.notes && (
                  <span className="text-[8.5px] font-bold text-danger italic leading-none truncate">
                    * {item.notes}
                  </span>
                )}

                {/* Quantity adjusts */}
                <div className="flex items-center justify-between border-t border-primary/5 pt-2.5 mt-1 select-none">
                  <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                    item.isKOTPlaced 
                      ? 'bg-success/10 text-success border border-success/15' 
                      : 'bg-primary/10 text-primary border border-primary/15'
                  }`}>
                    {item.isKOTPlaced ? 'KOT Sent' : 'New Item'}
                  </span>

                  <div className="flex items-center border border-primary/10 rounded-lg p-1 bg-white gap-3">
                    <button
                      onClick={() => updateQty(item.id, modifierKey, item.quantity - 1)}
                      className="p-1.5 hover:bg-primary/5 text-textColor-muted hover:text-primary rounded outline-none"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-extrabold text-textColor px-3 min-w-[24px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, modifierKey, item.quantity + 1)}
                      className="p-1.5 hover:bg-primary/5 text-textColor-muted hover:text-primary rounded outline-none"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {cartItems.length === 0 && (
            <div className="py-14 text-center flex flex-col items-center justify-center gap-3">
              <UtensilsCrossed className="w-8 h-8 text-textColor-light/40" />
              <p className="text-[10px] text-textColor-muted font-bold leading-relaxed max-w-[130px]">
                Cart is empty. Select menu items to build bill.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 3. BOTTOM SECTION: Bill summary and action triggers (Sticky at bottom) */}
      <div className="p-3 border-t border-primary/10 bg-brandBg/10 flex flex-col gap-2.5 shrink-0 shadow-premium">
        {/* Dynamic Totals */}
        <div className="space-y-1 text-xs font-bold text-textColor-muted">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="text-textColor font-extrabold">₹{subtotal}</span>
          </div>
          {discountPercent > 0 && (
            <div className="flex justify-between text-danger">
              <span>Discount ({discountPercent}%)</span>
              <span>-₹{discountVal.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>GST (5%)</span>
            <span className="text-textColor font-semibold">₹{(cgst + sgst).toFixed(2)}</span>
          </div>
          {serviceCharge > 0 && (
            <div className="flex justify-between">
              <span>Service Charge ({taxConfig.serviceChargePercent}%)</span>
              <span className="text-textColor font-semibold">₹{serviceCharge.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm font-extrabold text-textColor border-t border-primary/5 pt-1.5">
            <span>Grand Total</span>
            <span className="text-primary font-extrabold">₹{total.toFixed(2)}</span>
          </div>
        </div>

        {/* Action Triggers Row */}
        <div className="grid grid-cols-2 gap-1.5 mt-0.5">
          <Button
            variant="outline"
            size="sm"
            onClick={holdCart}
            disabled={cartItems.length === 0}
            className="rounded-xl h-9.5 text-[10px] font-extrabold"
            leftIcon={<Pause className="w-3.5 h-3.5" />}
          >
            Hold (F3)
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleKOTClick}
            disabled={cartItems.length === 0}
            className="rounded-xl h-9.5 text-[10px] font-extrabold text-primary border-primary/20 bg-primary-50/20"
            leftIcon={<UtensilsCrossed className="w-3.5 h-3.5" />}
          >
            KOT (F4)
          </Button>
          <button
            onClick={() => handleBillClick(false)}
            disabled={cartItems.length === 0}
            className="col-span-2 w-full h-12 bg-primary text-white text-xs font-extrabold rounded-xl hover:bg-primary-dark shadow-premium hover:shadow-lg flex items-center justify-center gap-1.5 transition-all duration-200 hover:scale-[1.01] hover:ring-2 hover:ring-primary/20 hover:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed select-none"
          >
            <Coins className="w-4.5 h-4.5" />
            <span>Generate Bill (Ctrl+Enter)</span>
            <ChevronRight className="w-4 h-4 ml-1" />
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
