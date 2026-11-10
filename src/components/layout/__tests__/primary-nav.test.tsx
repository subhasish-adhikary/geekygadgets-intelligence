import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { PrimaryNavigation } from "@/components/layout/primary-nav";
import { MAIN_NAV_ITEMS } from "@/config/navigation";

vi.mock("next/navigation", () => ({
  usePathname: () => "/software",
}));

describe("PrimaryNavigation Component", () => {
  it("renders all 5 primary navigation links", () => {
    render(<PrimaryNavigation />);

    for (const item of MAIN_NAV_ITEMS) {
      const link = screen.getByRole("link", { name: item.label });
      expect(link).toBeDefined();
      expect(link.getAttribute("href")).toBe(item.href);
    }
  });

  it("marks the current active route with aria-current='page'", () => {
    render(<PrimaryNavigation />);

    const activeLink = screen.getByRole("link", { name: "Software" });
    expect(activeLink.getAttribute("aria-current")).toBe("page");

    const inactiveLink = screen.getByRole("link", { name: "Compare" });
    expect(inactiveLink.getAttribute("aria-current")).toBeNull();
  });
});

