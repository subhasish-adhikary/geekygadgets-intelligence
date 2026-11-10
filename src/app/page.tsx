import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-between p-6 md:p-12 max-w-4xl mx-auto">
      <header className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-medium tracking-wider uppercase text-muted-foreground">
            Engineering Scaffold
          </span>
          <Badge variant="prototype">PROTOTYPE ENVIRONMENT</Badge>
        </div>
        <Separator />
      </header>

      <main className="my-auto py-12">
        <Card className="border-border shadow-sm">
          <CardHeader className="space-y-3">
            <div className="inline-block">
              <Badge variant="secondary" className="text-xs">
                Phase 0 . Foundation
              </Badge>
            </div>
            <CardTitle className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              GeekyGadgets Intelligence
            </CardTitle>
            <CardDescription className="text-base text-muted-foreground">
              India-first GTM technology intelligence for B2B teams.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 text-sm text-foreground/80 leading-relaxed">
            <p>
              This is an internal prototype deployment serving as the technical scaffold baseline.
              Core product modules (Software Intelligence Database, GTM Stack Builder, Comparison
              Engine, and Workflow Intelligence) are currently in development.
            </p>

            <div className="rounded-md border border-border bg-muted/40 p-4 space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Current Status
              </h2>
              <ul className="text-xs space-y-1.5 list-disc list-inside text-muted-foreground">
                <li>Isolated Vercel deployment preview</li>
                <li>Search engine indexing disabled (noindex, nofollow)</li>
                <li>Production domain cutover deferred to Phase 7</li>
                <li>Zero legacy WordPress dependencies</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className="pt-6 border-t border-border text-xs text-muted-foreground flex flex-col sm:flex-row justify-between items-center gap-2">
        <span>&copy; 2026 GeekyGadgets Intelligence</span>
        <span className="font-mono text-[11px]">Strict Mode . Next.js App Router . Tailwind v4</span>
      </footer>
    </div>
  );
}
