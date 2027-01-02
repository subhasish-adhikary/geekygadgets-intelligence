import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileQuestion, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="py-16 md:py-24 my-auto">
      <PageContainer size="narrow">
        <Card className="border-border bg-surface text-center shadow-sm">
          <CardHeader className="space-y-3 items-center">
            <div className="p-3 rounded-full bg-muted text-muted-foreground w-fit mx-auto">
              <FileQuestion className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold leading-[1.2] text-foreground">
              404 &bull; Page Not Found
            </CardTitle>
            <CardDescription className="text-[15px] leading-[1.6] text-muted-foreground max-w-md mx-auto">
              The requested route does not exist in the GeekyGadgets Intelligence application.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-[13px] leading-[1.4] text-muted-foreground">
              Please check the URL or navigate to one of the active modules.
            </p>
            <div className="flex justify-center gap-3">
              <Button asChild size="sm">
                <Link href="/" className="gap-2">
                  <Home className="h-4 w-4" />
                  Return Home
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/software">View Software</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </PageContainer>
    </div>
  );
}

