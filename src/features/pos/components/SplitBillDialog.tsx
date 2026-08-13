import React, { useState } from 'react';
import { CartItem } from '../types/pos';
import { Button } from '../../../components/ui/button';
import { X, Split, Check } from 'lucide-react';
import { toast } from 'sonner';

interface SplitBillDialogProps {
  items: CartItem[];
  total: number;
  onClose: () => void;
  onConfirm: () => void;
}

export const SplitBillDialog: React.FC<SplitBillDialogProps> = ({
  items,
  total,
  onClose,
  onConfirm,
}) => {
  const [splitMode, setSplitMode] = useState<'equal' | 'items'>('equal');
  const [splitsCount, setSplitsCount] = useState(2);
  const [allocatedItems, setAllocatedItems] = useState<{ [itemId: string]: number }>({}); // itemId -> guestIndex (1 or 2)

  const handleEqualSplitConfirm = () => {
    toast.success(`Split billing configured: ${splitsCount} bills of ₹${(total / splitsCount).toFixed(2)} generated!`);
    onConfirm();
    onClose();
  };

  const handleItemAllocate = (itemId: string, guestIndex: number) => {
    setAllocatedItems((prev) => ({
      ...prev,
      [itemId]: guestIndex,
    }));
  };

  const handleItemSplitConfirm = () => {
    // Calculate totals for Guest 1 and Guest 2
    let guest1Total = 0;
    let guest2Total = 0;

    items.forEach((item) => {
      const itemPrice = item.price * item.quantity;
      const allocated = allocatedItems[item.id] || 1; // defaults to guest 1
      if (allocated === 1) {
        guest1Total += itemPrice;
      } else {
        guest2Total += itemPrice;
      }
    });

    toast.success(`Itemized Split: Guest 1 Bill: ₹${guest1Total.toFixed(2)} | Guest 2 Bill: ₹${guest2Total.toFixed(2)}`);
    onConfirm();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn select-none">
      <div className="bg-white rounded-2xl border border-primary/10 shadow-premium w-full max-w-lg overflow-hidden animate-scaleIn flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-primary/5">
          <div className="flex items-center gap-2">
            <Split className="w-4 h-4 text-primary" />
            <span className="text-xs font-extrabold text-textColor uppercase tracking-wider">
              Split Bill Configuration
            </span>
          </div>
          <button onClick={onClose} className="text-textColor-light hover:text-primary outline-none">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4">
          {/* Split Mode Selector */}
          <div className="flex gap-1.5 p-1 rounded-xl bg-[#FFF8F2]/60 border border-primary/5">
            <button
              type="button"
              onClick={() => setSplitMode('equal')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all outline-none ${
                splitMode === 'equal'
                  ? 'bg-white text-primary shadow-sm border border-primary/5'
                  : 'text-textColor-muted hover:text-primary'
              }`}
            >
              Split Equally
            </button>
            <button
              type="button"
              onClick={() => setSplitMode('items')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all outline-none ${
                splitMode === 'items'
                  ? 'bg-white text-primary shadow-sm border border-primary/5'
                  : 'text-textColor-muted hover:text-primary'
              }`}
            >
              Split by Items
            </button>
          </div>

          {/* Equal Split Options */}
          {splitMode === 'equal' ? (
            <div className="flex flex-col gap-4 py-3 animate-fadeIn">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
                Select Guest Counts
              </span>
              
              <div className="flex gap-2">
                {[2, 3, 4, 5, 6].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setSplitsCount(num)}
                    className={`flex-1 py-2.5 rounded-xl border text-xs font-extrabold transition-all outline-none ${
                      splitsCount === num
                        ? 'border-primary bg-primary/5 text-primary shadow-sm'
                        : 'border-primary/10 bg-white text-textColor-muted hover:bg-primary-50/10'
                    }`}
                  >
                    {num} Ways
                  </button>
                ))}
              </div>

              <div className="p-3.5 bg-[#FFF8F2]/25 rounded-xl border border-primary/5 text-center mt-2.5">
                <p className="text-[10px] font-extrabold text-textColor-muted uppercase tracking-wider">
                  Each Guest Pays
                </p>
                <p className="text-xl font-extrabold text-primary mt-1.5">
                  ₹{(total / splitsCount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-primary/5 mt-4">
                <Button variant="outline" onClick={onClose} className="rounded-xl h-11">
                  Cancel
                </Button>
                <Button
                  onClick={handleEqualSplitConfirm}
                  className="rounded-xl h-11 bg-primary text-white hover:bg-primary-dark"
                >
                  Generate {splitsCount} Equal Bills
                </Button>
              </div>
            </div>
          ) : (
            // Split by Items View
            <div className="flex flex-col gap-4 py-2 animate-fadeIn">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
                Allocate Items to Guests
              </span>

              <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                {items.map((item) => {
                  const allocated = allocatedItems[item.id] || 1;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-2.5 border border-primary/5 rounded-xl bg-[#FFF8F2]/10"
                    >
                      <div>
                        <p className="text-xs font-bold text-textColor leading-tight">{item.name}</p>
                        <p className="text-[9px] text-textColor-muted mt-1">
                          {item.quantity} Pcs • Value: ₹{item.price * item.quantity}
                        </p>
                      </div>
                      
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleItemAllocate(item.id, 1)}
                          className={`px-3 py-1 rounded-lg text-[9px] font-extrabold transition-all border ${
                            allocated === 1
                              ? 'border-primary bg-primary/10 text-primary font-bold shadow-sm'
                              : 'border-primary/10 bg-white text-textColor-muted'
                          }`}
                        >
                          Guest 1
                        </button>
                        <button
                          type="button"
                          onClick={() => handleItemAllocate(item.id, 2)}
                          className={`px-3 py-1 rounded-lg text-[9px] font-extrabold transition-all border ${
                            allocated === 2
                              ? 'border-primary bg-primary/10 text-primary font-bold shadow-sm'
                              : 'border-primary/10 bg-white text-textColor-muted'
                          }`}
                        >
                          Guest 2
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-primary/5 mt-3">
                <Button variant="outline" onClick={onClose} className="rounded-xl h-11">
                  Cancel
                </Button>
                <Button
                  onClick={handleItemSplitConfirm}
                  className="rounded-xl h-11 bg-primary text-white hover:bg-primary-dark"
                >
                  Generate Guest Split Bills
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
