import Link from "next/link";
import { MAIN_NAV_ITEMS } from "@/config/navigation";
import { getPublishedProducts } from "@/lib/data/catalogue";
import {
  PUBLIC_GOVERNANCE_EMAIL,
  buildGovernanceMailto,
} from "@/components/governance/vendor-contact-pathway";

export function SiteFooter() {
  const publishedCount = getPublishedProducts().length;
  return (
    <footer className="w-full border-t border-border bg-surface mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
          {/* Brand & Purpose */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-foreground">
                GeekyGadgets
              </span>
              <span className="text-[13px] font-mono font-semibold uppercase tracking-wider leading-[1.4] text-primary">
                Intelligence
              </span>
            </div>
            <p className="text-[15px] text-muted-foreground max-w-md leading-[1.6]">
              Independent India-first GTM technology intelligence for B2B SaaS companies, growth
              teams, and agencies. Decision support grounded in verifiable vendor facts, INR/GST
              procurement clarity, and zero-PII architecture.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] leading-[1.4] text-muted-foreground">
              <span className="font-mono text-foreground">
                {publishedCount} published {publishedCount === 1 ? "product" : "products"}
              </span>
              <span aria-hidden="true">&bull;</span>
              <span>Zero PII &amp; zero third-party tracking</span>
            </div>
          </div>

          {/* Module Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-[13px] font-semibold uppercase tracking-wider leading-[1.4] text-foreground">
              Intelligence Modules
            </h2>
            <ul className="space-y-2 text-[15px] text-muted-foreground">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Governance & Vendor Contact Pathways */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-[13px] font-semibold uppercase tracking-wider leading-[1.4] text-foreground">
              Standards &amp; Vendor Pathways
            </h2>
            <p className="text-[15px] text-muted-foreground leading-[1.6]">
              Editorial independence is maintained strictly. Commercial sponsorships never alter
              suitability assessments, and undocumented pricing or India terms are withheld
              rather than estimated.
            </p>
            <ul className="space-y-2 text-[13px] leading-[1.4]">
              <li>
                <Link
                  href="/corrections"
                  className="font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Vendor Claims, Corrections &amp; Removal Pathway &rarr;
                </Link>
              </li>
              <li>
                <a
                  href={buildGovernanceMailto("correction")}
                  className="text-muted-foreground hover:text-foreground underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Submit a factual or pricing correction
                </a>
              </li>
              <li>
                <a
                  href={buildGovernanceMailto("claim-or-removal")}
                  className="text-muted-foreground hover:text-foreground underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Submit a vendor claim or removal notice
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mb-8 border-t border-border pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[15px] text-muted-foreground">
          <a
            href={`mailto:${PUBLIC_GOVERNANCE_EMAIL}`}
            className="underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            Contact for factual corrections, rights concerns, and removal requests
          </a>
          <span className="font-mono text-[13px] leading-[1.4] text-foreground">{PUBLIC_GOVERNANCE_EMAIL}</span>
        </div>

        <div className="mb-4 flex flex-wrap gap-4 text-[13px] leading-[1.4] text-muted-foreground">
          <Link href="/privacy" className="hover:text-foreground underline underline-offset-4">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-foreground underline underline-offset-4">
            Terms of Use
          </Link>
          <Link href="/corrections" className="hover:text-foreground underline underline-offset-4">
            Corrections &amp; Removals
          </Link>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-[13px] leading-[1.4] text-muted-foreground">
          <span>&copy; 2026 GeekyGadgets Intelligence. All rights reserved.</span>
          <span className="font-mono text-[13px] leading-[1.4] text-center sm:text-right">
            Prototype Environment &bull; Next.js App Router &bull; Noindex Policy Active
          </span>
        </div>
      </div>
    </footer>
  );
}

