import {
  getPublishedIndiaSuitability,
  getPublishedIntegrations,
  getPublishedPricingPlans,
  getPublishedProducts,
} from '@/lib/data/catalogue';
import { formatCurrency } from '@/lib/catalogue/pricing';
import {
  getIndiaSuitabilityIndicators,
  type IndiaSuitabilityIndicator,
} from '@/lib/catalogue/india-suitability';
import {
  getPlannedWorkflowSlots,
  getSyntheticWorkflowBlueprints,
} from '@/lib/workflows/prototype-workflows';
import {
  CATALOGUE_UPDATE_HISTORY,
  type CatalogueUpdateRecord,
} from '@/config/catalogue_updates';
import {
  CANONICAL_GTM_CATEGORIES,
  type GtmCategory,
  type PublicPricingPlan,
  type PublicProduct,
} from '@/types/catalogue';

export interface HomepageCategorySummary {
  category: GtmCategory;
  jobTitle: string;
  countLabel: string;
  count: number;
  productNames: string[];
  href: string;
}

export interface HomepageIndiaProcurementSummary {
  totalProducts: number;
  inrConfirmed: Array<{ slug: string; name: string }>;
  gstConfirmed: Array<{ slug: string; name: string }>;
  inrUnconfirmedCount: number;
  gstUnconfirmedCount: number;
}

export interface HomepageCatalogueExampleRow {
  slug: string;
  name: string;
  category: GtmCategory;
  pricingDisplay: string;
  pricingCurrency: string | null;
  pricingMeta: string;
  hasFreePlan: boolean;
  inrBilling: IndiaSuitabilityIndicator;
  gstInvoices: IndiaSuitabilityIndicator;
  lastVerifiedDate: string | null;
}

export interface HomepageComparisonSpecimen {
  href: string;
  left: HomepageCatalogueExampleRow & {
    apiStatus: string;
    integrationCount: number;
    contractingEntity: string;
  };
  right: HomepageCatalogueExampleRow & {
    apiStatus: string;
    integrationCount: number;
    contractingEntity: string;
  };
}

export interface HomepageWorkflowSummary {
  title: string;
  slug: string;
  summary: string;
  indicativeComplexity: string;
  stages: Array<{ stageNumber: number; shortLabel: string }>;
  plannedSlotCount: number;
}

export interface HomepageVerificationSummary {
  totalProducts: number;
  oldestVerifiedDate: string | null;
  newestVerifiedDate: string | null;
}

export interface HomepageCatalogueUpdateSummary {
  totalPublishedTools: number;
  latestBatchAddedCount: number;
  updatedAt: string | null;
  formattedUpdatedAt: string | null;
  reportingPeriod: string | null;
  headlineLabel: string;
  summary: string | null;
  historyCount: number;
}

function formatIsoDateLong(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

const JOB_LABEL_BY_CATEGORY: Record<
  GtmCategory,
  { jobTitle: string; singular: string; plural: string }
> = {
  'CRM and Revenue Operations': {
    jobTitle: 'Manage customers',
    singular: 'CRM tool',
    plural: 'CRM tools',
  },
  'Prospecting and Enrichment': {
    jobTitle: 'Find leads',
    singular: 'prospecting tool',
    plural: 'prospecting tools',
  },
  'Sales Engagement and Outbound': {
    jobTitle: 'Send outreach',
    singular: 'sales engagement tool',
    plural: 'sales engagement tools',
  },
  'Marketing Automation and ABM': {
    jobTitle: 'Nurture users',
    singular: 'marketing automation tool',
    plural: 'marketing automation tools',
  },
  'Workflow Automation': {
    jobTitle: 'Automate work',
    singular: 'automation tool',
    plural: 'automation tools',
  },
  'Analytics and Attribution': {
    jobTitle: 'Understand usage',
    singular: 'analytics tool',
    plural: 'analytics tools',
  },
};

function formatBillingBasisShort(basis?: string | null): string {
  const normalized = basis?.trim().toLowerCase();
  if (!normalized) return '';
  if (normalized === 'per user / per seat') return 'user';
  if (normalized === 'per volume / usage metric') return 'usage tier';
  if (normalized === 'per account') return 'account';
  if (normalized === 'flat rate') return 'flat';
  return basis!.trim().toLowerCase();
}

function formatBillingIntervalShort(interval?: string | null): string {
  const normalized = interval?.trim().toLowerCase();
  if (!normalized || normalized === 'not applicable') return '';
  if (normalized === 'monthly') return 'month';
  if (normalized === 'annual') return 'year';
  return interval!.trim().toLowerCase();
}

/**
 * Picks a single exact, verifiable representative plan for homepage display.
 * Prefers INR monthly paid plans when a vendor publishes INR plans, otherwise
 * selects the lowest numeric paid plan without converting currencies or intervals.
 */
function buildExamplePricing(
  plans: PublicPricingPlan[],
  product: PublicProduct
): {
  pricingDisplay: string;
  pricingCurrency: string | null;
  pricingMeta: string;
  hasFreePlan: boolean;
} {
  const hasFreePlan = Boolean(
    product.free_plan_available === true ||
      plans.some((p) => p.listed_price === 0 || p.plan_name.toLowerCase().includes('free'))
  );

  const paidPlans = plans.filter(
    (p): p is PublicPricingPlan & { listed_price: number; currency: string } =>
      typeof p.listed_price === 'number' &&
      p.listed_price > 0 &&
      typeof p.currency === 'string' &&
      p.currency.trim().length > 0
  );

  if (paidPlans.length === 0) {
    const isQuote = plans.some(
      (p) =>
        p.listed_price === null ||
        p.pricing_status?.toLowerCase().includes('quote') ||
        p.pricing_status?.toLowerCase().includes('contact')
    );
    if (isQuote) {
      return {
        pricingDisplay: 'Custom quote',
        pricingCurrency: null,
        pricingMeta: hasFreePlan ? 'Free tier listed' : 'Quote-based pricing',
        hasFreePlan,
      };
    }
    if (hasFreePlan) {
      return {
        pricingDisplay: 'Free tier listed',
        pricingCurrency: null,
        pricingMeta: 'No paid numeric rate listed',
        hasFreePlan: true,
      };
    }
    return {
      pricingDisplay: 'Not listed',
      pricingCurrency: null,
      pricingMeta: 'Check vendor pricing page',
      hasFreePlan: false,
    };
  }

  const inrPlans = paidPlans.filter((p) => p.currency.toUpperCase().trim() === 'INR');
  const pool = inrPlans.length > 0 ? inrPlans : paidPlans;

  // Prefer monthly plans inside the chosen currency pool when present so intervals stay clear
  const monthlyPool = pool.filter((p) => p.billing_interval?.toLowerCase().trim() === 'monthly');
  const candidatePool = monthlyPool.length > 0 ? monthlyPool : pool;

  const chosen = candidatePool.reduce((min, current) =>
    current.listed_price < min.listed_price ? current : min
  );

  const currencyCode = chosen.currency.toUpperCase().trim();
  const symbol = formatCurrency(currencyCode);
  const amount = chosen.listed_price.toLocaleString('en-US');
  const basisShort = formatBillingBasisShort(chosen.billing_basis);
  const intervalShort = formatBillingIntervalShort(chosen.billing_interval);
  const suffixParts = [basisShort, intervalShort].filter(Boolean);
  const suffix = suffixParts.length > 0 ? ` / ${suffixParts.join(' / ')}` : '';
  const priceToken =
    symbol.trim() === currencyCode ? `${symbol}${amount}` : `${symbol}${amount} ${currencyCode}`;

  const metaParts = [chosen.plan_name];
  if (hasFreePlan) metaParts.push('Free tier listed');

  return {
    pricingDisplay: `${priceToken}${suffix}`,
    pricingCurrency: currencyCode,
    pricingMeta: metaParts.join(' · '),
    hasFreePlan,
  };
}

function buildExampleRow(product: PublicProduct): HomepageCatalogueExampleRow {
  const plans = getPublishedPricingPlans(product.slug);
  const india = getPublishedIndiaSuitability(product.slug);
  const indiaIndicators = getIndiaSuitabilityIndicators(india);
  const pricing = buildExamplePricing(plans, product);

  return {
    slug: product.slug,
    name: product.name,
    category: product.category,
    pricingDisplay: pricing.pricingDisplay,
    pricingCurrency: pricing.pricingCurrency,
    pricingMeta: pricing.pricingMeta,
    hasFreePlan: pricing.hasFreePlan,
    inrBilling: indiaIndicators.inrBilling,
    gstInvoices: indiaIndicators.gstInvoices,
    lastVerifiedDate: product.last_verified_date ?? null,
  };
}

export function buildCategorySummaries(): HomepageCategorySummary[] {
  const published = getPublishedProducts();

  return CANONICAL_GTM_CATEGORIES.map((category) => {
    const matching = published.filter((p) => p.category === category);
    const meta = JOB_LABEL_BY_CATEGORY[category];
    const count = matching.length;
    const countLabel = `${count} ${count === 1 ? meta.singular : meta.plural}`;

    return {
      category,
      jobTitle: meta.jobTitle,
      countLabel,
      count,
      productNames: matching.map((p) => p.name),
      href: `/software?category=${encodeURIComponent(category)}`,
    };
  });
}

export function buildIndiaProcurementSummary(): HomepageIndiaProcurementSummary {
  const published = getPublishedProducts();
  const inrConfirmed: Array<{ slug: string; name: string }> = [];
  const gstConfirmed: Array<{ slug: string; name: string }> = [];

  for (const product of published) {
    const india = getPublishedIndiaSuitability(product.slug);
    const indicators = getIndiaSuitabilityIndicators(india);
    if (indicators.inrBilling.status === 'confirmed') {
      inrConfirmed.push({ slug: product.slug, name: product.name });
    }
    if (indicators.gstInvoices.status === 'confirmed') {
      gstConfirmed.push({ slug: product.slug, name: product.name });
    }
  }

  return {
    totalProducts: published.length,
    inrConfirmed,
    gstConfirmed,
    inrUnconfirmedCount: Math.max(0, published.length - inrConfirmed.length),
    gstUnconfirmedCount: Math.max(0, published.length - gstConfirmed.length),
  };
}

/**
 * Selects up to 6 real published products illustrating distinct pricing bases
 * and India billing/GST states without hardcoding values or exposing demo records.
 */
export function buildFeaturedCatalogueExamples(limit = 6): HomepageCatalogueExampleRow[] {
  const published = getPublishedProducts();
  if (published.length === 0) return [];

  const rows = published.map(buildExampleRow);
  const picked: HomepageCatalogueExampleRow[] = [];
  const seen = new Set<string>();

  const addIfNew = (row?: HomepageCatalogueExampleRow) => {
    if (!row || seen.has(row.slug) || picked.length >= limit) return;
    seen.add(row.slug);
    picked.push(row);
  };

  // 1. Confirmed INR + GST examples (up to 2)
  for (const row of rows) {
    if (row.inrBilling.status === 'confirmed' && row.gstInvoices.status === 'confirmed') {
      addIfNew(row);
      if (picked.length >= 2) break;
    }
  }

  // 2. GST confirmed with INR unknown (illustrates why the two attributes stay separate)
  addIfNew(
    rows.find(
      (row) => row.inrBilling.status === 'unknown' && row.gstInvoices.status === 'confirmed'
    )
  );

  // 3. Remaining slots: prefer distinct categories with unknown India attributes & concrete pricing
  const usedCategories = new Set(picked.map((r) => r.category));
  for (const row of rows) {
    if (picked.length >= limit) break;
    if (
      !usedCategories.has(row.category) &&
      row.inrBilling.status === 'unknown' &&
      row.pricingDisplay !== 'Not listed'
    ) {
      addIfNew(row);
      usedCategories.add(row.category);
    }
  }

  // 4. Fill any remaining slots in catalogue order
  for (const row of rows) {
    if (picked.length >= limit) break;
    addIfNew(row);
  }

  return picked;
}

export function buildComparisonSpecimen(): HomepageComparisonSpecimen | null {
  const published = getPublishedProducts();
  if (published.length < 2) return null;

  const rows = published.map(buildExampleRow);
  const withBoth = rows.find(
    (r) => r.inrBilling.status === 'confirmed' && r.gstInvoices.status === 'confirmed'
  );
  const gstOnly = rows.find(
    (r) => r.inrBilling.status === 'unknown' && r.gstInvoices.status === 'confirmed'
  );

  const leftRow = withBoth ?? rows[0]!;
  const rightRow =
    gstOnly && gstOnly.slug !== leftRow.slug
      ? gstOnly
      : rows.find((r) => r.slug !== leftRow.slug) ?? rows[1]!;

  const enrich = (row: HomepageCatalogueExampleRow) => {
    const product = published.find((p) => p.slug === row.slug)!;
    const india = getPublishedIndiaSuitability(row.slug);
    const ints = getPublishedIntegrations(row.slug);
    return {
      ...row,
      apiStatus: product.api_status ?? 'Unknown',
      integrationCount: ints.length,
      contractingEntity: india?.legal_contracting_entity?.trim() || 'Not documented',
    };
  };

  return {
    href: `/compare?products=${encodeURIComponent(`${leftRow.slug},${rightRow.slug}`)}`,
    left: enrich(leftRow),
    right: enrich(rightRow),
  };
}

export function getHomepageWorkflowSummary(): HomepageWorkflowSummary | null {
  const blueprints = getSyntheticWorkflowBlueprints();
  const primary = blueprints[0];
  if (!primary) return null;

  return {
    title: primary.title,
    slug: primary.slug,
    summary: primary.summary,
    indicativeComplexity: primary.indicativeComplexity,
    stages: primary.stages.map((s) => ({
      stageNumber: s.stageNumber,
      shortLabel: s.shortLabel,
    })),
    plannedSlotCount: getPlannedWorkflowSlots().length,
  };
}

export function getHomepageVerificationSummary(): HomepageVerificationSummary {
  const published = getPublishedProducts();
  const dates = published
    .map((p) => p.last_verified_date)
    .filter((d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}/.test(d))
    .sort();

  return {
    totalProducts: published.length,
    oldestVerifiedDate: dates[0] ?? null,
    newestVerifiedDate: dates[dates.length - 1] ?? null,
  };
}

/**
 * Combines the live published catalogue total with the latest explicit update record.
 * Only unique slugs currently present in `getPublishedProducts()` (and never `demo-*`
 * fixtures) are counted in `latestBatchAddedCount`.
 */
export function buildCatalogueUpdateSummary(
  history: readonly CatalogueUpdateRecord[] = CATALOGUE_UPDATE_HISTORY
): HomepageCatalogueUpdateSummary {
  const published = getPublishedProducts();
  const publishedSlugs = new Set(
    published
      .map((p) => p.slug.toLowerCase())
      .filter((slug) => !slug.startsWith('demo-'))
  );

  const sortedHistory = [...history].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt)
  );
  const latest = sortedHistory[0];

  if (!latest) {
    return {
      totalPublishedTools: published.length,
      latestBatchAddedCount: 0,
      updatedAt: null,
      formattedUpdatedAt: null,
      reportingPeriod: null,
      headlineLabel: 'tools available',
      summary: null,
      historyCount: 0,
    };
  }

  const countedSlugs = new Set<string>();
  for (const rawSlug of latest.addedProductSlugs) {
    const normalized = rawSlug.trim().toLowerCase();
    if (!normalized || normalized.startsWith('demo-')) continue;
    if (publishedSlugs.has(normalized)) {
      countedSlugs.add(normalized);
    }
  }

  return {
    totalPublishedTools: published.length,
    latestBatchAddedCount: countedSlugs.size,
    updatedAt: latest.updatedAt,
    formattedUpdatedAt: formatIsoDateLong(latest.updatedAt),
    reportingPeriod: latest.reportingPeriod,
    headlineLabel: latest.headlineLabel,
    summary: latest.summary ?? null,
    historyCount: sortedHistory.length,
  };
}
