/**
 * Canonical manifest of locally stored vendor logo assets for published products.
 *
 * All files live under `public/logos/` so zero external image requests occur at
 * runtime. Never add hotlinked `http(s)` URLs here.
 */
export interface VendorLogoAsset {
  src: string;
  vendorName: string;
  sourceUrl: string;
  sourceType: 'official-website' | 'wikimedia-commons' | 'simple-icons-cc0' | 'vectorlogo-zone';
}

export const VENDOR_LOGO_BY_SLUG: Readonly<Record<string, VendorLogoAsset>> = {
  freshsales: {
    src: '/logos/freshsales.svg',
    vendorName: 'Freshworks Inc.',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Freshworks-vector-logo.svg',
    sourceType: 'wikimedia-commons',
  },
  clay: {
    src: '/logos/clay.png',
    vendorName: 'Clay Software, Inc.',
    sourceUrl:
      'https://cdn.prod.website-files.com/61477f2c24a826836f969afe/6a3a92ab2ebcb50096cbd51a_dot-com_favicon_2026_512.png',
    sourceType: 'official-website',
  },
  instantly: {
    src: '/logos/instantly.png',
    vendorName: 'Foo Monk, LLC (dba Instantly)',
    sourceUrl:
      'https://cdn.prod.website-files.com/63860c8c65e7bef4a1eeebeb/63f62e4d1df86f1bf7f133d5_cleaned_rounded.png',
    sourceType: 'official-website',
  },
  'pabbly-connect': {
    src: '/logos/pabbly-connect.svg',
    vendorName: 'Magnet Brains Software Technology Pvt. Ltd.',
    sourceUrl: 'https://www.pabbly.com/assets/pabbly_icon.svg',
    sourceType: 'official-website',
  },
  mixpanel: {
    src: '/logos/mixpanel.svg',
    vendorName: 'Mixpanel, Inc.',
    sourceUrl: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/mixpanel.svg',
    sourceType: 'simple-icons-cc0',
  },
  'zoho-crm': {
    src: '/logos/zoho-crm.svg',
    vendorName: 'Zoho Corporation Pvt. Ltd.',
    sourceUrl: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/zoho.svg',
    sourceType: 'simple-icons-cc0',
  },
  apollo: {
    src: '/logos/apollo.svg',
    vendorName: 'ZenLeads Inc. d/b/a Apollo.io',
    sourceUrl: 'https://www.apollo.io/icon.svg',
    sourceType: 'official-website',
  },
  smartlead: {
    src: '/logos/smartlead.png',
    vendorName: '521 Products Pty Ltd',
    sourceUrl:
      'https://cdn.prod.website-files.com/6204a703ff61516512c04f55/6a6af43a310b5f2fbb4b5083_512.png',
    sourceType: 'official-website',
  },
  'customer-io': {
    src: '/logos/customer-io.svg',
    vendorName: 'Peaberry Software, Inc. dba Customer.io',
    sourceUrl: 'https://customer.io/favicon.svg',
    sourceType: 'official-website',
  },
  make: {
    src: '/logos/make.svg',
    vendorName: 'Celonis SE / Celonis, Inc. (Make)',
    sourceUrl: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/make.svg',
    sourceType: 'simple-icons-cc0',
  },
  'hubspot-crm': {
    src: '/logos/hubspot-crm.png',
    vendorName: 'HubSpot, Inc.',
    sourceUrl: 'https://www.hubspot.com/hubfs/HubSpot_Logos/HubSpot-Inversed-Favicon.png',
    sourceType: 'official-website',
  },
  pipedrive: {
    src: '/logos/pipedrive.png',
    vendorName: 'Pipedrive Inc.',
    sourceUrl:
      'https://cdn.dub-1.pipedriveassets.com/www-main-renderer/_next/static/media/favicon-196x196.98c71512.png',
    sourceType: 'official-website',
  },
  zoominfo: {
    src: '/logos/zoominfo.png',
    vendorName: 'ZoomInfo Technologies LLC',
    sourceUrl: 'https://cws-zoominfo-assets.zoominfo.com/Contentful/favicon/favicon-512x512-1.png',
    sourceType: 'official-website',
  },
  amplitude: {
    src: '/logos/amplitude.png',
    vendorName: 'Amplitude, Inc.',
    sourceUrl: 'https://amplitude.com/nextjs-public/favicon/apple-touch-icon.png',
    sourceType: 'official-website',
  },
  n8n: {
    src: '/logos/n8n.svg',
    vendorName: 'n8n GmbH',
    sourceUrl: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/n8n.svg',
    sourceType: 'simple-icons-cc0',
  },
  'plausible-analytics': {
    src: '/logos/plausible-analytics.svg',
    vendorName: 'Plausible Insights OÜ',
    sourceUrl: 'https://plausible.io/assets/images/icon/favicon.svg',
    sourceType: 'official-website',
  },
  posthog: {
    src: '/logos/posthog.svg',
    vendorName: 'PostHog, Inc.',
    sourceUrl: 'https://posthog.com/favicon.svg',
    sourceType: 'official-website',
  },
  workato: {
    src: '/logos/workato.svg',
    vendorName: 'Workato, Inc.',
    sourceUrl: 'https://www.vectorlogo.zone/logos/workato/workato-tile.svg',
    sourceType: 'vectorlogo-zone',
  },
  zapier: {
    src: '/logos/zapier.svg',
    vendorName: 'Zapier Inc.',
    sourceUrl: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/zapier.svg',
    sourceType: 'simple-icons-cc0',
  },
};

export function getVendorLogoPath(slug: string | null | undefined): string | null {
  if (!slug) return null;
  const entry = VENDOR_LOGO_BY_SLUG[slug.trim().toLowerCase()];
  if (!entry || !entry.src.startsWith('/logos/')) return null;
  return entry.src;
}
