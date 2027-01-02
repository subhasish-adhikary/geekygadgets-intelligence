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
          <div className="flex flex-wrap items-center gap-2">
            {eyebrow && (
              <span className="text-[13px] font-mono font-medium uppercase tracking-wider leading-[1.4] text-muted-foreground">
                {eyebrow}
              </span>
            )}
            {badge && (
              <Badge variant="secondary" className="text-[13px] font-normal">
                {badge}
              </Badge>
            )}
          </div>
        )}
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-foreground">
          {title}
        </h1>
        {description && (
          <p className="text-[15px] sm:text-base text-muted-foreground leading-[1.6]">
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

