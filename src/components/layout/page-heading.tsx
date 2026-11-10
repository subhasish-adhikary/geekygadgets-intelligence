import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface PageHeadingProps {
  title: string;
  description?: string;
  eyebrow?: string;
  badge?: string;
  children?: React.ReactNode;
  className?: string;
}

export function PageHeading({
  title,
  description,
  eyebrow,
  badge,
  children,
  className,
}: PageHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-start md:justify-between border-b border-border pb-8 mb-8",
        className
      )}
    >
      <div className="space-y-2 max-w-3xl">
        {(eyebrow || badge) && (
          <div className="flex items-center gap-2">
            {eyebrow && (
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
                {eyebrow}
              </span>
            )}
            {badge && (
              <Badge variant="secondary" className="text-xs font-normal">
                {badge}
              </Badge>
            )}
          </div>
        )}
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        {description && (
          <p className="text-base text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {children && (
        <div className="flex items-center gap-3 shrink-0 pt-2 md:pt-0">
          {children}
        </div>
      )}
    </div>
  );
}

