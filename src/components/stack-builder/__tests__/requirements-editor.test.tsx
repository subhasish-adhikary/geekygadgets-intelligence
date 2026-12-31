import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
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
    const initialSingleRow = [initial.rows[0]!];

    function Harness() {
      const [rows, setRows] = React.useState(initialSingleRow);
      return (
        <RequirementsEditor
          rows={rows}
          onChange={setRows}
          skippedRules={[]}
          onResetPreset={() => setRows(initialSingleRow)}
          existingToolNames={[]}
          errors={{}}
        />
      );
    }

    const { container } = render(<Harness />);
    const card = container.querySelector('[data-requirement-id]') as HTMLElement;
    const cardQueries = within(card);

    const integrationCheckbox = cardQueries.getByLabelText(
      /Requires integration with an existing\/target tool/i
    ) as HTMLInputElement;
    const prioritySelect = cardQueries.getByLabelText(/Priority/i) as HTMLSelectElement;
    const contextTextarea = cardQueries.getByLabelText(
      /Additional Context/i
    ) as HTMLTextAreaElement;
    const capInput = cardQueries.getByLabelText(
      /Capability Description/i
    ) as HTMLInputElement;

    // 1. Enable integration on preset and type Slack
    fireEvent.click(integrationCheckbox);
    const targetInput1 = cardQueries.getByLabelText(/Target Tool Name/i) as HTMLInputElement;
    fireEvent.change(targetInput1, { target: { value: 'Slack' } });
    expect(targetInput1.value).toBe('Slack');

    // 2. Uncheck integration toggle, then edit priority and additional context
    fireEvent.click(integrationCheckbox);
    expect(cardQueries.queryByLabelText(/Target Tool Name/i)).toBeNull();

    fireEvent.change(prioritySelect, { target: { value: 'mandatory' } });
    expect(integrationCheckbox.checked).toBe(false);
    expect(cardQueries.queryByLabelText(/Target Tool Name/i)).toBeNull();

    // Preserves context_derived provenance across priority edit
    expect(cardQueries.getByText('Context-derived preset')).toBeDefined();

    fireEvent.change(contextTextarea, { target: { value: 'Sync account owners' } });
    expect(integrationCheckbox.checked).toBe(false);

    // 3. Re-enable integration, type Marketo, then clear target_tool_name and uncheck mechanism; editing priority must not resurrect Marketo
    fireEvent.click(integrationCheckbox);
    const targetInput2 = cardQueries.getByLabelText(/Target Tool Name/i) as HTMLInputElement;
    fireEvent.change(targetInput2, { target: { value: 'Marketo' } });
    fireEvent.change(targetInput2, { target: { value: '' } });
    const nativeCheckbox = cardQueries.getByLabelText('Native integration') as HTMLInputElement;
    fireEvent.click(nativeCheckbox);

    fireEvent.change(prioritySelect, { target: { value: 'optional' } });
    expect(targetInput2.value).toBe('');
    expect(nativeCheckbox.checked).toBe(false);

    // 4. Clearing capability to empty and changing priority must keep capability empty and provenance user_defined
    fireEvent.change(capInput, { target: { value: '' } });
    fireEvent.change(prioritySelect, { target: { value: 'important' } });
    expect(capInput.value).toBe('');
    expect(cardQueries.getByText('Customized (user-defined)')).toBeDefined();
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

  it('marks excluded rows with an Excluded badge without opacity dimming and supports removing custom requirements', () => {
    const initial = buildInitialRows();
    const initialRows: RequirementDraftItem[] = [
      initial.rows[0]!,
      {
        requirement: {
          id: 'req-custom-remove',
          capability: 'Custom webhook logging',
          category: 'Workflow Automation',
          priority: 'optional',
          source: 'user_defined',
          required_integration: null,
          additional_context: null,
        },
        included: true,
        required_directionality: '',
        required_trigger_model: '',
      },
    ];

    function Harness() {
      const [rows, setRows] = React.useState(initialRows);
      return (
        <RequirementsEditor
          rows={rows}
          onChange={setRows}
          skippedRules={[]}
          onResetPreset={vi.fn()}
          existingToolNames={[]}
          errors={{}}
        />
      );
    }

    const { container } = render(<Harness />);
    const presetCard = container.querySelector(
      `[data-requirement-id="${initialRows[0]!.requirement.id}"]`
    ) as HTMLElement;
    expect(within(presetCard).queryByText('Excluded')).toBeNull();

    // Exclude preset row
    fireEvent.click(within(presetCard).getByLabelText(/Include in audit/i));
    expect(within(presetCard).getByText('Excluded')).toBeDefined();
    expect(presetCard.className).toContain('bg-muted/40');
    expect(presetCard.className).toContain('border-border/60');
    expect(presetCard.className).not.toContain('opacity-80');

    // Remove custom row cleanly
    const customCard = container.querySelector(
      '[data-requirement-id="req-custom-remove"]'
    ) as HTMLElement;
    expect(customCard).not.toBeNull();
    fireEvent.click(within(customCard).getByRole('button', { name: /Remove/i }));
    expect(container.querySelector('[data-requirement-id="req-custom-remove"]')).toBeNull();
  });

  it('propagates optional canonical capability_id when creating a custom user-defined requirement', () => {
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
      target: { value: 'CRM deal pipeline management' },
    });
    fireEvent.change(screen.getByLabelText(/Canonical Capability/i), {
      target: { value: 'crm.pipeline' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Add requirement to audit/i }));

    expect(onChange).toHaveBeenCalledTimes(1);
    const createdRows = onChange.mock.calls[0]?.[0] as RequirementDraftItem[];
    expect(createdRows).toHaveLength(1);
    expect(createdRows[0]!.requirement.capability_id).toBe('crm.pipeline');
    expect(createdRows[0]!.requirement.source).toBe('user_defined');
  });
});
