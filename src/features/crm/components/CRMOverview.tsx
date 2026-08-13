import React from 'react';
import { useCRMStore } from '../store/crmStore';
import { Calendar, Users } from 'lucide-react';

export const CRMOverview: React.FC = () => {
  const { customers } = useCRMStore();

  const totalClientsCount = customers.length;

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      
      {/* 1. Daily Customer Snapshot Summary */}
      <div className="bg-white border border-primary/10 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5 mb-4">
          <Calendar className="w-4 h-4 text-primary shrink-0" />
          <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
            Customer Directory Snapshot
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px]">
            <h4 className="text-xl font-black text-slate-805 leading-none">{totalClientsCount.toLocaleString()}</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Total Saved Profiles</span>
          </div>
          
          <div className="bg-slate-50 border border-primary/5 rounded-xl p-3.5 flex flex-col justify-between min-h-[82px]">
            <h4 className="text-xl font-black text-slate-805 leading-none">V1</h4>
            <span className="text-[8px] font-black uppercase text-textColor-muted mt-1 block">Advanced CRM Deferred</span>
          </div>
        </div>
      </div>
    </div>
  );
};
