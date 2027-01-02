import * as React from 'react';
import type { GtmCategory } from '@/types/catalogue';

export interface ProductMarkProps {
  name: string;
  category?: GtmCategory | string;
  size?: 'sm' | 'md' | 'lg';
  /** Optional local licensed logo asset path (e.g. "/logos/freshsales.svg"). External hotlinking is disallowed. */
  logoSrc?: string | null;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ProductMarkProps['size']>, string> = {
  sm: 'h-7 w-7 text-[11px] rounded',
  md: 'h-10 w-10 text-xs rounded-md',
  lg: 'h-12 w-12 text-sm rounded-md',
};

// Muted, WCAG AA high-contrast category color pairings (no gradients, no shadows).
const CATEGORY_TONE_CLASSES: Record<string, string> = {
  'CRM and Revenue Operations': 'border-indigo-700/25 bg-indigo-50 text-indigo-900',
  'Prospecting and Enrichment': 'border-sky-700/25 bg-sky-50 text-sky-900',
  'Sales Engagement and Outbound': 'border-violet-700/25 bg-violet-50 text-violet-900',
  'Marketing Automation and ABM': 'border-amber-700/30 bg-amber-50 text-amber-900',
  'Workflow Automation': 'border-emerald-700/25 bg-emerald-50 text-emerald-900',
  'Analytics and Attribution': 'border-slate-700/25 bg-slate-100 text-slate-900',
};

function getProductInitials(name: string): string {
  const cleaned = name
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (cleaned.length === 0) return '?';
  if (cleaned.length === 1) {
    return cleaned[0]!.slice(0, 2).toUpperCase();
  }
  return `${cleaned[0]![0]!}${cleaned[1]![0]!}`.toUpperCase();
}

/**
 * Trademark-safe product identity mark.
 *
 * No third-party vendor logo files exist in this repository; under D-018 / D-023
 * (Rule 5) and zero-third-party-request constraints, external vendor logos are
 * never scraped or hotlinked. Pass a local licensed path via `logoSrc` if
 * assets are later added under `public/logos/`.
 */
export function ProductMark({
  name,
  category,
  size = 'md',
  logoSrc,
  className = '',
}: ProductMarkProps) {
  const sizeClass = SIZE_CLASSES[size];
  const toneClass =
    (category && CATEGORY_TONE_CLASSES[category]) ||
    'border-slate-300 bg-slate-100 text-slate-900';

  if (logoSrc && logoSrc.startsWith('/')) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-border bg-surface ${sizeClass} ${className}`}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          alt=""
          className="h-full w-full object-contain p-1"
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 select-none items-center justify-center border font-mono font-bold tracking-tight ${sizeClass} ${toneClass} ${className}`}
      aria-hidden="true"
    >
      {getProductInitials(name)}
    </span>
  );
}
