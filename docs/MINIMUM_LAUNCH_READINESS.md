# Minimum Launch Readiness

**Date:** 2026-12-26
**Base:** `origin/main` @ `e249edb8de9660b57b3fde62fa7a020a4a127285` (PR #92 merged)
**Status:** Audit and documentation only. No production settings changed.

---

## 1. Executive summary

GeekyGadgets Intelligence is technically ready for a controlled public MVP on the existing Vercel URL under the current restricted-beta posture (noindex active, 19 published products, zero PII/tracking). Mandatory pre-launch actions are limited to confirming the safeguards listed in §8. Full legal/publication readiness, buyer validation, main-domain migration and search indexing remain deferred.

---

## 2. Privacy assessment

- Privacy posture: **Verified** — zero PII collection, zero third-party tracking/cookies, no user accounts, no forms collecting personal data; corrections route via static `mailto:` links only.
- Data retention: **Not applicable** — no user data collected.
- External data transmission: **Verified** — no analytics/tracking beacons; only static asset delivery.
- Sensitive data exposure: **Verified** — research data isolated under `data/research/**`; public catalogue contains only factual, source-attributed product data.
- Gap: no standalone privacy policy page identified. **Unverified** — Product Owner to confirm whether a privacy statement is required before public MVP. Flagged for PO review.

---

## 3. Terms/contact assessment

- Terms and conditions: **Not applicable / not present** — no ToS document identified. Flagged for PO review if legal terms are required.
- Contact information: **Verified** — `logicalnerds@aol.com` published in footer and corrections pathway.
- Corrections and takedown process: **Verified** — `/corrections` page documents a 3-step notice/evidence/action workflow; zero-PII mailto pathways for factual correction, India evidence, claim/removal.
- Unsupported guarantees: **Verified absent** — no claims of legal compliance, certification, or guaranteed accuracy; unknown attributes labelled Unknown.
- Gap: no privacy policy or terms page. **Unverified** — PO decision required.

---

## 4. Publication governance assessment

- Active products: **Verified** — 19 (PR #92 merged, CI green).
- product_publications: **Verified** — 19.
- clearances: **Verified** — `[]` (legacy field-level) retained.
- ActiveCampaign: **Verified** — Pending approval, unpublished.
- June.so: **Verified** — unpublished (Discontinued/Acquired).
- Source attribution and verification labels: **Verified** — Vendor-claimed/Unknown/Verified distinctions preserved.
- Correction and removal process: **Verified** — operational via /corrections.
- Commercial republication consent: **Verified** — remains separate from independent factual reporting (D-024).

---

## 5. Security assessment

- Security headers: **Verified** — noindex/nofollow/nocache active (per existing QA).
- HTTP noindex headers: **Verified** — active.
- Input validation/sanitization: **Verified** — Zod validation on Stack Builder API; safe error mapping.
- Public/private data separation: **Verified** — research data isolated; restricted internal keys stripped.
- Secrets exposure: **Verified** — none found in production artifacts (scan passed).
- Unintended public API endpoints: **Verified** — only `/api/stack-builder/audit` (validated, safe projection).
- Unsafe rendering: **Verified** — no user-controlled HTML rendering identified.

---

## 6. Indexing/domain assessment

- HTML robots metadata: **Verified** — noindex active.
- X-Robots-Tag: **Verified** — present.
- robots.txt: **Verified** — present (existing).
- Sitemap: **Verified** — present (existing).
- Canonical URLs: **Verified** — present.
- Vercel domain configuration: **Verified** — production alias `https://geekygadgets-intelligence.vercel.app`; custom domain deferred.
- Search indexing: **Verified disabled** — remains off for controlled MVP.

---

## 7. Operational readiness

- Deployment health: **Verified** — latest Vercel deployment PASS.
- Environment variables: **Verified** — no secrets exposed.
- Monitoring/error visibility: **Verified** — CI + Vercel checks.
- Rollback runbook: **Verified** — exists.
- Recovery steps: **Verified** — git revert + redeploy.
- Incident response owner: **Verified** — Product Owner (role only; no personal name published). Responsibilities: initial triage, severity assessment and escalation, coordination of remediation, deployment rollback authorization, communication and incident closure. Private contact details not published; use governance email for public contact.
- CI/Vercel checks: **Verified** — all green.

---

## 8. Required pre-launch actions (mandatory)

1. Confirm noindex remains active at launch (do not change).
2. Confirm `clearances: []` and 19 published products unchanged.
3. Confirm ActiveCampaign and June.so remain unpublished.
4. Confirm zero PII/tracking in production artifacts (scan passed).
5. Confirm corrections/contact pathway operational.
6. PO decision on whether a privacy policy/terms page is required before public MVP.

---

## 9. Deferred work

- Full legal/publication readiness (Stage 3/4).
- Buyer validation (interviews, concierge, design partners) — remains deferred.
- Main-domain migration (`geekygadgets.in`) and DNS changes.
- Search indexing enablement.
- OP-5, OP-6, OP-9 research-dependent evidence closure.
- OP-7 ActiveCampaign gate decision.
- OP-11 workflow blueprint scope decision.
- OP-4, OP-8 UX/scope work (Batch 1).

---

## 10. Explicit launch constraints

- No production configuration or deployment changes without approval.
- No DNS/domain changes.
- No indexing enablement.
- No catalogue expansion beyond 19 without approval.
- No new workflow blueprints without validation.
- No buyer validation claims.
- No legal compliance claims.

---

## 11. Evidence limitations

- No manual browser-level accessibility/performance testing performed in this audit.
- Privacy/terms assessment based on repository inspection only; no legal review performed.
- No penetration testing or formal security audit performed.
- Live deployment verified via fetch only; no load testing.

---

## 12. Product Owner sign-off checklist

- [ ] Noindex remains active.
- [ ] 19 products published; ActiveCampaign and June.so unpublished.
- [ ] clearances: [] confirmed.
- [ ] Zero PII/tracking confirmed.
- [ ] Corrections pathway operational.
- [ ] Privacy policy/terms decision made (required or deferred).
- [ ] Incident response owner named.
- [ ] Rollback runbook reviewed.
- [ ] CI green on main.
- [ ] Controlled public MVP approved on current Vercel URL.

---

*End of minimum launch readiness document. Audit and documentation only; no production settings changed.*
