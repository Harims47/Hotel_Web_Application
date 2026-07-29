import React from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  action,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-primary/5 pb-5 select-none ${className}`}
    >
      <div>
        <h1 className="text-xl md:text-2xl font-extrabold font-sans tracking-tight text-textColor leading-none">
          {title}
        </h1>
        {description && (
          <p className="text-xs font-medium text-textColor-muted mt-2 leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="flex items-center gap-3.5 shrink-0">{action}</div>}
    </div>
  );
};
