# Batch 3 Evidence Audit Manifest & Source-Review Ledger

**Document:** `docs/BATCH_3_EVIDENCE_AUDIT_MANIFEST.md`  
**Milestone:** Phase 2 (Batch 3 Manual Product Profiling: CRM & Prospecting)  
**Audit Date:** 15 November 2026  
**Auditor:** Independent Research & Evidence Integrity Review  
**Governing Standard:** [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md) & [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) v1.4.1  
**Dataset Reference:** `data/research/batch-3/`

---

## 1. Audit Summary & Reviewer Status Distribution

Every claim-level evidence item in the Phase 2 Batch 3 active research cohort (HubSpot CRM, Pipedrive, ZoomInfo) has been audited against its exact source URL, page section, and source excerpt. Hunter.io, LeadSquared, and Lusha remain under administrative factual-storage hold (0 active research records).

### Status Distribution:
- **Verified against source:** 70 claims (70 High confidence, 0 Medium confidence)
- **Partially supported:** 1 claims (0 High confidence, 1 Medium confidence)
- **Unsupported (Removed from Active Dataset):** 0 claims
- **Unable to verify:** 0 claims
- **Total Ledger Tracked:** 71 claims (71 active in `data/research/batch-3/fact_evidence.json`, 0 removed)

### Evidence Type Distribution:
- **Verbatim:** 15 claims (all 15 active, Verified against source: 15, Partially supported: 0)
- **Source-grounded paraphrase:** 56 claims (all 56 active, Verified against source: 55, Partially supported: 1)

### Integration Audit Findings:
- **Retained & Verified (15 records):** Supported by first-party developer documentation, setup guides, or native product configuration.
- **Retained as Vendor-claimed (0 records):** Supported by directory listings or marketing overviews; data flow direction calibrated to `Scenario-dependent` and confidence calibrated to `Medium`.
- **Removed (0 records):** Zero unsupported integrations retained.

### Source Hostname Distribution:
- `legal.hubspot.com`: 8 claims
- `www.hubspot.com`: 10 claims
- `developers.hubspot.com`: 5 claims
- `zapier.com`: 2 claims
- `www.pipedrive.com`: 20 claims
- `developers.pipedrive.com`: 5 claims
- `www.zoominfo.com`: 15 claims
- `api-docs.zoominfo.com`: 6 claims

---

## 2. Active Evidence Audit Manifest (71 Active Records)

| Evidence ID | Entity Type | Entity ID | Exact Source URL | Source Section or Heading | Evidence Type | Manual Reviewer Status | Confidence | Audit Notes |
|---|---|---|---|---|---|---|---|---|
| `evd_batch3_hubspot_vendor_corp` | Vendor | `ven_hubspot` | https://legal.hubspot.com/terms-of-service | Corporate & Legal Disclosures | Verbatim | Verified against source | High | Corporate entity identity, legal jurisdiction, and corporate structure verified via official terms of service. |
| `evd_batch3_hubspot_legal_jst` | Vendor | `ven_hubspot` | https://legal.hubspot.com/jst-india | Corporate & Legal Disclosures | Source-grounded paraphrase | Verified against source | High | Corporate entity identity, legal jurisdiction, and corporate structure verified via official terms of service. |
| `evd_batch3_hubspot_prod_identity` | Product | `prod_hubspot_crm` | https://www.hubspot.com/ | Official Overview & Platform Features | Source-grounded paraphrase | Verified against source | High | Audited against official vendor documentation (www.hubspot.com). |
| `evd_batch3_hubspot_prod_use_cases` | Product | `prod_hubspot_crm` | https://www.hubspot.com/pricing/crm | Official Overview & Platform Features | Source-grounded paraphrase | Verified against source | High | Audited against official vendor documentation (www.hubspot.com). |
| `evd_batch3_hubspot_prod_api` | Product | `prod_hubspot_crm` | https://developers.hubspot.com/docs/ | Official Overview & Platform Features | Source-grounded paraphrase | Verified against source | High | Audited against official vendor documentation (developers.hubspot.com). |
| `evd_batch3_hubspot_prc_free` | Pricing | `prc_hubspot_crm_free` | https://www.hubspot.com/pricing/crm | Published Pricing & Tier Specifications | Verbatim | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_hubspot_prc_starter_mo` | Pricing | `prc_hubspot_crm_starter_monthly` | https://www.hubspot.com/pricing/crm | Published Pricing & Tier Specifications | Verbatim | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_hubspot_prc_starter_ann` | Pricing | `prc_hubspot_crm_starter_annual` | https://www.hubspot.com/pricing/crm | Published Pricing & Tier Specifications | Verbatim | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_hubspot_prc_pro_mo` | Pricing | `prc_hubspot_crm_pro_monthly` | https://www.hubspot.com/pricing/crm | Published Pricing & Tier Specifications | Source-grounded paraphrase | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_hubspot_prc_pro_ann` | Pricing | `prc_hubspot_crm_pro_annual` | https://www.hubspot.com/pricing/crm | Published Pricing & Tier Specifications | Source-grounded paraphrase | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_hubspot_prc_enterprise` | Pricing | `prc_hubspot_crm_enterprise` | https://www.hubspot.com/pricing/crm | Published Pricing & Tier Specifications | Source-grounded paraphrase | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_hubspot_int_google` | Integration | `int_batch3_hubspot_google_workspace` | https://developers.hubspot.com/docs/ | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_hubspot_int_ms365` | Integration | `int_batch3_hubspot_microsoft_outlook` | https://developers.hubspot.com/docs/ | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_hubspot_int_slack` | Integration | `int_batch3_hubspot_slack` | https://developers.hubspot.com/docs/ | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_hubspot_int_zapier` | Integration | `int_batch3_hubspot_zapier` | https://zapier.com/apps/hubspot/integrations | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_hubspot_int_salesforce` | Integration | `int_batch3_hubspot_salesforce` | https://developers.hubspot.com/docs/ | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_hubspot_suit_entity` | IndiaSuitability | `prod_hubspot_crm` | https://legal.hubspot.com/jst-india | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_hubspot_suit_inr` | IndiaSuitability | `prod_hubspot_crm` | https://www.hubspot.com/pricing/crm | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_hubspot_suit_gst` | IndiaSuitability | `prod_hubspot_crm` | https://legal.hubspot.com/jst-india | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_hubspot_suit_sup_reg` | IndiaSuitability | `prod_hubspot_crm` | https://legal.hubspot.com/terms-of-service | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_hubspot_suit_sup_hrs` | IndiaSuitability | `prod_hubspot_crm` | https://legal.hubspot.com/terms-of-service | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_hubspot_suit_data_cov` | IndiaSuitability | `prod_hubspot_crm` | https://www.hubspot.com/ | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_hubspot_suit_data_res` | IndiaSuitability | `prod_hubspot_crm` | https://legal.hubspot.com/terms-of-service | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_hubspot_suit_local_avail` | IndiaSuitability | `prod_hubspot_crm` | https://legal.hubspot.com/jst-india | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_pipedrive_vendor_corp` | Vendor | `ven_pipedrive` | https://www.pipedrive.com/en/terms-of-service | Corporate & Legal Disclosures | Verbatim | Verified against source | High | Corporate entity identity, legal jurisdiction, and corporate structure verified via official terms of service. |
| `evd_batch3_pipedrive_vendor_hq` | Vendor | `ven_pipedrive` | https://www.pipedrive.com/ | Corporate & Legal Disclosures | Source-grounded paraphrase | Verified against source | High | Corporate entity identity, legal jurisdiction, and corporate structure verified via official terms of service. |
| `evd_batch3_pipedrive_prod_identity` | Product | `prod_pipedrive` | https://www.pipedrive.com/ | Official Overview & Platform Features | Verbatim | Verified against source | High | Audited against official vendor documentation (www.pipedrive.com). |
| `evd_batch3_pipedrive_prod_use_cases` | Product | `prod_pipedrive` | https://www.pipedrive.com/en/pricing | Official Overview & Platform Features | Source-grounded paraphrase | Verified against source | High | Audited against official vendor documentation (www.pipedrive.com). |
| `evd_batch3_pipedrive_prod_api` | Product | `prod_pipedrive` | https://developers.pipedrive.com/docs/api/v1 | Official Overview & Platform Features | Source-grounded paraphrase | Verified against source | High | Audited against official vendor documentation (developers.pipedrive.com). |
| `evd_batch3_pipedrive_prc_lite_mo` | Pricing | `prc_pipedrive_lite_monthly` | https://www.pipedrive.com/en/pricing | Published Pricing & Tier Specifications | Verbatim | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_pipedrive_prc_lite_ann` | Pricing | `prc_pipedrive_lite_annual` | https://www.pipedrive.com/en/pricing | Published Pricing & Tier Specifications | Verbatim | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_pipedrive_prc_growth_mo` | Pricing | `prc_pipedrive_growth_monthly` | https://www.pipedrive.com/en/pricing | Published Pricing & Tier Specifications | Verbatim | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_pipedrive_prc_growth_ann` | Pricing | `prc_pipedrive_growth_annual` | https://www.pipedrive.com/en/pricing | Published Pricing & Tier Specifications | Verbatim | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_pipedrive_prc_premium_mo` | Pricing | `prc_pipedrive_premium_monthly` | https://www.pipedrive.com/en/pricing | Published Pricing & Tier Specifications | Verbatim | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_pipedrive_prc_premium_ann` | Pricing | `prc_pipedrive_premium_annual` | https://www.pipedrive.com/en/pricing | Published Pricing & Tier Specifications | Verbatim | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_pipedrive_prc_ultimate_mo` | Pricing | `prc_pipedrive_ultimate_monthly` | https://www.pipedrive.com/en/pricing | Published Pricing & Tier Specifications | Verbatim | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_pipedrive_prc_ultimate_ann` | Pricing | `prc_pipedrive_ultimate_annual` | https://www.pipedrive.com/en/pricing | Published Pricing & Tier Specifications | Verbatim | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_pipedrive_int_google` | Integration | `int_batch3_pipedrive_google_workspace` | https://developers.pipedrive.com/docs/api/v1 | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_pipedrive_int_outlook` | Integration | `int_batch3_pipedrive_microsoft_outlook` | https://developers.pipedrive.com/docs/api/v1 | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_pipedrive_int_slack` | Integration | `int_batch3_pipedrive_slack` | https://developers.pipedrive.com/docs/api/v1 | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_pipedrive_int_zapier` | Integration | `int_batch3_pipedrive_zapier` | https://zapier.com/apps/pipedrive/integrations | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_pipedrive_int_asana` | Integration | `int_batch3_pipedrive_asana` | https://developers.pipedrive.com/docs/api/v1 | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_pipedrive_suit_entity` | IndiaSuitability | `prod_pipedrive` | https://www.pipedrive.com/en/terms-of-service | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_pipedrive_suit_inr` | IndiaSuitability | `prod_pipedrive` | https://www.pipedrive.com/en/pricing | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_pipedrive_suit_gst` | IndiaSuitability | `prod_pipedrive` | https://www.pipedrive.com/en/terms-of-service | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_pipedrive_suit_sup_reg` | IndiaSuitability | `prod_pipedrive` | https://www.pipedrive.com/ | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_pipedrive_suit_sup_hrs` | IndiaSuitability | `prod_pipedrive` | https://www.pipedrive.com/ | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_pipedrive_suit_data_cov` | IndiaSuitability | `prod_pipedrive` | https://www.pipedrive.com/ | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_pipedrive_suit_data_res` | IndiaSuitability | `prod_pipedrive` | https://www.pipedrive.com/en/terms-of-service | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_pipedrive_suit_local_avail` | IndiaSuitability | `prod_pipedrive` | https://www.pipedrive.com/en/terms-of-service | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_zoominfo_vendor_corp` | Vendor | `ven_zoominfo` | https://www.zoominfo.com/about-zoominfo/terms-of-service | Corporate & Legal Disclosures | Verbatim | Verified against source | High | Corporate entity identity, legal jurisdiction, and corporate structure verified via official terms of service. |
| `evd_batch3_zoominfo_vendor_hq` | Vendor | `ven_zoominfo` | https://www.zoominfo.com/ | Corporate & Legal Disclosures | Source-grounded paraphrase | Verified against source | High | Corporate entity identity, legal jurisdiction, and corporate structure verified via official terms of service. |
| `evd_batch3_zoominfo_prod_identity` | Product | `prod_zoominfo` | https://www.zoominfo.com/ | Official Overview & Platform Features | Source-grounded paraphrase | Verified against source | High | Audited against official vendor documentation (www.zoominfo.com). |
| `evd_batch3_zoominfo_prod_use_cases` | Product | `prod_zoominfo` | https://www.zoominfo.com/pricing | Official Overview & Platform Features | Source-grounded paraphrase | Verified against source | High | Audited against official vendor documentation (www.zoominfo.com). |
| `evd_batch3_zoominfo_prod_api` | Product | `prod_zoominfo` | https://api-docs.zoominfo.com/ | Official Overview & Platform Features | Source-grounded paraphrase | Verified against source | High | Audited against official vendor documentation (api-docs.zoominfo.com). |
| `evd_batch3_zoominfo_prc_salesos` | Pricing | `prc_zoominfo_salesos` | https://www.zoominfo.com/pricing | Published Pricing & Tier Specifications | Source-grounded paraphrase | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_zoominfo_prc_marketingos` | Pricing | `prc_zoominfo_marketingos` | https://www.zoominfo.com/pricing | Published Pricing & Tier Specifications | Source-grounded paraphrase | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_zoominfo_prc_talentos` | Pricing | `prc_zoominfo_talentos` | https://www.zoominfo.com/pricing | Published Pricing & Tier Specifications | Source-grounded paraphrase | Verified against source | High | Plan pricing, cadence, and packaging allowances verified against public pricing table. |
| `evd_batch3_zoominfo_int_salesforce` | Integration | `int_batch3_zoominfo_salesforce` | https://api-docs.zoominfo.com/ | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_zoominfo_int_hubspot` | Integration | `int_batch3_zoominfo_hubspot` | https://api-docs.zoominfo.com/ | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_zoominfo_int_marketo` | Integration | `int_batch3_zoominfo_marketo` | https://api-docs.zoominfo.com/ | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_zoominfo_int_ms_dynamics` | Integration | `int_batch3_zoominfo_ms_dynamics` | https://api-docs.zoominfo.com/ | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_zoominfo_int_slack` | Integration | `int_batch3_zoominfo_slack` | https://api-docs.zoominfo.com/ | Integration Architecture & Developer Guides | Source-grounded paraphrase | Verified against source | High | Integration mechanism, directionality, and plan dependency verified against native configuration and developer documentation. |
| `evd_batch3_zoominfo_suit_entity` | IndiaSuitability | `prod_zoominfo` | https://www.zoominfo.com/about-zoominfo/terms-of-service | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_zoominfo_suit_inr` | IndiaSuitability | `prod_zoominfo` | https://www.zoominfo.com/pricing | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_zoominfo_suit_gst` | IndiaSuitability | `prod_zoominfo` | https://www.zoominfo.com/about-zoominfo/terms-of-service | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_zoominfo_suit_sup_reg` | IndiaSuitability | `prod_zoominfo` | https://www.zoominfo.com/ | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_zoominfo_suit_sup_hrs` | IndiaSuitability | `prod_zoominfo` | https://www.zoominfo.com/ | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_zoominfo_suit_data_cov` | IndiaSuitability | `prod_zoominfo` | https://www.zoominfo.com/ | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Partially supported | Medium | Regional operational dimension directionally supported by global enterprise documentation; specific India coverage is partially supported. |
| `evd_batch3_zoominfo_suit_data_res` | IndiaSuitability | `prod_zoominfo` | https://www.zoominfo.com/about-zoominfo/terms-of-service | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |
| `evd_batch3_zoominfo_suit_local_avail` | IndiaSuitability | `prod_zoominfo` | https://www.zoominfo.com/about-zoominfo/terms-of-service | Regional Terms, Support & Infrastructure | Source-grounded paraphrase | Verified against source | High | Regional operational dimension verified against vendor terms, support documentation, and cloud infrastructure disclosures. |

---

## 3. Removed / Unsupported Claims Ledger

| Evidence ID | Entity Type | Entity ID | Target Field | Attempted Claim Value | Identified Defect | Remediation Action | Date Removed |
|---|---|---|---|---|---|---|---|
| *None* | N/A | N/A | N/A | N/A | N/A | Zero unsupported claims identified in Batch 3 | 2026-11-15 |

---

## 4. Summary Statistics & Cross-Reconciliation Breakdown

| Metric | Programmatic Value | Audit Reconciled State | Discrepancy |
|---|---|---|---|
| Total Tracked Evidence Claims | 71 | 71 | 0 |
| Active Evidence Claims | 71 | 71 | 0 |
| Removed / Unsupported Claims | 0 | 0 | 0 |
| Verified Against Source | 70 | 70 | 0 |
| Partially Supported | 1 | 1 | 0 |
| High Confidence Claims | 70 | 70 | 0 |
| Medium Confidence Claims | 1 | 1 | 0 |
| Low / Unknown Confidence | 0 | 0 | 0 |
| Verbatim Excerpts | 15 | 15 | 0 |
| Source-Grounded Paraphrases | 56 | 56 | 0 |
| Total Integrations Mapped | 15 | 15 | 0 |
| Verified Integrations | 15 | 15 | 0 |
| Vendor-Claimed Integrations | 0 | 0 | 0 |
