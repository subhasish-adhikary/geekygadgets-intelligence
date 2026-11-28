import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { POST as auditRoutePost } from '@/app/api/stack-builder/audit/route';
import { StackBuilderWorkspace } from '../stack-builder-workspace';

function fillRequiredInputs() {
  fireEvent.change(screen.getByLabelText(/Business Model/i), {
    target: { value: 'b2b_saas' },
  });
  fireEvent.change(screen.getByLabelText(/Industry \/ Vertical/i), {
    target: { value: 'Fintech SaaS' },
  });
  fireEvent.change(screen.getByLabelText(/Company Stage/i), {
    target: { value: 'seed' },
  });
  fireEvent.change(screen.getByLabelText(/Total Company Size/i), {
    target: { value: '11_50' },
  });
  fireEvent.change(screen.getByLabelText(/GTM Team Size/i), {
    target: { value: '8' },
  });
  fireEvent.change(screen.getByLabelText(/Primary Target Geography/i), {
    target: { value: 'hybrid_india_global' },
  });
  fireEvent.change(screen.getByLabelText(/Primary GTM Motion/i), {
    target: { value: 'outbound' },
  });
  fireEvent.change(screen.getByLabelText(/Max Recurring Monthly Budget/i), {
    target: { value: '1000' },
  });
  fireEvent.change(screen.getByLabelText(/Budget Currency/i), {
    target: { value: 'USD' },
  });
  fireEvent.change(screen.getByLabelText(/Tax Treatment/i), {
    target: { value: 'false' },
  });
  fireEvent.change(screen.getByLabelText(/Billing Preference/i), {
    target: { value: 'monthly' },
  });
  fireEvent.change(screen.getByLabelText(/Max Acceptable Commitment/i), {
    target: { value: 'annual' },
  });
  fireEvent.change(screen.getByLabelText(/Budget Flexibility/i), {
    target: { value: 'strict' },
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
  });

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
