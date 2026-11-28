import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import * as React from 'react';
import { POST as auditRoutePost } from '@/app/api/stack-builder/audit/route';
import { StackBuilderWorkspace } from '../stack-builder-workspace';

function fillRequiredInputs() {
  const ctxFieldset = screen.getByRole('group', {
    name: /Company and Go-To-Market Context/i,
  });
  const budgetFieldset = screen.getByRole('group', {
    name: /Budget and Commercial Constraints/i,
  });

  // Fill budget and context fields before selecting GTM motion so label queries don't scan generated preset cards repeatedly
  const ctxQueries = within(ctxFieldset);
  const budgetQueries = within(budgetFieldset);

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
  fireEvent.change(ctxQueries.getByLabelText(/Primary GTM Motion/i), {
    target: { value: 'outbound' },
  });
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

  it('validates incomplete inputs client-side without invoking the API', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const { container } = render(<StackBuilderWorkspace publishedProducts={[]} />);

    const submitBtn = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(submitBtn.textContent).toMatch(/Run Stack Audit/i);
    fireEvent.click(submitBtn);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(
      screen.getByText(/Please resolve the highlighted input errors/i)
    ).toBeDefined();
  });

  it('generates context presets, submits to real POST /api/stack-builder/audit handler, prevents duplicate submits, and resets cleanly', async () => {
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

    // Modifying context marks prior output stale until re-run
    fireEvent.change(document.getElementById('ctx-industry')!, {
      target: { value: 'B2B AI SaaS' },
    });
    expect(screen.getByText(/Your inputs changed after this audit ran/i)).toBeDefined();

    // Reset clears inputs and results
    const resetBtn = Array.from(container.querySelectorAll('button[type="button"]')).find((b) =>
      /Reset form/i.test(b.textContent ?? '')
    ) as HTMLButtonElement;
    fireEvent.click(resetBtn);
    expect(document.getElementById('audit-results-heading')).toBeNull();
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
});
