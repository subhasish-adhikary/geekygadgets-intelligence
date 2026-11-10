import { describe, it, expect } from "vitest";
import { cn } from "@/lib/utils";

describe("cn utility", () => {
  it("merges class names correctly", () => {
    const result = cn("text-sm", "font-medium", "text-foreground");
    expect(result).toBe("text-sm font-medium text-foreground");
  });

  it("handles conditional classes", () => {
    const isPrimary = true;
    const isSecondary = false;
    const result = cn(
      "base-class",
      isPrimary && "bg-primary",
      isSecondary && "bg-secondary"
    );
    expect(result).toBe("base-class bg-primary");
  });

  it("resolves conflicting tailwind classes cleanly", () => {
    const result = cn("p-4", "p-6");
    expect(result).toBe("p-6");
  });
});

