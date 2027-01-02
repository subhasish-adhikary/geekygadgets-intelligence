import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ProductLogo } from '../product-logo';
import { VENDOR_LOGO_BY_SLUG } from '@/lib/catalogue/vendor-logos';
import { getPublishedProducts } from '@/lib/data/catalogue';

describe('ProductLogo & Local Vendor Logo Manifest', () => {
  it('provides an existing local logo file under public/logos/ for every one of the 19 published products', () => {
    const published = getPublishedProducts();
    expect(published.length).toBe(19);

    for (const product of published) {
      const entry = VENDOR_LOGO_BY_SLUG[product.slug];
      expect(entry, `Missing logo entry for ${product.slug}`).toBeDefined();
      expect(entry!.src.startsWith('/logos/')).toBe(true);
      expect(entry!.src).not.toMatch(/^https?:\/\//i);

      const diskPath = path.join(process.cwd(), 'public', entry!.src.replace(/^\//, ''));
      expect(fs.existsSync(diskPath), `Logo file missing on disk: ${diskPath}`).toBe(true);
      expect(fs.statSync(diskPath).size).toBeGreaterThan(200);
    }
  });

  it('renders an img with object-contain and proper accessible alt text when non-decorative', () => {
    const { container } = render(
      <ProductLogo slug="freshsales" name="Freshsales" size="md" decorative={false} />
    );
    const img = container.querySelector('img');
    expect(img).not.toBeNull();
    expect(img?.getAttribute('src')).toBe('/logos/freshsales.svg');
    expect(img?.getAttribute('alt')).toBe('Freshsales logo');
    expect(img?.className).toContain('object-contain');
  });

  it('never substitutes initials or generic icons when a product logo is unavailable or external', () => {
    const { container: unknownContainer } = render(
      <ProductLogo slug="unknown-custom-tool" name="Custom Tool" />
    );
    expect(unknownContainer.innerHTML).toBe('');

    const { container: externalContainer } = render(
      <ProductLogo name="Example" logoSrc="https://example.com/logo.png" />
    );
    expect(externalContainer.innerHTML).toBe('');
  });
});
