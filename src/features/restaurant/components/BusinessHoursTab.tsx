import React, { useState } from 'react';
import { useRestaurantStore } from '../store/restaurantStore';
import { WeekdayHours } from '../types/setup';
import { Button } from '../../../components/ui/button';
import { toast } from 'sonner';
import { Clock, Calendar, CheckSquare, Square } from 'lucide-react';

export const BusinessHoursTab: React.FC = () => {
  const weeklyHours = useRestaurantStore((state) => state.weeklyHours);
  const updateWeekdayHours = useRestaurantStore((state) => state.updateWeekdayHours);

  const [hoursList, setHoursList] = useState<WeekdayHours[]>(weeklyHours);
  const [enableHolidayHours, setEnableHolidayHours] = useState(false);
  const [holidayOpen, setHolidayOpen] = useState('09:00');
  const [holidayClose, setHolidayClose] = useState('17:00');

  const handleTimeChange = (idx: number, field: 'openTime' | 'closeTime', val: string) => {
    const next = [...hoursList];
    next[idx] = { ...next[idx], [field]: val };
    setHoursList(next);
  };

  const handleToggleClosed = (idx: number) => {
    const next = [...hoursList];
    next[idx] = { ...next[idx], closed: !next[idx].closed };
    setHoursList(next);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateWeekdayHours(hoursList);
    toast.success('Weekday operating hours updated successfully!');
    if (enableHolidayHours) {
      toast.info(`Festival Holiday Hours active: ${holidayOpen} to ${holidayClose}`);
    }
  };

  const handleReset = () => {
    setHoursList(weeklyHours);
    toast.info('Business hours reset to current config.');
  };

  // Mock shifts display for Tamil Nadu restaurants (e.g. Filter Coffee / Idli morning shift)
  const shifts = [
    { name: 'Morning Breakfast Shift', hours: '06:00 AM - 11:30 AM', desc: 'Focus on Filter Coffee, Pongal, Idli/Vada orders' },
    { name: 'Lunch Special Meals Shift', hours: '11:30 AM - 04:00 PM', desc: 'Full Meals, Mini meals, Biryani rush hour' },
    { name: 'Evening Snacks & Dinner Shift', hours: '04:00 PM - 11:00 PM', desc: 'Ceylon Parotta, Ghee Dosa, Tiffin snacks' },
  ];

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-6 select-none max-w-4xl animate-fadeIn">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-base font-extrabold text-textColor">Operational Business Hours</h3>
          <p className="text-xs text-textColor-muted mt-0.5">
            Configure day-by-day weekly operation hours and shift classifications.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Days Setup Panel */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
            Weekday Schedule Timings
          </span>

          <div className="space-y-3.5">
            {hoursList.map((h, idx) => (
              <div
                key={h.day}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 border rounded-xl transition-all duration-150 ${
                  h.closed
                    ? 'border-primary/5 bg-[#FFF8F2]/10 opacity-70'
                    : 'border-primary/5 bg-transparent hover:border-primary/15'
                }`}
              >
                {/* Day title & Closed toggle */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleClosed(idx)}
                    className="text-textColor-light hover:text-primary transition-colors outline-none shrink-0"
                  >
                    {h.closed ? (
                      <Square className="w-4 h-4 text-textColor-light/60" />
                    ) : (
                      <CheckSquare className="w-4 h-4 text-primary" />
                    )}
                  </button>
                  <span className="text-xs font-bold text-textColor w-20">{h.day}</span>
                  {h.closed && (
                    <span className="text-[9px] font-extrabold uppercase text-danger bg-danger/10 px-2 py-0.5 rounded">
                      Closed
                    </span>
                  )}
                </div>

                {/* Clock timing inputs */}
                {!h.closed && (
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 border border-primary/10 rounded-lg px-2 py-1 bg-white">
                      <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                      <input
                        type="time"
                        value={h.openTime}
                        onChange={(e) => handleTimeChange(idx, 'openTime', e.target.value)}
                        className="text-xs font-bold text-textColor focus:outline-none w-16"
                      />
                    </div>
                    <span className="text-textColor-muted text-xs font-bold">to</span>
                    <div className="flex items-center gap-1.5 border border-primary/10 rounded-lg px-2 py-1 bg-white">
                      <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                      <input
                        type="time"
                        value={h.closeTime}
                        onChange={(e) => handleTimeChange(idx, 'closeTime', e.target.value)}
                        className="text-xs font-bold text-textColor focus:outline-none w-16"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Shift Timings Description Card & Holiday Hours Card */}
        <div className="flex flex-col gap-6">
          <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
              Shift Classifications
            </span>

            <div className="space-y-4">
              {shifts.map((s) => (
                <div
                  key={s.name}
                  className="p-3 border border-primary/5 rounded-xl bg-[#FFF8F2]/20 hover:bg-[#FFF8F2]/30 transition-all duration-150"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] font-extrabold text-textColor">{s.name}</p>
                  </div>
                  <p className="text-[9px] font-extrabold text-primary mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{s.hours}</span>
                  </p>
                  <p className="text-[10px] text-textColor-muted leading-relaxed font-semibold mt-2.5">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex gap-2 p-3 bg-[#FFF8F2]/30 border border-primary/5 rounded-xl items-start">
              <Calendar className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <p className="text-[10px] text-textColor-muted leading-relaxed font-medium">
                Note: Shift timers are dynamically linked to Kitchen Order tickets and billing reports calculations.
              </p>
            </div>
          </div>

          {/* Festival Holiday Hours card */}
          <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted block">
                  Festival Holiday Hours
                </span>
                <p className="text-[9px] text-textColor-light mt-0.5">Override schedules for Tamil Nadu holidays</p>
              </div>
              <button
                type="button"
                onClick={() => setEnableHolidayHours(!enableHolidayHours)}
                className={`w-9 h-5 rounded-full transition-colors relative outline-none border border-primary/10 ${
                  enableHolidayHours ? 'bg-primary' : 'bg-textColor-light/20'
                }`}
              >
                <span
                  className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white shadow-sm transition-transform ${
                    enableHolidayHours ? 'translate-x-4.5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {enableHolidayHours && (
              <div className="flex flex-col gap-3 animate-fadeIn">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 border border-primary/10 rounded-lg px-2 py-1 bg-white flex-1">
                    <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                    <input
                      type="time"
                      value={holidayOpen}
                      onChange={(e) => setHolidayOpen(e.target.value)}
                      className="text-xs font-bold text-textColor focus:outline-none w-full"
                    />
                  </div>
                  <span className="text-textColor-muted text-xs font-bold">to</span>
                  <div className="flex items-center gap-1.5 border border-primary/10 rounded-lg px-2 py-1 bg-white flex-1">
                    <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                    <input
                      type="time"
                      value={holidayClose}
                      onChange={(e) => setHolidayClose(e.target.value)}
                      className="text-xs font-bold text-textColor focus:outline-none w-full"
                    />
                  </div>
                </div>
                <p className="text-[9px] text-textColor-muted leading-relaxed font-semibold">
                  Applies partial-day hours during Pongal, Diwali, and Ayudha Pooja.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex gap-3 justify-end border-t border-primary/5 pt-4">
        <Button type="button" variant="outline" onClick={handleReset} className="rounded-xl h-11">
          Reset Configs
        </Button>
        <Button type="submit" className="rounded-xl h-11 bg-primary text-white hover:bg-primary-dark">
          Save Hours
        </Button>
      </div>
    </form>
  );
};
