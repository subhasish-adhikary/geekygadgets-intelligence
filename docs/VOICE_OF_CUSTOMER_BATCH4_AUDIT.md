# Voice of Customer Batch 4 — Source-Compliance Audit (Final Report Revision)

**Products:** HubSpot Marketing Hub, Customer.io, ActiveCampaign  
**Audit date:** 2026-12-23  
**Audited document:** `docs/VOICE_OF_CUSTOMER_BATCH4_FINAL.md` (this revision, against base `eaae70b`)  
**Prior audits:** `docs/VOICE_OF_CUSTOMER_BATCH4.md` (original) and `docs/VOICE_OF_CUSTOMER_BATCH4_CORRECTED.md` (corrected) — audited earlier; preserved unchanged.  
**Governing register:** `docs/SOURCE_REGISTER.md` (78 hostnames, exact hostname matching, fail-closed)  
**Governing decisions:** `docs/DECISIONS.md` (esp. D-016, D-023, D-024)  
**Classification:** Internal research only — not for public publication; no commercial republication clearance implied

---

## 1. Audit scope, versions, and governing rules

### 1.1 Scope

This audit independently examines the **current** `VOICE_OF_CUSTOMER_BATCH4_FINAL.md` (this revision) against the Source Register and governing decisions. It also records corrections applied to that document and the disposition of every material claim.

- Base commit: `eaae70b769df5aee1ded792018e10b7cb90d8c81` (Merge PR #86, current `origin/main` at audit start).
- Feature branch: `batch4/final-close` (fresh worktree from `origin/main`).
- Original and corrected reports: preserved unchanged (no edits).

### 1.2 Deterministic hostname validation (SOURCE_REGISTER.md line 86)

1. Parse each `exact_source_url`; extract exact hostname.
2. Compare against the 78-row Section 6 inventory.
3. Check permission status (including the six-dimension matrix).
4. Reject unregistered hostnames; no substring matching or root-domain merging.
5. Respect conditional states: a hostname with `Factual Storage = Conditional` or `Permission required` does **not** authorize factual storage without explicit approval.

### 1.3 Conditional factual-storage gate (D-024)

Per `D-024`, a source is eligible for independent factual reporting only when **both** Manual Research and Factual Storage are `Allowed` (the 53/78 hostnames). A source with `Factual Storage = Conditional` (e.g., ActiveCampaign Rows 59/60: "Conditional (Steering Committee approval required)") is **not** eligible absent explicit approval. Commercial republication remains separately restricted.

### 1.4 Disposition vocabulary (used consistently below)

| Disposition | Meaning |
|---|---|
| **Retained** | Kept as accepted evidence with a valid classification. |
| **Reclassified** | Kept but with corrected classification (e.g., Verified → Vendor-claimed). |
| **Removed** | Withdrawn from accepted evidence (prohibited, unregistered, or unfulfilled conditional gate). |
| **Unknown** | No eligible evidence; dimension marked Unknown. |
| **Pending approval** | Evidence withheld pending an unresolved permission gate (here: ActiveCampaign factual-storage approval). |

---

## 2. Registered hostnames and permission status (Batch 4)

| Row | Hostname | Factual Storage | Commercial Republication | Eligible for factual reporting (D-024)? | Use |
|---|---|---|---|---|---|
| 6 | `customer.io` | Allowed | Restricted | Yes | Customer.io pricing/features/support |
| 9 | `www.hubspot.com` | Allowed | Restricted | Yes | (CRM pricing; not used for Marketing Hub facts) |
| 15 | `community.hubspot.com` | Allowed | Restricted | Yes | (no claims cited) |
| 17 | `news.ycombinator.com` | Allowed (public API) | Restricted | Yes | HN practitioner discussions |
| 42 | `developers.hubspot.com` | Allowed | Restricted | Yes | HubSpot platform API rate limits |
| 59 | `www.activecampaign.com` | **Conditional (Steering Committee approval required)** | Permission required | **No (no approval)** | Documented gate only; no facts retained |
| 60 | `developers.activecampaign.com` | **Conditional (Steering Committee approval required)** | Permission required | **No (no approval)** | Documented gate only; no facts retained |
| 78 | `legal.hubspot.com` | Allowed | Restricted | Yes | HubSpot ToS support, India TDS/entity/governing law |
| WP-C1 | `docs.customer.io` | Allowed | Restricted | Yes | Customer.io billing model, taxes, Flex plan, high-watermark |

**Note:** `www.hubspot.com/pricing/crm` (Row 9) is CRM pricing. It is not used to substantiate Marketing Hub pricing/segmentation/campaign tier-gating (Correction 2).

---

## 3. Unregistered hostnames encountered (fail closed)

| Hostname | Source | Disposition |
|---|---|---|
| `www.hubspot.in` | HubSpot INR pricing | REMOVED |
| `knowledge.hubspot.com` | HubSpot GST/e-invoicing/payment | REMOVED |
| `help.activecampaign.com` | ActiveCampaign currencies | REMOVED |
| `appadvisor.in` | Customer.io USD-only/GST-note | Already removed (corrected) |
| `findthatsoftware.com` | ActiveCampaign forex/GST/no-GST/no-support/HQ | Already removed (corrected) |
| `erpverdict.com` | ActiveCampaign CRM-only INR | Already removed (corrected) |
| `themagicdart.com` | ActiveCampaign no local support / HQ | Already removed (corrected) |
| `emailsoftwareinsights.com` | ActiveCampaign price bands | Already removed (corrected) |
| `insidea.com` | ActiveCampaign 25K cap | Already removed (corrected) |
| `sendx.io` | ActiveCampaign downgrade/money-back/cancellation | Already removed (corrected) |
| `haulvex.com` | ActiveCampaign API/UI/support/security claims | Already removed (corrected) |
| `cmo2cro.substack.com` | HubSpot graymail/HubL/upsell/claims | Already removed (corrected) |

---

## 4. Prohibited sources (Category D)

| Hostname | Row | Disposition |
|---|---|---|
| `www.g2.com` | Row 20 | Removed (prohibited) |
| `www.capterra.com` | Row 21 | Removed (prohibited) |
| `www.trustradius.com` | Row 19 | Removed (prohibited) |
| `trustpilot.com` | not in inventory | Removed (prohibited equivalent) |
| `softwareadvice.com` | not in inventory | Removed (prohibited equivalent) |
| `bbb.org` | not in inventory | Removed (prohibited equivalent) |

---

## 5. Required Correction 1 — ActiveCampaign factual-storage permission

### 5.1 Decision basis

- Source Register Row 59 (`www.activecampaign.com`) and Row 60 (`developers.activecampaign.com`): **Factual Storage = Conditional (Steering Committee approval required)**; Commercial Republication = Permission required.
- `docs/DECISIONS.md`: no Steering Committee approval for ActiveCampaign factual storage exists. The only relevant entry, D-024, restricts independent factual reporting to hostnames where **both** Manual Research and Factual Storage are `Allowed` (53/78). ActiveCampaign is Conditional, not Allowed, and is not among the 53/78.
- Therefore ActiveCampaign vendor facts are **not eligible** for retained evidence.

### 5.2 Affected ActiveCampaign claim categories and disposition

| Claim category | Source in prior final | Disposition | Notes |
|---|---|---|---|
| Section 5 / 8.1 vendor identity (legal entity, headquarters, country) | Vendor-derived identity (Rows 59/60) | Removed / Not in accepted evidence (Pending approval) | Factual-storage gate; marked Unknown |
| 5.1 automation reliability (builder, failures, editor, app) | Vendor/prohibited | Removed / Not in accepted evidence | Only HN 5 req/s retained |
| 5.2 workflow complexity (visual builder, UI, AI, action limits) | Vendor/prohibited/unregistered | Removed / Not in accepted evidence | |
| 5.3 segmentation (flexible, advanced on Pro+) | Vendor/prohibited/unregistered | Removed / Not in accepted evidence | |
| 5.4 campaign execution (15,000 sends/month; deliverability claims) | Vendor pricing (Row 59) | Removed / Not in accepted evidence (Pending approval) | Factual-storage gate |
| 5.5 deliverability (solid; delays; DKIM; shared IP) | G2/prohibited + HN | HN shared-IP retained; rest Removed | HN user-reported only |
| 5.6 pricing escalation (Starter $15 etc., bands, caps, downgrades, money-back, cancellation) | Vendor pricing + unregistered | Removed / Not in accepted evidence (Pending approval) | Factual-storage gate |
| 5.7 reporting (limited, Enterprise-only) | Vendor/prohibited/unregistered | Removed / Not in accepted evidence | |
| 5.8 integrations (broad, social, Pipelines add-ons) | Vendor pricing + G2/trustradius/BBB | Removed / Not in accepted evidence | |
| 5.9 onboarding (responsive, in-person, steep setup) | G2/BBB/Capterra | Removed / Not in accepted evidence | |
| 5.10 support (slow, AI bots, suspension, escalation, no phone) | G2/Haulvex/TrustRadius/BBB | Removed / Not in accepted evidence | |
| 5.11 agency suitability (seat limits 1-5) | Vendor pricing | Removed / Not in accepted evidence (Pending approval) | |
| 5.12 total cost (SMS add-on, Pipelines add-on, seats, annual discount) | Vendor pricing + unregistered | Removed / Not in accepted evidence | |
| 5.13 India-specific (currency, INR-deal, forex, GST, no GST invoices, no support, HQ) | Unregistered/help.activecampaign.com | Removed / Not in accepted evidence (Pending approval) | |

### 5.3 Conclusion for Correction 1

All ActiveCampaign vendor-derived facts are removed from accepted evidence and marked Not in accepted evidence (Pending approval) or Unknown. Only Hacker News practitioner discussions are retained. No ActiveCampaign vendor fact is labelled Vendor-claimed. A concise explanation that factual-storage approval is unresolved is preserved (Section 5 intro and 5.13).

---

## 6. Required Correction 2 — HubSpot Marketing Hub vs CRM

### 6.1 Source identity

- `www.hubspot.com/pricing/crm` (Row 9) is **CRM** pricing/product documentation. It does not substantiate Marketing Hub pricing, segmentation, or campaign-execution tier-gating.
- Platform-level sources used for Marketing Hub: `developers.hubspot.com/docs/` (Row 42, API rate limits — platform, not CRM pricing) and `legal.hubspot.com/terms-of-service` (Row 78, general ToS support) and `legal.hubspot.com/jst-india` (Row 78, India legal/contractual terms). These are not CRM-specific pricing.

### 6.2 HubSpot claim-by-claim product-scope disposition

| Location | Claim | Source | Product scope | Disposition |
|---|---|---|---|---|
| 3.3 | CRM segments on Starter; advanced/lookalike on Pro/Ent | `www.hubspot.com/pricing/crm` | CRM | Removed from Marketing Hub → **Unknown** (CRM-specific, not transferred) |
| 3.4 | A/B testing, custom analytics, full automation on pricier plans | `www.hubspot.com/pricing/crm` | CRM | Removed from Marketing Hub → **Unknown** |
| 3.6 | Marketing Hub plan pricing / contact-tier mechanics | `www.hubspot.com/pricing/crm` | CRM | Removed from Marketing Hub → **Unknown** |
| 3.8 | API rate limits 100–150 req/10s | developers.hubspot.com (Row 42) | Platform API | **Retained** — Vendor-claimed |
| 3.10 | Support tiers (Starter email/in-app; Pro/Ent phone) | legal.hubspot.com/terms-of-service (Row 78) | General platform ToS | **Retained** — Vendor-claimed |
| 3.13 | TDS 10% / 194J, Form 16A | legal.hubspot.com/jst-india (Row 78) | India contractual terms | **Retained** — Vendor-claimed |
| 3.13 | Entity named in India-specific terms (HubSpot India Private Limited) | legal.hubspot.com/jst-india (Row 78) | India contractual terms | **Retained** — Vendor-claimed |
| 3.13 | Governed by Indian law | legal.hubspot.com/jst-india (Row 78) | India contractual terms | **Retained** — Vendor-claimed |
| 3.13 | EST general support hours | legal.hubspot.com/terms-of-service (Row 78) | General platform ToS | **Retained** — Vendor-claimed |
| 3.1/3.2/3.9/3.12 | HN practitioner comments | HN Row 17 | Practitioner | **Retained** — User-reported |

### 6.3 Comparative/Backlog/Confidence impact

- 6.1 HubSpot pricing: Unknown (CRM pricing not transferred).
- 6.2 HubSpot tier-gating: Unknown (CRM pricing not transferred; API/ToS do not establish feature gating).
- Backlog item 1/2: HubSpot portion → Unknown.
- Confidence: HubSpot plan pricing/segmentation/campaign tier-gating → Unknown; API limits, general support, India TDS/entity → Vendor-claimed.

---

## 7. Required Correction 3 — India contracting-entity accuracy

The following are distinct concepts and are now separate fields (Section 8.1):

1. Vendor registered/headquartered entity.
2. Entity named in India-specific contractual terms.
3. Indian customer's contracting counterparty.
4. Invoice issuer to Indian customers.

| Dimension | HubSpot | Customer.io | ActiveCampaign |
|---|---|---|---|
| Vendor registered/headquartered entity | HubSpot, Inc. (Cambridge, MA, USA) | Peaberry Software, Inc., US | Unknown (vendor identity detail not retained because factual storage is pending approval) |
| Entity named in India-specific contractual terms | HubSpot India Private Limited (per Row 78) | Not established | Not established / Pending approval |
| Indian customer's contracting counterparty | Not established | Not established | Not established / Pending approval |
| Invoice issuer to Indian customers | Not established | Not established | Not established / Pending approval |

**Rules applied:**
- A US vendor entity is not described as an Indian contracting entity.
- For HubSpot, only what `legal.hubspot.com/jst-india` explicitly states is retained (the entity named in India-specific contractual terms: HubSpot India Private Limited); invoice issuer and Indian customer counterparty are Unknown (not established).
- TDS, GST, invoicing, currency, and payment claims remain separate rows.
- No tax or legal advice is provided.
- India suitability is not inferred from entity presence/absence; Unknown is an evidence gap, not unsuitability.

---

## 8. Required Correction 4 — Audit of the current final report

This audit now examines the current `VOICE_OF_CUSTOMER_BATCH4_FINAL.md` (this revision) and documents the corrections applied. Claim-level dispositions use the five-vocabulary below.

### 8.1 Disposition vocabulary

Retained / Reclassified / Removed / Unknown / Pending approval (as defined in Section 1.4).

### 8.2 Claim-level disposition table (highlights; all material claims)

| Product | Claim | Source | Disposition | Classification |
|---|---|---|---|---|
| HubSpot | Workflows reliable (core automation) | HN 31532952 | Retained | User-reported |
| HubSpot | Workflow required for success; cross-hub cumbersome | HN 27530516 | Retained | User-reported |
| HubSpot | CRM segments on Starter; advanced/lookalike Pro/Ent | `www.hubspot.com/pricing/crm` | Removed from Marketing Hub → Unknown | (CRM-specific) |
| HubSpot | A/B testing/custom analytics/full automation on pricier plans | `www.hubspot.com/pricing/crm` | Removed from Marketing Hub → Unknown | (CRM-specific) |
| HubSpot | Marketing Hub plan pricing / contact-tier mechanics | `www.hubspot.com/pricing/crm` | Removed from Marketing Hub → Unknown | (CRM-specific) |
| HubSpot | Startup discount terms (90%/30%) | HN 37751007 | Retained | User-reported |
| HubSpot | Mandatory onboarding ~$3,000 | HN 43268348 | Retained | User-reported |
| HubSpot | Platform API rate limits 100–150 req/10s | developers.hubspot.com (Row 42) | Retained | Vendor-claimed |
| HubSpot | General support tiers (email/in-app; phone Pro/Ent) | legal.hubspot.com/terms-of-service (Row 78) | Retained | Vendor-claimed |
| HubSpot | 1-day response, no guaranteed time | legal.hubspot.com/terms-of-service (Row 78) | Retained | Vendor-claimed |
| HubSpot | INR pricing (₹…) | `www.hubspot.in` | Removed (unregistered) | Unknown |
| HubSpot | GST registration OIDAR / 18% GST | `knowledge.hubspot.com` | Removed (unregistered) | Unknown |
| HubSpot | E-invoicing IRN/QR | `knowledge.hubspot.com` | Removed (unregistered) | Unknown |
| HubSpot | TDS 10% under 194J / Form 16A | legal.hubspot.com/jst-india (Row 78) | Retained | Vendor-claimed |
| HubSpot | Entity named in India-specific terms (HubSpot India Private Limited) | legal.hubspot.com/jst-india (Row 78) | Retained | Vendor-claimed |
| HubSpot | Governed by Indian law | legal.hubspot.com/jst-india (Row 78) | Retained | Vendor-claimed |
| HubSpot | Indian card >₹15,000 SMS approval via SI Hub | `knowledge.hubspot.com` | Removed (unregistered) | Unknown |
| HubSpot | EST general support hours | legal.hubspot.com/terms-of-service (Row 78) | Retained | Vendor-claimed |
| HubSpot | India-specific support hours/SLA | none | Unknown | Absence of evidence |
| Customer.io | 50 segments Flex; unlimited Premium+ | customer.io/pricing (Row 6) | Retained | Vendor-claimed |
| Customer.io | Multi-channel channels | customer.io/pricing (Row 6) | Retained | Vendor-claimed |
| Customer.io | Flex rates ($0.02/person, $0.55/1k) | customer.io/pricing (Row 6) | Retained | Vendor-claimed |
| Customer.io | Premium $1,000/mo; add-ons | customer.io/pricing (Row 6) | Retained | Vendor-claimed |
| Customer.io | High-watermark billing | docs.customer.io/... (WP-C1) | Retained | Vendor-claimed |
| Customer.io | Credit-based wallet; taxes | docs.customer.io/...how-we-bill (WP-C1) | Retained | Vendor-claimed |
| Customer.io | Flex support; Premium support; Enterprise support | docs.customer.io/...flex-plan (WP-C1) / customer.io/pricing (Row 6) | Retained | Vendor-claimed |
| Customer.io | Startup Program 12 mo; Premium 90-day onboarding | customer.io/pricing (Row 6) | Retained | Vendor-claimed |
| Customer.io | Workspaces (2 Flex; custom Premium/Ent) | customer.io/pricing (Row 6) | Retained | Vendor-claimed |
| Customer.io | Unsubscribe link cannot be suppressed | HN 25184071 | Retained | User-reported |
| Customer.io | Segment.io works well | HN 25184071 | Retained | User-reported |
| Customer.io | USD-only; GST not mentioned | `appadvisor.in` | Removed (unregistered) | Unknown |
| Customer.io | People/objects share count; workspaces separate; $100 barrier; annual minimums | unregistered analyses | Removed | Unknown |
| Customer.io | INR billing; GST invoices | (no permitted source) | Unknown | Absence of evidence |
| ActiveCampaign | Vendor legal entity, headquarters, and country | Vendor-derived identity (Rows 59/60) | Removed (factual storage Conditional; no approval) | Unknown / Pending approval |
| ActiveCampaign | Slow API 5 req/s historically; no batching | HN 31247296 | Retained | User-reported |
| ActiveCampaign | Postmark acquisition; shared IP discussion | HN 31247296 | Retained | User-reported |
| ActiveCampaign | 15,000 sends/month Enterprise | `www.activecampaign.com/pricing` (Row 59) | Removed (factual storage Conditional; no approval) | Pending approval |
| ActiveCampaign | Starter/Plus/Pro/Enterprise $15/$49/$79/$145 | `www.activecampaign.com/pricing` (Row 59) | Removed (factual storage Conditional; no approval) | Pending approval |
| ActiveCampaign | Pipelines add-ons | `www.activecampaign.com/pricing` (Row 59) | Removed (factual storage Conditional; no approval) | Pending approval |
| ActiveCampaign | Seat limits 1–5 | `www.activecampaign.com/pricing` (Row 59) | Removed (factual storage Conditional; no approval) | Pending approval |
| ActiveCampaign | SMS add-on $21/mo | `www.activecampaign.com/pricing` (Row 59) | Removed (factual storage Conditional; no approval) | Pending approval |
| ActiveCampaign | Currency (USD/CAD/AUD/EUR/GBP, no INR) | `help.activecampaign.com` (unregistered) / vendor pricing | Removed (unregistered / factual storage gate) | Unknown / Pending approval |
| ActiveCampaign | India GST, local support, HQ, INR-deal, forex | Unregistered (`findthatsoftware.com`, `themagicdart.com`, `erpverdict.com`) | Removed | Unknown / Pending approval |
| All | Downgrade/cancellation difficulty | prohibited/unregistered | Not evidenced | Unknown |
| All | Reporting gaps | prohibited sources | Not evidenced | Unknown |
| All | Agency suitability (multi-client) | no permitted source | Unknown | Absence of evidence |

### 8.3 Downstream consistency validation

- Executive Summary reflects: Customer.io Vendor-claimed; HubSpot marketing pricing Unknown (CRM not transferred); ActiveCampaign Pending approval.
- Comparative 6.1–6.9 reflect the same dispositions (HubSpot Unknown for pricing/tier-gating; AC Pending approval; Customer.io Vendor-claimed).
- Buyer Pain Taxonomy (Section 7) separates product characteristics (Vendor-claimed where eligible) from buyer pain (requires practitioner evidence; otherwise hypothesis/Unknown).
- India gaps (Section 8) separate entity concepts and reflect Pending approval for AC.
- Stack Builder (Section 9) does not assert mechanics for HubSpot marketing pricing or AC; no product exclusion claimed.
- Backlog (Section 10) reflects Mixed classifications and the AC factual-storage approval gate.
- Limitations (Section 12) include the factual-storage and CRM-scope limitations.
- Confidence (Section 12) reflects Mixed/Pending/Unknown per eligibility.
- Overall Conclusion: no winner; honest, lean, source-compliant.

### 8.4 Issues with no corresponding correction (explicit unresolved status)

- **ActiveCampaign factual-storage approval:** unresolved; no approval on record. Claims remain Pending approval. Requires Product Owner/Steering Committee action to resolve.
- **HubSpot Marketing Hub-specific pricing/segmentation/campaign-gating evidence:** absent; dimensions Unknown. Resolving would require Marketing Hub-specific permitted sources (not introduced in this task).
- **Indian customer contracting counterparty and invoice issuer** (all three): not established; Unknown. Resolving would require contractual/evidence sources not available here.

---

## 9. Unsupported Tax Guidance Removal

| Location | Claim | Disposition |
|---|---|---|
| Cross-product principle (prior final) | "Indian businesses routinely purchase USD-billed SaaS and handle GST via reverse charge (self-invoice under Section 31(3)(f), claim ITC in GSTR-3B)" | **REMOVED** — general Indian tax guidance not supported by any registered vendor hostname; no tax advice provided |

---

## 10. Remaining Uncertainties / Pending Items

1. ActiveCampaign factual-storage approval: unresolved (Pending approval). Requires Steering Committee/Product Owner decision.
2. HubSpot Marketing Hub-specific pricing/segmentation/campaign-gating evidence: absent; Unknown. Would require Marketing Hub-specific permitted sources.
3. Indian customer contracting counterparty and invoice issuer (all three): not established; Unknown.
4. Cross-product pricing/tier-gating for HubSpot Marketing Hub and ActiveCampaign: Unknown/Pending approval (not Vendor-claimed).
5. Buyer pain for pricing escalation, tier-gating, support quality: hypothesis only where no practitioner evidence; not established findings.

---

## 11. Conclusion

The current final report has been audited and corrected. ActiveCampaign vendor facts are removed from accepted evidence (factual storage Pending approval; no Steering Committee approval on record). CRM-specific HubSpot pricing is not transferred to Marketing Hub (those dimensions Unknown). India contracting-entity concepts are separated, with only what `legal.hubspot.com` explicitly states retained and invoice-issuer/counterparty marked Unknown. The Buyer Pain Taxonomy separates product characteristics from buyer pain. All downstream sections are reconciled. Only permitted Hacker News discussions and eligible vendor facts (Customer.io Row 6/WP-C1; HubSpot Rows 42/78) remain as accepted evidence. The report is internally consistent, source-compliant, and deliberately lean. Original and corrected reports are preserved unchanged. No application code, catalogue data, governance clearances, or production configuration were modified. The PR is not merged.
