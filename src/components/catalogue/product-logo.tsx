import * as React from 'react';
import { getVendorLogoPath } from '@/lib/catalogue/vendor-logos';

export interface ProductLogoProps {
  slug?: string | null;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Set true when the logo stands alone without adjacent visible product name text. */
  decorative?: boolean;
  /** Optional explicit local asset path override (must start with `/logos/`). */
  logoSrc?: string | null;
  className?: string;
}

const CONTAINER_SIZE_CLASSES: Record<NonNullable<ProductLogoProps['size']>, string> = {
  xs: 'h-5 w-5 rounded-[3px] p-0.5',
  sm: 'h-7 w-7 rounded p-1',
  md: 'h-10 w-10 rounded-md p-1.5',
  lg: 'h-12 w-12 rounded-md p-1.5',
};

/**
 * Renders the verified local vendor logo file for a published product.
 *
 * - Serves exclusively from local `public/logos/*` assets (zero runtime third-party requests).
 * - Preserves original aspect ratio via `object-contain`.
 * - Never substitutes generated initials or generic icons when a logo is unavailable.
 */
export function ProductLogo({
  slug,
  name,
  size = 'md',
  decorative = true,
  logoSrc,
  className = '',
}: ProductLogoProps) {
  const resolvedSrc =
    logoSrc && logoSrc.startsWith('/logos/') ? logoSrc : getVendorLogoPath(slug);

  if (!resolvedSrc) {
    return null;
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-border bg-white ${CONTAINER_SIZE_CLASSES[size]} ${className}`}
      aria-hidden={decorative ? true : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={resolvedSrc}
        alt={decorative ? '' : `${name} logo`}
        className="h-full w-full object-contain"
        decoding="async"
      />
    </span>
  );
}
