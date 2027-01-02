import Link from "next/link";
import { PrimaryNavigation } from "@/components/layout/primary-nav";
import { MobileNavigation } from "@/components/layout/mobile-nav";
import { Badge } from "@/components/ui/badge";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Wordmark */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <Link
            href="/"
            className="flex flex-col leading-tight sm:flex-row sm:items-baseline sm:gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            <span className="text-base sm:text-lg font-bold tracking-tight leading-[1.15] text-foreground">
              GeekyGadgets
            </span>
            <span className="text-[13px] font-mono font-semibold uppercase tracking-wider leading-[1.2] text-primary">
              Intelligence
            </span>
          </Link>
          <Badge variant="prototype" className="hidden lg:inline-flex text-[13px] py-0 px-1.5 leading-[1.35]">
            PROTOTYPE
          </Badge>
        </div>

        {/* Desktop Navigation */}
        <PrimaryNavigation />

        {/* Right side status / utility pathway / mobile menu */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/corrections"
            aria-label="Corrections & Claims"
            className="hidden md:inline-flex min-h-8 items-center whitespace-nowrap text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm px-2 py-1"
          >
            <span>Corrections</span>
            <span className="hidden lg:inline">&nbsp;&amp; Claims</span>
          </Link>
          <Badge variant="prototype" className="md:hidden text-[13px] py-0 px-1.5 leading-[1.35]">
            PROTOTYPE
          </Badge>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}

