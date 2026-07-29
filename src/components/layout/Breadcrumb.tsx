import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export const Breadcrumb: React.FC = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  const formatSegment = (segment: string) => {
    return segment
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  return (
    <nav aria-label="breadcrumb" className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-textColor-muted/80">
      <Link
        to="/dashboard"
        className="hover:text-primary transition-colors duration-200"
      >
        Restaurant
      </Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;

        // Skip adding "dashboard" segment twice if it's the home dashboard path
        if (name.toLowerCase() === 'dashboard' && index === 0 && pathnames.length > 1) {
          return null;
        }

        return (
          <React.Fragment key={routeTo}>
            <ChevronRight className="w-3.5 h-3.5 text-textColor-light/70" />
            {isLast ? (
              <span className="text-textColor font-bold">
                {formatSegment(name)}
              </span>
            ) : (
              <Link
                to={routeTo}
                className="hover:text-primary transition-colors duration-200"
              >
                {formatSegment(name)}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
