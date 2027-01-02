import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ProductMark } from '../product-mark';

describe('ProductMark', () => {
  it('renders deterministic initials with zero external requests when no local logoSrc is provided', () => {
    const { container } = render(
      <ProductMark name="Zoho CRM" category="CRM and Revenue Operations" size="md" />
    );
    expect(container.textContent).toBe('ZC');
    expect(container.querySelector('img')).toBeNull();
  });

  it('rejects external http(s) logo URLs to uphold zero-third-party-request and rights policy', () => {
    const { container } = render(
      <ProductMark name="Freshsales" logoSrc="https://example.com/logo.png" />
    );
    expect(container.querySelector('img')).toBeNull();
    expect(container.textContent).toBe('FR');
  });

  it('renders a local img when a root-relative licensed logoSrc is provided', () => {
    const { container } = render(
      <ProductMark name="Freshsales" logoSrc="/logos/freshsales.svg" />
    );
    const img = container.querySelector('img');
    expect(img).not.toBeNull();
    expect(img?.getAttribute('src')).toBe('/logos/freshsales.svg');
  });
});
