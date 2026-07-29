import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2.5 cursor-pointer select-none">
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            className={twMerge(
              clsx(
                'h-4 w-4 rounded border border-primary/20 bg-surface transition-all duration-200 outline-none',
                'focus:ring-2 focus:ring-primary/20 focus:ring-offset-0',
                'cursor-pointer accent-primary'
              ),
              className
            )}
            {...props}
          />
          {label && (
            <label
              htmlFor={checkboxId}
              className="text-sm font-medium text-textColor/80 cursor-pointer"
            >
              {label}
            </label>
          )}
        </div>
        {error && (
          <p className="text-xs text-danger font-medium mt-0.5" id={`${checkboxId}-error`}>
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
