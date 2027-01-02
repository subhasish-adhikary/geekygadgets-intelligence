'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export function buildDescribedBy(
  baseId: string,
  hasHint: boolean,
  hasError: boolean
): string | undefined {
  const ids: string[] = [];
  if (hasError) ids.push(`${baseId}-error`);
  if (hasHint) ids.push(`${baseId}-hint`);
  return ids.length > 0 ? ids.join(' ') : undefined;
}

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  required = false,
  hint,
  error,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <label
        htmlFor={id}
        className="block text-base font-medium leading-[1.4] text-foreground"
      >
        {label}
        {required && (
          <span className="ml-0.5 text-destructive" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-[13px] font-medium leading-[1.4] text-destructive"
        >
          {error}
        </p>
      )}
      {hint && (
        <p id={`${id}-hint`} className="text-[13px] leading-[1.4] text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}

export const NativeSelect = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      'flex h-10 w-full rounded-md border border-input bg-surface px-3 py-1.5 text-base leading-[1.4] text-foreground shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
      className
    )}
    {...props}
  >
    {children}
  </select>
));
NativeSelect.displayName = 'NativeSelect';

export const NativeTextarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'flex min-h-[84px] w-full rounded-md border border-input bg-surface px-3 py-2 text-base leading-[1.55] text-foreground shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
      className
    )}
    {...props}
  />
));
NativeTextarea.displayName = 'NativeTextarea';
