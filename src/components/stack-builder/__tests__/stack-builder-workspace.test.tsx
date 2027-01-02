import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import * as React from 'react';
import { POST as auditRoutePost } from '@/app/api/stack-builder/audit/route';
import { StackBuilderWorkspace } from '../stack-builder-workspace';

function fillBusinessContextStep() {
  const ctxFieldset = screen.getByRole('group', {
    name: /Company and Go-To-Market Context/i,
  });
  const ctxQueries = within(ctxFieldset);

  fireEvent.change(ctxQueries.getByLabelText(/Business Model/i), {
    target: { value: 'b2b_saas' },
  });
  fireEvent.change(ctxQueries.getByLabelText(/Industry \/ Vertical/i), {
    target: { value: 'Fintech SaaS' },
  });
  fireEvent.change(ctxQueries.getByLabelText(/Company Stage/i), {
    target: { value: 'seed' },
  });
  fireEvent.change(ctxQueries.getByLabelText(/Total Company Size/i), {
    target: { value: '11_50' },
  });
  fireEvent.change(ctxQueries.getByLabelText(/GTM Team Size/i), {
    target: { value: '8' },
  });
  fireEvent.change(ctxQueries.getByLabelText(/Primary Target Geography/i), {
    target: { value: 'hybrid_india_global' },
  });
  fireEvent.change(ctxQueries.getByLabelText(/Primary GTM Motion/i), {
    target: { value: 'outbound' },
  });
}

function advanceToStep2() {
  fireEvent.click(
    screen.getByRole('button', { name: /Continue to Requirements & Stack/i })
  );
}

function fillBudgetStep() {
  const budgetFieldset = screen.getByRole('group', {
    name: /Budget and Commercial Constraints/i,
  });
  const budgetQueries = within(budgetFieldset);

  fireEvent.change(budgetQueries.getByLabelText(/Max Recurring Monthly Budget/i), {
    target: { value: '1000' },
  });
  fireEvent.change(budgetQueries.getByLabelText(/Budget Currency/i), {
    target: { value: 'USD' },
  });
  fireEvent.change(budgetQueries.getByLabelText(/Tax Treatment/i), {
    target: { value: 'false' },
  });
  fireEvent.change(budgetQueries.getByLabelText(/Billing Preference/i), {
    target: { value: 'monthly' },
  });
  fireEvent.change(budgetQueries.getByLabelText(/Max Acceptable Commitment/i), {
    target: { value: 'annual' },
  });
  fireEvent.change(budgetQueries.getByLabelText(/Budget Flexibility/i), {
    target: { value: 'strict' },
  });
}

function fillRequiredInputs() {
  fillBusinessContextStep();
  advanceToStep2();
  fillBudgetStep();
}

function getSubmitButton(container: HTMLElement): HTMLButtonElement {
  return container.querySelector('button[type="submit"]') as HTMLButtonElement;
}

describe('Phase 4.5 WP2B Unit 5: StackBuilderWorkspace Client/API Integration', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('enforces 3-step per-step validation without invoking the API prematurely and keeps Step 3 disabled until audit runs', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    render(<StackBuilderWorkspace publishedProducts={[]} />);

    const step3Btn = screen.getByRole('button', {
      name: /Recommendations and Decision Brief/i,
    }) as HTMLButtonElement;
    expect(step3Btn.disabled).toBe(true);

    // Attempt to advance from Step 1 with empty context -> stays on Step 1 with inline alert
    advanceToStep2();
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(
      screen.getByText(/Please complete the required Business Context fields before continuing\./i)
    ).toBeDefined();
    expect(
      screen.getByRole('group', { name: /Company and Go-To-Market Context/i })
    ).toBeDefined();

    // Complete Step 1 and advance -> moves to Step 2 with zero API call
    fillBusinessContextStep();
    advanceToStep2();
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(
      screen.getByRole('group', { name: /Budget and Commercial Constraints/i })
    ).toBeDefined();

    // Back preserves Step 1 inputs
    fireEvent.click(screen.getByRole('button', { name: /^Back$/i }));
    expect((document.getElementById('ctx-industry') as HTMLInputElement).value).toBe(
      'Fintech SaaS'
    );
  });

  it('validates incomplete Step 2 inputs client-side without invoking the API', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const { container } = render(<StackBuilderWorkspace publishedProducts={[]} />);

    fillBusinessContextStep();
    advanceToStep2();
    expect(fetchSpy).not.toHaveBeenCalled();

    const submitBtn = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(submitBtn.textContent).toMatch(/Run Stack Audit/i);
    fireEvent.click(submitBtn);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(
      screen.getByText(/Please resolve the highlighted input errors/i)
    ).toBeDefined();
  });

  it('generates context presets, submits to real POST /api/stack-builder/audit handler, advances to Step 3, marks stale on revisit edits, and resets cleanly', async () => {
    let seenRequestBody: Record<string, unknown> | null = null;

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (_url, init) => {
      seenRequestBody = JSON.parse(String(init?.body ?? '{}'));
      const res = await auditRoutePost(
        new Request('http://localhost/api/stack-builder/audit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: String(init?.body ?? '{}'),
        })
      );
      return res;
    });

    const { container } = render(<StackBuilderWorkspace publishedProducts={[]} />);
    fillRequiredInputs();

    // Context-derived presets generated automatically for outbound seed team=8
    expect(
      screen.getByText(/Suggested Context-Derived Presets/i)
    ).toBeDefined();

    // Add an existing user-reported tool
    const addToolBtn = Array.from(container.querySelectorAll('button[type="button"]')).find(
      (b) => /Add existing tool/i.test(b.textContent ?? '')
    ) as HTMLButtonElement;
    fireEvent.click(addToolBtn);
    fireEvent.change(screen.getByPlaceholderText(/HubSpot CRM or Spreadsheets/i), {
      target: { value: 'Custom Sheet CRM' },
    });

    fireEvent.click(getSubmitButton(container));

    await waitFor(() => {
      const resultsHeading = document.getElementById('audit-results-heading');
      expect(resultsHeading).not.toBeNull();
      // Successful audit completion moves focus cleanly to results heading after commit effect
      expect(document.activeElement).toBe(resultsHeading);
    });

    // Verify request never transmitted internal `notes` key
    expect(seenRequestBody).not.toBeNull();
    expect(JSON.stringify(seenRequestBody)).not.toContain('"notes"');
    expect(JSON.stringify(seenRequestBody)).not.toContain('"evidence_references"');

    // Rendered results must never expose server-only tokens
    expect(container.textContent).not.toContain('evidence_references');

    // Revisit Step 1 from Step 3 and modify context -> returning to Step 3 shows stale warning
    fireEvent.click(screen.getByRole('button', { name: /Edit Business Context/i }));
    fireEvent.change(document.getElementById('ctx-industry')!, {
      target: { value: 'B2B AI SaaS' },
    });
    fireEvent.click(
      screen.getByRole('button', { name: /Recommendations and Decision Brief/i })
    );
    expect(screen.getByText(/Your inputs changed after this audit ran/i)).toBeDefined();

    // Reset clears inputs and results and returns to Step 1
    const resetBtn = Array.from(container.querySelectorAll('button[type="button"]')).find((b) =>
      /Reset form/i.test(b.textContent ?? '')
    ) as HTMLButtonElement;
    fireEvent.click(resetBtn);
    expect(document.getElementById('audit-results-heading')).toBeNull();
    expect(
      screen.getByRole('group', { name: /Company and Go-To-Market Context/i })
    ).toBeDefined();
  }, 15000); // Full workspace UI + unmocked POST route handler + 4-stage engine integration

  it('prevents duplicate submissions while in flight and handles sanitized server 500 errors safely', async () => {
    let resolveFetch!: (val: Response) => void;
    const pendingPromise = new Promise<Response>((res) => {
      resolveFetch = res;
    });
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockReturnValue(pendingPromise);

    const { container } = render(<StackBuilderWorkspace publishedProducts={[]} />);
    fillRequiredInputs();

    const submitBtn = getSubmitButton(container);
    fireEvent.click(submitBtn);
    fireEvent.click(submitBtn);

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(submitBtn.disabled).toBe(true);
    expect(submitBtn.textContent).toMatch(/Running deterministic audit/i);

    resolveFetch(
      new Response(
        JSON.stringify({
          ok: false,
          error: {
            code: 'INTERNAL_ERROR',
            message: 'An unexpected internal error occurred while running the stack audit.',
          },
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    );

    await waitFor(() => {
      expect(
        screen.getByText(/An unexpected internal error occurred while running the stack audit\./i)
      ).toBeDefined();
    });
  });

  it('recovers gracefully from network failures without crashing the form', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new TypeError('Failed to fetch'));

    const { container } = render(<StackBuilderWorkspace publishedProducts={[]} />);
    fillRequiredInputs();
    fireEvent.click(getSubmitButton(container));

    await waitFor(() => {
      expect(screen.getByText(/Network error while contacting/i)).toBeDefined();
    });
  });

  it('attributes validation errors to the exact included requirement card when an earlier preset is excluded', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const { container } = render(<StackBuilderWorkspace publishedProducts={[]} />);
    fillRequiredInputs();

    const cards = container.querySelectorAll('[data-requirement-id]');
    expect(cards.length).toBeGreaterThanOrEqual(2);
    const firstExcludedCard = cards[0] as HTMLElement;
    const secondIncludedCard = cards[1] as HTMLElement;

    const firstIncludeCb = within(firstExcludedCard).getByLabelText(
      /Include in audit/i
    ) as HTMLInputElement;
    // Exclude first preset row
    fireEvent.click(firstIncludeCb);
    expect(firstIncludeCb.checked).toBe(false);

    // Enable integration on second preset row but leave target tool blank
    fireEvent.click(
      within(secondIncludedCard).getByLabelText(
        /Requires integration with an existing\/target tool/i
      )
    );

    fireEvent.click(getSubmitButton(container));
    expect(fetchSpy).not.toHaveBeenCalled();

    expect(within(firstExcludedCard).queryByRole('alert')).toBeNull();
    expect(
      within(secondIncludedCard).getByText(/Target tool name is required/i)
    ).toBeDefined();

    // Server 400 VALIDATION_ERROR on filtered index 0 must also map to secondIncludedCard cleanly
    fireEvent.change(
      within(secondIncludedCard).getByLabelText(/Target Tool Name/i),
      { target: { value: 'Slack' } }
    );
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          ok: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid Stack Builder audit request.',
            issues: [
              {
                path: 'requirements.0.capability',
                message: 'Server rejected capability constraint.',
              },
            ],
          },
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    );
    fireEvent.click(getSubmitButton(container));
    await waitFor(() => {
      expect(
        within(secondIncludedCard).getByText(/Server rejected capability constraint\./i)
      ).toBeDefined();
    });
    expect(within(firstExcludedCard).queryByRole('alert')).toBeNull();
  });

  it('auto-reopens collapsed advanced budget panel on validation failure and handles duplicate tools plus mixed currencies end to end', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (_url, init) => {
      return auditRoutePost(
        new Request('http://localhost/api/stack-builder/audit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: String(init?.body ?? '{}'),
        })
      );
    });

    const { container } = render(<StackBuilderWorkspace publishedProducts={[]} />);
    fillRequiredInputs();

    // Switch budget to INR with invalid negative value first to test negative budget check
    const budgetFieldset = screen.getByRole('group', {
      name: /Budget and Commercial Constraints/i,
    });
    fireEvent.change(within(budgetFieldset).getByLabelText(/Budget Currency/i), {
      target: { value: 'INR' },
    });

    // Open Advanced financial panel, add an empty FX row, then collapse before submitting
    const advToggle = container.querySelector(
      'button[aria-controls="advanced-financial-panel"]'
    ) as HTMLButtonElement;
    expect(advToggle).not.toBeNull();
    expect(advToggle.textContent).toMatch(
      /Advanced financial, FX, seat-count, and dependency controls/i
    );
    fireEvent.click(advToggle);
    const expandedAdvPanel = document.getElementById('advanced-financial-panel') as HTMLElement;
    expect(expandedAdvPanel).not.toBeNull();
    fireEvent.click(within(expandedAdvPanel).getByRole('button', { name: /Add FX rate/i }));
    fireEvent.click(advToggle);
    expect(advToggle.getAttribute('aria-expanded')).toBe('false');
    expect(document.getElementById('advanced-financial-panel')).toBeNull();

    const submitBtn = getSubmitButton(container);
    submitBtn.focus();
    fireEvent.click(submitBtn);

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(advToggle.getAttribute('aria-expanded')).toBe('true');
    const advPanel = document.getElementById('advanced-financial-panel') as HTMLElement;
    expect(advPanel).not.toBeNull();
    expect(document.activeElement).toBe(submitBtn);
    expect(document.getElementById('audit-results-heading')).toBeNull();
    expect(
      within(advPanel).getByText(/FX rate must be a strictly positive number\./i)
    ).toBeDefined();
    expect(
      within(advPanel).getByLabelText(/^Rate$/i).getAttribute('aria-invalid')
    ).toBe('true');

    // Remove incomplete FX row so mixed-currency segregation (USD tool vs INR budget) is exercised
    fireEvent.click(
      within(advPanel).getByRole('button', { name: /Remove FX rate row 1/i })
    );

    // Add two duplicate normalized tools with mixed USD currency
    const addToolBtn = Array.from(container.querySelectorAll('button[type="button"]')).find(
      (b) => /Add existing tool/i.test(b.textContent ?? '')
    ) as HTMLButtonElement;
    fireEvent.click(addToolBtn);
    fireEvent.click(addToolBtn);

    const nameInputs = container.querySelectorAll('input[id^="inv-name-"]');
    const catSelects = container.querySelectorAll('select[id^="inv-category-"]');
    const costInputs = container.querySelectorAll('input[id^="inv-cost-"]');
    const currInputs = container.querySelectorAll('input[id^="inv-currency-"]');
    const intervalSelects = container.querySelectorAll('select[id^="inv-interval-"]');
    const basisSelects = container.querySelectorAll('select[id^="inv-basis-"]');
    expect(nameInputs).toHaveLength(2);

    fireEvent.change(nameInputs[0]!, { target: { value: 'HubSpot CRM' } });
    fireEvent.change(catSelects[0]!, { target: { value: 'CRM and Revenue Operations' } });
    fireEvent.change(costInputs[0]!, { target: { value: '120' } });
    fireEvent.change(currInputs[0]!, { target: { value: 'USD' } });
    fireEvent.change(intervalSelects[0]!, { target: { value: 'month' } });
    fireEvent.change(basisSelects[0]!, { target: { value: 'account' } });

    fireEvent.change(nameInputs[1]!, { target: { value: 'hubspot  crm' } });
    fireEvent.change(catSelects[1]!, { target: { value: 'CRM and Revenue Operations' } });
    fireEvent.change(costInputs[1]!, { target: { value: '8500' } });
    fireEvent.change(currInputs[1]!, { target: { value: 'INR' } });
    fireEvent.change(intervalSelects[1]!, { target: { value: 'month' } });
    fireEvent.change(basisSelects[1]!, { target: { value: 'account' } });

    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(document.getElementById('audit-results-heading')).not.toBeNull();
    });

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Duplicate Tool Records/i)).toBeDefined();
    expect(screen.getByText(/Duplicate tool entries detected: 1/i)).toBeDefined();
    expect(screen.getByText(/Not directly comparable/i)).toBeDefined();
    expect(
      screen.getByText(/requires matching currencies or explicit FX/i)
    ).toBeDefined();
  }, 15000); // Multi-step workspace validation + unmocked POST /api/stack-builder/audit + 4-stage engine integration

  it('renders an h2 configuration heading before h3 section cards to preserve semantic heading order', () => {
    const { container } = render(<StackBuilderWorkspace publishedProducts={[]} />);
    const h2 = screen.getByRole('heading', { level: 2, name: /Stack Audit Configuration/i });
    const h3 = container.querySelector('h3');
    expect(h2).toBeDefined();
    expect(h3).not.toBeNull();
    expect(
      Boolean(h2.compareDocumentPosition(h3!) & Node.DOCUMENT_POSITION_FOLLOWING)
    ).toBe(true);
  });
});
