import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { generateRequirementPresets } from '@/lib/stack-builder/requirement-presets';
import type { RequirementDraftItem } from '@/lib/stack-builder/client-contract';
import { RequirementsEditor } from '../requirements-editor';

function buildInitialRows(): {
  rows: RequirementDraftItem[];
  skipped: ReturnType<typeof generateRequirementPresets>['skipped_rules'];
} {
  const res = generateRequirementPresets({
    gtm_motion: 'outbound',
    gtm_team_size: 4,
  });
  return {
    rows: res.presets.map((preset) => ({
      requirement: preset.requirement,
      preset,
      included: true,
      required_directionality: '',
      required_trigger_model: '',
    })),
    skipped: res.skipped_rules,
  };
}

describe('Phase 4.5 WP2B Unit 3: RequirementsEditor Component', () => {
  it('renders context-derived presets, provenance explanations, and skipped rules clearly', () => {
    const { rows, skipped } = buildInitialRows();
    const onChange = vi.fn();

    render(
      <RequirementsEditor
        rows={rows}
        onChange={onChange}
        skippedRules={skipped}
        onResetPreset={vi.fn()}
        existingToolNames={['Legacy CRM']}
        errors={{}}
      />
    );

    expect(screen.getByText(/Suggested Context-Derived Presets/i)).toBeDefined();
    expect(screen.getByText(/Preset Rules Not Triggered/i)).toBeDefined();

    // Expand provenance explanation on first preset
    const whyButtons = screen.getAllByRole('button', { name: /Why suggested\?/i });
    fireEvent.click(whyButtons[0]!);
    expect(screen.getByText(/Rule: rule-crm-revenue-ops/i)).toBeDefined();
    expect(screen.getByText(/Triggered by: gtm_motion/i)).toBeDefined();
  });

  it('preserves context_derived provenance when changing priority and flips to user_defined when editing capability', () => {
    const initial = buildInitialRows();

    function Harness() {
      const [rows, setRows] = React.useState(initial.rows);
      return (
        <RequirementsEditor
          rows={rows}
          onChange={setRows}
          skippedRules={initial.skipped}
          onResetPreset={() => setRows(initial.rows)}
          existingToolNames={[]}
          errors={{}}
        />
      );
    }

    render(<Harness />);

    const prioritySelects = screen.getAllByLabelText(/Priority/i);
    fireEvent.change(prioritySelects[0]!, { target: { value: 'mandatory' } });
    expect(screen.getAllByText('Context-derived preset').length).toBeGreaterThanOrEqual(1);

    const capInputs = screen.getAllByLabelText(/Capability Description/i);
    fireEvent.change(capInputs[0]!, {
      target: { value: 'Multi-pipeline enterprise revenue tracking' },
    });
    expect(screen.getByText('Customized (user-defined)')).toBeDefined();

    // Reset restores context-derived preset state
    fireEvent.click(screen.getByRole('button', { name: /Reset preset/i }));
    expect(screen.queryByText('Customized (user-defined)')).toBeNull();
  });

  it('creates custom user-defined requirements using additional_context (never emitting internal `notes`)', () => {
    const onChange = vi.fn();
    render(
      <RequirementsEditor
        rows={[]}
        onChange={onChange}
        skippedRules={[]}
        onResetPreset={vi.fn()}
        existingToolNames={[]}
        errors={{}}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Add custom requirement/i }));
    fireEvent.change(screen.getByLabelText(/Capability Description/i), {
      target: { value: 'Webhook alerting for stalled enterprise deals' },
    });
    fireEvent.change(screen.getByLabelText(/Additional Context/i), {
      target: { value: 'Must route alerts to Slack within 5 minutes' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Add requirement to audit/i }));

    expect(onChange).toHaveBeenCalledTimes(1);
    const createdRows = onChange.mock.calls[0]?.[0] as RequirementDraftItem[];
    expect(createdRows).toHaveLength(1);
    const req = createdRows[0]!.requirement;
    expect(req.source).toBe('user_defined');
    expect(req.additional_context).toBe('Must route alerts to Slack within 5 minutes');
    expect(Object.prototype.hasOwnProperty.call(req, 'notes')).toBe(false);
  });
});
