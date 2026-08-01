import React from 'react';
import { useStaffStore } from '../store/staffStore';
import { Calendar, Check, X, ShieldAlert, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export const LeaveManagement: React.FC = () => {
  const { leaveRequests, employees, activeBranch, approveLeave, rejectLeave } = useStaffStore();
  
  // Find leave requests of employees who belong to active branch
  const activeBranchEmpIds = employees.filter(e => e.branch === activeBranch).map(e => e.id);
  const pendingRequests = leaveRequests.filter(req => activeBranchEmpIds.includes(req.employeeId) && req.status === 'Pending');
  const historicalRequests = leaveRequests.filter(req => activeBranchEmpIds.includes(req.employeeId) && req.status !== 'Pending');

  const handleApprove = (reqId: string, name: string) => {
    approveLeave(reqId);
    toast.success(`Leave request approved successfully for ${name}. Employee status marked as 'Leave' for shift duration.`);
  };

  const handleReject = (reqId: string, name: string) => {
    rejectLeave(reqId);
    toast.error(`Leave request rejected for ${name}. Notification sent.`);
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Leave Applications & Absences
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage shift leave requests, approve medical sick calls, and audit historical balances
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Pending approvals workflow lists */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <ShieldAlert className="w-4 h-4 text-primary shrink-0 animate-pulse" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Pending Leave Requests ({pendingRequests.length})
            </h4>
          </div>

          <div className="flex flex-col gap-3">
            {pendingRequests.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-6 text-center text-textColor-muted">
                <span className="text-xs font-bold">No pending leave applications</span>
              </div>
            ) : (
              pendingRequests.map((req) => (
                <div key={req.id} className="p-4 bg-slate-50 border border-primary/5 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-slate-850">{req.employeeName}</span>
                      <span className="text-[8px] font-black uppercase tracking-wider bg-primary/10 text-primary px-1.5 rounded-md">
                        {req.role}
                      </span>
                    </div>
                    <p className="text-[9px] text-textColor-muted font-bold mt-1 uppercase tracking-wide flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" /> {req.startDate} <ArrowRight className="w-3 h-3" /> {req.endDate} ({req.type})
                    </p>
                    <p className="text-[9.5px] text-textColor-light mt-1.5 leading-relaxed">
                      " {req.reason} "
                    </p>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => handleReject(req.id, req.employeeName)}
                      className="w-9 h-9 bg-white border border-danger/20 hover:bg-danger/5 rounded-lg flex items-center justify-center text-danger outline-none"
                      title="Reject Application"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleApprove(req.id, req.employeeName)}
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

        {/* Historical log audits */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Calendar className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Historical Approvals Log
            </h4>
          </div>

          <div className="flex flex-col gap-3.5 max-h-[220px] overflow-y-auto pr-1 scrollbar-thin">
            {historicalRequests.length === 0 ? (
              <div className="flex items-center justify-center py-6 text-center text-textColor-light">
                <span className="text-[9px] font-bold uppercase">No historical entries</span>
              </div>
            ) : (
              historicalRequests.map((req) => (
                <div key={req.id} className="flex justify-between items-center text-[9px] font-bold text-textColor-light border-b border-primary/5 pb-2">
                  <div>
                    <span className="text-slate-800 font-extrabold block">{req.employeeName}</span>
                    <span className="text-[8px] text-textColor-muted font-bold block mt-0.5">{req.startDate} ({req.type})</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                    req.status === 'Approved'
                      ? 'bg-success/10 text-success'
                      : 'bg-danger/10 text-danger'
                  }`}>
                    {req.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
