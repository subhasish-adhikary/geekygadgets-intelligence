import Link from "next/link";
import { PrimaryNavigation } from "@/components/layout/primary-nav";
import { MobileNavigation } from "@/components/layout/mobile-nav";
import { Badge } from "@/components/ui/badge";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Wordmark */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-baseline gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            <span className="text-lg font-bold tracking-tight text-foreground">
              GeekyGadgets
            </span>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-primary">
              Intelligence
            </span>
          </Link>
          <Badge variant="prototype" className="hidden lg:inline-flex text-[10px] py-0 px-1.5">
            PROTOTYPE
          </Badge>
        </div>

        {/* Desktop Navigation */}
        <PrimaryNavigation />

        {/* Right side status / mobile menu */}
        <div className="flex items-center gap-2">
          <Badge variant="prototype" className="lg:hidden text-[10px] py-0 px-1.5">
            PROTOTYPE
          </Badge>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}

