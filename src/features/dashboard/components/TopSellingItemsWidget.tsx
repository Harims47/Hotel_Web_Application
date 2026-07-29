import React from 'react';
import { dashboardDataService } from '../../../services/mock/dashboard.data';

export const TopSellingItemsWidget: React.FC = () => {
  const items = dashboardDataService.getTopSellingItems();

  return (
    <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4">
      <div className="select-none">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-textColor">
          Top Selling Items
        </h2>
        <p className="text-[11px] text-textColor-muted mt-0.5">
          Best performing dishes by order counts
        </p>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.name}
            className="flex justify-between items-center group cursor-pointer p-1 rounded-xl hover:bg-primary/5 transition-colors duration-150 select-none"
          >
            <div className="flex items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-10 h-10 rounded-xl object-cover border border-primary/5 shadow-sm"
              />
              <div>
                <p className="text-xs font-bold text-textColor group-hover:text-primary transition-colors duration-150">
                  {item.name}
                </p>
                <p className="text-[10px] text-textColor-muted mt-0.5">
                  {item.category} • ₹{item.price}
                </p>
              </div>
            </div>
            <span className="text-xs font-extrabold text-textColor-muted px-2.5">
              {item.orders} orders
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
