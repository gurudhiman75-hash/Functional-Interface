import { describe, expect, it } from 'vitest';
import type { QuickDesk } from './quick-desk-api';
import { notPicked, staleFetch } from './quick-desk-warnings';

const headline = (id: string, mustInclude: string | null, duplicates: string[] = []) => ({
  id, title: id, url: `u/${id}`, mustInclude, duplicates: duplicates.map((d) => ({ id: d, url: `u/${d}`, mustInclude: null })),
}) as unknown as QuickDesk['headlines'][number];
const list = [headline('nipah', 'disease outbreak'), headline('mine', 'major disaster', ['mine2']), headline('other', null)];
const now = Date.parse('2026-12-23T12:00:00Z');

describe('quick desk warnings', () => {
  it('lists must-include headlines that are not in the post, counting duplicates as picked', () => {
    expect(notPicked(list, new Set(['u/mine2'])).map((item) => item.id)).toEqual(['nipah']);
  });
  it('warns only after half a day without a fetch', () => {
    expect(staleFetch('2026-12-23T01:00:00Z', now)).toBeNull();
    expect(staleFetch('2026-12-22T23:00:00Z', now)).toContain('13 hours');
    expect(staleFetch('2026-12-20T12:00:00Z', now)).toContain('3 days');
    expect(staleFetch(undefined, now)).toBeNull();
  });
});
