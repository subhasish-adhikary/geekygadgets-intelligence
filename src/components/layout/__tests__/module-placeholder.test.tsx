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
});

