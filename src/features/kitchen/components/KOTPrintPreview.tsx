import React from 'react';
import { KitchenTicket } from '../types/kitchen';
import { Button } from '../../../components/ui/button';
import { Printer, X } from 'lucide-react';
import { toast } from 'sonner';

interface KOTPrintPreviewProps {
  ticket: KitchenTicket;
  onClose: () => void;
}

export const KOTPrintPreview: React.FC<KOTPrintPreviewProps> = ({ ticket, onClose }) => {
  const handlePrint = () => {
    toast.success('KOT Ticket sent to Thermal POS Printer successfully!');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 select-none animate-fadeIn">
      {/* Background click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative bg-white text-slate-800 p-5 rounded-2xl w-full max-w-sm border border-slate-200 shadow-2xl flex flex-col gap-5 z-10 animate-scaleIn">
        
        {/* Header Close button */}
        <div className="flex justify-between items-center border-b border-dashed border-slate-300 pb-2">
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
              Kitchen Order Ticket (KOT)
            </h4>
            <p className="text-[9px] font-bold text-slate-500 mt-0.5">
              Print Terminal Emulator
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-800 outline-none">
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Thermal Receipt Body */}
        <div className="bg-amber-50/20 border border-amber-500/10 rounded-xl p-4 flex flex-col gap-3.5 text-xs font-semibold font-mono leading-relaxed select-text">
          {/* Restaurant Details */}
          <div className="text-center border-b border-dashed border-slate-300 pb-2">
            <h3 className="font-extrabold text-[13px] text-slate-900">SRI ANNAPOORNA</h3>
            <p className="text-[9px] text-slate-500 font-bold mt-0.5">Coimbatore Branch • Tamil Nadu</p>
          </div>

          {/* Ticket Meta details */}
          <div className="flex flex-col gap-1 text-[10.5px]">
            <div className="flex justify-between">
              <span>KOT NUMBER:</span>
              <span className="font-extrabold text-slate-900">#{ticket.orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span>TABLE BIND:</span>
              <span className="font-extrabold text-slate-900">{ticket.tableName}</span>
            </div>
            <div className="flex justify-between">
              <span>ORDER TYPE:</span>
              <span className="font-extrabold text-slate-900 uppercase">{ticket.orderType}</span>
            </div>
            <div className="flex justify-between">
              <span>CAPTAIN:</span>
              <span className="font-extrabold text-slate-900">{ticket.captain}</span>
            </div>
            <div className="flex justify-between">
              <span>TIMESTAMP:</span>
              <span>{new Date(ticket.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
            </div>
          </div>

          {/* Items Table */}
          <div className="border-t border-b border-dashed border-slate-300 py-2">
            <div className="grid grid-cols-12 font-extrabold text-[10.5px] border-b border-slate-200 pb-1 mb-1 text-slate-900">
              <span className="col-span-8">ITEM DESCRIPTION</span>
              <span className="col-span-4 text-right">QTY</span>
            </div>

            <div className="flex flex-col gap-2">
              {ticket.items.map((item, idx) => (
                <div key={idx} className="flex flex-col text-[11px]">
                  <div className="grid grid-cols-12 font-bold text-slate-900">
                    <span className="col-span-8">{item.name}</span>
                    <span className="col-span-4 text-right font-black">×{item.quantity}</span>
                  </div>
                  
                  {/* Modifiers List */}
                  {item.modifiers.length > 0 && (
                    <div className="text-[9px] text-slate-500 font-bold pl-3 flex flex-col mt-0.5">
                      {item.modifiers.map((m, mIdx) => (
                        <span key={mIdx}>• Mod: {m}</span>
                      ))}
                    </div>
                  )}

                  {/* Special instructions notes */}
                  {item.notes && (
                    <div className="text-[9px] text-primary font-bold pl-3 mt-0.5 italic">
                      * Notes: {item.notes}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* SLA Estimate Footer */}
          <div className="text-center text-[10px] text-slate-500 border-b border-dashed border-slate-300 pb-2">
            <span>SLA EST SPEED: {ticket.estimatedPrepMinutes} MINUTES</span>
          </div>

          <div className="text-center text-[8.5px] text-slate-400 font-bold font-sans">
            *** KITCHEN COPY ONLY ***
          </div>
        </div>

        {/* Action Triggers */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 rounded-xl h-10 text-xs font-extrabold border-slate-200"
          >
            Cancel
          </Button>
          <Button
            onClick={handlePrint}
            className="flex-1 rounded-xl h-10 text-xs font-extrabold bg-primary text-white hover:bg-primary-dark"
          >
            <Printer className="w-3.5 h-3.5 mr-1" />
            <span>Print KOT</span>
          </Button>
        </div>

      </div>
    </div>
  );
};
export default KOTPrintPreview;
