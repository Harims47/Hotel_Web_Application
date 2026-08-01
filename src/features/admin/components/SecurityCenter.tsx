import React from 'react';
import { ShieldAlert, Check, X, Shield } from 'lucide-react';
import { toast } from 'sonner';

export const SecurityCenter: React.FC = () => {
  const securityRules = [
    { label: 'Minimum password length (8 characters)', met: true },
    { label: 'Enforce special symbols and numbers', met: true },
    { label: 'Automatically terminate inactive session', met: true },
    { label: 'Enforce MFA for administrator accounts', met: false }
  ];

  const handleMfaToggle = () => {
    toast.success('MFA authorization enrollment link dispatched to administrator email.');
  };

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Security Configuration & Policies
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Enforce password strengths rules, session timeouts parameters, and audit login locks
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Policy rules checklist card */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Shield className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Enforced Security Policies
            </h4>
          </div>

          <div className="flex flex-col gap-3.5 text-[10px] font-bold text-textColor-light uppercase">
            {securityRules.map((rule, idx) => (
              <div
                key={idx}
                className={`p-3 border rounded-xl flex items-center justify-between gap-3 ${
                  rule.met
                    ? 'bg-success/5 border-success/15 text-slate-805 font-extrabold'
                    : 'bg-slate-50 border-primary/10 text-textColor-light'
                }`}
              >
                <span>{rule.label}</span>
                <span className={rule.met ? 'text-success text-xs font-black' : 'text-textColor-muted text-xs'}>
                  {rule.met ? '✓ Met' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Security alerts triggers summary card */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <ShieldAlert className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Security alerts
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-[9px] font-bold text-textColor-light uppercase tracking-wider">
            <div className="flex justify-between items-center text-amber-600">
              <span>Password Expiry</span>
              <span className="font-extrabold">Expires in 5 days</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2 text-amber-600">
              <span>Inactive users count</span>
              <span className="font-extrabold">2 users inactive</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2 text-success">
              <span>Failed Login attempts</span>
              <span className="font-black">0 attempts today</span>
            </div>
          </div>

          <button
            onClick={handleMfaToggle}
            className="h-9 w-full bg-primary hover:bg-primary-dark text-white rounded-lg text-[9px] font-black uppercase tracking-wider outline-none mt-2"
          >
            Enable Multi-Factor Authentication (MFA)
          </button>
        </div>

      </div>
    </div>
  );
};
