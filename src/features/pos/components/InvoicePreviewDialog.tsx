import React from 'react';
import { POSOrder } from '../types/pos';
import { Button } from '../../../components/ui/button';
import { X, Receipt, Printer } from 'lucide-react';
import { useRestaurantStore } from '../../restaurant/store/restaurantStore';

interface InvoicePreviewDialogProps {
  order: POSOrder;
  discountPercent: number;
  setDiscountPercent: (discount: number) => void;
  onClose: () => void;
  onConfirm: () => void;
}

export const InvoicePreviewDialog: React.FC<InvoicePreviewDialogProps> = ({
  order,
  discountPercent,
  setDiscountPercent,
  onClose,
  onConfirm,
}) => {
  const profile = useRestaurantStore((state) => state.profile);
  const activeBranchCode = useRestaurantStore((state) => state.activeBranchCode);
  const branches = useRestaurantStore((state) => state.branches);

  const activeBranch = branches.find(b => b.code === activeBranchCode) || branches[0];

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn select-none">
      <div className="bg-white rounded-2xl border border-primary/10 shadow-premium w-full max-w-sm overflow-hidden animate-scaleIn flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-primary/5">
          <div className="flex items-center gap-2">
            <Receipt className="w-4 h-4 text-primary" />
            <span className="text-xs font-extrabold text-textColor uppercase tracking-wider">
              Customer Bill Invoice (Preview)
            </span>
          </div>
          <button onClick={onClose} className="text-textColor-light hover:text-primary outline-none">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mock Thermal Invoice Scroll */}
        <div className="p-6 bg-[#FFF8F2]/10 border-b border-primary/5 flex-1 max-h-[380px] overflow-y-auto font-mono text-textColor text-[11px] leading-relaxed">
          <div className="text-center border-b border-dashed border-primary/20 pb-4 mb-4">
            <h5 className="font-extrabold text-sm tracking-tight text-textColor select-none">
              {profile.name.toUpperCase()}
            </h5>
            <p className="text-[9px] text-textColor-muted font-bold mt-1">
              {activeBranch?.address || profile.address}
            </p>
            <p className="text-[9px] text-textColor-muted font-bold leading-none mt-1">
              GSTIN: {profile.gstNumber} • FSSAI: {profile.fssaiNumber}
            </p>
            <p className="text-[8px] text-textColor-light font-bold leading-none mt-1">
              {order.timestamp} • Date: 29 Jul 2026
            </p>
          </div>

          <div className="flex justify-between border-b border-dashed border-primary/20 pb-3 mb-3">
            <div>
              <span className="font-bold block uppercase">INV: {order.id}</span>
              <span className="text-[9px] text-textColor-muted">Guest: {order.customerInfo.name || 'Walk-In'}</span>
            </div>
            <div className="text-right">
              <span className="font-extrabold text-[10px] bg-primary/10 text-primary px-2.5 py-0.5 rounded block">
                {order.tableName || 'Takeaway'}
              </span>
            </div>
          </div>

          {/* Items */}
          <div className="space-y-3 pb-3 border-b border-dashed border-primary/20">
            {order.items.map((item, idx) => {
              const modifierTotal = item.selectedModifiers.reduce((sum, m) => sum + m.price, 0);
              const itemTotal = (item.price + modifierTotal) * item.quantity;
              
              return (
                <div key={idx} className="flex flex-col">
                  <div className="flex justify-between font-bold">
                    <span>{item.name} x{item.quantity}</span>
                    <span>₹{itemTotal}</span>
                  </div>
                  {item.selectedModifiers.length > 0 && (
                    <span className="text-[9px] text-textColor-muted italic mt-0.5 leading-none">
                      Mod: {item.selectedModifiers.map(m => m.name).join(', ')}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Subtotals & Taxes */}
          <div className="space-y-1.5 pt-3">
            <div className="flex justify-between text-textColor-muted">
              <span>Subtotal</span>
              <span>₹{order.subtotal}</span>
            </div>
            {discountPercent > 0 && (
              <div className="flex justify-between text-danger font-bold">
                <span>Discount ({discountPercent}%)</span>
                <span>-₹{(order.subtotal * (discountPercent / 100)).toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-textColor-muted">
              <span>CGST ({useRestaurantStore.getState().taxConfig.cgst}%)</span>
              <span>₹{order.cgst.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-textColor-muted">
              <span>SGST ({useRestaurantStore.getState().taxConfig.sgst}%)</span>
              <span>₹{order.sgst.toFixed(2)}</span>
            </div>
            {order.serviceCharge > 0 && (
              <div className="flex justify-between text-textColor-muted">
                <span>Service Charge ({useRestaurantStore.getState().taxConfig.serviceChargePercent}%)</span>
                <span>₹{order.serviceCharge.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-dashed border-primary/20 pt-2.5 text-xs font-extrabold text-textColor">
              <span>Grand Total</span>
              <span>₹{order.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="text-center text-[8px] text-textColor-muted font-bold mt-4 pt-4 border-t border-dashed border-primary/10">
            Thank you for dining with us!
          </div>
        </div>

        {/* Discount Modifier & Submit triggers */}
        <div className="p-4 bg-white flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3 border border-primary/10 p-2.5 rounded-xl bg-[#FFF8F2]/20 select-none">
            <span className="text-[10px] font-extrabold text-textColor-muted uppercase tracking-wider">
              Apply Discount (%)
            </span>
            <div className="flex items-center gap-1.5">
              {[0, 5, 10, 15].map((d) => (
                <button
                  key={d}
                  onClick={() => setDiscountPercent(d)}
                  className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border transition-all ${
                    discountPercent === d
                      ? 'border-primary bg-primary/10 text-primary shadow-sm'
                      : 'border-primary/10 bg-white text-textColor-muted hover:bg-primary-50/10'
                  }`}
                >
                  {d}%
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={onClose} className="rounded-xl h-11">
              Cancel (Esc)
            </Button>
            <Button
              onClick={onConfirm}
              className="rounded-xl h-11 bg-primary text-white hover:bg-primary-dark"
              leftIcon={<Printer className="w-4 h-4" />}
            >
              Confirm Bill (Ctrl+Enter)
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
