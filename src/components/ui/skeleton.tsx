import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'light' | 'dark';
}

export const Skeleton: React.FC<SkeletonProps> = ({ className, variant = 'light', ...props }) => {
  return (
    <div
      className={twMerge(
        clsx(
          'rounded-xl animate-pulse',
          variant === 'light' ? 'bg-textColor/5' : 'bg-white/5',
          className
        )
      )}
      {...props}
    />
  );
};
