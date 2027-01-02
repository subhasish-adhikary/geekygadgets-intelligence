# Vendor Logo Asset Provenance

All 19 published products use locally hosted logo files under `public/logos/`.
No external image URLs are hotlinked at runtime (zero third-party requests, cookies, or trackers).

> **Trademark & Usage Context:** Product logos remain the trademarks of their respective vendors. Where official vendor sites allowed direct access, assets were downloaded directly from the vendor's published icon/asset URL. For sites returning HTTP `403` (Cloudflare/WAF) or providing only legacy low-resolution `.ico` files, crisp vector marks were sourced from `simple-icons` (CC0-1.0 SVG path repository, colored with the vendor's documented brand hex), Wikimedia Commons, or Vector Logo Zone. All files are displayed unmodified in aspect ratio strictly to identify the named product in factual evaluations (see `docs/DECISIONS.md` and `/corrections` for removal requests).

| Product Slug | Local File | Canonical Vendor | Source Type | Source URL |
| --- | --- | --- | --- | --- |
| `freshsales` | `/logos/freshsales.svg` | Freshworks Inc. | Wikimedia Commons | `https://commons.wikimedia.org/wiki/File:Freshworks-vector-logo.svg` *(freshworks.com returned HTTP 403)* |
| `clay` | `/logos/clay.png` | Clay Software, Inc. | Official Website | `https://cdn.prod.website-files.com/61477f2c24a826836f969afe/6a3a92ab2ebcb50096cbd51a_dot-com_favicon_2026_512.png` |
| `instantly` | `/logos/instantly.png` | Foo Monk, LLC (dba Instantly) | Official Website | `https://cdn.prod.website-files.com/63860c8c65e7bef4a1eeebeb/63f62e4d1df86f1bf7f133d5_cleaned_rounded.png` |
| `pabbly-connect` | `/logos/pabbly-connect.svg` | Magnet Brains Software Technology Pvt. Ltd. | Official Website | `https://www.pabbly.com/assets/pabbly_icon.svg` |
| `mixpanel` | `/logos/mixpanel.svg` | Mixpanel, Inc. | `simple-icons` (CC0-1.0 SVG, `#7856FF`) | `https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/mixpanel.svg` |
| `zoho-crm` | `/logos/zoho-crm.svg` | Zoho Corporation Pvt. Ltd. | `simple-icons` (CC0-1.0 SVG, `#E42527`) | `https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/zoho.svg` |
| `apollo` | `/logos/apollo.svg` | ZenLeads Inc. d/b/a Apollo.io | Official Website | `https://www.apollo.io/icon.svg` |
| `smartlead` | `/logos/smartlead.png` | 521 Products Pty Ltd | Official Website | `https://cdn.prod.website-files.com/6204a703ff61516512c04f55/6a6af43a310b5f2fbb4b5083_512.png` |
| `customer-io` | `/logos/customer-io.svg` | Peaberry Software, Inc. dba Customer.io | Official Website | `https://customer.io/favicon.svg` |
| `make` | `/logos/make.svg` | Celonis SE / Celonis, Inc. (Make) | `simple-icons` (CC0-1.0 SVG, `#6D00CC`) | `https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/make.svg` *(make.com returned HTTP 403)* |
| `hubspot-crm` | `/logos/hubspot-crm.png` | HubSpot, Inc. | Official Website | `https://www.hubspot.com/hubfs/HubSpot_Logos/HubSpot-Inversed-Favicon.png` |
| `pipedrive` | `/logos/pipedrive.png` | Pipedrive Inc. | Official Website | `https://cdn.dub-1.pipedriveassets.com/www-main-renderer/_next/static/media/favicon-196x196.98c71512.png` |
| `zoominfo` | `/logos/zoominfo.png` | ZoomInfo Technologies LLC | Official Website | `https://cws-zoominfo-assets.zoominfo.com/Contentful/favicon/favicon-512x512-1.png` |
| `amplitude` | `/logos/amplitude.png` | Amplitude, Inc. | Official Website | `https://amplitude.com/nextjs-public/favicon/apple-touch-icon.png` |
| `n8n` | `/logos/n8n.svg` | n8n GmbH | `simple-icons` (CC0-1.0 SVG, `#FF91AC`) | `https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/n8n.svg` |
| `plausible-analytics` | `/logos/plausible-analytics.svg` | Plausible Insights OÜ | Official Website | `https://plausible.io/assets/images/icon/favicon.svg` |
| `posthog` | `/logos/posthog.svg` | PostHog, Inc. | Official Website | `https://posthog.com/favicon.svg` |
| `workato` | `/logos/workato.svg` | Workato, Inc. | Vector Logo Zone | `https://www.vectorlogo.zone/logos/workato/workato-tile.svg` |
| `zapier` | `/logos/zapier.svg` | Zapier Inc. | `simple-icons` (CC0-1.0 SVG, `#FF4F00`) | `https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/zapier.svg` |

*Note on `freshsales`:* `freshworks.com` returned HTTP `403`, and no standalone Freshsales-only SVG was available in `simple-icons`. The parent vendor mark (`Freshworks`) is used honestly from Wikimedia Commons (`File:Freshworks-vector-logo.svg`).
