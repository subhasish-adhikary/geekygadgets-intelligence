import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import type { PublicProduct } from '@/types/catalogue';
import {
  createEmptyBudgetDraft,
  createEmptyBusinessContextDraft,
  type StackInventoryItemDraft,
} from '@/lib/stack-builder/client-contract';
import { BusinessContextForm } from '../business-context-form';
import { BudgetConstraintsForm } from '../budget-constraints-form';
import { ExistingStackEditor } from '../existing-stack-editor';

describe('Phase 4.5 WP2B Unit 2: Business Context, Budget & Existing Stack Forms', () => {
  it('renders BusinessContextForm with accessible labels and field-level validation errors', () => {
    const onChange = vi.fn();
    render(
      <BusinessContextForm
        value={createEmptyBusinessContextDraft()}
        onChange={onChange}
        errors={{ 'business_context.industry': 'Industry is required' }}
      />
    );

    const industryInput = screen.getByLabelText(/Industry \/ Vertical/i);
    expect(industryInput.getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByText('Industry is required')).toBeDefined();

    fireEvent.change(industryInput, { target: { value: 'B2B Payments' } });
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ industry: 'B2B Payments' })
    );
  });

  it('toggles advanced FX and quantity controls cleanly in BudgetConstraintsForm', () => {
    const sampleProduct: PublicProduct = {
      name: 'SynthCRM',
      slug: 'synth-crm',
      category: 'CRM and Revenue Operations',
      description: 'Test product',
    };
    const onFxChange = vi.fn();
    const onQtyChange = vi.fn();

    render(
      <BudgetConstraintsForm
        budget={createEmptyBudgetDraft()}
        onBudgetChange={vi.fn()}
        fxRates={[]}
        onFxRatesChange={onFxChange}
        quantityContexts={[]}
        onQuantityContextsChange={onQtyChange}
        allowAmortization={false}
        onAllowAmortizationChange={vi.fn()}
        explicitDependencies={[]}
        onExplicitDependenciesChange={vi.fn()}
        publishedProducts={[sampleProduct]}
        errors={{}}
      />
    );

    const toggleBtn = screen.getByRole('button', {
      name: /Advanced financial, FX, seat-count, and dependency controls/i,
    });
    expect(toggleBtn.className).toContain('whitespace-normal');
    expect(toggleBtn.className).toContain('h-auto');
    expect(toggleBtn.className).toContain('max-w-full');
    expect(toggleBtn.className).not.toContain('whitespace-nowrap');
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(toggleBtn);
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: /Add FX rate/i }));
    expect(onFxChange).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Add quantity rule/i }));
    expect(onQtyChange).toHaveBeenCalledTimes(1);
  });

  it('disables published catalogue item provenance when catalogue has zero clearances and enables it when cleared products exist', () => {
    const sampleItem: StackInventoryItemDraft = {
      id: 'inv-1',
      source: 'user_reported',
      product_slug: '',
      product_name: 'Legacy Tool',
      category: '',
      current_plan: '',
      seat_count: '',
      recurring_cost: '',
      currency: '',
      billing_interval: '',
      billing_basis: '',
      primary_usage: '',
      user_reported_capabilities_text: '',
      user_reported_integrations_text: '',
      status: 'essential',
    };

    const { rerender } = render(
      <ExistingStackEditor
        items={[sampleItem]}
        onChange={vi.fn()}
        publishedProducts={[]}
        errors={{}}
      />
    );

    const sourceSelect = screen.getByLabelText(/Record Provenance/i) as HTMLSelectElement;
    const catOption = Array.from(sourceSelect.options).find(
      (o) => o.value === 'published_catalogue'
    );
    expect(catOption?.disabled).toBe(true);

    const sampleProduct: PublicProduct = {
      name: 'SynthCRM',
      slug: 'synth-crm',
      category: 'CRM and Revenue Operations',
      description: 'Test product',
    };

    rerender(
      <ExistingStackEditor
        items={[sampleItem]}
        onChange={vi.fn()}
        publishedProducts={[sampleProduct]}
        errors={{}}
      />
    );

    const enabledCatOption = Array.from(
      (screen.getByLabelText(/Record Provenance/i) as HTMLSelectElement).options
    ).find((o) => o.value === 'published_catalogue');
    expect(enabledCatOption?.disabled).toBe(false);
  });

  it('wires ARIA error relationships for FX/dependency/seat/cost fields, displays quantity_context_by_slug errors inline, uses UTC FX timestamps, and requires explicit published product selection', () => {
    const sampleProduct: PublicProduct = {
      name: 'SynthCRM',
      slug: 'synth-crm',
      category: 'CRM and Revenue Operations',
      description: 'Test product',
    };
    const onStackChange = vi.fn();

    render(
      <>
        <BudgetConstraintsForm
          budget={createEmptyBudgetDraft()}
          onBudgetChange={vi.fn()}
          fxRates={[
            {
              id: 'fx-1',
              from_currency: '',
              to_currency: 'INR',
              rate: '0',
              source: '',
              as_of_timestamp: 'not-a-date',
            },
          ]}
          onFxRatesChange={vi.fn()}
          quantityContexts={[
            {
              id: 'qc-1',
              product_slug: 'synth-crm',
              confirmed_seats: '0',
              confirmed_users: '0',
              is_account_total_confirmed: '',
            },
          ]}
          onQuantityContextsChange={vi.fn()}
          allowAmortization={false}
          onAllowAmortizationChange={vi.fn()}
          explicitDependencies={[
            {
              id: 'dep-1',
              prerequisite_action_id: '',
              dependent_action_id: '',
              reason: '',
            },
          ]}
          onExplicitDependenciesChange={vi.fn()}
          publishedProducts={[sampleProduct]}
          errors={{
            'fx_rates.0.rate': 'FX rate must be a strictly positive number.',
            'quantity_context_by_slug.synth-crm': 'Duplicate normalized product slug "synth-crm".',
            'quantity_context_by_slug.synth-crm.confirmed_seats': 'Confirmed seats must be at least 1.',
            'explicit_dependencies.0.reason': 'Dependency reason is required',
          }}
        />
        <ExistingStackEditor
          items={[
            {
              id: 'inv-1',
              source: 'user_reported',
              product_slug: '',
              product_name: 'Legacy CRM',
              category: '',
              current_plan: '',
              seat_count: '0',
              recurring_cost: '-5',
              currency: '',
              billing_interval: '',
              billing_basis: '',
              primary_usage: '',
              user_reported_capabilities_text: '',
              user_reported_integrations_text: '',
              status: 'essential',
            },
          ]}
          onChange={onStackChange}
          publishedProducts={[sampleProduct]}
          errors={{
            'existing_stack.0.seat_count': 'Seat count must be a whole number of at least 1.',
            'existing_stack.0.recurring_cost': 'Recurring cost cannot be negative.',
          }}
        />
      </>
    );

    // Advanced financial/FX/quantity/dependency panel auto-opens when mounted with advanced errors
    expect(
      screen
        .getByRole('button', {
          name: /Advanced financial, FX, seat-count, and dependency controls/i,
        })
        .getAttribute('aria-expanded')
    ).toBe('true');

    const rateInput = screen.getByLabelText(/^Rate$/i);
    expect(rateInput.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(rateInput.getAttribute('aria-describedby')!)?.textContent).toBe(
      'FX rate must be a strictly positive number.'
    );

    const qcSelect = screen.getByLabelText(/Catalogue Product/i);
    expect(qcSelect.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(qcSelect.getAttribute('aria-describedby')!)?.textContent).toBe(
      'Duplicate normalized product slug "synth-crm".'
    );

    const qcSeatsInput = screen.getByLabelText(/Confirmed Seats/i);
    expect(qcSeatsInput.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(qcSeatsInput.getAttribute('aria-describedby')!)?.textContent).toBe(
      'Confirmed seats must be at least 1.'
    );

    const depReasonInput = screen.getByLabelText(/^Reason$/i);
    expect(depReasonInput.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(depReasonInput.getAttribute('aria-describedby')!)?.textContent).toBe(
      'Dependency reason is required'
    );

    const seatsInput = screen.getByLabelText(/Seat Count/i);
    expect(seatsInput.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(seatsInput.getAttribute('aria-describedby')!)?.textContent).toBe(
      'Seat count must be a whole number of at least 1.'
    );

    const costInput = screen.getByLabelText(/Recurring Cost/i);
    expect(costInput.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(costInput.getAttribute('aria-describedby')!)?.textContent).toBe(
      'Recurring cost cannot be negative.'
    );

    // Switching provenance to published_catalogue clears product_slug so intentional selection is required
    fireEvent.change(screen.getByLabelText(/Record Provenance/i), {
      target: { value: 'published_catalogue' },
    });
    expect(onStackChange).toHaveBeenCalledWith([
      expect.objectContaining({
        source: 'published_catalogue',
        product_slug: '',
      }),
    ]);
  });

  it('seeds newly added FX rates with explicit UTC ISO timestamps', () => {
    const onFxChange = vi.fn();
    render(
      <BudgetConstraintsForm
        budget={createEmptyBudgetDraft()}
        onBudgetChange={vi.fn()}
        fxRates={[]}
        onFxRatesChange={onFxChange}
        quantityContexts={[]}
        onQuantityContextsChange={vi.fn()}
        allowAmortization={false}
        onAllowAmortizationChange={vi.fn()}
        explicitDependencies={[]}
        onExplicitDependenciesChange={vi.fn()}
        publishedProducts={[]}
        errors={{}}
      />
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: /Advanced financial, FX, seat-count, and dependency controls/i,
      })
    );
    fireEvent.click(screen.getByRole('button', { name: /Add FX rate/i }));
    const created = onFxChange.mock.calls[0]?.[0] as Array<{ as_of_timestamp: string }>;
    expect(created[0]?.as_of_timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/);
  });

  it('auto-expands the advanced budget panel on validation errors without stealing focus and indicates errors if re-collapsed', () => {
    const sampleProduct: PublicProduct = {
      name: 'SynthCRM',
      slug: 'synth-crm',
      category: 'CRM and Revenue Operations',
      description: 'Test product',
    };

    const baseProps = {
      budget: createEmptyBudgetDraft(),
      onBudgetChange: vi.fn(),
      fxRates: [
        {
          id: 'fx-1',
          from_currency: 'USD',
          to_currency: 'INR',
          rate: '',
          source: 'ECB',
          as_of_timestamp: '2026-11-28T00:00:00Z',
        },
      ],
      onFxRatesChange: vi.fn(),
      quantityContexts: [
        {
          id: 'qc-1',
          product_slug: 'synth-crm',
          confirmed_seats: '0',
          confirmed_users: '',
          is_account_total_confirmed: '' as const,
        },
      ],
      onQuantityContextsChange: vi.fn(),
      allowAmortization: false,
      onAllowAmortizationChange: vi.fn(),
      explicitDependencies: [],
      onExplicitDependenciesChange: vi.fn(),
      publishedProducts: [sampleProduct],
    };

    const { rerender } = render(<BudgetConstraintsForm {...baseProps} errors={{}} />);
    const toggleBtn = screen.getByRole('button', {
      name: /Advanced financial, FX, seat-count, and dependency controls/i,
    });
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false');
    expect(document.getElementById('advanced-financial-panel')).toBeNull();

    // Focus toggle button and trigger validation errors while collapsed
    toggleBtn.focus();
    expect(document.activeElement).toBe(toggleBtn);

    rerender(
      <BudgetConstraintsForm
        {...baseProps}
        errors={{
          'fx_rates.0.rate': 'FX rate must be a strictly positive number.',
          'quantity_context_by_slug.synth-crm.confirmed_seats':
            'Confirmed seats must be a whole number of at least 1.',
        }}
      />
    );

    expect(toggleBtn.getAttribute('aria-expanded')).toBe('true');
    expect(document.getElementById('advanced-financial-panel')).not.toBeNull();
    expect(document.activeElement).toBe(toggleBtn);

    const rateInput = screen.getByLabelText(/^Rate$/i);
    expect(rateInput.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(rateInput.getAttribute('aria-describedby')!)?.textContent).toBe(
      'FX rate must be a strictly positive number.'
    );

    const seatsInput = screen.getByLabelText(/Confirmed Seats/i);
    expect(seatsInput.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(seatsInput.getAttribute('aria-describedby')!)?.textContent).toBe(
      'Confirmed seats must be a whole number of at least 1.'
    );

    // Manually collapsing while errors remain shows an explicit indicator badge on toggle
    fireEvent.click(toggleBtn);
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false');
    expect(screen.getByText('Errors present')).toBeDefined();
  });
});
