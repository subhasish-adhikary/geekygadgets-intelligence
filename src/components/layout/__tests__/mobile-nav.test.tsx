import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MobileNavigation } from "@/components/layout/mobile-nav";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("MobileNavigation Component", () => {
  it("renders with collapsed initial state and accessible label", () => {
    render(<MobileNavigation />);

    const toggleButton = screen.getByRole("button", { name: "Open main menu" });
    expect(toggleButton).toBeDefined();
    expect(toggleButton.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByLabelText("Mobile Navigation")).toBeNull();
  });

  it("opens the mobile navigation menu when toggle is clicked", () => {
    render(<MobileNavigation />);

    const toggleButton = screen.getByRole("button", { name: "Open main menu" });
    fireEvent.click(toggleButton);

    expect(toggleButton.getAttribute("aria-expanded")).toBe("true");
    expect(toggleButton.getAttribute("aria-label")).toBe("Close main menu");

    const nav = screen.getByLabelText("Mobile Navigation");
    expect(nav).toBeDefined();

    expect(screen.getByRole("link", { name: /Software/i })).toBeDefined();
    expect(screen.getByRole("link", { name: /Stack Builder/i })).toBeDefined();
  });

  it("closes the mobile menu when Escape key is pressed", () => {
    render(<MobileNavigation />);

    const toggleButton = screen.getByRole("button", { name: "Open main menu" });
    fireEvent.click(toggleButton);

    expect(toggleButton.getAttribute("aria-expanded")).toBe("true");

    fireEvent.keyDown(document, { key: "Escape" });

    expect(toggleButton.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByLabelText("Mobile Navigation")).toBeNull();
  });
});

