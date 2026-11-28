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
});
