'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { PageContainer } from '@/components/layout/page-container';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected errors for diagnosis
    console.error('Unhandled application error:', error);
  }, [error]);

  return (
    <div className="py-16 md:py-24 my-auto">
      <PageContainer size="narrow">
        <Card className="border-border bg-surface text-center shadow-sm">
          <CardHeader className="space-y-3 items-center">
            <div className="p-3 rounded-full bg-muted text-destructive w-fit mx-auto" aria-hidden="true">
              <AlertTriangle className="h-8 w-8 text-destructive" />
            </div>
            <CardTitle className="text-2xl font-bold leading-[1.2] text-foreground">
              An unexpected error occurred
            </CardTitle>
            <CardDescription className="text-[15px] leading-[1.6] text-muted-foreground max-w-md mx-auto">
              We encountered an issue while loading this view. You can try recovering or return to the application homepage.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {error.digest && (
              <p className="text-[13px] font-mono leading-[1.4] text-muted-foreground">
                Error Reference: {error.digest}
              </p>
            )}
            <div className="flex justify-center gap-3">
              <Button onClick={() => reset()} size="sm" className="gap-2">
                <RotateCcw className="h-4 w-4" />
                Try again
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/" className="gap-2">
                  <Home className="h-4 w-4" />
                  Return Home
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </PageContainer>
    </div>
  );
}
