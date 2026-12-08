import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MobileNavigation } from "@/components/layout/mobile-nav";
import { SiteHeader } from "@/components/layout/site-header";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("MobileNavigation Component", () => {
  let originalBodyOverflow: string;

  beforeEach(() => {
    originalBodyOverflow = document.body.style.overflow;
  });

  afterEach(() => {
    document.body.style.overflow = originalBodyOverflow;
  });

  it("renders with collapsed initial state and accessible label", () => {
    render(<MobileNavigation />);

    const toggleButton = screen.getByRole("button", { name: "Open main menu" });
    expect(toggleButton).toBeDefined();
    expect(toggleButton.getAttribute("aria-expanded")).toBe("false");
    expect(toggleButton.getAttribute("aria-controls")).toBe("mobile-navigation-menu");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("opens the mobile navigation menu and exposes its accessible state (Requirement 1)", () => {
    render(<MobileNavigation />);

    const toggleButton = screen.getByRole("button", { name: "Open main menu" });
    fireEvent.click(toggleButton);

    expect(toggleButton.getAttribute("aria-expanded")).toBe("true");
    expect(toggleButton.getAttribute("aria-label")).toBe("Close main menu");

    const dialog = screen.getByRole("dialog", { name: "Mobile Navigation" });
    expect(dialog).toBeDefined();
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    expect(dialog.getAttribute("id")).toBe("mobile-navigation-menu");

    expect(screen.getByRole("link", { name: /Software/i })).toBeDefined();
    expect(screen.getByRole("link", { name: /Stack Builder/i })).toBeDefined();
  });

  it("moves keyboard focus into the navigation menu when opened (Requirement 2)", () => {
    render(<MobileNavigation />);

    const toggleButton = screen.getByRole("button", { name: "Open main menu" });
    fireEvent.click(toggleButton);

    const firstLink = screen.getByRole("link", { name: /Software/i });
    expect(document.activeElement).toBe(firstLink);
  });

  it("closes the mobile menu when Escape key is pressed (Requirement 3)", () => {
    render(<MobileNavigation />);

    const toggleButton = screen.getByRole("button", { name: "Open main menu" });
    fireEvent.click(toggleButton);

    expect(toggleButton.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("dialog")).toBeDefined();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(toggleButton.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("returns focus to the trigger after closing via Escape or toggle (Requirement 4)", () => {
    render(<MobileNavigation />);

    const toggleButton = screen.getByRole("button", { name: "Open main menu" });

    // Open then close via Escape
    fireEvent.click(toggleButton);
    expect(document.activeElement).not.toBe(toggleButton);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(document.activeElement).toBe(toggleButton);

    // Open then close via toggle click
    fireEvent.click(toggleButton);
    expect(document.activeElement).not.toBe(toggleButton);

    fireEvent.click(toggleButton);
    expect(document.activeElement).toBe(toggleButton);
  });

  it("prevents keyboard focus from reaching background content while open (Requirement 5)", () => {
    render(
      <div>
        <button type="button" data-testid="bg-button">
          Background Content
        </button>
        <MobileNavigation />
      </div>
    );

    const bgButton = screen.getByTestId("bg-button");
    const toggleButton = screen.getByRole("button", { name: "Open main menu" });

    fireEvent.click(toggleButton);

    const researchLink = screen.getByRole("link", { name: /Research/i });
    researchLink.focus();
    expect(document.activeElement).toBe(researchLink);

    // Press Tab from last item: wraps to toggleButton instead of bgButton
    fireEvent.keyDown(document, { key: "Tab" });
    expect(document.activeElement).toBe(toggleButton);
    expect(document.activeElement).not.toBe(bgButton);

    // Press Shift+Tab from first item: wraps to researchLink instead of bgButton
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(researchLink);
    expect(document.activeElement).not.toBe(bgButton);

    // If an external focusin event targets the background element, redirect into menu
    fireEvent.focusIn(bgButton);
    const firstLink = screen.getByRole("link", { name: /Software/i });
    expect(document.activeElement).toBe(firstLink);
  });

  it("closes the menu when a navigation route link is selected (Requirement 6)", () => {
    render(<MobileNavigation />);

    const toggleButton = screen.getByRole("button", { name: "Open main menu" });
    fireEvent.click(toggleButton);

    const stackBuilderLink = screen.getByRole("link", { name: /Stack Builder/i });
    fireEvent.click(stackBuilderLink);

    expect(toggleButton.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("restores the original body overflow style on close and component cleanup", () => {
    document.body.style.overflow = "scroll";

    const { unmount } = render(<MobileNavigation />);
    const toggleButton = screen.getByRole("button", { name: "Open main menu" });

    // Open menu: locks scroll
    fireEvent.click(toggleButton);
    expect(document.body.style.overflow).toBe("hidden");

    // Close menu: restores exact original style
    fireEvent.keyDown(document, { key: "Escape" });
    expect(document.body.style.overflow).toBe("scroll");

    // Open menu again
    fireEvent.click(toggleButton);
    expect(document.body.style.overflow).toBe("hidden");

    // Unmount while open: cleans up and restores
    unmount();
    expect(document.body.style.overflow).toBe("scroll");
  });

  it("renders an opaque drawer surface outside any backdrop-filter header containing block (DEF-001)", () => {
    const { container } = render(<SiteHeader />);

    const header = container.querySelector("header");
    expect(header).not.toBeNull();
    // backdrop-blur creates a containing block that collapses fixed-position drawers to header height
    expect(header?.className).not.toContain("backdrop-blur");

    const toggleButton = screen.getByRole("button", { name: "Open main menu" });
    fireEvent.click(toggleButton);

    const dialog = screen.getByRole("dialog", { name: "Mobile Navigation" });
    expect(dialog.className).toContain("bg-surface");
    expect(dialog.className).not.toContain("bg-background/95");
    expect(dialog.className).not.toContain("backdrop-blur");
  });
});
