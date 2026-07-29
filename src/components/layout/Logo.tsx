import React from 'react';
import { ChefHat } from 'lucide-react';
import { useRestaurantStore } from '../../features/restaurant/store/restaurantStore';

interface LogoProps {
  className?: string;
  iconClassName?: string;
  iconOnly?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  iconClassName = '',
  iconOnly = false,
}) => {
  const profileName = useRestaurantStore((state) => state.profile.name);
  const logoUrl = useRestaurantStore((state) => state.profile.logoUrl);

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {logoUrl ? (
        <img
          src={logoUrl}
          alt={profileName}
          className={`w-10 h-10 rounded-xl object-cover shadow-premium border border-primary/10 ${iconClassName}`}
        />
      ) : (
        <div
          className={`flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-premium relative overflow-hidden group ${iconClassName}`}
        >
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <ChefHat className="w-5.5 h-5.5 relative z-10 animate-pulse" />
        </div>
      )}
      {!iconOnly && (
        <div className="flex flex-col max-w-[200px]">
          <span className="font-sans text-sm font-extrabold tracking-tight text-textColor leading-none truncate">
            {profileName}
          </span>
          <span className="text-[9px] font-semibold uppercase tracking-wider text-textColor-muted mt-1 leading-none">
            Restaurant OS
          </span>
        </div>
      )}
    </div>
  );
};
