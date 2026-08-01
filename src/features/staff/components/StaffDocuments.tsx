import React, { useState } from 'react';
import { useStaffStore } from '../store/staffStore';
import { ShieldCheck, Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export const StaffDocuments: React.FC = () => {
  const { employees, activeBranch } = useStaffStore();
  const branchStaff = employees.filter(e => e.branch === activeBranch);

  const [uploadingId, setUploadingId] = useState<string | null>(null);

  const handleUploadSimulate = (empName: string) => {
    setUploadingId(empName);
    setTimeout(() => {
      setUploadingId(null);
      toast.success(`KYC document uploaded successfully for ${empName}. Re-routing to verification queue.`);
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Document Verification & KYC Audits
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage workforce employee onboard credentials, identity checks, and banking details
        </p>
      </div>

      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            KYC Document Verification Checklist ({branchStaff.length} employees)
          </h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
            <thead>
              <tr className="border-b border-primary/10 uppercase text-[8.5px] text-textColor-muted">
                <th className="py-2.5 px-4">Employee Profile</th>
                <th className="py-2.5 text-center">Offer Letter</th>
                <th className="py-2.5 text-center">ID / Aadhaar Proof</th>
                <th className="py-2.5 text-center">Bank Credentials</th>
                <th className="py-2.5 text-right">KYC Actions</th>
              </tr>
            </thead>
            <tbody>
              {branchStaff.map((emp) => {
                const getDocStatusBadge = (status: 'verified' | 'pending' | 'missing') => {
                  if (status === 'verified') {
                    return 'bg-success/10 text-success border-success/10';
                  }
                  if (status === 'pending') {
                    return 'bg-amber-500/10 text-amber-600 border-amber-500/10';
                  }
                  return 'bg-danger/10 text-danger border-danger/10';
                };

                return (
                  <tr key={emp.id} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <img src={emp.photo} alt={emp.name} className="w-8 h-8 rounded-full object-cover border border-primary/10" />
                        <div>
                          <span className="text-slate-800 font-extrabold block">{emp.name}</span>
                          <span className="text-[8px] text-textColor-muted font-bold block uppercase">{emp.role}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-center">
                      <span className={`px-2.5 py-0.5 rounded-lg border text-[8px] font-black uppercase tracking-wider ${getDocStatusBadge(emp.documents.offerLetter)}`}>
                        {emp.documents.offerLetter}
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <span className={`px-2.5 py-0.5 rounded-lg border text-[8px] font-black uppercase tracking-wider ${getDocStatusBadge(emp.documents.idProof)}`}>
                        {emp.documents.idProof}
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <span className={`px-2.5 py-0.5 rounded-lg border text-[8px] font-black uppercase tracking-wider ${getDocStatusBadge(emp.documents.bankDetails)}`}>
                        {emp.documents.bankDetails}
                      </span>
                    </td>
                    <td className="py-3 text-right pr-4">
                      <button
                        onClick={() => handleUploadSimulate(emp.name)}
                        disabled={uploadingId !== null}
                        className="h-8 px-3 bg-slate-50 border border-primary/10 hover:bg-slate-100 rounded-lg text-[9px] font-black uppercase tracking-wider text-textColor flex items-center justify-center gap-1 outline-none ml-auto"
                      >
                        <Upload className="w-3.5 h-3.5 text-primary" />
                        <span>{uploadingId === emp.name ? 'Uploading...' : 'Upload'}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
