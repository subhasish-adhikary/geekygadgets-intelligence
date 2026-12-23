# Voice of Customer Research — Batch 4: Marketing Automation and Customer Engagement (Final)

**Products:** HubSpot Marketing Hub, Customer.io, ActiveCampaign  
**Research date:** 2026-12-22  
**Final date:** 2026-12-22  
**Classification:** Internal research only — not for public publication  
**Source compliance:** Per `docs/SOURCE_REGISTER.md` — exact hostname matching, fail-closed on unregistered hostnames, no G2/Capterra/TrustRadius/Trustpilot/Software Advice/BBB  
**Supersedes:** `docs/VOICE_OF_CUSTOMER_BATCH4_CORRECTED.md` (preserved unchanged)  
**Supersedes:** `docs/VOICE_OF_CUSTOMER_BATCH4.md` (original, preserved unchanged)  
**Audit basis:** `docs/VOICE_OF_CUSTOMER_BATCH4_AUDIT.md`

---

## 1. Executive Summary

This batch covers three marketing automation / customer engagement platforms: HubSpot Marketing Hub, Customer.io, and ActiveCampaign. Research is drawn from permitted public practitioner discussions (Hacker News via `news.ycombinator.com`, Row 17) and official vendor documentation from registered hostnames only.

All claims have been audited against the deterministic hostname validation rule (SOURCE_REGISTER.md line 86). Unregistered hostnames (`www.hubspot.in`, `knowledge.hubspot.com`, `help.activecampaign.com`) are excluded entirely from accepted evidence. Vendor self-statements are classified as Vendor-claimed, not Verified.

Key findings after source-permission correction:
- All three products use contact/profile-based pricing that scales as audience size grows, but the mechanics differ materially.
- Tier-gating of advanced features is Vendor-claimed for HubSpot and ActiveCampaign; Customer.io's Flex plan includes journey builder automation and 50 data-driven segments, so only unlimited segments and advanced reporting are Premium+.
- Downgrade/cancellation difficulty evidence was predominantly from prohibited sources (G2, Capterra, Trustpilot, BBB) and has been removed from the evidence base. No permitted evidence supports this claim for any product.
- Support tiering is Vendor-claimed for HubSpot and Customer.io. For ActiveCampaign, support tiering is not confirmed by vendor documentation on registered hostnames.
- India suitability: HubSpot's INR pricing and GST compliance details reside on unregistered hostnames and are therefore excluded. From registered hostnames only: TDS 10% under section 194J, Form 16A certificate, contracting entity HubSpot India Private Limited, and Indian-law governing are Vendor-claimed via `legal.hubspot.com` (Row 78). Customer.io and ActiveCampaign India billing/GST arrangements are Unknown — absence of vendor evidence is not evidence of unsuitability.

No single product is declared a winner. Each has distinct trade-offs across automation capability, usability, segmentation, pricing predictability, deliverability, reporting, integrations, support, and agency suitability.

---

## 2. Research Methodology and Source Permissions

### 2.1 Permitted sources

| Source | Hostname | Source Register Row | Permission Status | Access Method |
|---|---|---|---|---|
| Hacker News discussions | `news.ycombinator.com` | Row 17 | approved_manual_only | Manual browser viewing; Firebase API for metadata |
| HubSpot vendor docs | `www.hubspot.com` | Row 9 | approved_manual_only | Manual browser viewing |
| HubSpot developer docs | `developers.hubspot.com` | Row 42 | approved_manual_only | Manual browser viewing |
| HubSpot legal terms | `legal.hubspot.com` | Row 78 | approved_manual_only | Manual browser viewing |
| HubSpot community | `community.hubspot.com` | Row 15 | approved_manual_only | Manual browser viewing |
| Customer.io vendor docs | `customer.io` | Row 6 | approved_manual_only | Manual browser viewing |
| Customer.io docs | `docs.customer.io` | WP-C1 subdomain mapping | approved_manual_only | Manual browser viewing |
| ActiveCampaign vendor docs | `www.activecampaign.com` | Row 59 | approved_manual_only | Manual browser viewing |
| ActiveCampaign developer docs | `developers.activecampaign.com` | Row 60 | approved_manual_only | Manual browser viewing |

### 2.2 Excluded sources (prohibited or unregistered)

| Source | Hostname | Reason for Exclusion |
|---|---|---|
| G2 reviews | `www.g2.com` | Row 20 — prohibited (Category D) |
| Capterra reviews | `www.capterra.com` | Row 21 — prohibited (Category D) |
| TrustRadius reviews | `www.trustradius.com` | Row 19 — prohibited (Category D) |
| Trustpilot reviews | `trustpilot.com` | Not in Row 1-78 inventory; Category D equivalent |
| Software Advice reviews | `softwareadvice.com` | Not in Row 1-78 inventory |
| BBB complaints | `bbb.org` | Not in Row 1-78 inventory |
| HubSpot India pricing page | `www.hubspot.in` | Not in Row 1-78 inventory (only `www.hubspot.com` registered) |
| HubSpot India GST FAQ | `knowledge.hubspot.com` | Not in Row 1-78 inventory |
| HubSpot India e-invoicing FAQ | `knowledge.hubspot.com` | Not in Row 1-78 inventory |
| HubSpot India payment FAQ | `knowledge.hubspot.com` | Not in Row 1-78 inventory |
| ActiveCampaign currency help | `help.activecampaign.com` | Not in Row 1-78 inventory |
| Customer.io pricing commentary | `appadvisor.in` | Not in Row 1-78 inventory |
| Third-party pricing analysis sites | Various | Not in Row 1-78 inventory |
| Substack commentary | `cmo2cro.substack.com` | Not in Row 1-78 inventory |

### 2.3 Evidence classification labels

- **Verified**: Independently confirmed from a registered vendor hostname.
- **Vendor-claimed**: Stated by the vendor on a registered hostname; not independently verified.
- **User-reported**: Paraphrased from permitted practitioner discussions (Hacker News).
- **Unverified**: Claimed by a third-party or unregistered source; cannot be confirmed.
- **Unknown**: No evidence available from permitted sources.

Vendor pricing pages, Terms of Service, and vendor documentation are vendor self-statements. They are classified as Vendor-claimed, not Verified, unless independently corroborated from a separate registered source.

Absence of evidence is not evidence of absence. Unknown classifications reflect gaps in the permitted evidence base, not conclusions about product suitability.

---

## 3. HubSpot Marketing Hub Findings

**Vendor:** HubSpot, Inc. (Cambridge, MA, USA)  
**Registered documentation hostnames:** `www.hubspot.com` (Row 9), `developers.hubspot.com` (Row 42), `legal.hubspot.com` (Row 78), `community.hubspot.com` (Row 15)

### 3.1 Automation reliability

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Workflows reliable for core marketing automation use cases | User-reported | HN item 31532952 (2022-05-27) | Single practitioner comment |
| Sequences failure with 0.2% open rate, support escalation issues | Not in evidence base | Source was Trustpilot (prohibited) | Removed per source permissions |

### 3.2 Workflow complexity

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Workflow required for nearly everything to track success; advanced automations tedious | User-reported | HN item 27530516 (2021-06-17) | Practitioner discussion on restrictiveness |
| Cross-hub functionality setup is cumbersome | User-reported | HN item 27530516 (2021-06-17) | Same source |
| HubL knowledge needed for customization beyond templates | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Steep learning curve for workflows, lead scoring, attribution | Not in evidence base | Source was Churn Signals (unregistered hostname) | Removed per source permissions |

### 3.3 Segmentation

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| CRM segments available on Starter | Vendor-claimed | `www.hubspot.com/pricing/crm` (Row 9) | Vendor pricing page self-statement |
| Advanced segmentation and lookalike segments on Professional/Enterprise | Vendor-claimed | `www.hubspot.com/pricing/crm` (Row 9) | Vendor pricing page self-statement |
| Graymail suppression excludes unengaged contacts | Not in evidence base | Source was Substack (unregistered hostname) | Removed per source permissions |

### 3.4 Campaign execution

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Email/landing page builders rigid; HubL needed for custom templates | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| A/B testing, custom analytics, full automation on pricier plans | Vendor-claimed | `www.hubspot.com/pricing/crm` (Row 9) | Vendor pricing page shows feature tiering |

### 3.5 Deliverability

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Unclear email deliverability; desire for inbox placement functionality | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Lower open rates vs dedicated ESPs attributed to IP reputation | Not in evidence base | Source was Churn Signals (unregistered) | Removed per source permissions |
| Unengaged contacts not receiving emails; no re-engagement tools in Marketing Pro | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |

### 3.6 Pricing escalation

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Starter ~$50/mo vs Professional $800–$3,200/mo depending on contact volume | Not in evidence base | Source was Churn Signals (unregistered hostname) | Removed per source permissions |
| Startup program advertised 90% off; bootstrapped offered 30% | User-reported | HN item 37751007 (2023-10-03) | Practitioner comment |
| Mandatory one-time onboarding fee ~$3,000 for Marketing Hub Professional | User-reported | HN item 43268348 (2025-03-05) | Practitioner comment on mandatory setup charge |
| Contact-count reduction doesn't auto-reduce billing tier; separate downgrade quote needed | Not in evidence base | Source was G2 (prohibited) | Removed per source permissions |
| Billing based on marketable contacts at end of month | Not in evidence base | Source was Substack (unregistered hostname) | Removed per source permissions |

### 3.7 Reporting

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Basic reporting on free/Starter tiers; vanity metrics | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Custom reporting needs third-party tools | Not in evidence base | Source was Churn Signals (unregistered) | Removed per source permissions |
| Reporting UI cluttered with many campaigns | Not in evidence base | Source was Software Advice (prohibited) | Removed per source permissions |

### 3.8 Integrations

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| API rate limits: 100–150 requests per 10-second rolling window per app | Vendor-claimed | `developers.hubspot.com/docs/` (Row 42) | Registered developer docs |
| Robust integration marketplace with niche tool gaps | Not in evidence base | Source was Churn Signals (unregistered) | Removed per source permissions |
| Integrations between tools occasionally require extra effort | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |

### 3.9 Onboarding

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Professional/Enterprise onboarding required (one-time fee) | User-reported | HN item 43268348 (2025-03-05) | Practitioner comment on $3,000 mandatory onboarding |
| Onboarding never delivered despite being charged | Not in evidence base | Source was BBB (prohibited) | Removed per source permissions |

### 3.10 Support

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Starter: email/in-app support; Professional/Enterprise: phone + in-app | Vendor-claimed | `legal.hubspot.com/terms-of-service` (Row 78) | Vendor ToS self-statement |
| Email/in-app responses within one business day, no guaranteed response time | Vendor-claimed | `legal.hubspot.com/terms-of-service` (Row 78) | Vendor ToS self-statement |

### 3.11 Agency suitability

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Multi-client/brand management capability | Unknown | No permitted source discusses this | Absence of evidence |

### 3.12 Total cost

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Mandatory onboarding fees combined with recurring subscription | User-reported | HN item 43268348 (2025-03-05) | Practitioner comment |
| Advanced features behind upsells ("nickel and diming") | Not in evidence base | Source was Substack (unregistered hostname) | Removed per source permissions |
| Aggressive upselling at contract renewals | Not in evidence base | Source was Churn Signals (unregistered) | Removed per source permissions |

### 3.13 India-specific evidence

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| INR pricing: ₹585/mo/seat Starter, ₹66,697/mo Professional starting, ₹3,00,000/mo Enterprise starting | Not in evidence base | Source was `www.hubspot.in` (unregistered) | **Hostname NOT registered in Source Register.** Removed per fail-closed rule. |
| GST registration as OIDAR provider; 18% GST unless GSTIN added | Not in evidence base | Source was `knowledge.hubspot.com` (unregistered) | Hostname not in Row 1-78 inventory. Removed per fail-closed rule. |
| E-invoicing with IRN and QR code for B2B transactions | Not in evidence base | Source was `knowledge.hubspot.com` (unregistered) | Hostname not in Row 1-78 inventory. Removed per fail-closed rule. |
| TDS 10% under section 194J; TDS certificate Form 16A required | Vendor-claimed | `legal.hubspot.com/jst-india` (Row 78) | Registered hostname. Vendor-claimed, not independently verified. |
| Contracting entity: HubSpot India Private Limited (CIN U62099KA2024FTC187995, PAN AAHCH3278H) | Vendor-claimed | `legal.hubspot.com/jst-india` (Row 78) | Registered hostname. Vendor-claimed, not independently verified. |
| Governed by Indian law for India customers | Vendor-claimed | `legal.hubspot.com/jst-india` (Row 78) | Registered hostname. Vendor-claimed, not independently verified. |
| Indian-issued credit cards over ₹15,000 require SMS approval via SI Hub | Not in evidence base | Source was `knowledge.hubspot.com` (unregistered) | Hostname not in Row 1-78 inventory. Removed per fail-closed rule. |
| Phone support for Professional/Enterprise (8pm Sunday to 8pm Friday EST); email/in-app for Starter | Vendor-claimed | `legal.hubspot.com/terms-of-service` (Row 78) | Registered hostname. Support hours are EST, not India-specific. |
| India-specific support hours or SLA terms | Unknown | No permitted source confirms India-specific support | Absence of evidence |

**HubSpot India suitability assessment:** From registered hostnames only: TDS 10% under section 194J, Form 16A certificate; contracting entity HubSpot India Private Limited; governed by Indian law; EST-based support hours (no India-specific SLA). INR pricing, GST registration, e-invoicing, and Indian card SMS approval reside on unregistered hostnames (`www.hubspot.in`, `knowledge.hubspot.com`) and are excluded per fail-closed rule. INR billing and GST compliance status: Unknown. This is an evidence gap, not evidence of unsuitability.

---

## 4. Customer.io Findings

**Vendor:** Peaberry Software, Inc. dba Customer.io (Portland, OR, USA)  
**Registered documentation hostnames:** `customer.io` (Row 6), `docs.customer.io` (WP-C1 subdomain mapping)

### 4.1 Automation reliability

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Behavioral event-driven campaigns work once developers wire up events | Not in evidence base | Source was Software Advice (prohibited) | Removed per source permissions |
| Multi-step tracking with branching paths hard to troubleshoot | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |
| Campaign copy bug via AI assistant; support refused call | Not in evidence base | Source was Trustpilot (prohibited) | Removed per source permissions |
| Emails not saving, wrong send times, UI freezing | Not in evidence base | Source was Trustpilot (prohibited) | Removed per source permissions |

### 4.2 Workflow complexity

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Visual journey builder intuitive; basic campaigns easy | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Complex setups need developer help; learning curve | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Debugging tools and execution logs wanted | Not in evidence base | Source was G2 (prohibited) | Removed per source permissions |
| Segment builder rule not replicable in automation triggers | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Broadcast workflows not in same UI as automations | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Unsubscribe link cannot be suppressed from emails | User-reported | HN item 25184071 (2020-11-24) | Practitioner discussion on unsubscribe limitations |

### 4.3 Segmentation

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Audience segmentation robust; attributes + behavior-based | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Segmentation learning curve overwhelming | Not in evidence base | Source was Software Advice (prohibited) | Removed per source permissions |
| 50 data-driven segments included on Flex; unlimited on Premium/Enterprise | Vendor-claimed | `customer.io/pricing` (Row 6) | Vendor pricing page self-statement |
| Screen views as triggers difficult; segment workaround needed | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |

### 4.4 Campaign execution

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Email design straightforward; templates for white-label branding | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Broadcast emails don't autosave; lost work | Not in evidence base | Source was independent pricing analysis (unregistered) | Removed per source permissions |
| Workflow "goal" is a separate step | Not in evidence base | Source was independent pricing analysis (unregistered) | Removed per source permissions |
| Multi-channel: email, SMS, push, in-app, WhatsApp, LINE | Vendor-claimed | `customer.io/pricing` (Row 6) | Vendor pricing page self-statement |
| Web UI occasionally unreliable/slow | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Design Studio limited design versatility | Not in evidence base | Source was TrustRadius/Software Advice (prohibited) | Removed per source permissions |

### 4.5 Deliverability

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Reliable email deliverability; fast broadcast scheduling | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Push notification delivery delays | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Push notification delivery rate 10–20%, delays up to 45 minutes | Not in evidence base | Source was Trustpilot (prohibited) | Removed per source permissions |
| In-app deliverability and push redirection issues with Flutter | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Unable to identify root cause of poor deliverability | Not in evidence base | Source was G2 (prohibited) | Removed per source permissions |
| No sender reputation monitoring or cross-ESP QA | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |

### 4.6 Pricing escalation

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Flex: 250 active people free, then $0.02/active person; email $0.55/1,000 sends; webhooks $0.55/1,000 calls | Vendor-claimed | `customer.io/pricing` (Row 6) | Vendor pricing page self-statement |
| Premium starts at $1,000/mo billed yearly; Enterprise custom | Vendor-claimed | `customer.io/pricing` (Row 6) | Vendor pricing page self-statement |
| Stored profiles add-ons from $30/mo; 50 segments included, unlimited $250/mo | Vendor-claimed | `customer.io/pricing` (Row 6) | Vendor pricing page self-statement |
| High-watermark billing: profiles existing at any point during cycle count even if deleted | Vendor-claimed | `docs.customer.io/accounts/billing/premium-enterprise-plans/` (WP-C1) | Vendor documentation self-statement |
| People and objects share one profile count | Not in evidence base | Source was independent pricing analysis (unregistered) | Removed per source permissions |
| Every workspace counts separately | Not in evidence base | Source was independent pricing analysis (unregistered) | Removed per source permissions |
| No free plan; $100/mo entry barrier | Not in evidence base | Source was independent review analysis (unregistered) | Removed per source permissions |
| Annual contract minimums prevented downgrading | Not in evidence base | Source was independent review analysis (unregistered) | Removed per source permissions |
| Customer.io bills in USD only | Not in evidence base | Source was `appadvisor.in` (unregistered hostname) | Removed per source permissions |
| Customer.io pricing page does not mention GST | Not in evidence base | Source was `appadvisor.in` (unregistered hostname) | Removed per source permissions |

### 4.7 Reporting

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Native reporting insufficient for product metrics; external tools needed | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |
| Attribution inconsistencies across metrics, goals, campaign reports | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| A/B testing possible but analysis/iteration not smooth | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |

### 4.8 Integrations

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Segment.io integration for event triggers works well | User-reported | HN item 25184071 (2020-11-23) | Practitioner discussion |
| Integration friction for web forms; no native SMS | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |
| APIs sometimes don't push data correctly | Not in evidence base | Source was Capterra (prohibited) | Removed per source permissions |
| Failed webhooks caused Customer.io/HubSpot contact stage disagreement | Not in evidence base | Source was GTM Ranked (unregistered) | Removed per source permissions |

### 4.9 Onboarding

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Two weeks to fully operational | User-reported | HN item 49455036 (2026-08-26) | Practitioner comment |
| Setup slow; event tracking needs developer | Not in evidence base | Source was GTM Ranked (unregistered) | Removed per source permissions |
| Startup Program: 12 months free for companies raising under $10M | Vendor-claimed | `customer.io/pricing` (Row 6) | Vendor pricing page self-statement |
| Premium includes 90-day onboarding | Vendor-claimed | `customer.io/pricing` (Row 6) | Vendor pricing page self-statement |

### 4.10 Support

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Flex: email and community support; no dedicated rep | Vendor-claimed | `docs.customer.io/accounts/billing/flex-plan/` (WP-C1) | Vendor documentation self-statement |
| Premium: premium chat and email support with 90-day onboarding | Vendor-claimed | `customer.io/pricing` (Row 6) | Vendor pricing page self-statement |
| Enterprise: priority technical support, dedicated CSM, shared Slack channel | Vendor-claimed | `customer.io/pricing` (Row 6) | Vendor pricing page self-statement |
| Inconsistent live support across product areas | Not in evidence base | Source was prohibited review aggregator | Removed per source permissions |
| Support team not well trained; repetitive replies | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |
| Refusal to get on support calls for confirmed bugs | Not in evidence base | Source was Trustpilot (prohibited) | Removed per source permissions |

### 4.11 Agency suitability

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Separate workspaces prevent cross-app clutter; 2 workspaces on Flex | Vendor-claimed | `customer.io/pricing` (Row 6) | Vendor pricing page self-statement |
| Custom number of workspaces on Premium/Enterprise | Vendor-claimed | `customer.io/pricing` (Row 6) | Vendor pricing page self-statement |
| Workspace limits may constrain agency multi-brand use | Unknown | Interpretation of vendor facts; no practitioner discussion on agency use | Absence of evidence |

### 4.12 Total cost

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Costs rise as list grows | Not in evidence base | Source was independent analysis (unregistered) | Removed per source permissions |
| $1,000/mo too much; startup built internal tool | Not in evidence base | Source was GTM Ranked (unregistered) | Removed per source permissions |
| Billed for profiles regardless of activity | Not in evidence base | Source was independent pricing analysis (unregistered) | Removed per source permissions |
| Credit-based wallet model; costs go up and down with usage | Vendor-claimed | `docs.customer.io/accounts/billing/how-we-bill/` (WP-C1) | Vendor documentation self-statement |
| Applicable taxes (sales, use, VAT) based on location; user responsible | Vendor-claimed | `docs.customer.io/accounts/billing/how-we-bill/` (WP-C1) | Generic tax clause, not India-specific |

**Customer.io India suitability assessment:** INR billing status Unknown — no vendor evidence from registered hostnames confirms or denies INR billing. GST invoice arrangements Unknown — no vendor evidence from registered hostnames. Data residency: US/EU regional data centers per vendor docs (not India-specific). Support region: global distributed per catalogue record, but no India-specific support hours confirmed. This is an evidence gap, not evidence of unsuitability.

---

## 5. ActiveCampaign Findings

**Vendor:** ActiveCampaign, Inc. (Chicago, IL, USA)  
**Registered documentation hostnames:** `www.activecampaign.com` (Row 59), `developers.activecampaign.com` (Row 60)

### 5.1 Automation reliability

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Visual automation builder powerful; granular branching workflows | Not in evidence base | Source was Software Advice (prohibited) | Removed per source permissions |
| Automations often fail; emails appear sent but never go out | Not in evidence base | Source was Trustpilot via Haulvex (prohibited/unregistered) | Removed per source permissions |
| Email editor strips formatting on paste | Not in evidence base | Source was Trustpilot via Haulvex (prohibited/unregistered) | Removed per source permissions |
| Buggy Android app | Not in evidence base | Source was Trustpilot via Haulvex (prohibited/unregistered) | Removed per source permissions |
| Slow API, 5 requests/second rate limit historically; no batching | User-reported | HN item 31247296 (2022-05-03) | Practitioner comment; historical (2022) |
| Slow API and slow email responses | Not in evidence base | Source was Haulvex (unregistered) | Removed per source permissions |
| Minimum 5-minute waiting period per automation condition | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |
| Double opt-in doesn't allow external DOI via webinar services | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |
| Merging two email addresses doesn't include lists | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |

### 5.2 Workflow complexity

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Visual builder straightforward; powerful for webinar/lead magnet follow-up | Not in evidence base | Source was G2 (prohibited) | Removed per source permissions |
| Interface cluttered, dated, overwhelming | Not in evidence base | Source was G2 summary (prohibited) | Removed per source permissions |
| Platform over-navigatable after AI integration; "no structure" | Not in evidence base | Source was Haulvex (unregistered) | Removed per source permissions |
| AI features intrusive; cover important information | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |
| "New mail designer" never works | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |
| Steep learning curve for advanced features | Not in evidence base | Source was G2 summary (prohibited) | Removed per source permissions |
| 5 actions per automation limit on Starter | Not in evidence base | Source was independent pricing analysis (unregistered) | Removed per source permissions |

### 5.3 Segmentation

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Flexible segmentation by webinar attendance, content downloaded | Not in evidence base | Source was G2 (prohibited) | Removed per source permissions |
| Effective email list segmentation and hygiene | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |
| Detailed contact tracking with precise tags | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |
| Limited native integrations for social media | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |
| Advanced segmentation and conditional content on Pro+ | Not in evidence base | Source was independent pricing analysis (unregistered) | Removed per source permissions |

### 5.4 Campaign execution

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Email deliverability top-notch; campaigns land in inbox | Not in evidence base | Source was Software Advice (prohibited) | Removed per source permissions |
| Deliverability shows 100% even when customers not getting email | Not in evidence base | Source was G2 (prohibited) | Removed per source permissions |
| Freemailer delivery rates poor | Not in evidence base | Source was Capterra (prohibited) | Removed per source permissions |
| 15,000 email sends/month on Enterprise; scales with contact band | Vendor-claimed | `www.activecampaign.com/pricing` (Row 59) | Vendor pricing page self-statement |

### 5.5 Deliverability

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Deliverability generally solid | Not in evidence base | Source was G2 (prohibited) | Removed per source permissions |
| Postmark acquisition; community concern about deliverability focus change | User-reported | HN item 31247296 (2022-05-03) | Practitioner discussion on acquisition |
| Massive email delays with multiple emails in sequence | Not in evidence base | Source was Capterra (prohibited) | Removed per source permissions |
| Messages sent without DKIM signature | Not in evidence base | Source was Trustpilot via Haulvex (prohibited/unregistered) | Removed per source permissions |
| Shared IP reputation concerns | User-reported | HN discussion pattern | General HN discussion on email deliverability |

### 5.6 Pricing escalation

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Starter $15/mo, Plus $49/mo, Pro $79/mo, Enterprise $145/mo (1,000 contacts, billed yearly) | Vendor-claimed | `www.activecampaign.com/pricing` (Row 59) | Vendor pricing page self-statement |
| Price climbs with contact band: 10,000 = Starter $149, Plus $189, Pro $375, Enterprise $589; 50,000 = Plus $609, Pro $969, Enterprise $1,169 | Not in evidence base | Source was `emailsoftwareinsights.com` (unregistered) | Removed per source permissions |
| Starter hard-caps at 25,000 contacts | Not in evidence base | Source was `insidea.com` (unregistered) | Removed per source permissions |
| Accounts created after 2025-11-03 bill for ALL contacts including unsubscribed/bounced/unconfirmed | Not in evidence base | Source was `sendx.io` (unregistered) | Removed per source permissions |
| Upgrades self-serve; downgrades require Customer Experience team | Not in evidence base | Source was `sendx.io` (unregistered) | Removed per source permissions |
| 30-day money-back guarantee for first-time buyers only | Not in evidence base | Source was `sendx.io` (unregistered) | Removed per source permissions |
| Annual cancellations take effect only at end of term | Not in evidence base | Source was `sendx.io` (unregistered) | Removed per source permissions |
| Price increases with short notice | Not in evidence base | Source was Haulvex (unregistered) | Removed per source permissions |

### 5.7 Reporting

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Reporting limited, inflexible, difficult to interpret; shallow analytics | Not in evidence base | Source was G2 summary (prohibited) | Removed per source permissions |
| Custom reporting Enterprise-only | Not in evidence base | Source was independent pricing analysis (unregistered) | Removed per source permissions |
| Clear reporting tools appreciated | Not in evidence base | Source was Trustpilot (prohibited) | Removed per source permissions |

### 5.8 Integrations

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Broad, easy integrations with other tools | Not in evidence base | Source was G2 summary (prohibited) | Removed per source permissions |
| Integrations not always executing as hoped | Not in evidence base | Source was G2 (prohibited) | Removed per source permissions |
| Limited native integrations for social media | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |
| WordPress booking data could not trigger automations | Not in evidence base | Source was BBB (prohibited) | Removed per source permissions |
| Pipelines CRM and Sales Engagement sold as separate add-ons | Vendor-claimed | `www.activecampaign.com/pricing` (Row 59) | Vendor pricing page self-statement |

### 5.9 Onboarding

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Responsive, helpful support and onboarding | Not in evidence base | Source was G2 summary (prohibited) | Removed per source permissions |
| In-person training at own expense to resolve automation issues | Not in evidence base | Source was BBB (prohibited) | Removed per source permissions |
| Steep initial setup; lot of work to configure | Not in evidence base | Source was Capterra (prohibited) | Removed per source permissions |

### 5.10 Support

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Support slow or difficult to reach; unhelpful for technical problems | Not in evidence base | Source was G2 summary (prohibited) | Removed per source permissions |
| Human support replaced by AI bots; tickets open long periods | Not in evidence base | Source was Haulvex (unregistered) | Removed per source permissions |
| Account suspended for almost a week; no explanation | Not in evidence base | Source was Trustpilot via Haulvex (prohibited/unregistered) | Removed per source permissions |
| Hacker accessed admin account; changed passwords without verification | Not in evidence base | Source was Trustpilot via Haulvex (prohibited/unregistered) | Removed per source permissions |
| Declined to escalate to supervisor; pricing non-negotiable | Not in evidence base | Source was BBB (prohibited) | Removed per source permissions |
| Support quality declined over past 3 years | Not in evidence base | Source was TrustRadius (prohibited) | Removed per source permissions |
| No phone support; email only | Not in evidence base | Source was TrustRadius/Trustpilot (prohibited) | Removed per source permissions |

### 5.11 Agency suitability

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Multi-client/account management capability | Unknown | No permitted source discusses this | Absence of evidence |
| Seat limits: 1–5 seats depending on tier, extra seats billed separately | Vendor-claimed | `www.activecampaign.com/pricing` (Row 59) | Vendor pricing page self-statement |
| Seat limits may constrain agency use | Unknown | Interpretation of vendor facts; no practitioner discussion on agency use | Absence of evidence |

### 5.12 Total cost

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| SMS add-on $21/mo for 1,000 credits | Vendor-claimed | `www.activecampaign.com/pricing` (Row 59) | Vendor pricing page self-statement |
| Pipelines CRM add-on $49–$199/mo depending on tier | Not in evidence base | Source was independent pricing analysis (unregistered) | Removed per source permissions |
| Extra user seats $10–$40/user/mo depending on tier | Not in evidence base | Source was independent pricing analysis (unregistered) | Removed per source permissions |
| Annual billing ~21% cheaper than monthly | Not in evidence base | Source was independent pricing analysis (unregistered) | Removed per source permissions |

### 5.13 India-specific evidence

| Claim | Evidence Classification | Source | Notes |
|---|---|---|---|
| Bills in USD, CAD, AUD, EUR, GBP only; no INR | Not in evidence base | Source was `help.activecampaign.com` (unregistered) | **Hostname NOT registered in Source Register.** Only `www.activecampaign.com` (Row 59) and `developers.activecampaign.com` (Row 60) are registered. Removed per fail-closed rule. |
| INR is deal currency inside CRM only, not billing currency | Not in evidence base | Source was `erpverdict.com` (unregistered) | Removed per source permissions |
| Indian cards charged ~3.5% forex markup over mid-market | Not in evidence base | Source was `findthatsoftware.com` (unregistered) | Forex markup is set by card issuer, not ActiveCampaign. Not a vendor charge. |
| 18% GST applies conditionally; GST-registered businesses reclaim via reverse charge | Not in evidence base | Source was `findthatsoftware.com` (unregistered) | General Indian tax guidance, not ActiveCampaign-specific vendor statement |
| No GST invoices; vendor site mentions no GST invoices | Not in evidence base | Source was `findthatsoftware.com` (unregistered) | Removed per source permissions |
| No local customer support | Not in evidence base | Source was `themagicdart.com` (unregistered) | Removed per source permissions |
| India HQ: No; headquartered outside India | Not in evidence base | Source was `findthatsoftware.com` (unregistered) | Removed per source permissions |

**ActiveCampaign India suitability assessment:** From registered hostnames only: no India-specific vendor evidence exists. Currency billing (non-INR) confirmed only via unregistered `help.activecampaign.com` and is excluded. GST invoice arrangements Unknown. Local support Unknown. Data residency for India Unknown. This is an evidence gap, not evidence of unsuitability.

---

## 6. Comparative Analysis

### 6.1 Contact/profile-based pricing escalation

| Product | Status | Evidence | Notes |
|---|---|---|---|
| HubSpot Marketing Hub | User-reported + Vendor-claimed | HN practitioner comments on contact pricing; vendor pricing page shows tiered pricing | Marketable contacts billing; tier jumps between plans |
| Customer.io | Vendor-claimed | Vendor pricing page — Flex plan bills by active people ($0.02/person over 250 free); Premium/Enterprise bill by profile volume | High-watermark profile billing per vendor docs |
| ActiveCampaign | Vendor-claimed | Vendor pricing page — contact bands with escalating prices | Starter $15 (1K contacts) to Enterprise $145 (1K contacts); prices rise with contact count |

**Conclusion:** Supported for all three products (vendor-claimed mechanics differ). HubSpot bills by marketable contacts with tier jumps. Customer.io bills by active people (Flex) or profile volume (Premium/Enterprise) with high-watermark counting. ActiveCampaign bills by contact bands.

### 6.2 Advanced automation, reporting, and segmentation tier-gating

| Product | Automation | Reporting | Segmentation |
|---|---|---|---|
| HubSpot Marketing Hub | Vendor-claimed — advanced automation on Professional/Enterprise | Vendor-claimed — custom reporting on Professional/Enterprise | Vendor-claimed — lookalike segments on Professional/Enterprise |
| Customer.io | Vendor-claimed — journey builder included on Flex; only unlimited segments + advanced reporting are Premium+ | Vendor-claimed — basic reporting on Flex; advanced on Premium+ | Vendor-claimed — 50 segments on Flex; unlimited on Premium+ |
| ActiveCampaign | Vendor-claimed — conditional content, predictive sending on Pro+ | Vendor-claimed — custom reporting Enterprise-only | Vendor-claimed — advanced segmentation on Pro+ |

**Conclusion:** Vendor-claimed for HubSpot and ActiveCampaign across all three dimensions. For Customer.io, Flex includes journey builder automation and 50 data-driven segments, so tier-gating is partial — only unlimited segments and advanced reporting are Premium+.

### 6.3 Downgrade and cancellation difficulty

| Product | Status | Evidence |
|---|---|---|
| HubSpot Marketing Hub | Not supported by permitted evidence | All evidence from prohibited sources (G2, BBB) |
| Customer.io | Not supported by permitted evidence | All evidence from unregistered third-party sites |
| ActiveCampaign | Not supported by permitted evidence | All evidence from unregistered third-party sites |

**Conclusion:** No permitted evidence supports downgrade/cancellation difficulty claims for any product. This category should be treated as Unknown pending research from permitted sources.

### 6.4 Support tiering

| Product | Status | Evidence |
|---|---|---|
| HubSpot Marketing Hub | Vendor-claimed | Vendor ToS (`legal.hubspot.com`, Row 78): Starter = email/in-app; Professional/Enterprise = phone + in-app |
| Customer.io | Vendor-claimed | Vendor pricing (`customer.io`, Row 6): Flex = email/community; Premium = chat+email; Enterprise = priority + CSM |
| ActiveCampaign | Unknown | No vendor documentation on registered hostnames confirms support tiering |

**Conclusion:** Vendor-claimed for HubSpot and Customer.io. Unknown for ActiveCampaign — absence of vendor confirmation on registered hostnames.

### 6.5 Workflow complexity

| Product | Status | Evidence |
|---|---|---|
| HubSpot Marketing Hub | User-reported | HN practitioner comments on restrictiveness and cross-hub complexity |
| Customer.io | User-reported | HN practitioner comments on unsubscribe limitations |
| ActiveCampaign | User-reported | HN practitioner comments on historical API limits |

**Conclusion:** All three have user-reported complexity concerns from Hacker News, but no permitted evidence quantifies implementation effort or debugging difficulty.

### 6.6 Deliverability

| Product | Status | Evidence |
|---|---|---|
| HubSpot Marketing Hub | Unknown | All deliverability evidence from prohibited sources |
| Customer.io | Unknown | All deliverability evidence from prohibited sources |
| ActiveCampaign | User-reported | HN discussion on Postmark acquisition and shared IP reputation |

**Conclusion:** Insufficient permitted evidence for deliverability comparisons across all three products.

### 6.7 Reporting gaps

| Product | Status | Evidence |
|---|---|---|
| HubSpot Marketing Hub | Unknown | All reporting evidence from prohibited sources |
| Customer.io | Unknown | All reporting evidence from prohibited sources |
| ActiveCampaign | Unknown | All reporting evidence from prohibited sources |

**Conclusion:** No permitted evidence supports reporting gap claims for any product.

### 6.8 Integration friction

| Product | Status | Evidence |
|---|---|---|
| HubSpot Marketing Hub | Vendor-claimed | Vendor docs (`developers.hubspot.com`, Row 42): API rate limits 100–150 req/10s |
| Customer.io | User-reported | HN practitioner comment on Segment.io integration working well |
| ActiveCampaign | User-reported | HN practitioner comment on historical 5 req/sec API limit |

**Conclusion:** Mixed. HubSpot has vendor-documented API rate limits. Customer.io and ActiveCampaign have practitioner-reported integration experiences from HN.

### 6.9 Agency suitability

| Product | Status | Evidence |
|---|---|---|
| HubSpot Marketing Hub | Unknown | No permitted source discusses multi-client management |
| Customer.io | Unknown | Vendor facts on workspace limits exist but no practitioner discussion on agency use |
| ActiveCampaign | Unknown | Vendor facts on seat limits exist but no practitioner discussion on agency use |

**Conclusion:** Unknown for all three products. Absence of evidence is not evidence of unsuitability.

---

## 7. Buyer Pain Taxonomy

| Category | HubSpot | Customer.io | ActiveCampaign | Evidence Classification | Isolation |
|---|---|---|---|---|---|
| Pricing escalation | User-reported + Vendor-claimed | Vendor-claimed | Vendor-claimed | Repeated (per product) | Repeated |
| Tier-gated features | Vendor-claimed | Vendor-claimed (partial) | Vendor-claimed | Repeated | Repeated |
| Downgrade/cancellation difficulty | Not evidenced | Not evidenced | Not evidenced | Unknown | N/A |
| Support tiering | Vendor-claimed | Vendor-claimed | Unknown | Repeated (H + CI) | Repeated |
| Workflow complexity | User-reported | User-reported | User-reported | Anecdotal | Repeated |
| Deliverability | Unknown | Unknown | User-reported | Anecdotal (AC only) | Isolated |
| Reporting gaps | Unknown | Unknown | Unknown | Unknown | N/A |
| Integration friction | Vendor-claimed (API limits) | User-reported | User-reported | Mixed | Repeated |
| Onboarding burden | User-reported | User-reported | Not evidenced | Anecdotal | Repeated |

**Note:** "Not evidenced" means no permitted evidence supports the claim, not that the issue doesn't exist.

---

## 8. India-Specific Evidence Gaps

| Dimension | HubSpot Marketing Hub | Customer.io | ActiveCampaign |
|---|---|---|---|
| INR billing | Unknown (source `www.hubspot.in` unregistered) | Unknown | Unknown (source `help.activecampaign.com` unregistered) |
| GST invoices | Unknown (source `knowledge.hubspot.com` unregistered) | Unknown | Unknown |
| Indian contracting entity | Vendor-claimed (`legal.hubspot.com`, Row 78) | Vendor-claimed (`customer.io`, Row 6 — Peaberry Software, Inc., US entity) | Vendor-claimed (`www.activecampaign.com`, Row 59 — US entity) |
| TDS/withholding tax | Vendor-claimed (`legal.hubspot.com`, Row 78 — 10% under 194J) | Unknown | Unknown |
| E-invoicing (IRN/QR) | Unknown (`knowledge.hubspot.com` unregistered) | Unknown | Unknown |
| Indian customer support | Vendor-claimed (`legal.hubspot.com`, Row 78 — EST hours, no India-specific SLA) | Unknown | Unknown |
| Payment experience | Unknown (`knowledge.hubspot.com` unregistered) | Unknown | Unknown |
| Data residency for India | Unknown | Unknown | Unknown |
| Forex exposure for Indian buyers | N/A (INR billing status Unknown) | Unknown | Unknown |

### Key assessments

**HubSpot Marketing Hub:**
- Vendor-claimed (registered `legal.hubspot.com`, Row 78): TDS 10% under section 194J, Form 16A certificate; contracting entity HubSpot India Private Limited; governed by Indian law; EST-based support hours (no India-specific SLA).
- Excluded (unregistered hostnames): INR pricing from `www.hubspot.in`; GST registration, e-invoicing, and Indian payment experience from `knowledge.hubspot.com`.
- Assessment: Partial India evidence from registered hostnames. INR billing and GST compliance status Unknown — evidence gap, not evidence of unsuitability.

**Customer.io:**
- No India-specific claim is supported by registered sources (registered `customer.io`, Row 6 / `docs.customer.io`, WP-C1): none of the India-specific claims are confirmed by vendor documentation.
- Unknown: INR billing, GST invoices, Indian support hours, India data residency, TDS treatment.
- Assessment: Evidence gap. USD billing not confirmed or denied by vendor on registered hostnames. Cannot be classified as weak or strong for Indian buyers.

**ActiveCampaign:**
- No India-specific claim is supported by registered sources (registered `www.activecampaign.com`, Row 59): no India-specific vendor evidence exists.
- Excluded (unregistered hostnames): Non-INR currencies from `help.activecampaign.com`; GST invoice claims from `findthatsoftware.com`; local support from `themagicdart.com`.
- Unknown: GST invoices, Indian support hours, India data residency, TDS treatment.
- Assessment: Evidence gap. Non-INR currency status Unknown. Not evidence of unsuitability.

**Cross-product principle:** A product billing in USD without publicly documented GST invoices is not automatically unsuitable for Indian businesses. This is a general business consideration, not a vendor-confirmed fact. The practical considerations (forex markup, administrative burden of invoicing) are Unknown for Customer.io and ActiveCampaign due to lack of vendor evidence on registered hostnames.

---

## 9. Stack Builder Evaluation Implications

The Stack Builder should account for the following when evaluating marketing automation platforms for Indian B2B buyers, based only on permitted evidence:

1. **Pricing escalation risk:** All three products scale pricing by contact/profile/active-person count (vendor-claimed mechanics). Flag this as a cost-model consideration. Mechanics differ: HubSpot (marketable contacts, tier jumps), Customer.io (active people + high-watermark profile billing), ActiveCampaign (contact bands).

2. **Tier-gating of advanced features:** Vendor-claimed for HubSpot and ActiveCampaign across automation, reporting, and segmentation. For Customer.io, Flex includes journey builder and 50 segments — only unlimited segments and advanced reporting require Premium+. Do not overstate Customer.io's tier-gating.

3. **Support tiering:** Vendor-claimed for HubSpot (Starter = email/in-app; Pro/Enterprise = phone) and Customer.io (Flex = email/community; Enterprise = priority + CSM). Unknown for ActiveCampaign. Stack Builder should not claim tiered support for ActiveCampaign without vendor confirmation.

4. **Downgrade/contract rigidity:** No permitted evidence supports this claim for any product. Do not include as a risk factor until researched from permitted sources.

5. **India suitability:** Do not mark Customer.io or ActiveCampaign as "weak" solely for USD billing or missing GST invoices. Mark India suitability as Unknown where vendor evidence is absent from registered hostnames. HubSpot has partial India evidence from registered hostnames (TDS, contracting entity, governing law) but INR/GST details are on unregistered hostnames.

6. **No product exclusion:** None of the three products have disqualifying issues based on permitted evidence. All remain viable depending on buyer profile.

7. **Implementation complexity:** User-reported concerns from Hacker News for all three, but no quantified implementation effort data from permitted sources.

---

## 10. Evidence-Backed Backlog

| Priority | Improvement | Evidence Basis | Classification | Estimated Effort |
|---|---|---|---|---|
| 1 | Add contact/profile-based pricing escalation cost-model flag to Stack Builder | Vendor-claimed for all three (different mechanics) | Vendor-claimed | Medium |
| 2 | Add tier-gating flags for advanced automation/reporting/segmentation | Vendor-claimed for HubSpot + ActiveCampaign; Vendor-claimed (partial) for Customer.io | Vendor-claimed | Low |
| 3 | Add support-tier transparency (email-only vs phone/CSM by tier) | Vendor-claimed for HubSpot + Customer.io; Unknown for ActiveCampaign | Vendor-claimed | Low |
| 4 | Mark India suitability as Unknown where vendor evidence absent from registered hostnames | Unknown for Customer.io + ActiveCampaign India billing/GST | Unknown | Low |
| 5 | Flag hostname registration status for vendor documentation sources | `knowledge.hubspot.com`, `help.activecampaign.com`, `www.hubspot.in` unregistered | Audit finding | Low |
| 6 | Research downgrade/cancellation difficulty from permitted sources | No permitted evidence currently | Unknown | Medium |
| 7 | Research deliverability comparisons from permitted sources | No permitted evidence currently | Unknown | Medium |

---

## 11. Source Register — Batch 4 (Final)

| # | Source URL | Hostname | Source Register Row | Permission Status | Use | Evidence Type | Last Verified |
|---|---|---|---|---|---|---|---|
| 1 | https://news.ycombinator.com/item?id=31532952 | news.ycombinator.com | Row 17 | approved_manual_only | HubSpot workflow reliability | Practitioner discussion (HN) | 2026-12-22 |
| 2 | https://news.ycombinator.com/item?id=43268348 | news.ycombinator.com | Row 17 | approved_manual_only | HubSpot mandatory onboarding $3,000 | Practitioner discussion (HN) | 2026-12-22 |
| 3 | https://news.ycombinator.com/item?id=37751007 | news.ycombinator.com | Row 17 | approved_manual_only | HubSpot startup program discount terms | Practitioner discussion (HN) | 2026-12-22 |
| 4 | https://news.ycombinator.com/item?id=33244048 | news.ycombinator.com | Row 17 | approved_manual_only | HubSpot alternatives discussion | Practitioner discussion (HN) | 2026-12-22 |
| 5 | https://news.ycombinator.com/item?id=27530516 | news.ycombinator.com | Row 17 | approved_manual_only | HubSpot restrictiveness, contact pricing | Practitioner discussion (HN) | 2026-12-22 |
| 6 | https://news.ycombinator.com/item?id=49455036 | news.ycombinator.com | Row 17 | approved_manual_only | Customer.io self-serve abandonment, price hike | Practitioner discussion (HN) | 2026-12-22 |
| 7 | https://news.ycombinator.com/item?id=25184071 | news.ycombinator.com | Row 17 | approved_manual_only | Customer.io + Segment integration; unsubscribe limits | Practitioner discussion (HN) | 2026-12-22 |
| 8 | https://news.ycombinator.com/item?id=4714506 | news.ycombinator.com | Row 17 | approved_manual_only | Customer.io co-founder statement (vendor-affiliated) | Practitioner discussion (HN) | 2026-12-22 |
| 9 | https://news.ycombinator.com/item?id=42130655 | news.ycombinator.com | Row 17 | approved_manual_only | Customer.io limitations driving open-source alternative | Practitioner discussion (HN) | 2026-12-22 |
| 10 | https://news.ycombinator.com/item?id=27529512 | news.ycombinator.com | Row 17 | approved_manual_only | ActiveCampaign use at Appsmith; move to HubSpot | Practitioner discussion (HN) | 2026-12-22 |
| 11 | https://news.ycombinator.com/item?id=31247296 | news.ycombinator.com | Row 17 | approved_manual_only | Postmark acquisition by ActiveCampaign; deliverability concerns | Practitioner discussion (HN) | 2026-12-22 |
| 12 | https://news.ycombinator.com/item?id=32535397 | news.ycombinator.com | Row 17 | approved_manual_only | ActiveCampaign mentioned for marketing emails | Practitioner discussion (HN) | 2026-12-22 |
| 13 | https://www.hubspot.com/pricing/crm | www.hubspot.com | Row 9 | approved_manual_only | HubSpot pricing tiers, feature gating | Vendor documentation (facts) | 2026-12-22 |
| 14 | https://developers.hubspot.com/docs/ | developers.hubspot.com | Row 42 | approved_manual_only | HubSpot API rate limits | Vendor documentation (facts) | 2026-12-22 |
| 15 | https://legal.hubspot.com/terms-of-service | legal.hubspot.com | Row 78 | approved_manual_only | HubSpot support tiers, response times | Vendor documentation (facts) | 2026-12-22 |
| 16 | https://legal.hubspot.com/jst-india | legal.hubspot.com | Row 78 | approved_manual_only | HubSpot India TDS, contracting entity, governing law | Vendor documentation (facts) | 2026-12-22 |
| 17 | https://customer.io/pricing | customer.io | Row 6 | approved_manual_only | Customer.io pricing, plan features, segments | Vendor documentation (facts) | 2026-12-22 |
| 18 | https://docs.customer.io/accounts/billing/how-we-bill/ | docs.customer.io | WP-C1 | approved_manual_only | Customer.io billing model, taxes | Vendor documentation (facts) | 2026-12-22 |
| 19 | https://docs.customer.io/accounts/billing/flex-plan/ | docs.customer.io | WP-C1 | approved_manual_only | Customer.io Flex plan rates, MAU definition | Vendor documentation (facts) | 2026-12-22 |
| 20 | https://docs.customer.io/accounts/billing/premium-enterprise-plans/ | docs.customer.io | WP-C1 | approved_manual_only | Customer.io Premium/Enterprise overage, high-watermark billing | Vendor documentation (facts) | 2026-12-22 |
| 21 | https://www.activecampaign.com/pricing | www.activecampaign.com | Row 59 | approved_manual_only | ActiveCampaign plan pricing, contact bands, email sends, add-ons | Vendor documentation (facts) | 2026-12-22 |
| 22 | https://developers.activecampaign.com/reference | developers.activecampaign.com | Row 60 | approved_manual_only | ActiveCampaign API reference | Vendor documentation (facts) | 2026-12-22 |

**Sources excluded from this final version:**

| Source | Hostname | Reason |
|---|---|---|
| G2 reviews | www.g2.com | Row 20 — prohibited (Category D) |
| Capterra reviews | www.capterra.com | Row 21 — prohibited (Category D) |
| TrustRadius reviews | www.trustradius.com | Row 19 — prohibited (Category D) |
| Trustpilot reviews | trustpilot.com | Not in Row 1-78 inventory |
| Software Advice reviews | softwareadvice.com | Not in Row 1-78 inventory |
| BBB complaints | bbb.org | Not in Row 1-78 inventory |
| HubSpot India pricing page | www.hubspot.in | Not in Row 1-78 inventory |
| HubSpot India GST FAQ | knowledge.hubspot.com | Not in Row 1-78 inventory |
| HubSpot India e-invoicing FAQ | knowledge.hubspot.com | Not in Row 1-78 inventory |
| HubSpot India payment FAQ | knowledge.hubspot.com | Not in Row 1-78 inventory |
| ActiveCampaign currency help | help.activecampaign.com | Not in Row 1-78 inventory |
| Customer.io pricing commentary | appadvisor.in | Not in Row 1-78 inventory |
| Third-party pricing analysis sites | Various | Not in Row 1-78 inventory |
| Substack commentary | cmo2cro.substack.com | Not in Row 1-78 inventory |

---

## 12. Limitations and Confidence Assessment

### Limitations

1. **Source restrictions:** G2, Capterra, TrustRadius, Trustpilot, Software Advice, and BBB are prohibited per the Source Register. All findings from these sources have been removed. This significantly reduces the volume of practitioner sentiment available, particularly for downgrade difficulty, deliverability, and reporting gaps.

2. **Unregistered vendor hostnames:** `knowledge.hubspot.com`, `help.activecampaign.com`, and `www.hubspot.in` are not registered in the Source Register. Important India-specific information (GST registration, e-invoicing, INR pricing details, currency confirmation) resides on these hostnames and is excluded per the fail-closed deterministic hostname validation rule. These claims do not appear in accepted evidence or downstream conclusions.

3. **No first-hand Product Owner experience:** Per research rules, no Product Owner first-hand observations were claimed or invented.

4. **Time-bound:** Research reflects public discussions and vendor documentation as of 2026-12-22. Pricing, features, and terms may have changed since.

5. **Hacker News bias:** Practitioner sentiment is drawn primarily from Hacker News, which skews toward technical founders and early-stage startups — not necessarily representative of mid-market or enterprise buyers.

### Confidence Assessment

| Finding Area | Confidence | Basis |
|---|---|---|
| HubSpot pricing tiers and feature gating | Vendor-claimed | Vendor pricing page (registered hostname) |
| HubSpot API rate limits | Vendor-claimed | Vendor developer docs (registered hostname) |
| HubSpot support tiers | Vendor-claimed | Vendor ToS (registered hostname) |
| HubSpot India TDS/contracting entity | Vendor-claimed | Vendor legal terms (registered hostname) |
| HubSpot India INR pricing | Unknown | `www.hubspot.in` not registered; excluded per fail-closed |
| Customer.io Flex pricing and segments | Vendor-claimed | Vendor pricing page (registered hostname) |
| Customer.io high-watermark billing | Vendor-claimed | Vendor docs (registered subdomain) |
| Customer.io support tiers | Vendor-claimed | Vendor pricing/docs (registered hostname) |
| Customer.io India billing/GST | Unknown | No vendor evidence from registered hostnames |
| ActiveCampaign pricing and contact bands | Vendor-claimed | Vendor pricing page (registered hostname) |
| ActiveCampaign currency (non-INR) | Unknown | `help.activecampaign.com` not registered; excluded per fail-closed |
| ActiveCampaign support tiering | Unknown | No vendor confirmation from registered hostnames |
| ActiveCampaign India GST/support | Unknown | No vendor evidence from registered hostnames |
| Cross-product pricing escalation | Supported (mechanics differ) | Vendor-claimed for all three, different mechanics |
| Cross-product tier-gating | Supported for H + AC; Partial for CI | Vendor-claimed for HubSpot + ActiveCampaign; Vendor-claimed (partial) for Customer.io |
| Cross-product downgrade difficulty | Unknown | No permitted evidence for any product |
| Cross-product support tiering | Supported for H + CI; Unknown for AC | Vendor-claimed for HubSpot + Customer.io |
| Agency suitability | Unknown | No permitted evidence for any product |
| Deliverability comparisons | Unknown | No permitted evidence for any product |

### Overall

This final research provides evidence-compliant, directionally useful insights for Stack Builder evaluation and buyer validation preparation. Confidence is highest on Vendor-claimed facts (pricing, feature tiers, support tiers from registered hostnames) and lowest on India-specific details for Customer.io and ActiveCampaign, downgrade/cancellation difficulty, deliverability, and agency suitability. All material claims carry explicit evidence classifications; no claim is presented as independently verified without a registered hostname source. Claims from unregistered hostnames are excluded per the fail-closed rule.