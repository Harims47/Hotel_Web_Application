import React, { useState } from 'react';
import { POSOrder } from '../types/pos';
import { Button } from '../../../components/ui/button';
import { X, CreditCard, Landmark, Coins, CheckCircle, Smartphone } from 'lucide-react';
import { toast } from 'sonner';

interface PaymentDialogProps {
  order: POSOrder;
  discountPercent: number;
  onClose: () => void;
  onSuccess: (paymentMethod: string) => void;
}

type PaymentMethod = 'UPI' | 'PhonePe' | 'GPay' | 'Paytm' | 'Cash' | 'Card';

export const PaymentDialog: React.FC<PaymentDialogProps> = ({
  order,
  discountPercent,
  onClose,
  onSuccess,
}) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('UPI');
  const [cashTendered, setCashTendered] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Recalculate total based on discount percentage
  const discountedTotal = order.total - (order.subtotal * (discountPercent / 100));

  const handleQuickCash = (amount: number) => {
    const current = parseFloat(cashTendered) || 0;
    setCashTendered((current + amount).toString());
  };

  const handlePay = () => {
    if (selectedMethod === 'Cash') {
      const tendered = parseFloat(cashTendered) || 0;
      if (tendered < discountedTotal) {
        toast.error('Tendered cash amount is less than total billable amount');
        return;
      }
    }

    setIsProcessing(true);
    toast.loading('Simulating merchant transaction gateway processing...');

    setTimeout(() => {
      toast.dismiss();
      toast.success(`Payment verified successfully via ${selectedMethod}!`);
      setIsProcessing(false);
      onSuccess(selectedMethod);
      onClose();
    }, 1200);
  };

  // Math variables
  const tenderedVal = parseFloat(cashTendered) || 0;
  const changeDue = tenderedVal - discountedTotal;

  const paymentGateways = [
    { id: 'UPI', label: 'UPI QR Code', icon: Smartphone, color: 'text-primary bg-primary/10 border-primary/20' },
    { id: 'PhonePe', label: 'PhonePe Merchant', icon: Landmark, color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
    { id: 'GPay', label: 'Google Pay', icon: Smartphone, color: 'text-blue-600 bg-blue-50 border-blue-100' },
    { id: 'Paytm', label: 'Paytm Wallet', icon: Smartphone, color: 'text-cyan-600 bg-cyan-50 border-cyan-100' },
    { id: 'Cash', label: 'Cash Paid', icon: Coins, color: 'text-success bg-success/15 border-success/20' },
    { id: 'Card', label: 'Card Swiper POS', icon: CreditCard, color: 'text-orange-600 bg-orange-50 border-orange-100' },
  ];

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn select-none">
      <div className="bg-white rounded-2xl border border-primary/10 shadow-premium w-full max-w-lg overflow-hidden animate-scaleIn flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-primary/5">
          <div>
            <h4 className="text-sm font-extrabold text-textColor">Cashier Payment Portal</h4>
            <p className="text-[9px] font-extrabold uppercase tracking-wider text-textColor-muted mt-0.5">
              Select settlement options & tender inputs
            </p>
          </div>
          <button onClick={onClose} className="text-textColor-light hover:text-primary outline-none">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-5">
          {/* Bill Summary Alert */}
          <div className="bg-primary-50/50 p-4 rounded-xl border border-primary/5 flex items-center justify-between">
            <span className="text-xs font-bold text-textColor-muted">Amount Due:</span>
            <span className="text-xl font-extrabold text-primary">
              ₹{discountedTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Payment methods selectors list */}
            <div className="md:col-span-2 flex flex-col gap-2">
              <span className="text-[9px] font-extrabold uppercase tracking-wider text-textColor-muted">
                Settlement Channels
              </span>
              <div className="grid grid-cols-2 gap-2">
                {paymentGateways.map((gate) => {
                  const GateIcon = gate.icon;
                  const isSelected = selectedMethod === gate.id;

                  return (
                    <button
                      key={gate.id}
                      type="button"
                      onClick={() => setSelectedMethod(gate.id as PaymentMethod)}
                      className={`p-3 rounded-xl border flex flex-col gap-2 transition-all outline-none text-left ${
                        isSelected ? 'ring-2 ring-primary border-primary/40 shadow-sm' : 'border-primary/5 hover:bg-primary-50/10'
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg w-8 h-8 flex items-center justify-center ${gate.color}`}>
                        <GateIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[10px] font-extrabold text-textColor">{gate.label}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sub-inputs based on payment (e.g. Cash Change Calculator) */}
            <div className="flex flex-col gap-3.5">
              {selectedMethod === 'Cash' ? (
                <div className="flex flex-col gap-2.5 animate-fadeIn">
                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-textColor-muted">
                    Tender Cash Input
                  </span>
                  
                  <input
                    type="number"
                    value={cashTendered}
                    onChange={(e) => setCashTendered(e.target.value)}
                    placeholder="Cash Paid (₹)"
                    className="w-full h-11 px-3 rounded-xl border border-primary/10 bg-white text-xs font-bold text-textColor focus:outline-none focus:border-primary/30 shadow-sm"
                  />

                  {/* Quick Cash Buttons */}
                  <div className="grid grid-cols-2 gap-1.5 mt-1">
                    {[100, 200, 500, 2000].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => handleQuickCash(val)}
                        className="py-1 border border-primary/15 hover:bg-primary/5 rounded-lg text-[9px] font-extrabold text-textColor transition-colors"
                      >
                        +₹{val}
                      </button>
                    ))}
                  </div>

                  {/* Change due summary */}
                  {cashTendered && (
                    <div className="mt-2.5 p-3 rounded-xl border border-primary/5 bg-[#FFF8F2]/20 select-none">
                      <p className="text-[8px] font-extrabold text-textColor-light uppercase tracking-wider">
                        Change Due
                      </p>
                      <p className={`text-base font-extrabold mt-1.5 ${changeDue >= 0 ? 'text-success' : 'text-danger'}`}>
                        {changeDue >= 0 ? `₹${changeDue.toFixed(2)}` : `Missing ₹${Math.abs(changeDue).toFixed(2)}`}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-5 border border-dashed border-primary/10 rounded-2xl bg-[#FFF8F2]/5 text-center flex-1">
                  <Smartphone className="w-8 h-8 text-primary animate-bounce" />
                  <p className="text-[9px] font-extrabold text-textColor-muted mt-2 max-w-[120px] leading-relaxed">
                    UPI Terminal active. Direct QR scans or PhonePe verification ready.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Submit Actions */}
          <div className="flex gap-3 justify-end pt-4 border-t border-primary/5 mt-2">
            <Button variant="outline" onClick={onClose} className="rounded-xl h-11" disabled={isProcessing}>
              Cancel
            </Button>
            <Button
              onClick={handlePay}
              className="rounded-xl h-11 bg-primary text-white hover:bg-primary-dark"
              loading={isProcessing}
            >
              Verify & Settle
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
