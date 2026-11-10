# Production Domain Cutover and WordPress Retirement

**Status:** Future launch checklist. Not part of prototype development.  
**Target domain:** `geekygadgets.in`  
**Application host:** Vercel

## 1. Purpose

The new GeekyGadgets Intelligence application is being built from scratch in this repository and deployed independently on Vercel.

After the product is complete, validated, and approved, the owner intends to connect the main domain `geekygadgets.in` to the new Vercel project and retire the existing self-hosted WordPress installation.

This document records the final cutover safeguards only. It does not make WordPress a development dependency and does not require code, content, CMS, database, theme, plugin, or API integration with WordPress.

## 2. Conditions before cutover

Do not start the domain cutover until all conditions are met:

- [ ] Product scope and launch content approved.
- [ ] Vercel production deployment is stable on its temporary deployment URL.
- [ ] Database backups and restore procedure tested.
- [ ] Admin access and authorisation tested.
- [ ] Forms and all primary user journeys tested.
- [ ] Mobile, accessibility, and performance QA completed.
- [ ] Security review completed; no secrets exposed.
- [ ] Analytics and conversion events verified.
- [ ] Canonical URLs, robots, sitemap, and structured data validated.
- [ ] Error monitoring and uptime monitoring available.
- [ ] Support/contact route operational.
- [ ] Rollback owner and decision criteria agreed.

## 3. Product and content readiness

The new application is the replacement product, not a continuation of WordPress.

Before launch:
- Ensure all new product, comparison, workflow, and research content required for launch exists in the new application.
- Confirm the new information architecture and URL structure.
- Decide whether any old WordPress URLs should have direct replacements.
- Do not migrate old articles automatically.
- If no relevant replacement exists for an old URL, decide whether it should return 404/410 or redirect to a genuinely relevant destination. Do not redirect every legacy URL to the new homepage.
- Preserve a copy of the legacy URL list only to support the final redirect decision. This is a cutover safeguard, not an application integration.

## 4. Legacy archive and retirement

Before cancelling or deleting WordPress hosting:
- [ ] Export a full database backup.
- [ ] Archive the WordPress files and uploads if the owner wants to retain them.
- [ ] Store backups securely outside the hosting account being cancelled.
- [ ] Verify that the backups are readable and restorable.
- [ ] Record any business-critical accounts, licenses, or paid services that need separate cancellation or transfer.
- [ ] Confirm whether email is hosted separately from WordPress hosting.

No WordPress content, plugin, theme, or database is required by the new application. The archive is retained only as a recovery/history record if desired.

## 5. DNS and domain configuration

The exact DNS records must be taken from the Vercel domain setup screen at cutover time. Do not use remembered or guessed record values.

Before changing web routing:
- Record a current DNS zone export or screenshots.
- Identify the authoritative DNS provider.
- Identify current web records for apex and `www`.
- Identify mail and domain-verification records.
- Preserve MX records and email authentication records such as SPF, DKIM, and DMARC unless an explicit separate email migration is planned.
- Preserve unrelated verification records.
- Add or update only the web records required by Vercel.
- Configure the preferred canonical host (apex or www) and redirect the other host consistently.
- Confirm TLS/SSL certificate issuance.
- Avoid changing nameservers unless necessary and explicitly planned.

A web-domain cutover must not accidentally move or interrupt email hosting.

## 6. SEO and URL handling

Before changing the domain:
- Export the known legacy URL list and current sitemap.
- Identify legacy URLs with meaningful backlinks or residual search traffic if available.
- Map only genuinely equivalent pages to new URLs.
- Use one-hop permanent redirects for direct replacements.
- Avoid redirect chains and blanket homepage redirects.
- Return an appropriate not-found/gone status for retired URLs without a relevant replacement.
- Ensure the new site's canonical tags reference the final production host.
- Ensure the sitemap contains only canonical, indexable URLs.
- Ensure staging and preview deployments are not accidentally indexable.
- Verify robots.txt and structured data.
- Update Google Search Console property/sitemap as appropriate for the new URL structure.
- Monitor index coverage, crawl errors, traffic, and server responses after launch.

No SEO recovery or ranking outcome is guaranteed by the migration.

## 7. Launch sequence

1. Freeze the approved release and tag the deployment.
2. Confirm current production DNS and archive records.
3. Take and verify the final legacy backup.
4. Configure the domain in Vercel and obtain the exact DNS instructions.
5. Apply only the required web DNS changes.
6. Verify apex and www behaviour, TLS, redirects, canonical URLs, forms, analytics, and key pages.
7. Monitor logs, uptime, 404s, and critical journeys.
8. Keep a time-bounded rollback option until the new application is stable.
9. After the agreed stability period, retire the old WordPress hosting and related subscriptions.
10. Confirm only the new Vercel application serves the production domain.

## 8. Rollback principles

Before cutover, document:
- Which DNS records must be restored to return web traffic to the previous host.
- Who can make the change.
- How long the previous hosting environment will remain available.
- How database/application backups will be restored.
- The conditions that trigger rollback.

Do not delete the old hosting environment immediately after DNS changes. Retain it only for the agreed rollback window, then decommission it deliberately.

## 9. Post-launch verification

- [ ] HTTPS works on apex and www.
- [ ] Canonical-host redirect is consistent.
- [ ] No redirect loops.
- [ ] Important new routes return 200.
- [ ] Relevant legacy redirects work.
- [ ] Retired URLs return the intended status.
- [ ] Sitemap is valid and contains canonical URLs only.
- [ ] Robots rules are correct.
- [ ] Structured data matches visible content.
- [ ] Analytics and conversion events fire.
- [ ] Forms, email notifications, and contact paths work.
- [ ] Database backup and restore are verified.
- [ ] Email delivery and DNS records remain unaffected.
- [ ] Vercel logs and monitoring show no critical errors.

## 10. Scope boundary

Until explicit launch approval, do not modify the current `geekygadgets.in` DNS, WordPress hosting, files, database, or production website. All prototype development remains isolated in this GitHub repository and its Vercel project.
