import React from 'react';
import { dashboardDataService } from '../../../services/mock/dashboard.data';

export const WeatherWidget: React.FC = () => {
  const config = dashboardDataService.getActiveBranchConfig();
  const weather = config.weather;

  return (
    <div className="flex items-center p-4 bg-white rounded-2xl border border-primary/10 shadow-premium gap-3.5 select-none w-full sm:w-auto shrink-0">
      <div className="text-2xl w-9 h-9 flex items-center justify-center bg-primary/5 rounded-xl">
        {weather.icon}
      </div>
      <div>
        <div className="flex items-center gap-1.5 leading-none">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
            Weather • {config.name.split(' - ')[0]}
          </p>
        </div>
        <p className="text-sm font-extrabold text-textColor mt-1.5 leading-none flex items-center gap-1.5">
          <span>{weather.temp}°C</span>
          <span className="text-[11px] font-semibold text-textColor-muted">({weather.condition})</span>
        </p>
        <p className="text-[9px] font-bold text-primary mt-1 leading-none uppercase tracking-wider">
          {weather.footfallImpact}
        </p>
      </div>
    </div>
  );
};
