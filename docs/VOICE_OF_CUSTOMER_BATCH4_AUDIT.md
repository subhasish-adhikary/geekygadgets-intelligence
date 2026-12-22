# Voice of Customer Batch 4 — Source-Compliance Audit

**Products:** HubSpot Marketing Hub, Customer.io, ActiveCampaign  
**Audit date:** 2026-12-22  
**Audited documents:** `docs/VOICE_OF_CUSTOMER_BATCH4.md` (original), `docs/VOICE_OF_CUSTOMER_BATCH4_CORRECTED.md` (corrected)  
**Governing register:** `docs/SOURCE_REGISTER.md` (78 registered hostnames, exact hostname matching, fail-closed)  
**Classification:** Internal research only — not for public publication

---

## 1. Audit Methodology

### 1.1 Deterministic hostname validation rule (SOURCE_REGISTER.md line 86)

1. Parse every `exact_source_url` using a standard URL parser (e.g. `new URL(url).hostname`).
2. Extract the exact hostname.
3. Compare the extracted hostname against the 78 registered source records in SOURCE_REGISTER.md Section 6.
4. Check the hostname's permission status.
5. **Reject unregistered hostnames.** Do not rely on substring matching or silent root-domain merging.

### 1.2 Fail-closed policy

Any claim sourced from a hostname not present in the SOURCE_REGISTER.md 78-row inventory must be removed from accepted evidence and downstream conclusions. Flagging a claim as "hostname-unregistered" while retaining it in findings tables does not satisfy fail-closed. The claim must be excluded entirely.

### 1.3 Evidence classification rules (corrected report Section 2.3)

- **Verified:** Independently confirmed from a registered vendor hostname.
- **Vendor-claimed:** Stated by the vendor on a registered hostname; not independently verified.
- **User-reported:** Paraphrased from permitted practitioner discussions (Hacker News).
- **Unverified:** Claimed by a third-party or unregistered source; cannot be confirmed.
- **Unknown:** No evidence available from permitted sources.

Vendor pricing pages, Terms of Service, and vendor documentation are vendor self-statements. They are classified as **Vendor-claimed**, not Verified, unless independently corroborated from a separate registered source.

---

## 2. Registered Hostnames for Batch 4

| Row | Hostname | Owner | Permission Status | Use in Batch 4 |
|-----|----------|-------|-------------------|----------------|
| 6 | `customer.io` | Peaberry Software, Inc. | approved_manual_only | Customer.io pricing, plan features, segments, support tiers |
| 9 | `www.hubspot.com` | HubSpot, Inc. | approved_manual_only | HubSpot pricing tiers, feature gating |
| 15 | `community.hubspot.com` | HubSpot, Inc. | approved_manual_only | HubSpot community (registered, no claims cited) |
| 17 | `news.ycombinator.com` | Y Combinator | approved_manual_only | Hacker News practitioner discussions |
| 42 | `developers.hubspot.com` | HubSpot, Inc. | approved_manual_only | HubSpot API rate limits |
| 59 | `www.activecampaign.com` | ActiveCampaign, LLC | approved_manual_only | ActiveCampaign pricing, contact bands, email sends, add-ons |
| 60 | `developers.activecampaign.com` | ActiveCampaign, LLC | approved_manual_only | ActiveCampaign API reference |
| 78 | `legal.hubspot.com` | HubSpot, Inc. | approved_manual_only | HubSpot support tiers, TDS, contracting entity, governing law |
| WP-C1 | `docs.customer.io` | Peaberry Software, Inc. | approved_manual_only | Customer.io billing model, taxes, Flex plan, high-watermark billing |

WP-C1 is a documented subdomain mapping (SOURCE_REGISTER.md Section 1.4, line 76): `docs.customer.io` maps to parent `customer.io` (Row 6).

---

## 3. Unregistered Hostnames Encountered (Fail Closed)

The following hostnames appeared as sources in the original or corrected Batch 4 reports but are **not** in the SOURCE_REGISTER.md 78-row inventory. All claims sourced from them are removed from accepted evidence.

| Hostname | Source in report | Disposition |
|----------|-----------------|-------------|
| `www.hubspot.in` | HubSpot INR pricing (₹585/mo Starter, ₹66,697/mo Pro, ₹3,00,000/mo Enterprise) | REMOVED from findings |
| `knowledge.hubspot.com` | HubSpot GST registration, 18% GST, e-invoicing IRN/QR, Indian card SMS approval | REMOVED from findings |
| `help.activecampaign.com` | ActiveCampaign supported currencies (USD/CAD/AUD/EUR/GBP, no INR) | REMOVED from findings |
| `appadvisor.in` | Customer.io bills in USD only; pricing page does not mention GST | Already removed in corrected report |
| `findthatsoftware.com` | ActiveCampaign forex markup, GST conditional application, no GST invoices, no local support, no India HQ | Already removed in corrected report |
| `erpverdict.com` | ActiveCampaign INR deal currency inside CRM only | Already removed in corrected report |
| `themagicdart.com` | ActiveCampaign no local customer support, India HQ outside India | Already removed in corrected report |
| `emailsoftwareinsights.com` | ActiveCampaign price climbs with contact band | Already removed in corrected report |
| `insidea.com` | ActiveCampaign Starter hard-caps at 25,000 contacts | Already removed in corrected report |
| `sendx.io` | ActiveCampaign accounts created after 2025-11-03 bill for ALL contacts; downgrades require CX team; 30-day money-back; annual cancellations end of term | Already removed in corrected report |
| `haulvex.com` | ActiveCampaign slow API; platform over-navigatable; AI intrusive; mass email delays; messages without DKIM; support replaced by AI bots; account suspended; hacker access; price increases short notice | Already removed in corrected report |
| `cmo2cro.substack.com` | HubSpot graymail suppression; HubL knowledge; steep learning curve; billing based on marketable contacts; basic reporting vanity metrics; advanced features behind upsells | Already removed in corrected report |

---

## 4. Prohibited Sources Encountered (Category D)

| Hostname | SOURCE_REGISTER Row | Disposition |
|----------|---------------------|-------------|
| `www.g2.com` | Row 20 — prohibited (Category D) | Already removed in corrected report |
| `www.capterra.com` | Row 21 — prohibited (Category D) | Already removed in corrected report |
| `www.trustradius.com` | Row 19 — prohibited (Category D) | Already removed in corrected report |
| `trustpilot.com` | Not in Row 1-78 inventory; Category D equivalent | Already removed in corrected report |
| `softwareadvice.com` | Not in Row 1-78 inventory | Already removed in corrected report |
| `bbb.org` | Not in Row 1-78 inventory | Already removed in corrected report |

---

## 5. Claim-by-Claim Audit: Corrected Report Findings That Still Violate Fail-Closed

The corrected report retained claims from unregistered hostnames in findings tables. These must be removed entirely, not merely flagged.

### 5.1 HubSpot Section 3.13 — India-specific evidence

| Line | Claim | Source hostname | Registered? | Disposition |
|------|-------|-----------------|-------------|-------------|
| 176 | INR pricing: ₹585/mo/seat Starter, ₹66,697/mo Professional starting, ₹3,00,000/mo Enterprise starting | `www.hubspot.in` | NO | **REMOVED** — unregistered hostname, fail-closed |
| 177 | GST registration as OIDAR provider; 18% GST unless GSTIN added | `knowledge.hubspot.com` | NO | **REMOVED** — unregistered hostname, fail-closed |
| 178 | E-invoicing with IRN and QR code for B2B transactions | `knowledge.hubspot.com` | NO | **REMOVED** — unregistered hostname, fail-closed |
| 179 | TDS 10% under section 194J; TDS certificate Form 16A required | `legal.hubspot.com` | YES (Row 78) | RETAINED — Vendor-claimed |
| 180 | Contracting entity: HubSpot India Private Limited | `legal.hubspot.com` | YES (Row 78) | RETAINED — Vendor-claimed |
| 181 | Governed by Indian law for India customers | `legal.hubspot.com` | YES (Row 78) | RETAINED — Vendor-claimed |
| 182 | Indian-issued credit cards over ₹15,000 require SMS approval via SI Hub | `knowledge.hubspot.com` | NO | **REMOVED** — unregistered hostname, fail-closed |
| 183 | Phone support for Professional/Enterprise (EST hours); email/in-app for Starter | `legal.hubspot.com` | YES (Row 78) | RETAINED — Vendor-claimed |
| 184 | India-specific support hours or SLA terms | None | N/A | RETAINED — Unknown |

### 5.2 ActiveCampaign Section 5.13 — India-specific evidence

| Line | Claim | Source hostname | Registered? | Disposition |
|------|-------|-----------------|-------------|-------------|
| 452 | Bills in USD, CAD, AUD, EUR, GBP only; no INR | `help.activecampaign.com` | NO | **REMOVED** — unregistered hostname, fail-closed |
| 453–458 | Various India-specific claims | Multiple unregistered | NO | Already removed in corrected report |

---

## 6. Reclassification Log: "Verified" → "Vendor-claimed"

Vendor self-statements from registered hostnames were misclassified as "Verified" in the corrected report. Per Section 2.3 definitions, "Verified" requires independent confirmation; vendor pricing pages and Terms of Service are vendor self-statements.

| Location | Claim | Current classification | Corrected classification | Reason |
|----------|-------|----------------------|--------------------------|--------|
| Corrected line 471 | Customer.io pricing escalation (Flex bills by active people, Premium/Enterprise by profile volume) | Verified | Vendor-claimed | Vendor pricing page self-statement |
| Corrected line 472 | ActiveCampaign pricing escalation (contact bands with escalating prices) | Verified | Vendor-claimed | Vendor pricing page self-statement |
| Corrected line 480 | HubSpot tier-gating (automation, reporting, segmentation on Pro/Enterprise) | Verified | Vendor-claimed | Vendor pricing page self-statement |
| Corrected line 481 | Customer.io partial tier-gating | Partially verified | Vendor-claimed | Vendor pricing page self-statement |
| Corrected line 482 | ActiveCampaign tier-gating (conditional content, predictive sending on Pro+) | Verified | Vendor-claimed | Vendor pricing page self-statement |
| Corrected line 500 | HubSpot support tiering (Starter = email/in-app; Pro/Enterprise = phone + in-app) | Verified | Vendor-claimed | Vendor ToS self-statement |
| Corrected line 501 | Customer.io support tiering (Flex = email/community; Premium = chat+email; Enterprise = priority + CSM) | Verified | Vendor-claimed | Vendor pricing page self-statement |
| Corrected line 540 | HubSpot API rate limits (100–150 req/10s) | Verified | Vendor-claimed | Vendor developer docs self-statement |
| Corrected lines 637–639 | Backlog items 1–3 evidence basis classified "Verified" | Verified | Vendor-claimed / Unknown | Based on vendor self-statements |

---

## 7. Unsupported Tax Guidance Removal

| Location | Claim | Disposition |
|----------|-------|-------------|
| Corrected line 609 (Cross-product principle) | "Indian businesses routinely purchase USD-billed SaaS and handle GST via reverse charge (self-invoice under Section 31(3)(f), claim ITC in GSTR-3B)" | **REMOVED** — general Indian tax guidance not supported by any registered vendor hostname |

---

## 8. Section-by-Section Audit Summary

### 8.1 Section 1 — Executive Summary

| Issue | Line | Disposition |
|-------|------|-------------|
| "HubSpot has confirmed INR billing and GST compliance via registered vendor hostnames" | Line 22 | **INCORRECT** — INR pricing from unregistered `www.hubspot.in`; GST compliance from unregistered `knowledge.hubspot.com`. Only TDS/contracting entity/governing law from registered `legal.hubspot.com`. Must be revised. |

### 8.2 Section 2 — Research Methodology

Source tables (2.1 permitted, 2.2 excluded) are correct and complete. No changes needed.

### 8.3 Sections 3–5 — Product Findings

Claims from unregistered hostnames (`www.hubspot.in`, `knowledge.hubspot.com`, `help.activecampaign.com`) removed from findings tables. Vendor-claimed classifications retained for registered-hostname sources.

### 8.4 Section 6 — Comparative Analysis

| Subsection | Issue | Disposition |
|------------|-------|-------------|
| 6.1 Pricing escalation | Customer.io and ActiveCampaign classified "Verified" | Reclassified to "Vendor-claimed" |
| 6.2 Tier-gating | All three products classified "Verified"/"Partially verified" | Reclassified to "Vendor-claimed" |
| 6.3 Downgrade difficulty | Correctly marked "Not supported by permitted evidence" | No change |
| 6.4 Support tiering | HubSpot and Customer.io classified "Verified" | Reclassified to "Vendor-claimed" |
| 6.5–6.9 | No unregistered-hostname dependencies | No change |

### 8.5 Section 7 — Buyer Pain Taxonomy

| Row | Issue | Disposition |
|-----|-------|-------------|
| Pricing escalation | Customer.io and ActiveCampaign classified "Verified" | Reclassified to "Vendor-claimed" |
| Tier-gated features | All three classified "Verified"/"Partially verified" | Reclassified to "Vendor-claimed" |
| Support tiering | HubSpot and Customer.io classified "Verified" | Reclassified to "Vendor-claimed" |
| All other rows | No unregistered-hostname dependencies | No change |

### 8.6 Section 8 — India-Specific Evidence Gaps

| Dimension | HubSpot | Customer.io | ActiveCampaign | Disposition |
|-----------|---------|-------------|----------------|-------------|
| INR billing | Vendor-claimed (hostname flag: `www.hubspot.in` unregistered) | Unknown | Vendor-claimed (hostname flag: `help.activecampaign.com` unregistered) | HubSpot INR → Unknown; ActiveCampaign currency → Unknown |
| GST invoices | Unknown | Unknown | Unknown | No change (already Unknown) |
| All other dimensions | Various Vendor-claimed from registered hostnames | Unknown | Unknown | No change |

### 8.7 Section 9 — Stack Builder Evaluation Implications

| Item | Issue | Disposition |
|------|-------|-------------|
| Item 1 | Pricing escalation risk — mechanics described as verified | Reclassify to vendor-claimed |
| Item 2 | Tier-gating — described as verified | Reclassify to vendor-claimed |
| Item 3 | Support tiering — described as verified | Reclassify to vendor-claimed |
| Item 5 | India suitability — mentions HubSpot key details on unregistered hostnames | Revise to remove unregistered-hostname references |
| Item 6 | No product exclusion | No change |

### 8.8 Section 10 — Evidence-Backed Backlog

| Item | Issue | Disposition |
|------|-------|-------------|
| Item 1 | Classification "Verified" | Reclassify to "Vendor-claimed" |
| Item 2 | Classification "Verified" | Reclassify to "Vendor-claimed" |
| Item 3 | Classification "Verified" | Reclassify to "Vendor-claimed" |
| Item 4 | No change | No change |

---

## 9. Confidence Assessment Corrections

| Finding Area | Current classification | Corrected classification | Reason |
|--------------|----------------------|--------------------------|--------|
| HubSpot pricing tiers and feature gating | Verified | Vendor-claimed | Vendor pricing page self-statement |
| HubSpot API rate limits | Verified | Vendor-claimed | Vendor developer docs self-statement |
| Customer.io Flex pricing and segments | Verified | Vendor-claimed | Vendor pricing page self-statement |
| Customer.io high-watermark billing | Verified | Vendor-claimed | Vendor docs self-statement |
| Customer.io support tiers | Verified | Vendor-claimed | Vendor pricing/docs self-statement |
| ActiveCampaign pricing and contact bands | Verified | Vendor-claimed | Vendor pricing page self-statement |
| Cross-product pricing escalation | Supported (Verified) | Supported (Vendor-claimed for all three) | Based on vendor self-statements |
| Cross-product tier-gating | Supported for H + AC; Partial for CI | Supported for H + AC; Partial for CI (all Vendor-claimed) | Based on vendor self-statements |

---

## 10. Remaining Uncertainties

1. **HubSpot INR billing:** `www.hubspot.in` is not registered. INR pricing details cannot be confirmed or denied from registered hostnames. Status: Unknown.
2. **HubSpot GST invoices:** `knowledge.hubspot.com` is not registered. GST registration and e-invoicing details cannot be confirmed from registered hostnames. Status: Unknown.
3. **ActiveCampaign currency:** `help.activecampaign.com` is not registered. Currency billing (non-INR) cannot be confirmed from registered hostnames. Status: Unknown.
4. **Customer.io INR billing:** No vendor evidence from registered hostnames confirms or denies INR billing. Status: Unknown.
5. **Customer.io GST invoices:** No vendor evidence from registered hostnames. Status: Unknown.
6. **ActiveCampaign GST invoices:** No vendor evidence from registered hostnames. Status: Unknown.
7. **Cross-product pricing escalation mechanics:** Described based on vendor pricing pages (vendor-claimed). Independent confirmation not available from permitted sources.

---

## 11. Conclusion

The corrected report (`VOICE_OF_CUSTOMER_BATCH4_CORRECTED.md`) made progress by removing prohibited sources (G2, Capterra, TrustRadius, Trustpilot, Software Advice, BBB) and flagging unregistered hostnames. However, it fails the fail-closed deterministic hostname validation rule because:

1. Claims from unregistered hostnames (`www.hubspot.in`, `knowledge.hubspot.com`, `help.activecampaign.com`) remain in findings tables.
2. Vendor self-statements are misclassified as "Verified" instead of "Vendor-claimed."
3. Unsupported tax guidance (GST reverse-charge) remains in the cross-product principle.
4. The Executive Summary incorrectly states HubSpot has "confirmed INR billing and GST compliance via registered vendor hostnames."

A final report (`VOICE_OF_CUSTOMER_BATCH4_FINAL.md`) has been created that addresses all findings above. The original and corrected reports are preserved unchanged.