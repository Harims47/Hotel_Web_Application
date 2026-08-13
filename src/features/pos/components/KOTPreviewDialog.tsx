import React from 'react';
import { POSOrder } from '../types/pos';
import { Button } from '../../../components/ui/button';
import { X, Printer, Flame } from 'lucide-react';

interface KOTPreviewDialogProps {
  order: POSOrder;
  onClose: () => void;
  onConfirm: () => void;
}

export const KOTPreviewDialog: React.FC<KOTPreviewDialogProps> = ({
  order,
  onClose,
  onConfirm,
}) => {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn select-none">
      <div className="bg-white rounded-2xl border border-primary/10 shadow-premium w-full max-w-sm overflow-hidden animate-scaleIn flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-primary/5">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-xs font-extrabold text-textColor uppercase tracking-wider">
              Kitchen KOT Slip (Preview)
            </span>
          </div>
          <button onClick={onClose} className="text-textColor-light hover:text-primary outline-none">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mock Thermal KOT Slip */}
        <div className="p-6 bg-[#FFF8F2]/10 border-b border-primary/5 flex-1 max-h-[380px] overflow-y-auto font-mono text-textColor text-[11px] leading-relaxed">
          <div className="text-center border-b border-dashed border-primary/20 pb-4 mb-4">
            <h5 className="font-extrabold text-sm tracking-tight text-textColor select-none">
              SRI ANNAPOORNA
            </h5>
            <p className="text-[9px] text-textColor-muted font-bold mt-1">
              Gandhipuram, Coimbatore
            </p>
            <p className="text-[9px] text-textColor-muted font-bold leading-none mt-1">
              {order.timestamp} • Business Date: 29 Jul 2026
            </p>
          </div>

          <div className="flex justify-between border-b border-dashed border-primary/20 pb-3 mb-3">
            <div>
              <span className="font-bold block uppercase">KOT: {order.id}</span>
              <span className="text-[9px] text-textColor-muted">Type: {order.type.toUpperCase()}</span>
            </div>
            <div className="text-right">
              <span className="font-extrabold text-xs bg-primary/10 text-primary px-2 py-0.5 rounded block">
                {order.tableName || 'Takeaway'}
              </span>
            </div>
          </div>

          {/* Items */}
          <div className="space-y-3 pb-3 border-b border-dashed border-primary/20">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="flex justify-between font-bold">
                  <span>{item.name}</span>
                  <span className="text-xs">x{item.quantity}</span>
                </div>
                {item.selectedModifiers.length > 0 && (
                  <span className="text-[9px] text-textColor-muted italic leading-none mt-0.5">
                    Mod: {item.selectedModifiers.map(m => m.name).join(', ')}
                  </span>
                )}
                {item.notes && (
                  <span className="text-[9px] text-danger italic leading-none mt-1">
                    * Note: {item.notes}
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="text-center text-[8px] text-textColor-muted font-bold mt-3">
            --- END OF KOT SLIP ---
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white flex gap-3.5 justify-end">
          <Button variant="outline" onClick={onClose} className="rounded-xl h-11">
            Cancel (Esc)
          </Button>
          <Button
            onClick={onConfirm}
            className="rounded-xl h-11 bg-primary text-white hover:bg-primary-dark"
            leftIcon={<Printer className="w-4 h-4" />}
          >
            Print & Send (F4)
          </Button>
        </div>
      </div>
    </div>
  );
};
