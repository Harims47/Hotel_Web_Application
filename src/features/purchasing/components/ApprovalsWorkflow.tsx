import React from 'react';
import { usePurchasingStore } from '../store/purchasingStore';
import { ShieldCheck, Check, X, ArrowRight, Clock } from 'lucide-react';
import { toast } from 'sonner';

export const ApprovalsWorkflow: React.FC = () => {
  const { purchaseRequests, approvePurchaseRequest, rejectPurchaseRequest } = usePurchasingStore();

  const pendingRequests = purchaseRequests.filter(r => r.status === 'Submitted');
  const processedRequests = purchaseRequests.filter(r => r.status !== 'Submitted');

  const handleApprove = (id: string, item: string) => {
    approvePurchaseRequest(id);
    toast.success(`Purchase Request approved: Converted to Purchase Order for "${item}".`);
  };

  const handleReject = (id: string) => {
    rejectPurchaseRequest(id);
    toast.error('Purchase Request rejected.');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Procurement Approvals & Workflow Stages
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage kitchen purchase requests, approve items pricing, and oversee converted purchase orders
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Approvals Checklist list */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <ShieldCheck className="w-4 h-4 text-primary shrink-0 animate-pulse" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Pending Approvals Queue ({pendingRequests.length})
            </h4>
          </div>

          <div className="flex flex-col gap-3.5">
            {pendingRequests.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-6 text-center text-textColor-muted">
                <span className="text-xs font-bold">No pending procurement requests</span>
              </div>
            ) : (
              pendingRequests.map((req) => (
                <div key={req.id} className="p-4 bg-slate-50 border border-primary/5 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-slate-850">{req.item}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider border ${
                        req.priority === 'Urgent'
                          ? 'bg-danger/10 text-danger border-danger/10 animate-pulse'
                          : req.priority === 'High'
                          ? 'bg-primary/10 text-primary border-primary/10'
                          : 'bg-slate-100 text-textColor-muted border-slate-200'
                      }`}>
                        {req.priority}
                      </span>
                    </div>
                    
                    <p className="text-[9px] text-textColor-light font-bold mt-1 uppercase tracking-wide">
                      Qty: {req.quantity} {req.unit} | Requested By: {req.requestedBy} ({req.department})
                    </p>

                    {/* Visual workflow timeline progress */}
                    <div className="flex items-center gap-2 mt-3.5 text-[8.5px] font-black uppercase tracking-wider text-textColor-light">
                      <span className="text-success font-black">Kitchen ✓</span>
                      <ArrowRight className="w-3 h-3 text-textColor-muted" />
                      <span className="text-success font-black">Manager ✓</span>
                      <ArrowRight className="w-3 h-3 text-textColor-muted" />
                      <span className="text-primary animate-pulse">Finance ⌛</span>
                      <ArrowRight className="w-3 h-3 text-textColor-muted" />
                      <span className="text-textColor-muted">Purchase</span>
                    </div>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => handleReject(req.id)}
                      className="w-9 h-9 bg-white border border-danger/20 hover:bg-danger/5 rounded-lg flex items-center justify-center text-danger outline-none shadow-sm"
                      title="Reject"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleApprove(req.id, req.item)}
                      className="h-9 px-3 bg-success hover:bg-success-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1 shadow-premium outline-none"
                    >
                      <Check className="w-4 h-4" />
                      <span>Approve</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* History log approvals */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Clock className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Approvals Audit Log
            </h4>
          </div>

          <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-1 scrollbar-thin text-[9px] font-bold text-textColor-light">
            {processedRequests.map((req) => (
              <div key={req.id} className="flex justify-between items-center border-b border-primary/5 pb-2 last:border-none last:pb-0">
                <div>
                  <span className="text-slate-805 font-extrabold block">{req.item}</span>
                  <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">{req.date} (Qty: {req.quantity})</span>
                </div>
                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                  req.status === 'Converted to PO' || req.status === 'Approved'
                    ? 'bg-success/10 text-success'
                    : 'bg-danger/10 text-danger'
                }`}>
                  {req.status === 'Converted to PO' ? 'Approved' : req.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
