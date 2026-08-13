import React, { useState } from 'react';
import { useCartStore } from '../store/cartStore';

const REGULAR_CUSTOMERS = [
  { name: 'Suresh Kumar', phone: '9443012345' },
  { name: 'Anitha Raj', phone: '9894054321' },
  { name: 'Rajesh Kuppusamy', phone: '9600198765' },
  { name: 'Vignesh S.', phone: '9789245612' },
];

export const CustomerSelector: React.FC = () => {
  const customerInfo = useCartStore((state) => state.customerInfo);
  const setCustomerInfo = useCartStore((state) => state.setCustomerInfo);

  const [isEditing, setIsEditing] = useState(false);

  const handleTypeSelect = (type: 'walk-in' | 'existing' | 'new') => {
    if (type === 'walk-in') {
      setCustomerInfo({ type, name: 'Walk-In Guest', phone: '' });
      setIsEditing(false);
    } else if (type === 'existing') {
      const first = REGULAR_CUSTOMERS[0];
      setCustomerInfo({ type, name: first.name, phone: first.phone });
      setIsEditing(true);
    } else {
      setCustomerInfo({ type, name: '', phone: '' });
      setIsEditing(true);
    }
  };

  const handleSelectExisting = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    const found = REGULAR_CUSTOMERS.find((c) => c.phone === val);
    if (found) {
      setCustomerInfo({ name: found.name, phone: found.phone });
    }
  };

  return (
    <div className="flex flex-col gap-2 select-none">
      <div className="flex justify-between items-center px-0.5">
        <span className="text-[9px] font-extrabold uppercase tracking-wider text-textColor-muted">
          Customer Binds
        </span>
        <span className="text-[8px] font-extrabold text-primary uppercase bg-primary/10 px-2 py-0.5 rounded">
          {customerInfo.type}
        </span>
      </div>

      {/* Compact Selector Tabs */}
      <div className="flex gap-1 p-0.5 rounded-lg bg-[#FFF8F2]/60 border border-primary/5">
        {(['walk-in', 'existing', 'new'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => handleTypeSelect(t)}
            className={`flex-1 py-1 rounded-md text-[9px] font-extrabold capitalize transition-all outline-none ${
              customerInfo.type === t
                ? 'bg-white text-primary shadow-sm border border-primary/5'
                : 'text-textColor-muted hover:text-primary'
            }`}
          >
            {t === 'walk-in' ? 'Walk-In' : t === 'existing' ? 'Regular' : 'New'}
          </button>
        ))}
      </div>

      {/* Compact input forms based on selections */}
      {isEditing && (
        <div className="flex flex-col gap-1.5 mt-0.5 animate-fadeIn">
          {customerInfo.type === 'existing' ? (
            <select
              value={customerInfo.phone}
              onChange={handleSelectExisting}
              className="h-8 w-full px-2 rounded-lg border border-primary/10 bg-white text-[10px] font-bold text-textColor focus:outline-none"
            >
              {REGULAR_CUSTOMERS.map((c) => (
                <option key={c.phone} value={c.phone}>
                  {c.name} ({c.phone})
                </option>
              ))}
            </select>
          ) : (
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="text"
                placeholder="Name"
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({ name: e.target.value })}
                className="h-8 w-full px-2 text-[10px] font-bold rounded-lg border border-primary/10 bg-white focus:outline-none focus:border-primary/30"
              />
              <input
                type="text"
                placeholder="Phone"
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({ phone: e.target.value })}
                className="h-8 w-full px-2 text-[10px] font-bold rounded-lg border border-primary/10 bg-white focus:outline-none focus:border-primary/30"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
