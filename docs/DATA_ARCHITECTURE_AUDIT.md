# Phase 3A: Data Architecture Audit & Software Catalogue Technical Discovery

**Document:** `docs/DATA_ARCHITECTURE_AUDIT.md`  
**Milestone:** Phase 3A (Data Architecture Audit and Software Catalogue Technical Discovery)  
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`  
**Branch:** `architecture/phase-3a-data-architecture-audit`  
**Base Commit:** `78d71af40691e37f619a10fe164b4c7577709740` (`main` post-PR #18 merge commit)
**Governance PR State:** PR #18 merged into `main` via commit `78d71af40691e37f619a10fe164b4c7577709740`
**Date:** 18 November 2026  
**Status:** Canonical Technical Architecture Specification & Discovery Baseline  

---

## 1. Executive Summary

### 1.1 Objective & Context
GeekyGadgets Intelligence has concluded its research foundation phase across four manual product profiling batches (Batches 1, 2, 3, and 5) alongside the Phase 2 Batch 4 source eligibility and legal scope review and two public signal pilots, achieving 66.7% candidate coverage (20 of 30 candidate products) across six canonical B2B GTM software categories. Batch 4 was an eligibility and legal boundary assessment rather than a product dataset batch.

Before implementing the user-facing Software Catalogue (`/software`), Product Profile detail pages (`/software/[slug]`), and Product Comparison Engine (`/compare`), this technical audit establishes the source-backed architecture specification. 

This is strictly a technical audit and data-discovery milestone. It introduces zero modifications to `src/`, research datasets, generators, validators, or regression suites, and avoids premature database provisioning.

### 1.2 Core Audit Findings

1. **Current Candidate Universe State (30 Products / 100.0% Accounted For):**
   - **20 Products Profiled (66.7%):** Delivered across Batch 1 (Freshsales, Clay, Instantly, Pabbly Connect, Mixpanel; PR #9), Batch 2 (Zoho CRM, Apollo.io, Smartlead.ai, Customer.io, Make; PR #12), Batch 3 (HubSpot CRM, Pipedrive, ZoomInfo; PR #14), and Batch 5 (Zapier, n8n, Workato, PostHog, Amplitude, Plausible Analytics, June.so; PR #17). Field-level confidence and reviewer status distinctions are preserved; publication eligibility remains subject to source-specific clearance. The existence of a product profile in research records confers neither automatic claim verification nor automatic publication permission.
   - **Conditionally Cleared for Internal Research (2 products / 6.7%):** Lemlist (`cand_out_003`) and ActiveCampaign (`cand_mkt_002`) conditionally approved strictly for private internal research under an explicit steering committee approval prerequisite (Batch 4 source eligibility review; PR #16).
   - **Administrative Factual-Storage Holds (7 products / 23.3%):** LeadSquared (`cand_crm_004`), Lusha (`cand_pro_003`), Hunter.io (`cand_pro_004`), Saleshandy (`cand_out_004`), Outreach (`cand_out_005`), WebEngage (`cand_mkt_004`), and Factors.ai (`cand_mkt_005`) retained on administrative hold with strictly zero research records.
   - **Legally Gated (1 product / 3.3%):** Brevo (`cand_mkt_003`) retained under legal gate due to broad automated-agent and scraping restrictions in Brevo Terms of Use (Section 5.4 / 8.2).

2. **Research Dataset Entity Totals (Programmatically Audited):**
   - **Vendors:** 20 corporate entities across 4 product profiling batches (Batches 1, 2, 3, and 5).
   - **Products:** 20 software products across 6 canonical categories.
   - **Pricing Plans:** 123 structured plans (97 publicly listed, 20 custom/quote-based, 6 requiring verification).
   - **Integrations:** 78 integration records (59 native, 7 third-party, 7 webhook, 5 API).
   - **India Suitability Records:** 20 records (100% evaluated across all 8 discrete operational dimensions, backed by 160 claim-level evidence links).
   - **Evidence Sources:** 170 sources (133 batch sources + 7 public signals sources + 30 buyer-pain sources).
   - **Fact Evidence:** 523 claim-level evidence records (485 batch records + 8 public signals records + 30 buyer-pain records).
   - **Public Signals:** 8 public technology signals across 7 organizations.
   - **Buyer-Pain Signals:** 30 buyer-pain signals structured into 5 recurrence clusters (25 signals) and 5 unclustered observations.
   - **Referential Integrity:** 100% verified foreign key consistency; 0 broken references across the entire repository.

3. **Publication Safety Guardrail & Governance Posture:**
   - **100% of fact-level evidence records (523 records) are currently marked `publication_status: "Internal only"`.**
   - **100% of public technology signals (8 records) and buyer-pain signals (30 records) are marked `publication_status: "Internal only"`.**
   - **The audit has not established blanket commercial republication permission.** Applicable contractual restrictions and source-specific reuse limitations must be reviewed separately.
   - Publication of source-derived information is contingent upon source-specific commercial republication clearances, documented reuse permissions, and explicit field-level eligibility verification. Factual status does not confer automatic republication authorization; all internal evidence excerpts, reviewer notes, and unverified attributes remain strictly restricted. Product profile existence confers neither automatic verification nor automatic publication permission.
   - Raw excerpts (`evidence_excerpt`), verbatim quotes from proprietary vendor documentation, and internal reviewer notes must **never** be exposed in public catalogue API/UI responses.

4. **Schema Evolution & Drift:**
   - The research data dictionary progressed through three distinct versions: v1.4.0 (Batches 1 & 2), v1.5.3 (Batch 3 & Public Signals), and v1.5.4 (Batch 5 & Buyer-Pain).
   - Property variations exist in `vendors.json` (`official_website` vs `website_url`, `headquarters_country` vs `hq_country`), `pricing_plans.json` (`documented_limits` vs `usage_limits`), and `integrations.json` (`target_system` vs `target_product_or_service`).
   - A normalized application typing and data-sanitization layer must bridge these historical schema variations before rendering catalogue pages.

5. **Recommended Data Access Architecture:**
   - **Build-Time Compiled Static TypeScript/JSON Data Modules** with a dedicated pre-build sanitization pipeline.
   - Eliminates external database network latency, zero database operational cost, instant Vercel edge delivery, improved change traceability through Git history, and logical separation between internal research records and public catalogue payloads. Static delivery reduces external runtime dependencies and improves change traceability, but does not itself establish security isolation or eliminate leakage risk; those outcomes depend on the Phase 3B pre-build sanitizer, explicit allowlists, and passed artifact-scanning tests.
   - Managed database provisioning (PostgreSQL / Supabase / Neon) is formally deferred to Phase 5 when user accounts, custom saved stacks, and collaborative workflows are introduced.

---

## 2. Existing Application Inventory

### 2.1 Framework & Runtime Environment
- **Framework:** Next.js 16.4.6 (App Router with Turbopack).
- **Core Library:** React 19.3.0 and React DOM 19.3.0.
- **Language:** TypeScript 5 with strict mode enabled (`tsconfig.json`).
- **Validation Engine:** Zod 4.6.7 (Note: Zod v4 syntax and API).
- **Test Runner:** Vitest 5.1.0 with JSDOM 29.1.1 and React Testing Library 16.3.3.
- **Linter:** ESLint 9 with `eslint-config-next` 16.4.6.
- **Build System:** Next.js static build (`npm run build`), generating static HTML pages and client chunks.

### 2.2 Design System & Styling Tokens
The application utilizes Tailwind CSS v4 configured via `@import "tailwindcss";` and `@theme inline` in `src/app/globals.css`. Design tokens are bound to root CSS custom variables:

| Token | CSS Variable | Hex / Value | Semantic Role |
|---|---|---|---|
| Background | `--background` | `#f8fafc` | App canvas background (Slate 50) |
| Surface | `--surface` | `#ffffff` | Card, container, and dialog background |
| Foreground | `--foreground` | `#0f172a` | Primary text color (Slate 900) |
| Muted | `--muted` | `#f1f5f9` | Subdued surface and button hover (Slate 100) |
| Muted Foreground | `--muted-foreground` | `#64748b` | Secondary text and helper labels (Slate 500) |
| Border | `--border` | `#e2e8f0` | Dividers, card borders, table rules (Slate 200) |
| Input | `--input` | `#cbd5e1` | Form field borders (Slate 300) |
| Ring | `--ring` | `#4f46e5` | Accessibility focus ring (Indigo 600) |
| Primary | `--primary` | `#4f46e5` | Brand accent and primary CTA buttons |
| Primary Foreground | `--primary-foreground` | `#ffffff` | Text on primary brand buttons |
| Secondary | `--secondary` | `#f1f5f9` | Secondary button backgrounds |
| Secondary Foreground | `--secondary-foreground` | `#0f172a` | Text on secondary buttons |
| Accent | `--accent` | `#eef2ff` | Active navigation pill background (Indigo 50) |
| Accent Foreground | `--accent-foreground` | `#3730a3` | Active navigation text (Indigo 700) |
| Destructive | `--destructive` | `#be123c` | Error alerts and destructive actions (Rose 700) |
| Destructive Foreground | `--destructive-foreground` | `#ffffff` | Text on destructive elements |
| Border Radius | `--radius` | `0.375rem` | Base corner rounding (6px) |

Fonts are imported via `next/font/google`:
- `--font-sans`: `Geist` (latin subset) with fallback to system sans-serif.
- `--font-mono`: `Geist_Mono` (latin subset) with fallback to monospace.

### 2.3 Shared UI Component Library (`src/components/ui/`)
All UI components are built with clean accessibility primitives and `class-variance-authority`:
- `badge.tsx`: Supports variants `default`, `secondary`, `destructive`, `outline`, and `prototype` (amber border/background for research status).
- `button.tsx`: Implements `Slot` from `@radix-ui/react-slot` (`asChild` pattern), supporting variants `default`, `destructive`, `outline`, `secondary`, `ghost`, and `link` across sizes `default`, `sm`, `lg`, and `icon`.
- `card.tsx`: Composable container primitives: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter`.
- `input.tsx`: Accessible HTML input styled with focus rings and disabled states.
- `separator.tsx`: Wraps `@radix-ui/react-separator` with horizontal and vertical orientation support.

### 2.4 Layout Components (`src/components/layout/`)
- `site-header.tsx`: Sticky top navigation bar featuring the GeekyGadgets Intelligence wordmark, a desktop `PrimaryNavigation` bar, a prototype indicator badge, and a `MobileNavigation` drawer.
- `site-footer.tsx`: 4-column footer detailing platform objectives, module navigation links, copyright, and explicit editorial independence disclosures.
- `primary-nav.tsx`: Desktop navigation bar (Client Component) utilizing Next.js `usePathname()` to compute active route styling (`bg-accent text-accent-foreground font-semibold`).
- `mobile-nav.tsx`: Accessible mobile slide-out drawer (Client Component) featuring:
  - React 19 render-phase route-change synchronization (`prevPathname !== pathname`).
  - Safe body scroll lock management (`document.body.style.overflow = "hidden"`).
  - Complete Tab and Shift+Tab focus trap cycle.
  - Escape key listener restoring focus to the hamburger toggle trigger button.
- `page-container.tsx`: Responsive layout wrapper with size variants `narrow` (`max-w-4xl`), `default` (`max-w-7xl`), and `wide` (`max-w-screen-2xl`).
- `page-heading.tsx`: Reusable header component rendering breadcrumb/eyebrows, title, description, badge, and an optional action slot with a border separator.
- `module-placeholder.tsx`: Standardized card rendering planned module capability lists, phase indicators, and explicit disclaimers regarding zero mock data.
- `skip-link.tsx`: Accessible `sr-only focus:not-sr-only` skip link anchoring directly to `#main-content`.

### 2.5 Server vs. Client Component Boundaries
- **Server Components (Default):** All 8 route pages, root layout, 404 page, `SiteHeader`, `SiteFooter`, `PageContainer`, `PageHeading`, `ModulePlaceholder`, `SkipLink`, and all 5 UI components are pure Server Components. They produce zero client-side JavaScript overhead.
- **Client Components (`"use client"`):** Strictly limited to two navigation components requiring client hooks:
  1. `src/components/layout/primary-nav.tsx` (`usePathname`)
  2. `src/components/layout/mobile-nav.tsx` (`usePathname`, `useState`, `useEffect`, `useRef`)

### 2.6 Metadata, SEO & Crawling Posture
- Global metadata template configured in `src/app/layout.tsx`:
  - `title`: `{ default: "GeekyGadgets Intelligence | GTM Technology Decision Support", template: "%s | GeekyGadgets Intelligence" }`
  - `description`: `"India-first GTM technology intelligence platform for B2B SaaS companies, growth teams, and marketing agencies."`
  - `robots`: Hardcoded `{ index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } }` preventing premature search engine indexing while in prototype/research phase.
- Route-level metadata defined in `robots.ts` and dynamic `generateMetadata` handlers in `src/app/software/[slug]/page.tsx` and `src/app/workflows/[slug]/page.tsx`.

### 2.7 Current Loading, Error, and Not-Found Handling
- **Not-Found:** Fully implemented in `src/app/not-found.tsx` with centered card, 404 status indicator, and return navigation buttons.
- **Error Handling (Architectural Gap):** `src/app/error.tsx` and `src/app/global-error.tsx` are **not** currently implemented. Uncaught runtime errors will bubble to Next.js default error handlers.
- **Loading States (Architectural Gap):** `src/app/loading.tsx` is **not** currently implemented. Dynamic routes currently rely on server rendering without progressive streaming skeletons.

---

## 3. Route and Component Map

The following matrix documents the complete routing and component architecture:

| Route Path | File Location | Render Type | Direct Dependencies | Shared UI Primitives | Current State & Behavior |
|---|---|---|---|---|---|
| `/` | `src/app/page.tsx` | Server Component | `PageContainer` | `Card`, `Badge`, `Button`, Lucide Icons | Renders platform hero, 4 core pillar cards, and the 6-dimension India-Aware lens card. |
| `/software` | `src/app/software/page.tsx` | Server Component | `PageContainer`, `PageHeading`, `ModulePlaceholder` | `Card`, `Badge`, `Button` | Static shell outlining planned Phase 2/3 structured catalogue capabilities. |
| `/software/[slug]` | `src/app/software/[slug]/page.tsx` | Server Component (Async Params) | `PageContainer`, `PageHeading` | `Card`, `Badge`, `Button`, Lucide Icons | Dynamic route shell displaying product slug, "Verified Data Pending" card, and planned evidence structure. |
| `/compare` | `src/app/compare/page.tsx` | Server Component | `PageContainer`, `PageHeading`, `ModulePlaceholder` | `Card`, `Badge`, `Button` | Static shell describing planned Phase 3 side-by-side evaluation matrices. |
| `/stack-builder` | `src/app/stack-builder/page.tsx` | Server Component | `PageContainer`, `PageHeading`, `ModulePlaceholder` | `Card`, `Badge`, `Button` | Architectural overview of planned Phase 4 deterministic recommendation engine inputs and outputs. |
| `/workflows` | `src/app/workflows/page.tsx` | Server Component | `PageContainer`, `PageHeading`, `ModulePlaceholder` | `Card`, `Badge`, `Button` | Static shell listing 5 planned Phase 5 foundational implementation blueprints. |
| `/workflows/[slug]` | `src/app/workflows/[slug]/page.tsx` | Server Component (Async Params) | `PageContainer`, `PageHeading` | `Card`, `Badge`, `Button`, Lucide Icons | Dynamic route shell displaying workflow blueprint slug and planned data-flow ledger. |
| `/research` | `src/app/research/page.tsx` | Server Component | `PageContainer`, `PageHeading`, `ModulePlaceholder` | `Card`, `Badge`, `Button` | Static shell describing planned Phase 6 benchmark studies and empirical expenditure reports. |
| `not-found` | `src/app/not-found.tsx` | Server Component | `PageContainer` | `Card`, `Button`, Lucide Icons | Centered 404 message with navigational CTAs to `/` and `/software`. |
| `/robots.txt` | `src/app/robots.ts` | Route Handler | `next` metadata types | None | Outputs standard robots.txt instructions. |

---

## 4. Research Dataset Inventory

### 4.1 Programmatic File-by-File Audit
The table below documents the exact entity and record counts across all active research datasets in `data/research/`, verified programmatically via local file-system inspection:

| Dataset Directory | `vendors.json` | `products.json` | `pricing_plans.json` | `integrations.json` | `india_suitability.json` | `evidence_sources.json` | `fact_evidence.json` | Pilot-Specific Files | Total Records |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|---|:---:|
| `batch-1` | 5 | 5 | 44 | 19 | 5 | 25 | 150 | — | 253 |
| `batch-2` | 5 | 5 | 35 | 23 | 5 | 44 | 125 | — | 242 |
| `batch-3` | 3 | 3 | 17 | 15 | 3 | 13 | 71 | — | 125 |
| `batch-5` | 7 | 7 | 27 | 21 | 7 | 51 | 139 | — | 259 |
| **Batch Subtotals** | **20** | **20** | **123** | **78** | **20** | **133** | **485** | — | **879** |
| `public-signals-pilot` | — | — | — | — | — | 7 | 8 | 8 (`public_technology_signals.json`) | 23 |
| `buyer-pain-pilot` | — | — | — | — | — | 30 | 30 | 30 (`buyer_pain_signals.json`)<br>10 cluster elements (`recurrence_clusters.json`: 5 themes, 5 unclustered) | 100 |
| **Pilot Subtotals** | **0** | **0** | **0** | **0** | **0** | **37** | **38** | **48** | **123** |
| **Grand Totals** | **20** | **20** | **123** | **78** | **20** | **170** | **523** | **48** | **1,002** |

> [!NOTE]
> **Local Execution & Verification Notice:** The entity and record totals above were verified via local execution of an audit utility (`scratch/audit_datasets.js`). CI workflows currently validate individual batch schemas and regression suites; establishing a permanent, reproducible repository-level count and foreign-key audit utility is recommended as a Phase 3B implementation task.

### 4.2 Candidate Universe Breakdown by Category (30 Products)
The 30-product universe established in `docs/PHASE_1_2_PRODUCT_UNIVERSE.md` and reconciled in `docs/PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md` is distributed across the six canonical GTM categories:

```
┌──────────────────────────────────────────────────────────────────────────┐
│                   30-PRODUCT CANDIDATE UNIVERSE (100.0%)                  │
├───────────────────────────────┬──────────────────────────────────────────┤
│ 20 Products Profiled (66.7%)  │ Unprofiled / Gated (10 products / 33.3%) │
├───────────────────────────────┼──────────────────────────────────────────┤
│ CRM & RevOps (4)              │ Administrative Factual-Storage Hold (7)  │
│ Prospecting & Enrichment (3)  │   LeadSquared, Lusha, Hunter.io,         │
│ Sales Engagement (2)          │   Saleshandy, Outreach, WebEngage,       │
│ Marketing Automation (1)      │   Factors.ai                             │
│ Workflow Automation (5)       │ Conditional Approval - Batch 4 (2)       │
│ Analytics & Attribution (5)   │   Lemlist, ActiveCampaign                │
│                               │ Legally Gated (1)                        │
│                               │   Brevo                                  │
└───────────────────────────────┴──────────────────────────────────────────┘
```

| Canonical Category Name | Category Slug | Profiled Products (20) | Remaining / Gated Candidates (10) | Total Category Count |
|---|---|---|---|:---:|
| **CRM and Revenue Operations** | `crm-revenue-operations` | Freshsales, Zoho CRM, HubSpot CRM, Pipedrive (4) | LeadSquared (`cand_crm_004`, Hold) | 5 |
| **Prospecting and Enrichment** | `prospecting-enrichment` | Clay, Apollo.io, ZoomInfo (3) | Lusha (`cand_pro_003`, Hold), Hunter.io (`cand_pro_004`, Hold) | 5 |
| **Sales Engagement and Outbound** | `sales-engagement-outbound` | Instantly, Smartlead.ai (2) | Lemlist (`cand_out_003`, Conditional), Saleshandy (`cand_out_004`, Hold), Outreach (`cand_out_005`, Hold) | 5 |
| **Marketing Automation and ABM** | `marketing-automation-abm` | Customer.io (1) | ActiveCampaign (`cand_mkt_002`, Conditional), Brevo (`cand_mkt_003`, Gated), WebEngage (`cand_mkt_004`, Hold), Factors.ai (`cand_mkt_005`, Hold) | 5 |
| **Workflow Automation** | `workflow-automation` | Pabbly Connect, Make, Zapier, n8n, Workato (5) | — | 5 |
| **Analytics and Attribution** | `analytics-attribution` | Mixpanel, Amplitude, June.so, Plausible Analytics, PostHog (5) | — | 5 |
| **Total Universe** | — | **20 Profiled (66.7%)** | **10 Unprofiled (33.3%)** | **30 (100.0%)** |

### 4.3 Profiled Products Directory
The 20 profiled products, their vendor affiliations, slugs, and primary categories:

| Product ID | Product Brand Name | URL Slug | Vendor ID | Registered Vendor Corporate Name | Primary Category |
|---|---|---|---|---|---|
| `prod_freshsales` | Freshsales | `freshsales` | `ven_freshworks` | Freshworks Inc. | CRM and Revenue Operations |
| `prod_clay` | Clay | `clay` | `ven_clay` | Clay Software, Inc. | Prospecting and Enrichment |
| `prod_instantly` | Instantly | `instantly` | `ven_instantly` | Instantly Technologies Inc. | Sales Engagement and Outbound |
| `prod_pabbly_connect` | Pabbly Connect | `pabbly-connect` | `ven_magnet_brains` | Magnet Brains Software Technology Pvt. Ltd. | Workflow Automation |
| `prod_mixpanel` | Mixpanel | `mixpanel` | `ven_mixpanel` | Mixpanel, Inc. | Analytics and Attribution |
| `prod_zoho_crm` | Zoho CRM | `zoho-crm` | `ven_zoho` | Zoho Corporation Pvt. Ltd. | CRM and Revenue Operations |
| `prod_apollo` | Apollo.io | `apollo` | `ven_apollo` | ZenProspect, Inc. dba Apollo.io | Prospecting and Enrichment |
| `prod_smartlead` | Smartlead.ai | `smartlead` | `ven_smartlead` | 521 Products Pty Ltd | Sales Engagement and Outbound |
| `prod_customerio` | Customer.io | `customer-io` | `ven_customerio` | Peaberry Software, Inc. dba Customer.io | Marketing Automation and ABM |
| `prod_make` | Make | `make` | `ven_make` | Celonis SE | Workflow Automation |
| `prod_hubspot_crm` | HubSpot CRM | `hubspot-crm` | `ven_hubspot` | HubSpot, Inc. | CRM and Revenue Operations |
| `prod_pipedrive` | Pipedrive | `pipedrive` | `ven_pipedrive` | Pipedrive Inc. | CRM and Revenue Operations |
| `prod_zoominfo` | ZoomInfo | `zoominfo` | `ven_zoominfo` | ZoomInfo Technologies LLC | Prospecting and Enrichment |
| `prod_amplitude` | Amplitude | `amplitude` | `ven_amplitude` | Amplitude, Inc. | Analytics and Attribution |
| `prod_june` | June.so | `june` | `ven_june` | June Inc. | Analytics and Attribution |
| `prod_n8n` | n8n | `n8n` | `ven_n8n` | n8n GmbH | Workflow Automation |
| `prod_plausible` | Plausible Analytics | `plausible-analytics` | `ven_plausible` | Plausible Insights OÜ | Analytics and Attribution |
| `prod_posthog` | PostHog | `posthog` | `ven_posthog` | PostHog, Inc. | Analytics and Attribution |
| `prod_workato` | Workato | `workato` | `ven_workato` | Workato, Inc. | Workflow Automation |
| `prod_zapier` | Zapier | `zapier` | `ven_zapier` | Zapier Inc. | Workflow Automation |

### 4.4 Pricing Plans Distribution (123 Plans)
Pricing facts reflect primary vendor listings in original currencies without currency synthesis:
- **`Publicly listed`:** 97 plans (78.9%) with explicit numeric price points.
- **`Custom / quote-based`:** 20 plans (16.3%) representing enterprise tiers with `listed_price: null`.
- **`Requires verification`:** 6 plans (4.9%) representing gated or dynamic usage-based packages.
- **Currencies Documented:** USD (106 plans), INR (15 plans across Zoho CRM, Freshsales, and Pabbly Connect), EUR (2 plans).

### 4.5 Integration Mechanisms Distribution (78 Integrations)
Interoperability mechanisms are categorized by technical architecture:
- **`Native integration`:** 59 records (75.6%) — vendor-maintained first-party connectors.
- **`Third-party connector`:** 7 records (9.0%) — iPaaS and ecosystem partner connectors.
- **`Webhook support`:** 7 records (9.0%) — HTTP POST event delivery endpoints.
- **`API access`:** 5 records (6.4%) — REST/GraphQL programmatic access.
- **Data Flow Directions:** `Bi-directional` (38), `Outbound` (25), `Inbound` (11), `Scenario-dependent` (4).
- **Execution Trigger Models:** `Event` (32), `Polling` (18), `Mixed` (16), `Scheduled` (10), `Manual` (2).

---

## 5. Data Model and Entity Relationships

### 5.1 Mermaid Entity-Relationship Diagram

```mermaid
erDiagram
    VENDOR ||--o{ PRODUCT : "owns and develops (1:N)"
    VENDOR ||--o{ VENDOR_LEGAL_ENTITY : "registers (1:N)"
    PRODUCT ||--o{ PRICING_PLAN : "packages into (1:N)"
    PRODUCT ||--o{ INTEGRATION : "interoperates via (1:N)"
    PRODUCT ||--|| INDIA_SUITABILITY : "evaluated under (1:1)"
    PRODUCT ||--o{ FACT_EVIDENCE : "substantiated by (1:N)"
    VENDOR ||--o{ FACT_EVIDENCE : "substantiated by (1:N)"
    PRICING_PLAN ||--o{ FACT_EVIDENCE : "substantiated by (1:N)"
    INTEGRATION ||--o{ FACT_EVIDENCE : "substantiated by (1:N)"
    INDIA_SUITABILITY ||--o{ FACT_EVIDENCE : "substantiated by (1:N)"
    EVIDENCE_SOURCE ||--o{ FACT_EVIDENCE : "cites (1:N)"
    PUBLIC_TECHNOLOGY_SIGNAL ||--o{ FACT_EVIDENCE : "grounded in (1:N)"
    BUYER_PAIN_SIGNAL ||--o{ FACT_EVIDENCE : "grounded in (1:N)"
    RECURRENCE_CLUSTER ||--o{ BUYER_PAIN_SIGNAL : "synthesizes (1:N)"

    VENDOR {
        string vendor_id PK
        string vendor_name
        string hq_country
        string website_url
        string company_type
        string vendor_status
    }

    PRODUCT {
        string product_id PK
        string vendor_id FK
        string product_name
        string slug UK
        string primary_category
        string[] secondary_category
        string product_url
        string product_description
        string[] primary_use_cases
        string[] target_customer_segments
        string deployment_type
        string API_status
        string free_plan_status
        string trial_status
    }

    PRICING_PLAN {
        string pricing_id PK
        string product_id FK
        string plan_name
        number listed_price
        string currency
        string billing_interval
        string billing_basis
        integer minimum_seats
        string usage_limits
        boolean annual_commitment
        string tax_treatment
        string pricing_status
        string pricing_source
        date verification_date
    }

    INTEGRATION {
        string integration_id PK
        string product_id FK
        string target_product_or_service
        string integration_type
        string data_flow_direction
        string trigger_model
        string plan_dependency
        string API_documentation_url
        string verification_status
        string evidence_reference FK
    }

    INDIA_SUITABILITY {
        string product_id PK, FK
        string legal_contracting_entity
        string INR_billing_status
        string GST_invoice_status
        string support_region
        string support_hours
        string India_data_coverage
        string data_residency_options
        string local_availability
        string evidence_reference FK
        string[] evidence_references FK
    }

    EVIDENCE_SOURCE {
        string source_id PK
        string hostname
        string source_category
        string source_permission_status
        string exact_source_url
        date accessed_on
        string access_method
        string metadata_verification_method
        string research_use_permission
        string reuse_restriction
        string source_verification_status
    }

    FACT_EVIDENCE {
        string evidence_id PK
        string entity_type
        string entity_id FK
        string field_name
        string claim_value
        string claim_type
        string source_id FK
        string source_section
        string evidence_excerpt
        string reviewer_status
        string evidence_type
        date verified_at
        string confidence
        string publication_status
    }

    PUBLIC_TECHNOLOGY_SIGNAL {
        string signal_id PK
        string organisation_name
        string organisation_website
        string signal_type
        string product_name
        string product_category
        string source_url
        string confidence
        string limitations
        string publication_status
    }

    BUYER_PAIN_SIGNAL {
        string pain_signal_id PK
        string evidence_classification
        string problem_category
        string problem_summary
        string affected_workflow
        string affected_product_name
        string source_type
        string geographic_scope
        string confidence
        string limitations
        string publication_status
    }

    RECURRENCE_CLUSTER {
        string cluster_id PK
        string theme_title
        string problem_category
        string[] signal_ids FK
    }
```

### 5.2 Referential Integrity Verification
An exhaustive programmatic check across all JSON files confirmed **zero broken foreign key references**:
1. Every `products.vendor_id` resolves to a valid record in `vendors.json`.
2. Every `pricing_plans.product_id` resolves to a valid record in `products.json`.
3. Every `integrations.product_id` resolves to a valid record in `products.json`, and every `integrations.evidence_reference` resolves to a valid record in `fact_evidence.json`.
4. Every `india_suitability.product_id` resolves 1:1 with `products.json`, and all 160 elements in `evidence_references` arrays resolve to valid records in `fact_evidence.json`.
5. Every `fact_evidence.source_id` resolves to a valid record in `evidence_sources.json`.
6. Every `associated_legal_entities.evidence_reference` in `vendors.json` resolves to a valid record in `fact_evidence.json`.

---

## 6. TypeScript and Zod Schema Mapping

### 6.1 Schema Drift Across Historical Batches
Because the research program spanned multiple weeks and milestones, the schema evolved additively. The application layer must account for the following field discrepancies:

| Entity | Field in Batch 1 & 2 (v1.4.0) | Field in Batch 3 (v1.5.3) | Field in Batch 5 (v1.5.4) | Normalization / Canonical Mapping |
|---|---|---|---|---|
| **Vendor** | `official_website` | `website_url` | `website_url` | Canonicalize to `website_url`. Fallback to `official_website`. |
| **Vendor** | `headquarters_country` | `hq_country` | `hq_country` | Canonicalize to `hq_country`. Fallback to `headquarters_country`. |
| **Vendor** | `company_type`, `vendor_status` | Omitted | Omitted | Optional properties on canonical `Vendor` type. |
| **Vendor** | `source_reference` | Omitted (uses legal entities) | Omitted (uses legal entities) | Optional property; resolve primary evidence from legal entity array. |
| **Vendor** | Omitted | `candidate_id`, `slug` | `candidate_id`, `slug` | Optional candidate tracking metadata; canonicalize `slug`. |
| **Product** | Omitted | `candidate_id` | `candidate_id` | Optional candidate reference string. |
| **Pricing** | `documented_limits` | `usage_limits` | `usage_limits` | Canonicalize to `usage_limits`. Fallback to `documented_limits`. |
| **Integration** | `target_system` | `target_product_or_service` | `target_product_or_service` | Canonicalize to `target_name`. In Batch 1, `target_system` represents broad endpoints or systems; in Batches 2, 3, 5, `target_product_or_service` and `target_product_name` distinguish specific integrated software products from broad target systems. |
| **Integration** | `directionality` | `directionality` & `data_flow_direction` | `directionality` & `data_flow_direction` | Canonicalize to `data_flow_direction`. Fallback to `directionality` (verified 100% identical in Batches 2, 3, 5). |
| **Integration** | Omitted | `trigger_model` | `trigger_model` | Optional property; normalized to `null` for Batch 1. Explicit `'Unknown'` values in Batches 2, 3, 5 remain explicit research findings and are never used as a default for unrecorded Batch 1 fields. |
| **Integration** | Omitted | `API_documentation_url` | `API_documentation_url` | Optional property; normalized to `null` for Batch 1. |
| **Evidence Source** | Baseline (7 fields) | Extended (12 fields) | Extended (12 fields) | Optional governance fields on `EvidenceSource` interface. |
| **Fact Evidence** | Baseline (11 fields) | Extended with `reviewer_status`, `evidence_type` | Extended with `source_section` | Optional fields; `source_section` defaults to `null` for Batches 1–3. |

### 6.2 Proposed Unified TypeScript Domain Interfaces
The following TypeScript interfaces must be created in `src/types/research.ts` (or `src/types/catalogue.ts`) to provide unified typing across all batches:

```typescript
// Canonical 6 GTM Categories
export type GtmCategory =
  | 'CRM and Revenue Operations'
  | 'Prospecting and Enrichment'
  | 'Sales Engagement and Outbound'
  | 'Marketing Automation and ABM'
  | 'Workflow Automation'
  | 'Analytics and Attribution';

export type DeploymentType = 'Cloud / SaaS' | 'Self-hosted' | 'Hybrid' | 'Desktop App';
export type ApiStatus = 'Documented Public API' | 'Private / Partner API only' | 'No API / Undocumented';
export type FreePlanStatus = 'Available' | 'Unavailable' | 'Not Applicable';
export type TrialStatus = 'Free Trial Available' | 'Credit Card Required Trial' | 'No Trial' | 'Unknown';

export interface AssociatedLegalEntity {
  entity_name: string;
  jurisdiction: string;
  entity_role: string;
  evidence_reference: string;
  registered_address?: string | null;
}

export interface Vendor {
  vendor_id: string;
  vendor_name: string;
  hq_country: string;
  website_url: string;
  candidate_id?: string;
  slug?: string;
  company_type?: string;
  vendor_status?: string;
  associated_legal_entities: AssociatedLegalEntity[];
  source_reference?: string;
}

export interface Product {
  product_id: string;
  vendor_id: string;
  candidate_id?: string;
  product_name: string;
  slug: string;
  primary_category: GtmCategory;
  secondary_category?: string[];
  product_url: string;
  product_description: string;
  primary_use_cases: string[];
  target_customer_segments: string[];
  deployment_type: DeploymentType;
  API_status: ApiStatus;
  free_plan_status: FreePlanStatus;
  trial_status: TrialStatus;
}

export type PricingStatus = 'Publicly listed' | 'Custom / quote-based' | 'Requires verification' | 'Unavailable' | 'Unknown';
export type TaxTreatment = 'Tax Exclusive' | 'Tax Inclusive' | 'GST Documented / Added at Checkout' | 'Unknown';

export interface PricingPlan {
  pricing_id: string;
  product_id: string;
  plan_name: string;
  listed_price: number | null;
  currency: string | null;
  billing_interval: string;
  billing_basis: string;
  minimum_seats: number | null;
  usage_limits?: string | null;
  documented_limits?: string | null;
  annual_commitment: boolean | null;
  tax_treatment: TaxTreatment;
  pricing_status: PricingStatus;
  pricing_source: string;
  verification_date: string;
}

export type IntegrationType = 'Native integration' | 'API access' | 'Webhook support' | 'Third-party connector' | 'Unverified compatibility';
export type DataFlowDirection = 'Inbound' | 'Outbound' | 'Bi-directional' | 'Scenario-dependent' | 'Unknown';
export type TriggerModel = 'Event' | 'Polling' | 'Scheduled' | 'Manual' | 'Mixed' | 'Unknown';

export interface Integration {
  integration_id: string;
  product_id: string;
  target_name: string;
  target_product_name?: string | null;
  target_product_or_service?: string;
  target_system?: string;
  integration_type: IntegrationType;
  data_flow_direction: DataFlowDirection;
  directionality?: string;
  trigger_model?: TriggerModel | null;
  plan_dependency: string;
  API_documentation_url?: string | null;
  verification_status: 'Verified' | 'Vendor-claimed' | 'Community-reported' | 'Unverified';
  evidence_reference: string;
}

export type DiscreteSuitabilityStatus = 'confirmed' | 'vendor-claimed' | 'unknown' | 'not_applicable';

export interface IndiaSuitability {
  product_id: string;
  legal_contracting_entity: string;
  INR_billing_status: DiscreteSuitabilityStatus;
  GST_invoice_status: DiscreteSuitabilityStatus;
  support_region: string;
  support_hours: string;
  India_data_coverage: string;
  data_residency_options: string;
  local_availability: string;
  evidence_reference: string;
  evidence_references: string[];
}
```

### 6.3 Zod Validator Implementation Strategy
The repository currently uses Zod `v4.6.7`. When implementing runtime validators in Phase 3B:
1. Avoid deprecated Zod v3 methods.
2. Build schema transformers that map legacy field names (`documented_limits` $\rightarrow$ `usage_limits`, `headquarters_country` $\rightarrow$ `hq_country`, `target_system` / `target_product_or_service` $\rightarrow$ `target_name`, missing `trigger_model` $\rightarrow$ `null`) into the canonical structure during loading.
3. Validate datasets at build time to fail the build immediately if research data fails contract compliance.

---

## 7. Publication Eligibility Matrix & Data Safety Contract

### 7.1 Four-Dimension Governance Framework & State Normalization
The audit enforces a strict operational distinction between internal research permissions and external publication rights across four distinct operational dimensions:

```
┌────────────────────────────────────────────────────────────────────────┐
│                   FOUR-DIMENSION DATA GOVERNANCE MODEL                 │
├────────────────────────────────────────────────────────────────────────┤
│ 1. Source Access Permission: Human viewing vs automated crawling      │
│ 2. Factual Storage Permission: Recording verified facts internally     │
│ 3. Republication Permission: Distributing synthesized factual claims   │
│ 4. Asset / Excerpt Reproduction: Quoting verbatim text / screenshots   │
└────────────────────────────────────────────────────────────────────────┘
```

1. **Permission to Access and View a Source:** Evaluated under Dimension 1 of `docs/SOURCE_REGISTER.md`. All 20 profiled products were inspected strictly via `approved_manual_only` human browser review.
2. **Permission to Record Facts Internally:** Evaluated under `Factual Storage` (Dimension 5). Capturing objective numbers, tiers, limits, and compatibility in internal JSON files is an internal research activity.
3. **Permission to Commercially Republish Factual Claims:** Evaluated under `Commercial Republication` (Dimension 6). **The audit has not established blanket commercial republication permission.** Applicable contractual restrictions, terms of use, and source-specific reuse limitations must be reviewed separately. Original editorial synthesis does not automatically remove source reuse restrictions.
4. **Permission to Reproduce Excerpts, Assets, or Documentation:** Verbatim excerpts, raw documentation text, screenshots, trademarks, and logos are subject to vendor terms, copyright, and trademark boundaries.

> [!WARNING]
> **Strict Operational Governance Rules:**
> - Do **not** treat `approved_manual_only` as republication authorization.
> - Do **not** treat `Factual Storage: Allowed` as `Commercial Republication: Allowed`.
> - Do **not** infer republication rights merely from the fact that a claim is factual or non-copyrightable.
> - No legal clearance should be inferred from manual viewing or internal factual storage approval.
> - This technical audit is an operational and architecture specification, **not** a formal legal opinion.

#### Canonical Publication Eligibility Taxonomy
The audit strictly normalizes publication eligibility to five discrete states:
1. `approved_for_publication`: Documented affirmative source-specific clearance for commercial republication.
2. `internal_only`: Factual information or evidence restricted strictly to internal research storage.
3. `permission_required`: Information awaiting source-specific commercial republication clearance or licence terms review.
4. `restricted`: Information prohibited or restricted from downstream publication by contract or source terms.
5. `unknown`: Publication eligibility is unassessed, indeterminate, or lacks necessary evidence.

**Default operational behavior is DENY.** No intermediate "conditional" state exists; records pending review are classified strictly as `permission_required` or `unknown`.

#### Decoupling Publication Eligibility from Claim Verification
Publication eligibility governs downstream distribution rights and must remain strictly decoupled from claim verification, which evaluates factual support against cited source documentation:
- `Verified against source`: Claim is completely and unambiguously supported by cited documentation.
- `Partially supported`: Claim is directionally supported or synthesized from multiple parameters, but lacks explicit documentation for a specific nuance.
- `Unable to verify`: Source is unavailable, paywalled, or indeterminate.
- Confidence tiers: `High`, `Medium`, `Low`, `Unknown`.

Crucial safeguards:
- A `Verified against source` claim does **not** grant or imply publication permission.
- An unverified claim must **never** become a public confirmed attribute.
- Publication requires that both claim verification AND publication eligibility (`approved_for_publication`) are independently satisfied.
- Verification timestamps, reviewer status, and confidence metadata are public only when each metadata field has its own `approved_for_publication` decision. Publication approval of the underlying claim does not automatically authorize every associated metadata field.

### 7.2 Publication Eligibility Matrix

All proposed public disclosures are evaluated under the five canonical states:

| Data Classification / Field | Publication Eligibility State | Governance Conditions & Required Verifications |
|---|:---:|---|
| **Product Factual Metadata** (`name`, `slug`, `category`, `description`, `use_cases`, `customer_segments`, `deployment`, `API_status`) | `permission_required` | Awaiting source-specific commercial republication clearance. Public use requires: (1) identifiable supporting source references, (2) confirmed source-specific commercial republication eligibility, (3) original editorial synthesis without verbatim copying of marketing text, and (4) verified claim status. If source terms restrict reuse, default to `internal_only` or `restricted`. |
| **Vendor Corporate Facts** (`vendor_name`, `hq_country`, `website_url`) | `permission_required` | Public corporate registration facts; requires verified source references and confirmed source-specific commercial republication clearance without proprietary directory reuse restrictions. |
| **Pricing Plan Facts** (`plan_name`, `listed_price`, `currency`, `billing_interval`, `minimum_seats`, `usage_limits`, `tax_treatment`) | `permission_required` | Preserves original listed currency and documented billing basis; quote-based tiers must not contain estimated numeric pricing; requires verified official pricing page source and source terms permitting commercial reference. |
| **Integration Compatibility** (`target_product_or_service`, `integration_type`, `direction`, `trigger_model`, `plan_dependency`) | `permission_required` | Technical interoperability facts; requires verified official documentation references and absence of proprietary connector terms. |
| **India Suitability Attributes** (INR billing, GST invoicing, support hours, data residency) | `permission_required` | Displays discrete verified status badges; requires verified official documentation references; never flattened into a synthetic score. |
| **Unknown / Unverified Attributes** | `unknown` | Must be displayed with explicit `"Unknown"` or `"Requires verification"` badges; never converted into confirmed public claims or simulated estimates; publication eligibility itself must be approved before public display. |
| **Verification Timestamps, Reviewer Status & Confidence Metadata** (`verification_date`, `reviewer_status`, `confidence`) | `permission_required` | Verification timestamps, reviewer status, and confidence metadata are public only when each metadata field has its own `approved_for_publication` decision. Publication approval of the underlying claim does not automatically authorize every associated metadata field. Preserves field-level confidence (`High` / `Medium` / `Low` / `Unknown`) and reviewer status (`Verified against source` / `Partially supported` / `Unable to verify`) distinctions without exposing private researcher annotations. |
| **Batch 5 Evidence Sources with `internal_research_only_no_republication`** | `restricted` | **STRICTLY EXCLUDED.** Must not be treated as publicly cleared. |
| **All Fact Evidence Records Marked `Internal only` (523 records)** | `internal_only` | **STRICTLY EXCLUDED.** Cannot be returned through public API/UI responses. |
| **Raw Evidence Excerpts (`evidence_excerpt`)** | `restricted` | **STRICTLY EXCLUDED.** Contains verbatim text quotes from vendor docs that may trigger copyright or republication restrictions. |
| **Internal Reviewer Notes (`notes`)** | `internal_only` | **STRICTLY EXCLUDED.** Internal methodology notes and researcher annotations must remain strictly private. |
| **Public Adoption Signals Pilot Records** | `internal_only` | **STRICTLY EXCLUDED.** Restricted to internal research; excluded from Phase 3 public catalogue. |
| **Buyer-Pain Signals Pilot Records** | `internal_only` | **STRICTLY EXCLUDED.** Sourced from Reddit/GitHub/Community threads; restricted to internal research; excluded from Phase 3 public catalogue. |
| **Unapproved / Held Candidates (10 products)** | `restricted` | **STRICTLY EXCLUDED.** Zero records exist in research batches; must never enter public catalogue outputs. |

### 7.3 Proposed Publication Eligibility Contract

To enforce data safety in the application layer, the catalogue pipeline must operate under an explicit publication eligibility contract:

1. **Explicit Allowlist Generation:** Every public field in the generated catalogue schema must be populated through an explicit allowlist mapping. No wholesale passthrough of internal research objects is permitted.
2. **Default-Deny Policy:** For any field with missing, restricted, or unresolved publication permission:
   - Exclude it from public output.
   - Do not infer or assume permission.
   - Do not silently substitute internal-only evidence.
   - Fail build-time validation when a required eligibility decision is missing.
3. **Decoupled Product-Level Exposure:** An `Internal only` fact evidence record cannot be returned through public API/UI responses. A separate, explicitly approved product-level data record may only be exposed when all fields included in that record independently satisfy the publication eligibility contract.
4. **Product-Level Derivation:** Product-level publication and claim verification must be derived from explicit field-level decisions, not assumed or inferred from a product profile's existence in the research universe. The existence of a profiled product in research records confers neither automatic claim verification nor automatic publication permission.
5. **Metadata Field Authorization:** Verification timestamps, reviewer status, and confidence metadata are public only when each metadata field has its own `approved_for_publication` decision. Publication approval of the underlying claim does not automatically authorize every associated metadata field.

### 7.4 Mandatory Phase 3B Acceptance Test Gates

The data access architecture must not be described as physically isolated until the following specific acceptance tests are implemented, automated, and passed in Phase 3B:

1. **Sanitizer Allowlist Tests:** Unit tests verifying that only fields explicitly declared on the public allowlist are included in generated public catalogue datasets.
2. **Rejection Tests for Restricted/Unknown States:** Tests asserting that records or fields marked `internal_only`, `restricted`, `permission_required`, or `unknown` are rejected and excluded from public outputs.
3. **Missing Source Reference Rejection Tests:** Tests asserting that any fact lacking an identifiable, registered source reference fails validation immediately.
4. **Missing Commercial Republication Permission Tests:** Tests asserting that data originating from hostnames without verified `Commercial Republication` eligibility cannot be transformed into public output.
5. **Leakage Prevention Tests:** Tests asserting that `evidence_excerpt`, `notes`, `source_section`, and raw researcher annotations are completely absent from generated public JSON, static HTML, RSC payloads, and client JavaScript bundles.
6. **Production Artifact Scans:** Automated post-build inspection scanning all generated HTML files, RSC payloads, and JS chunks in `.next/` to ensure zero internal evidence keys or excerpts appear.
7. **Sentinel String Tests:** Automated test injecting unique synthetic sentinel strings (e.g. `SENTINEL_INTERNAL_NOTE_XYZ`) into internal fixture fields and asserting that grep across all build artifacts produces zero matches.

---

## 8. Data Access Architecture Proposal

### 8.1 Evaluated Architecture Options

```
┌────────────────────────────────────────────────────────────────────────┐
│                   DATA ACCESS ARCHITECTURE OPTIONS                     │
├────────────────────────────────┬───────────────────────────────────────┤
│ Option 1: Static JSON Modules  │ Pre-compiled TypeScript/JSON modules. │
│ Option 2: Server Filesystem    │ Runtime fs.readFile in RSC.           │
│ Option 3: Managed Database     │ External PostgreSQL (Supabase/Neon).  │
│ Option 4: Hybrid Static + DB   │ Static catalogue + dynamic DB state.  │
└────────────────────────────────┴───────────────────────────────────────┘
```

The four architectural patterns were evaluated across eight operational criteria:

| Evaluation Dimension | Option 1: Static JSON Modules (Pre-compiled) | Option 2: Server Filesystem Access (`fs.readFile`) | Option 3: Managed Database (PostgreSQL / Supabase) | Option 4: Hybrid Static + Database |
|---|---|---|---|---|
| **1. Runtime Performance** | **Fast (illustrative estimate: in-memory or build-time inlined data access, eliminating runtime database roundtrips).** | Fast (illustrative estimate: filesystem reads, but incurs I/O on cold executions). | Moderate (illustrative estimate: network roundtrips and connection pool overhead). | Mixed (illustrative estimate: static catalogue combined with database queries). |
| **2. Deployment Complexity** | **Zero.** Zero external services, zero connection string secrets, zero database connection pool limits. | Low. Requires ensuring raw JSON files are included in Vercel lambda bundles. | High. Requires DB provisioning, migrations, VPC/pooling, and secret rotation. | Very High. Requires dual maintenance of static files and live database. |
| **3. Version Control & Auditability** | **High change traceability (100% in Git).** Every product, price, and suitability update is tracked via signed commits in repository history. Static delivery improves change traceability, but does not itself establish security isolation or eliminate leakage risk. | High change traceability (100% in Git). Matches Option 1. | Poor. Database state drifts from repository commit history unless sync pipelines exist. | Mixed. Research in Git, user state in DB. |
| **4. Data Update Frequency** | **Ideal for weekly/monthly research cycles.** Rebuild triggered via Vercel webhook on git push. | Matches Option 1. | Suited for continuous second-by-second updates (unnecessary for research data). | Suited for mixed cadence. |
| **5. Referential Integrity** | Enforced by existing CI regression suites (`validate_batch_*` scripts run before merge). | Enforced by CI suites before merge. | Enforced via foreign key database constraints. | Enforced across both layers. |
| **6. Query Flexibility** | High for prototype scale (20–30 products). In-memory `.filter()`, `.map()`, and `.sort()` operations are estimated to execute in low single-digit milliseconds (illustrative target, unbenchmarked). | High for prototype scale. In-memory queries. | Maximum. Full SQL indexing, full-text search, complex joins, dynamic aggregations. | Maximum. SQL for dynamic features. |
| **7. Cost at Prototype Scale** | **$0 / month.** Zero infrastructure cost on standard Vercel tier. | **$0 / month.** Zero infrastructure cost. | **Illustrative estimate: ~$15–$50 / month.** Managed DB hosting, connection pooler, backup storage (preliminary unbenchmarked estimate, not a verified vendor quote; actual costs depend on provider and usage). | **Illustrative estimate: ~$15–$50 / month.** (preliminary unbenchmarked estimate). |
| **8. Security & Publication Controls** | **Dependent on Phase 3B gates.** Static delivery reduces external runtime dependencies and improves change traceability, but does not itself establish security isolation or eliminate leakage risk. Those outcomes depend on the Phase 3B sanitizer, allowlists and passed artifact-scanning tests. | Moderate. Requires defensive coding in RSC to prevent leaking internal fields. | Moderate. Requires row-level security (RLS) or view masks to prevent leaking internal tables. | Moderate. |

> [!NOTE]
> **Architecture Comparison Qualification:** Static delivery reduces external runtime dependencies and improves change traceability, but does not itself establish security isolation or eliminate leakage risk. Those outcomes depend strictly on the Phase 3B pre-build sanitizer, explicit field allowlists, and passed artifact-scanning tests.

---

## 9. Recommended Architecture

### 9.1 The Decision: Option 1 (Static TypeScript/JSON Data Modules)
For Phase 3 (Software Catalogue & Comparison MVP), **Option 1 (Static TypeScript/JSON Data Modules compiled at build time)** is decisively recommended.

### 9.2 Architecture & Data Flow

```
┌────────────────────────────────────────────────────────────────────────┐
│                   PHASE 3 STATIC DATA PIPELINE                         │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│   data/research/batch-*                                                │
│   (Canonical Research Records: Raw Excerpts, Internal Notes)           │
│                           │                                            │
│                           ▼ [Pre-build Sanitization Script]            │
│   scripts/build_catalogue_dataset.ts                                   │
│   - Validates referential integrity                                    │
│   - Resolves historical batch schema drift                             │
│   - Strips internal excerpts & notes via allowlist                     │
│   - Applies publication eligibility contract                           │
│                           │                                            │
│                           ▼                                            │
│   src/data/catalogue/                                                  │
│   - products.json (Sanitized public catalogue)                         │
│   - vendors.json                                                       │
│   - pricing.json                                                       │
│   - integrations.json                                                  │
│   - india_suitability.json                                             │
│                           │                                            │
│                           ▼ [Typed Data Access Layer]                  │
│   src/lib/data/catalogue.ts                                            │
│   - getCatalogueProducts()                                             │
│   - getProductBySlug(slug)                                             │
│   - getProductPricing(productId)                                       │
│   - getProductIntegrations(productId)                                  │
│   - getProductIndiaSuitability(productId)                              │
│   - compareProducts(slugs[])                                           │
│                           │                                            │
│                           ▼                                            │
│   Next.js 16 Server Components                                         │
│   /software  |  /software/[slug]  |  /compare                          │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

### 9.3 Why Avoid Premature Database Provisioning?
1. **Scale Reality (Illustrative, Unbenchmarked Estimates):** The 20 profiled products, 123 pricing tiers, and 78 integration records comprise approximately 350 KB of uncompressed JSON across research directories. In-memory data access during static build or server execution is estimated at low single-digit milliseconds, eliminating external database network hops during prototype validation. (Note: These figures are illustrative estimates rather than benchmarked production measurements.)
2. **Editorial Governance:** The primary value of GeekyGadgets Intelligence is claim-level verification and auditability. Maintaining data in Git ensures that every price correction or suitability revision is subject to code review, automated regression tests, and exact blame tracking.
3. **Simplicity:** Eliminates ORM configuration (Prisma/Drizzle), connection pool management, database migrations, and cloud hosting costs during prototype validation.

### 9.4 Future Migration Path (Phase 5 / 6)
When user accounts, saved custom stacks, collaborative comments, and community telemetry are introduced in Phase 5, a PostgreSQL database (via Supabase or Neon) will be provisioned. The migration script will simply read the canonical JSON datasets from Git and seed the relational tables.

---

## 10. Catalogue Functional Requirements

### 10.1 `/software` (Catalogue Index Page)
1. **Product Grid / Table View:**
   - Displays profiled products whose public publication eligibility has been explicitly approved via the field-level allowlist (do not assume all 20 profiled products are cleared for public display without prior source-specific clearance).
   - Renders logo/avatar placeholder, name, vendor, primary category pill, and brief synthesized description.
   - Prominent India suitability indicators: Displays discrete status badges (e.g. INR billing, GST invoicing, IST support). Displays unknown or unverified attributes only when their publication eligibility itself has been approved; avoids describing all India suitability or integration values as confirmed.
   - Pricing summary: Entry plan starting price and billing interval (or "Free tier available" / "Contact Sales").
2. **Category Navigation:**
   - Filter tabs for the 6 canonical categories plus an "All Software" view.
   - Shows live product counts per category (e.g. CRM [4], Workflow Automation [5], Analytics [5]).
3. **Multi-Facet Filtering:**
   - **Pricing Model:** Perpetual Free Plan, Free Trial Available, Flat Rate, Per User/Seat, Usage-Based, Quote-Based.
   - **India Suitability:** Direct INR Billing (`confirmed`), GST Invoice (`confirmed`), IST Support Hours.
   - **Deployment Model:** Cloud / SaaS, Self-hosted, Hybrid.
   - **Target Customer Segment:** Early-stage Startup, Growth / Scaleup, Mid-Market, Enterprise.
4. **Search & Sorting:**
   - Instant client-side search across product name, vendor name, use cases, and capability tags.
   - Sort by: Name (A–Z), Category, Starting Price (Low to High), Recently Verified.
5. **Transparency & Caveats:**
   - Prominent indicator that profiles reflect publicly researched documentation, that field-level verification and reviewer status varies across claims, and that no sponsored rankings exist.

### 10.2 `/software/[slug]` (Product Detail Page)
1. **Hero Header:**
   - Product name, vendor name, headquarters country, canonical category, and direct external link to official vendor website.
   - Prototype badge, last verification date, and editorial confidence badge.
2. **Overview & Jobs-to-be-Done:**
   - Structured product description.
   - List of primary use cases (1 to 5 jobs-to-be-done).
   - Target customer segments.
   - Technical specifications: Deployment type, API status, free plan availability, trial terms.
3. **Structured Pricing Plans Table:**
   - Side-by-side or stacked tier breakdown for plans associated with the product where publication eligibility is cleared.
   - Does not imply every pricing record is verified; preserves pricing verification status, quote-based null prices, and unknown values.
   - Columns: Plan Name, Listed Price, Currency (explicitly displaying USD or INR without conversion), Billing Interval, Billing Basis, Minimum Seat Floor, Usage Limits, Annual Commitment Requirement, Tax/GST Treatment, and Pricing Status.
   - Direct link to official vendor pricing table.
4. **Integration Matrix:**
   - Filterable list of supported integrations whose publication eligibility is approved.
   - Displays integration verification status accurately (Verified, Vendor-claimed, Community-reported, Unverified).
   - Does not expose internal evidence references, excerpts, or reviewer notes.
   - Columns: Target Tool / Service, Integration Type (Native, Webhook, API, Third-party), Data Flow Direction (Bi-directional, Inbound, Outbound), Execution Trigger Model (Event, Polling, Scheduled), Required Plan Tier, and Verification Status.
5. **India-Market Operational Evaluation:**
   - Dedicated 8-dimension assessment card:
     1. Contracting Legal Entity
     2. INR Billing Acceptance Status
     3. GST Compliant Invoicing Status
     4. Support Region Coverage
     5. Support Hours (IST working hour availability)
     6. India Data Coverage Depth
     7. In-Country Data Residency Options
     8. Local Availability Structure
   - Unambiguous visual indicators for `confirmed`, `vendor-claimed`, and `unknown` attributes.
6. **Comparison CTA:**
   - Button to "Compare with other [Category] tools".

### 10.3 `/compare` (Side-by-Side Comparison Engine)
1. **Product Selector:**
   - Capability to select 2 or 3 products from the catalogue (constrained by default to the same category).
2. **Normalized Evaluation Matrix:**
   - **Overview:** Category, Vendor, Headquarters, Deployment Type, Target Customer Profile.
   - **Pricing Comparison:** Entry tier price, seat floors, billing basis, mandatory annual commitments, and tax treatment. Products priced in different currencies must be displayed in their original listed currencies. Do not calculate cross-currency equivalence unless a separately sourced, dated conversion method is explicitly introduced.
   - **Technical Capabilities:** API availability, perpetual free tier, self-serve trial terms.
   - **Integration Overlap:** Matrix highlighting tools integrated by both products vs exclusive integrations. Displays integration verification status accurately. Does not expose internal evidence references, excerpts, or reviewer notes.
   - **India Suitability Comparison:** Direct row-by-row comparison of the 8 India-market operational vectors.
3. **Export & Sharing:**
   - Shareable URL encoding selected product slugs (e.g. `/compare?products=freshsales,zoho-crm,hubspot-crm`).

---

## 11. Risks and Unresolved Questions

### 11.1 Identified Technical & Operational Risks

1. **Risk 1: Research Schema Drift:**
   - *Impact:* Batches 1 and 2 lack newer governance properties (`trigger_model`, `data_flow_direction`, `source_section`, `hq_country`).
   - *Mitigation:* The Phase 3B sanitization script must normalize these properties with safe fallbacks rather than mutating historical raw research files.

2. **Risk 2: Publication Status Compliance:**
   - *Impact:* All 523 fact evidence records are marked `Internal only`. Exposing raw evidence objects to the frontend would violate source governance.
   - *Mitigation:* The public catalogue data model must be strictly decoupled from internal research ledgers. Only explicitly approved, synthesized factual fields enter the catalogue bundle through an explicit allowlist.

3. **Risk 3: Unhandled Route Errors:**
   - *Impact:* The application currently lacks `src/app/error.tsx` and `src/app/loading.tsx`. Unexpected client errors would show unstyled Next.js error screens.
   - *Mitigation:* Implement standard App Router error boundaries and loading skeletons in Phase 3B.

4. **Risk 4: Pricing Currency and Tax Basis Disclaimers:**
   - *Impact:* Users may attempt to directly compare foreign-currency plans against domestic INR pricing without accounting for tax or currency differences.
   - *Mitigation:* The catalogue must:
     - Preserve the vendor-listed currency exactly as documented.
     - Preserve documented billing basis.
     - Display documented tax treatment.
     - Clearly label unknown tax and billing conditions.
     - Avoid invented conversions, bank surcharges, or speculative tax calculations.
     - Any future FX or tax calculation feature must use separately verified authoritative sources, a dated exchange rate, and explicit calculation assumptions.

---

## 12. Recommended Implementation Sequence

To deliver the Software Catalogue MVP cleanly, reliably, and without regressions, the following five-stage execution sequence is recommended:

```mermaid
flowchart LR
    P3A["Phase 3A: Data Architecture Audit\n(Complete)"] --> P3B["Phase 3B: Data Sanitization, Security Gates & Types\n(src/data, src/types, allowlist, acceptance tests)"]
    P3B --> P3C["Phase 3C: Software Catalogue Page\n(/software: browse, search, filters)"]
    P3C --> P3D["Phase 3D: Product Detail Route\n(/software/[slug]: pricing, integrations, India lens)"]
    P3D --> P3E["Phase 3E: Comparison Engine\n(/compare: side-by-side matrices)"]
    P3E --> P3F["Phase 3F: Verification & Testing\n(A11y, vitest, build, CI checks)"]
```

### Stage 1: Phase 3B — Data Sanitization, Normalization, Security Gates & Domain Typing
- Define canonical TypeScript interfaces in `src/types/catalogue.ts`.
- Implement build-time sanitization script (`scripts/build_catalogue_dataset.ts`) that reads Batches 1, 2, 3, and 5, resolves schema drift, applies publication allowlists, and outputs clean static JSON to `src/data/catalogue/`.
- Implement mandatory security acceptance tests: allowlist tests, rejection tests for restricted/unknown publication states, missing source reference tests, missing commercial republication permission tests, leakage prevention tests, production artifact scans, and sentinel string tests.
- Implement typed data access functions in `src/lib/data/catalogue.ts`.
- Add `src/app/error.tsx` and `src/app/loading.tsx`.

### Stage 2: Phase 3C — Software Catalogue Index (`/software`)
- Replace the placeholder shell in `src/app/software/page.tsx` with a live product grid.
- Implement category pill selector, search input, multi-facet filter sidebar, and India suitability badges.
- Verify responsive layout across mobile, tablet, and desktop viewports.

### Stage 3: Phase 3D — Product Profile Detail Page (`/software/[slug]`)
- Replace the placeholder shell in `src/app/software/[slug]/page.tsx` with full product profile rendering.
- Implement `generateStaticParams` to pre-render all 20 product profile routes at build time.
- Render overview, use cases, pricing plan table, integrations list, and 8-dimension India suitability card.

### Stage 4: Phase 3E — Product Comparison Engine (`/compare`)
- Replace the placeholder shell in `src/app/compare/page.tsx` with an interactive side-by-side comparison matrix.
- Support URL query params (`?products=slug1,slug2`) for shareable comparisons.
- Implement category-scoped product selectors, capability diffing, and India suitability row-by-row comparisons.

### Stage 5: Phase 3F — Verification, Accessibility & CI Sign-Off
- Write Vitest unit and integration tests for data access functions, filtering logic, and comparison normalization.
- Execute WCAG 2.1 AA accessibility audit across all new catalogue routes (keyboard navigation, focus states, color contrast, ARIA landmarks).
- Verify clean lint, typecheck, production build, and all 235 regression tests.
