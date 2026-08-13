import React, { useState } from 'react';
import { Calendar, Sun, Moon } from 'lucide-react';
import { dashboardDataService } from '../../../services/mock/dashboard.data';
import { toast } from 'sonner';

export const BusinessDateBar: React.FC = () => {
  const info = dashboardDataService.getBusinessDateInfo();
  const [activeShift, setActiveShift] = useState<'Lunch' | 'Dinner'>(info.shift);

  const handleShiftToggle = (shift: 'Lunch' | 'Dinner') => {
    setActiveShift(shift);
    dashboardDataService.updateShift(shift);
    toast.success(`Operational Shift set to ${shift}`);
    // Delay reload slightly to let toast render
    setTimeout(() => {
      window.location.reload();
    }, 150);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-white rounded-2xl border border-primary/10 shadow-premium gap-3 select-none">
      {/* Business Date Info */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-primary/5 rounded-xl flex items-center justify-center text-primary">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted leading-none">
            Business Date
          </p>
          <p className="text-sm font-extrabold text-textColor mt-1.5 leading-none">
            {info.date}
          </p>
        </div>
      </div>

      {/* Shift Toggle Selector */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#FFF8F2] border border-primary/5">
        <button
          onClick={() => handleShiftToggle('Lunch')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 outline-none ${
            activeShift === 'Lunch'
              ? 'bg-white text-primary shadow-sm border border-primary/10'
              : 'text-textColor-muted hover:text-primary'
          }`}
        >
          <Sun className="w-3.5 h-3.5" />
          <span>Lunch Shift</span>
        </button>
        <button
          onClick={() => handleShiftToggle('Dinner')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 outline-none ${
            activeShift === 'Dinner'
              ? 'bg-white text-primary shadow-sm border border-primary/10'
              : 'text-textColor-muted hover:text-primary'
          }`}
        >
          <Moon className="w-3.5 h-3.5" />
          <span>Dinner Shift</span>
        </button>
      </div>
    </div>
  );
};
