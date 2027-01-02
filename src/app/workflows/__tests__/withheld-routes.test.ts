import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { MAIN_NAV_ITEMS } from "@/config/navigation";

const root = path.resolve(process.cwd(), "src/app/workflows");

describe("Withheld workflow routes", () => {
  it("does not expose public workflow route modules", () => {
    expect(fs.existsSync(path.join(root, "page.tsx"))).toBe(false);
    expect(fs.existsSync(path.join(root, "[slug]", "page.tsx"))).toBe(false);
  });

  it("does not advertise workflow routes in public navigation", () => {
    expect(MAIN_NAV_ITEMS.some((item) => item.href.startsWith("/workflows"))).toBe(false);
  });
});
