// Groups sources by what they cover, plus one cross-cutting "Official" group.
export const CATEGORIES = [
  { key: 'official', label: 'Official' },
  { key: 'punjab', label: 'Punjab' },
  { key: 'national', label: 'National' },
  { key: 'economy_banking', label: 'Economy & Banking' },
  { key: 'international', label: 'International' },
  { key: 'science', label: 'Science & Environment' },
  { key: 'sports', label: 'Sports' },
  { key: 'other', label: 'Other' },
] as const;
export type CategoryKey = (typeof CATEGORIES)[number]['key'];

const OFFICIAL_TYPES = new Set(['official', 'regulator', 'state_government', 'international_organization']);

/** The subject group of a source, from its coverage area. */
export function subjectCategory(domain: string | null): CategoryKey {
  if (domain === 'science_space' || domain === 'environment') return 'science';
  if (domain === 'punjab' || domain === 'national' || domain === 'economy_banking' || domain === 'international' || domain === 'sports') return domain;
  return 'other';
}

export function inCategory(source: { domain: string | null; sourceType: string }, category: CategoryKey) {
  return category === 'official' ? OFFICIAL_TYPES.has(source.sourceType) : subjectCategory(source.domain) === category;
}
