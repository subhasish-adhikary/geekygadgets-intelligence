import { describe, it, expect } from 'vitest';
import nextConfig from '../../../next.config';

describe('HTTP-level SEO noindex headers (next.config.ts)', () => {
  it('configures X-Robots-Tag: noindex, nofollow, nocache across all routes', async () => {
    expect(typeof nextConfig.headers).toBe('function');
    const rules = await nextConfig.headers!();
    const rootRule = rules.find((r) => r.source === '/:path*');
    expect(rootRule).toBeDefined();

    const robotsHeader = rootRule?.headers.find(
      (h) => h.key.toLowerCase() === 'x-robots-tag'
    );
    expect(robotsHeader?.value).toBe('noindex, nofollow, nocache');
  });
});
