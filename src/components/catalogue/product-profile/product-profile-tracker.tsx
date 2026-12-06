'use client';

import { useEffect } from 'react';
import { trackProductEvent } from '@/lib/analytics/events';

interface ProductProfileTrackerProps {
  productSlug: string;
  category: string;
  catalogMode: 'published' | 'prototype_demo';
}

export function ProductProfileTracker({
  productSlug,
  category,
  catalogMode,
}: ProductProfileTrackerProps) {
  useEffect(() => {
    trackProductEvent('product_profile_viewed', {
      product_slug: productSlug,
      category,
      catalog_mode: catalogMode,
    });
  }, [productSlug, category, catalogMode]);

  return null;
}
