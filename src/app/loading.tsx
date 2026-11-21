import { PageContainer } from '@/components/layout/page-container';
import { Loader2 } from 'lucide-react';

export default function RootLoading() {
  return (
    <div
      className="py-24 my-auto flex items-center justify-center"
      role="status"
      aria-live="polite"
      aria-label="Loading content"
    >
      <PageContainer size="narrow">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
          <p className="text-sm font-medium text-muted-foreground">
            Loading intelligence data...
          </p>
        </div>
      </PageContainer>
    </div>
  );
}
