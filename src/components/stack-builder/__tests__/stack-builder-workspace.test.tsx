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

describe('Phase 4.5 WP2B Unit 5: StackBuilderWorkspace Client/API Integration', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('validates incomplete inputs client-side without invoking the API', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    render(<StackBuilderWorkspace publishedProducts={[]} />);

    fireEvent.click(screen.getByRole('button', { name: /Run Stack Audit/i }));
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
    fireEvent.click(screen.getByRole('button', { name: /Add existing tool/i }));
    fireEvent.change(screen.getByLabelText(/Product Name/i), {
      target: { value: 'Custom Sheet CRM' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Run Stack Audit/i }));

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: /Audit Results & Optimization Roadmap/i })
      ).toBeDefined();
    });

    // Verify request never transmitted internal `notes` key
    expect(seenRequestBody).not.toBeNull();
    expect(JSON.stringify(seenRequestBody)).not.toContain('"notes"');
    expect(JSON.stringify(seenRequestBody)).not.toContain('"evidence_references"');

    // Rendered results must never expose server-only tokens
    expect(container.textContent).not.toContain('evidence_references');

    // Modifying context marks prior output stale until re-run
    fireEvent.change(screen.getByLabelText(/Industry \/ Vertical/i), {
      target: { value: 'B2B AI SaaS' },
    });
    expect(screen.getByText(/Your inputs changed after this audit ran/i)).toBeDefined();

    // Reset clears inputs and results
    fireEvent.click(screen.getByRole('button', { name: /Reset form/i }));
    expect(
      screen.queryByRole('heading', { name: /Audit Results & Optimization Roadmap/i })
    ).toBeNull();
  }, 15000); // Full workspace UI + unmocked POST route handler + 4-stage engine integration

  it('prevents duplicate submissions while in flight and handles sanitized server 500 errors safely', async () => {
    let resolveFetch!: (val: Response) => void;
    const pendingPromise = new Promise<Response>((res) => {
      resolveFetch = res;
    });
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockReturnValue(pendingPromise);

    render(<StackBuilderWorkspace publishedProducts={[]} />);
    fillRequiredInputs();

    const submitBtn = screen.getByRole('button', { name: /Run Stack Audit/i });
    fireEvent.click(submitBtn);
    fireEvent.click(submitBtn);

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(
      (screen.getByRole('button', { name: /Running deterministic audit/i }) as HTMLButtonElement)
        .disabled
    ).toBe(true);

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

    render(<StackBuilderWorkspace publishedProducts={[]} />);
    fillRequiredInputs();
    fireEvent.click(screen.getByRole('button', { name: /Run Stack Audit/i }));

    await waitFor(() => {
      expect(screen.getByText(/Network error while contacting/i)).toBeDefined();
    });
  });
});
