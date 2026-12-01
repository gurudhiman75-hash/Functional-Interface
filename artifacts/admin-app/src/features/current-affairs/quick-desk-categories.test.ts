import { describe, expect, it } from 'vitest';

import { inCategory, subjectCategory } from './quick-desk-categories';

describe('source categories', () => {
  it('maps coverage areas to groups', () => {
    expect(subjectCategory('environment')).toBe('science');
    expect(subjectCategory('punjab')).toBe('punjab');
    expect(subjectCategory(null)).toBe('other');
  });
  it('keeps an official source in its subject group too', () => {
    const rbi = { domain: 'economy_banking', sourceType: 'regulator' };
    expect(inCategory(rbi, 'official')).toBe(true);
    expect(inCategory(rbi, 'economy_banking')).toBe(true);
    expect(inCategory({ domain: 'national', sourceType: 'newspaper' }, 'official')).toBe(false);
  });
});
