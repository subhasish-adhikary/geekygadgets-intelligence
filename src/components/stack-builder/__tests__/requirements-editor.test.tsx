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

  it('keeps preset integration state synchronized and prevents stale resurrection after unchecking or clearing fields', () => {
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

    const getIntegrationCheckboxes = () =>
      screen.getAllByLabelText(/Requires integration with an existing\/target tool/i) as HTMLInputElement[];

    // 1. Enable integration on first preset and type Slack
    fireEvent.click(getIntegrationCheckboxes()[0]!);
    const targetInput1 = screen.getAllByLabelText(/Target Tool Name/i)[0] as HTMLInputElement;
    fireEvent.change(targetInput1, { target: { value: 'Slack' } });
    expect(targetInput1.value).toBe('Slack');

    // 2. Uncheck integration toggle, then edit priority, category, additional context, and capability
    fireEvent.click(getIntegrationCheckboxes()[0]!);
    expect(screen.queryByLabelText(/Target Tool Name/i)).toBeNull();

    fireEvent.change(screen.getAllByLabelText(/Priority/i)[0]!, {
      target: { value: 'mandatory' },
    });
    expect(getIntegrationCheckboxes()[0]!.checked).toBe(false);
    expect(screen.queryByLabelText(/Target Tool Name/i)).toBeNull();

    // Preserves context_derived provenance across priority edit
    expect(screen.getAllByText('Context-derived preset').length).toBeGreaterThanOrEqual(1);

    fireEvent.change(screen.getAllByLabelText(/Additional Context/i)[0]!, {
      target: { value: 'Sync account owners' },
    });
    expect(getIntegrationCheckboxes()[0]!.checked).toBe(false);

    // 3. Re-enable integration, type Marketo, then clear target_tool_name and uncheck mechanism; editing priority must not resurrect Marketo
    fireEvent.click(getIntegrationCheckboxes()[0]!);
    const targetInput2 = screen.getAllByLabelText(/Target Tool Name/i)[0] as HTMLInputElement;
    fireEvent.change(targetInput2, { target: { value: 'Marketo' } });
    fireEvent.change(targetInput2, { target: { value: '' } });
    fireEvent.click(screen.getByLabelText('Native integration'));

    fireEvent.change(screen.getAllByLabelText(/Priority/i)[0]!, {
      target: { value: 'optional' },
    });
    const refreshedTarget = screen.getAllByLabelText(/Target Tool Name/i)[0] as HTMLInputElement;
    expect(refreshedTarget.value).toBe('');
    expect((screen.getByLabelText('Native integration') as HTMLInputElement).checked).toBe(false);

    // 4. Clearing capability to empty and changing priority must keep capability empty and provenance user_defined
    const capInput = screen.getAllByLabelText(/Capability Description/i)[0] as HTMLInputElement;
    fireEvent.change(capInput, { target: { value: '' } });
    fireEvent.change(screen.getAllByLabelText(/Priority/i)[0]!, {
      target: { value: 'important' },
    });
    expect((screen.getAllByLabelText(/Capability Description/i)[0] as HTMLInputElement).value).toBe(
      ''
    );
    expect(screen.getByText('Customized (user-defined)')).toBeDefined();
  });

  it('links ARIA error attributes on requirement capability, target tool, mechanism group, and custom creator fields', () => {
    const initial = buildInitialRows();
    const firstRow = initial.rows[0]!;
    firstRow.requirement = {
      ...firstRow.requirement,
      required_integration: {
        target_tool_name: '',
        acceptable_mechanisms: [],
      },
    };

    render(
      <RequirementsEditor
        rows={[firstRow]}
        onChange={vi.fn()}
        skippedRules={[]}
        onResetPreset={vi.fn()}
        existingToolNames={[]}
        errors={{
          [`requirements.byId.${firstRow.requirement.id}.capability`]:
            'Capability description is required',
          [`requirements.byId.${firstRow.requirement.id}.required_integration.target_tool_name`]:
            'Target tool name is required',
          [`requirements.byId.${firstRow.requirement.id}.required_integration.acceptable_mechanisms`]:
            'Select at least one acceptable integration mechanism',
        }}
      />
    );

    const capInput = screen.getByLabelText(/Capability Description/i);
    expect(capInput.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(capInput.getAttribute('aria-describedby')!)?.textContent).toBe(
      'Capability description is required'
    );

    const targetInput = screen.getByLabelText(/Target Tool Name/i);
    expect(targetInput.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(targetInput.getAttribute('aria-describedby')!)?.textContent).toBe(
      'Target tool name is required'
    );

    const mechGroup = screen.getByRole('group', { name: /Acceptable Mechanisms/i });
    const firstMechCheckbox = mechGroup.querySelector('input[type="checkbox"]') as HTMLInputElement;
    expect(firstMechCheckbox.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(mechGroup.getAttribute('aria-describedby')!)?.textContent).toBe(
      'Select at least one acceptable integration mechanism'
    );

    // Custom creator links field-specific ARIA errors when submitted incomplete
    fireEvent.click(screen.getByRole('button', { name: /Add custom requirement/i }));
    fireEvent.click(screen.getByRole('button', { name: /Add requirement to audit/i }));

    const newCapInput = document.getElementById('new-req-cap') as HTMLInputElement;
    expect(newCapInput.getAttribute('aria-invalid')).toBe('true');
    expect(
      document.getElementById(newCapInput.getAttribute('aria-describedby')!)?.textContent
    ).toBe('Enter a capability description before adding.');
  });
});
