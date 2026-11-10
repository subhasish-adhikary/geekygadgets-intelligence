# Existing GeekyGadgets Website: Technical Discovery Notes

**Status:** Initial discovery, pending owner-provided hosting details  
**Last updated:** 10 November 2026

## Confirmed by owner

- The existing `geekygadgets.in` website is a self-hosted WordPress installation.
- The new GeekyGadgets Intelligence prototype is being developed in this separate repository and Vercel project.
- No existing WordPress source-code repository has been identified or supplied.
- The existing website must remain operational and unchanged during prototype development.

## Public content observations

Search-engine-visible pages show the current site has a transitional editorial identity. The homepage still exposes older consumer technology and software content alongside the new positioning. The About page currently describes GTM stacks, AI workflow optimisation, professional workspaces, growth strategy, and tech utilities.

These are content observations only. They do not establish the site's WordPress theme, plugin configuration, database structure, hosting provider, PHP version, cache stack, or server configuration.

Direct automated retrieval of the homepage was denied during this discovery pass. A full technical audit therefore requires owner-provided access to non-sensitive configuration details or exported files.

## Architecture decision

The WordPress site and the new Vercel application should be treated as separate systems.

Initial intended arrangement:
- Existing WordPress website remains at `https://geekygadgets.in`.
- New prototype uses its Vercel deployment URL.
- After prototype approval, consider `https://intelligence.geekygadgets.in` as a custom domain.
- No WordPress-to-Vercel API integration is required for the first prototype.
- No reverse proxy, root-domain migration, nameserver change, or WordPress replacement is in scope.

Potential future integration, only if justified:
- Link from WordPress navigation or relevant articles to the intelligence subdomain.
- Optionally consume WordPress public content through the REST API if the new app needs selected editorial articles.
- Do not expose WordPress credentials or administrative APIs to the browser.
- Keep product catalogue data in the new app's structured data store rather than using blog posts as a substitute database.

## Required information for a proper WordPress audit

Do not share passwords, API secrets, database credentials, or private keys. Provide only non-sensitive details or screenshots with secrets redacted.

1. WordPress hosting provider and hosting plan.
2. WordPress version and PHP version, if visible.
3. Active theme and whether it is custom or a child theme.
4. Active plugins list, especially SEO, caching, security, backup, and page-builder plugins.
5. Where DNS is managed (registrar, Cloudflare, or hosting provider).
6. Whether the site uses Cloudflare or another CDN.
7. Whether a staging environment and recent backup exist.
8. Current sitemap URL and SEO plugin name.
9. Whether the WordPress REST API is enabled. Do not create public write credentials for the prototype.

## Audit checklist

- [ ] Confirm WordPress core and PHP versions.
- [ ] Identify theme, child theme, custom code, and page builder.
- [ ] Inventory plugins and identify overlapping functionality.
- [ ] Review SEO plugin, canonicals, sitemap, robots, and structured data.
- [ ] Review caching, CDN, image optimisation, and security layers.
- [ ] Review backup and staging availability.
- [ ] Identify legacy URL and content dependencies.
- [ ] Confirm root-domain DNS and email records are documented before any change.
- [ ] Confirm no production changes are required for the prototype.

## Boundary

This is an initial discovery note, not a completed technical audit. No changes have been made to the WordPress website, DNS, hosting, database, or Vercel project as part of this note.
