import React, { useState } from 'react';
import { useRestaurantStore } from '../store/restaurantStore';
import { HolidayEvent } from '../types/setup';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';
import { toast } from 'sonner';
import { Calendar, Plus, Trash2, X, ChevronLeft, ChevronRight } from 'lucide-react';

export const HolidaysTab: React.FC = () => {
  const holidays = useRestaurantStore((state) => state.holidays);
  const addHoliday = useRestaurantStore((state) => state.addHoliday);
  const deleteHoliday = useRestaurantStore((state) => state.deleteHoliday);

  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(6); // 0-indexed, so 6 is July

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hName, setHName] = useState('');
  const [hDate, setHDate] = useState('');
  const [hType, setHType] = useState<HolidayEvent['type']>('festival');

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay(); // 0 is Sunday
  };

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hName.trim() || !hDate) {
      toast.error('Name and Date are required');
      return;
    }

    // Check duplicate date
    if (holidays.some((h) => h.date === hDate)) {
      toast.error('A holiday is already scheduled on this date');
      return;
    }

    const newHoliday: HolidayEvent = {
      id: `hol-${Math.random().toString(36).substr(2, 9)}`,
      date: hDate,
      name: hName.trim(),
      type: hType,
    };

    addHoliday(newHoliday);
    toast.success('Holiday added to schedule!');
    setIsModalOpen(false);
  };

  const handleDeleteConfirm = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to remove the holiday: ${name}?`)) {
      deleteHoliday(id);
      toast.success('Holiday schedule removed');
    }
  };

  const getHolidaysOnDate = (dateStr: string) => {
    return holidays.filter((h) => h.date === dateStr);
  };

  const getTypeStyle = (type: HolidayEvent['type']) => {
    switch (type) {
      case 'festival':
        return 'text-danger bg-danger/10 border-danger/20';
      case 'weekly_off':
        return 'text-textColor-light bg-primary-50 border-primary/5';
      case 'maintenance':
        return 'text-secondary-dark bg-secondary/10 border-secondary/10';
      case 'custom':
        return 'text-purple-600 bg-purple-500/10 border-purple-500/20';
      default:
        return 'text-textColor-light bg-primary-50';
    }
  };

  const getHolidayCustomStyle = (name: string, type: HolidayEvent['type']) => {
    const defaultStyle = getTypeStyle(type);
    const lowerName = name.toLowerCase();
    
    if (lowerName.includes('pongal')) {
      return 'text-yellow-700 bg-yellow-100/80 border-yellow-300 font-extrabold';
    }
    if (lowerName.includes('tamil new year')) {
      return 'text-emerald-700 bg-emerald-100/80 border-emerald-300 font-extrabold';
    }
    if (lowerName.includes('diwali') || lowerName.includes('deepavali')) {
      return 'text-amber-800 bg-amber-100/90 border-amber-300 font-extrabold animate-pulse';
    }
    if (lowerName.includes('ayudha pooja')) {
      return 'text-rose-700 bg-rose-100/80 border-rose-300 font-extrabold';
    }
    return defaultStyle;
  };

  const getTypeLabel = (type: HolidayEvent['type']) => {
    switch (type) {
      case 'festival': return 'Festival';
      case 'weekly_off': return 'Weekly Off';
      case 'maintenance': return 'Maintenance';
      case 'custom': return 'Custom';
      default: return '';
    }
  };

  // Render Calendar Grid cells
  const renderCalendarCells = () => {
    const cells = [];
    const totalSlots = daysInMonth + firstDay;
    const rowCount = Math.ceil(totalSlots / 7);

    for (let i = 0; i < rowCount * 7; i++) {
      const dayIndex = i - firstDay + 1;
      const isValidDay = dayIndex > 0 && dayIndex <= daysInMonth;

      if (isValidDay) {
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(dayIndex).padStart(2, '0')}`;
        const dayHolidays = getHolidaysOnDate(dateStr);

        cells.push(
          <div
            key={i}
            onClick={() => {
              setHDate(dateStr);
              setHName('');
              setHType('festival');
              setIsModalOpen(true);
            }}
            className={`min-h-[72px] p-1.5 border border-primary/5 bg-white hover:bg-primary/5 transition-all duration-150 cursor-pointer flex flex-col justify-between`}
          >
            <span className="text-[10px] font-extrabold text-textColor-muted">{dayIndex}</span>
            <div className="flex flex-col gap-1 mt-1">
              {dayHolidays.map((h) => (
                <div
                  key={h.id}
                  className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded border leading-tight truncate ${getHolidayCustomStyle(
                    h.name,
                    h.type
                  )}`}
                  title={`${h.name} (${getTypeLabel(h.type)})`}
                >
                  {h.name}
                </div>
              ))}
            </div>
          </div>
        );
      } else {
        cells.push(<div key={i} className="min-h-[72px] border border-primary/5 bg-[#FFF8F2]/10" />);
      }
    }
    return cells;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 select-none animate-fadeIn">
      {/* Calendar Grid Section */}
      <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4">
        {/* Month Navigation */}
        <div className="flex justify-between items-center border-b border-primary/5 pb-3">
          <div>
            <h3 className="text-sm font-extrabold text-textColor">
              {monthNames[currentMonth]} {currentYear}
            </h3>
            <p className="text-[10px] font-bold text-textColor-light">
              Select any date block to assign operational holidays.
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrevMonth}
              className="p-2 border border-primary/10 rounded-lg hover:bg-primary/5 text-textColor-muted"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-2 border border-primary/10 rounded-lg hover:bg-primary/5 text-textColor-muted"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Week Days Headers */}
        <div className="grid grid-cols-7 text-center border-b border-primary/5 pb-2 text-[9px] font-extrabold uppercase text-textColor-light tracking-wider">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>

        {/* Calendar Day Slots */}
        <div className="grid grid-cols-7 border-l border-t border-primary/5 rounded-lg overflow-hidden">
          {renderCalendarCells()}
        </div>
      </div>

      {/* Side list panel */}
      <div className="flex flex-col gap-4 bg-white p-5 rounded-2xl border border-primary/10 shadow-premium justify-between">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-extrabold text-textColor">Holidays List</h3>
              <p className="text-[10px] text-textColor-light">Upcoming schedules & special off dates</p>
            </div>
            <Button
              size="sm"
              onClick={() => {
                setHDate('');
                setHName('');
                setHType('festival');
                setIsModalOpen(true);
              }}
              className="rounded-xl h-8 text-[10px]"
              leftIcon={<Plus className="w-3.5 h-3.5" />}
            >
              Add Holiday
            </Button>
          </div>

          <div className="space-y-2.5 overflow-y-auto max-h-[300px] pr-1">
            {holidays.map((h) => (
              <div
                key={h.id}
                className="flex items-center justify-between p-2.5 rounded-xl border border-primary/5 hover:border-primary/15 transition-all bg-[#FFF8F2]/10 group"
              >
                <div>
                  <p className="text-xs font-bold text-textColor leading-tight">{h.name}</p>
                  <p className="text-[9px] font-bold text-textColor-muted mt-1 leading-none">
                    Date: {new Date(h.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                  <span
                    className={`text-[7px] font-extrabold px-1.5 py-0.5 rounded border inline-block mt-2 uppercase tracking-wider ${getHolidayCustomStyle(
                      h.name,
                      h.type
                    )}`}
                  >
                    {getTypeLabel(h.type)}
                  </span>
                </div>
                <button
                  onClick={() => handleDeleteConfirm(h.id, h.name)}
                  className="p-1.5 border border-primary/10 rounded-lg hover:bg-danger/5 text-textColor-light hover:text-danger opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="border-t border-primary/5 pt-4 flex flex-col gap-2 mt-4">
          <span className="text-[9px] font-extrabold uppercase tracking-wider text-textColor-muted">
            Event Types Legend
          </span>
          <div className="grid grid-cols-2 gap-2 text-[8px] font-extrabold">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded bg-danger" />
              <span className="text-textColor-muted">Festival</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded bg-primary-500" />
              <span className="text-textColor-muted">Weekly Off</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded bg-secondary" />
              <span className="text-textColor-muted">Maintenance</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded bg-purple-500" />
              <span className="text-textColor-muted">Custom</span>
            </div>
          </div>
        </div>
      </div>

      {/* Add Holiday Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-primary/10 shadow-premium w-full max-w-md overflow-hidden animate-scaleIn">
            <div className="flex justify-between items-center p-4 border-b border-primary/5">
              <h4 className="text-sm font-extrabold text-textColor">Schedule Holiday</h4>
              <button onClick={() => setIsModalOpen(false)} className="text-textColor-light hover:text-primary">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="p-5 flex flex-col gap-4">
              <Input
                label="Holiday Event Title"
                value={hName}
                onChange={(e) => setHName(e.target.value)}
                placeholder="e.g. Diwali Festival"
                required
              />
              <Input
                label="Date"
                type="date"
                value={hDate}
                onChange={(e) => setHDate(e.target.value)}
                required
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-extrabold uppercase tracking-wider text-textColor-muted">
                  Holiday Classification
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['festival', 'weekly_off', 'maintenance', 'custom'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setHType(t)}
                      className={`py-2 text-[10px] uppercase font-bold rounded-lg border transition-all duration-150 ${
                        hType === t
                          ? 'border-primary bg-primary/5 text-primary shadow-sm'
                          : 'border-primary/10 hover:bg-primary/5 text-textColor-muted'
                      }`}
                    >
                      {getTypeLabel(t)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-primary/5 mt-2">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="rounded-xl h-11">
                  Cancel
                </Button>
                <Button type="submit" className="rounded-xl h-11 bg-primary text-white hover:bg-primary-dark">
                  Add to Schedule
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
