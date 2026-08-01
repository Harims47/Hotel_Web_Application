import React from 'react';
import { useCRMStore } from '../store/crmStore';
import { Calendar, Users, Landmark } from 'lucide-react';

export const ReservationsHistory: React.FC = () => {
  const { customers } = useCRMStore();

  const reservationLogs = [
    { name: 'Rajesh Kumar K.', date: '2026-07-28', table: 'Table 4 (Veg Ground)', pax: 4, status: 'Completed' },
    { name: 'Priya Muthuraman', date: '2026-07-29', table: 'Table 12 (AC Hall)', pax: 2, status: 'Completed' },
    { name: 'Karthik Raja S.', date: '2026-07-30', table: 'Table 2 (Veg Ground)', pax: 6, status: 'Completed' }
  ];

  return (
    <div className="flex flex-col gap-6 select-none animate-fadeIn">
      <div>
        <h3 className="text-sm font-black uppercase tracking-wider text-textColor leading-none">
          Customer Table Reservations History
        </h3>
        <p className="text-[10px] text-textColor-light font-bold mt-0.5 uppercase tracking-wide">
          Manage customer table bookings schedules, cancellation records, and seating area preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Table list */}
        <div className="lg:col-span-8 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Calendar className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Past & Future Seating Reservations
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] font-bold text-textColor text-left border-collapse">
              <thead>
                <tr className="border-b border-primary/10 bg-[#FFF8F2]/30 uppercase text-[8.5px] text-textColor-muted h-10">
                  <th className="py-2.5 px-4">Client</th>
                  <th className="py-2.5 text-center">Date</th>
                  <th className="py-2.5 text-center">Allocated Table</th>
                  <th className="py-2.5 text-center">Party Size</th>
                  <th className="py-2.5 text-right pr-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {reservationLogs.map((res, idx) => (
                  <tr key={idx} className="border-b border-primary/5 h-14 hover:bg-slate-50/50">
                    <td className="py-3 px-4 text-slate-850 font-black">{res.name}</td>
                    <td className="py-3 text-center text-textColor-light">{res.date}</td>
                    <td className="py-3 text-center text-primary font-black">{res.table}</td>
                    <td className="py-3 text-center text-textColor-muted">{res.pax} Guests</td>
                    <td className="py-3 text-right pr-4">
                      <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider bg-success/10 text-success">
                        {res.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Favorite Seating card */}
        <div className="lg:col-span-4 bg-white border border-primary/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 border-b border-primary/5 pb-2.5">
            <Users className="w-4 h-4 text-primary shrink-0" />
            <h4 className="text-xs font-black uppercase text-textColor tracking-wider">
              Seating Preferences
            </h4>
          </div>

          <div className="flex flex-col gap-3 text-[9.5px] font-bold text-textColor-light uppercase tracking-wider">
            <div className="flex justify-between items-center">
              <span>Favorite Area</span>
              <span className="text-slate-805 font-black">AC Hall Room (62%)</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>No-Show Rate</span>
              <span className="text-danger font-black">2.4% Average</span>
            </div>
            <div className="flex justify-between items-center border-t border-primary/5 pt-2">
              <span>Average Party size</span>
              <span className="text-slate-800 font-extrabold">3.8 Guests</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
