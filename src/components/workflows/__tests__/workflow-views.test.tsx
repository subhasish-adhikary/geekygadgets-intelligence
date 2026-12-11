// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WorkflowIndexView } from '../workflow-index-view';
import { WorkflowDetailView } from '../workflow-detail-view';
import {
  getPlannedWorkflowSlots,
  getSyntheticWorkflowBlueprints,
  getSyntheticWorkflowBySlug,
  resolveRelatedDemoProfiles,
} from '@/lib/workflows/prototype-workflows';

describe('WorkflowIndexView', () => {
  it('displays synthetic disclaimer, single available blueprint, and unlinked planned slots', () => {
    const workflows = getSyntheticWorkflowBlueprints();
    const plannedSlots = getPlannedWorkflowSlots();

    render(<WorkflowIndexView workflows={workflows} plannedSlots={plannedSlots} />);

    expect(screen.getByText(/Synthetic Workflow Prototype Active/i)).toBeDefined();
    expect(screen.getByText('Lead capture to CRM to sales follow-up')).toBeDefined();
    expect(screen.getByText(/Indicative Complexity: Low-Medium/i)).toBeDefined();

    const blueprintLinks = screen.getAllByRole('link', {
      name: /Lead capture to CRM to sales follow-up|Open Blueprint/i,
    });
    expect(blueprintLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of blueprintLinks) {
      expect(link.getAttribute('href')).toBe(
        '/workflows/lead-capture-to-crm-to-sales-followup'
      );
    }

    expect(screen.getAllByText('Planned — Not Yet Available')).toHaveLength(
      plannedSlots.length
    );
  });
});

describe('WorkflowDetailView', () => {
  it('renders complete synthetic blueprint sections, architecture flow, failure modes, zero-PII controls, and demo profile links', () => {
    const blueprint = getSyntheticWorkflowBySlug('lead-capture-to-crm-to-sales-followup');
    expect(blueprint).not.toBeNull();

    const related = resolveRelatedDemoProfiles(blueprint!);
    const { container } = render(
      <WorkflowDetailView blueprint={blueprint!} relatedDemoProfiles={related} />
    );

    expect(
      screen.getByText(/Synthetic Demonstration Blueprint — Illustrative Architecture Only/i)
    ).toBeDefined();
    expect(screen.getByText('Lead capture to CRM to sales follow-up')).toBeDefined();
    expect(screen.getByText('Architecture & End-to-End Data Flow')).toBeDefined();
    expect(
      screen.getByText('Data Passed Between Stages (Synthetic Field Examples)')
    ).toBeDefined();
    expect(screen.getByText('Step-by-Step Implementation Guidance')).toBeDefined();
    expect(screen.getByText('Failure Modes & Recovery Considerations')).toBeDefined();
    expect(screen.getByText('Testing & Acceptance Checklist')).toBeDefined();
    expect(screen.getByText('Security & Privacy Considerations (Zero-PII)')).toBeDefined();
    expect(screen.getByText('Related Synthetic Software Profiles')).toBeDefined();

    // All 6 process stages visible
    for (const stage of blueprint!.stages) {
      expect(screen.getByText(stage.title)).toBeDefined();
    }

    // Linked demo product cards navigate strictly to /software/demo-*
    const softwareLinks = screen.getAllByRole('link', {
      name: /Inspect synthetic profile/i,
    });
    expect(softwareLinks.length).toBe(related.length);
    for (const link of softwareLinks) {
      expect(link.getAttribute('href')).toMatch(/^\/software\/demo-/);
    }

    // Zero PII-collecting form elements rendered
    expect(container.querySelectorAll('form')).toHaveLength(0);
    expect(container.querySelectorAll('input')).toHaveLength(0);

    // Stage transition connectors must not use prohibited aria-label on generic spans
    expect(container.querySelectorAll('span[aria-label]')).toHaveLength(0);
    expect(screen.getAllByText(/Flows into Stage/i)).toHaveLength(blueprint!.stages.length - 1);
  });
});
