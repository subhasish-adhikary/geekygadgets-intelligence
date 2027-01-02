import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

describe("ModulePlaceholder Component", () => {
  it("renders module name, status, and planned features correctly", () => {
    const plannedFeatures = [
      "Capability check A",
      "Capability check B",
    ];

    render(
      <ModulePlaceholder
        moduleName="Test Module"
        statusBadge="Draft Status"
        description="This is a test module placeholder description."
        plannedFeatures={plannedFeatures}
        plannedPhase="Phase 3"
      />
    );

    expect(screen.getByText("Test Module Shell")).toBeDefined();
    expect(screen.getByText("Draft Status")).toBeDefined();
    expect(screen.getByText("Target: Phase 3")).toBeDefined();
    expect(
      screen.getByText("This is a test module placeholder description.")
    ).toBeDefined();

    for (const feature of plannedFeatures) {
      expect(screen.getByText(feature)).toBeDefined();
    }
  });

  it("uses responsive flex-wrap and gap spacing on the placeholder status header", () => {
    render(
      <ModulePlaceholder
        moduleName="Research & Benchmarks"
        statusBadge="Planned for Phase 6"
        description="Placeholder description."
        plannedFeatures={["Feature A"]}
        plannedPhase="Phase 6 (Distribution & Commercial Tests)"
      />
    );

    const badge = screen.getByText("Planned for Phase 6");
    const headerRow = badge.parentElement;
    expect(headerRow).not.toBeNull();
    expect(headerRow?.className).toContain("flex-wrap");
    expect(headerRow?.className).toContain("gap-2");
    expect(badge.className).toContain("whitespace-nowrap");
  });

  it("renders h2 shell title before h3 planned capabilities heading", () => {
    render(
      <ModulePlaceholder
        moduleName="Research & Benchmarks"
        description="Placeholder description."
        plannedFeatures={["Feature A"]}
      />
    );

    const h2 = screen.getByRole("heading", { level: 2, name: /Research & Benchmarks Shell/i });
    const h3 = screen.getByRole("heading", { level: 3, name: /Planned Capabilities/i });
    expect(
      Boolean(h2.compareDocumentPosition(h3) & Node.DOCUMENT_POSITION_FOLLOWING)
    ).toBe(true);
  });
});

