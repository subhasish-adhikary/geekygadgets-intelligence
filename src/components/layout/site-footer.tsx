import Link from "next/link";
import { MAIN_NAV_ITEMS } from "@/config/navigation";

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-border bg-surface mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand & Purpose */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-foreground">
                GeekyGadgets
              </span>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-primary">
                Intelligence
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              India-first GTM technology intelligence for B2B SaaS companies, growth teams,
              and agencies. Practical software decision support built on sourced facts,
              deterministic recommendations, and implementation blueprints.
            </p>
          </div>

          {/* Module Navigation */}
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Intelligence Modules
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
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

          {/* Editorial & Standards */}
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Standards & Principles
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Editorial independence is maintained. Commercial sponsorships will never alter
              independent suitability scoring. Our editorial standard requires pricing to be
              verified from official public sources and never fabricated.
            </p>
          </div>
        </div>

        <div className="mb-8 border-t border-border pt-6 text-sm text-muted-foreground">
          <a
            href="mailto:logicalnerds@aol.com"
            className="underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            Contact for factual corrections, rights concerns, and removal requests
          </a>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <span>&copy; 2026 GeekyGadgets Intelligence. All rights reserved.</span>
          <span className="font-mono text-[11px] text-center sm:text-right">
            Prototype Environment &bull; Next.js App Router &bull; Noindex Policy Active
          </span>
        </div>
      </div>
    </footer>
  );
}

