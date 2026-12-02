import { describe, expect, it } from 'vitest';

import { buildBlocks, type BriefOptions, type ExportStory } from './quick-desk-export';
import { emptyStory } from './quick-desk-api';
import { TAGS, suggestTags, tagLabel } from './quick-desk-tags';

const options: BriefOptions = { title: 'T', subtitle: '', accent: '#000000', language: 'en', layout: 'compact', groupByTag: true };
const story = (title: string, categories: string[]): ExportStory => ({ ...emptyStory({ title, categories }), date: '2026-12-01' });

describe('story tags', () => {
  it('suggests tags from wording', () => {
    expect(suggestTags('RBI keeps repo rate unchanged at 5.5 per cent')[0]).toBe('economy_banking');
    expect(suggestTags('Veteran actor passes away at 80')).toContain('obituaries');
    expect(suggestTags('Hello there')).toEqual([]);
  });
  it('has unique keys and labels in every language', () => {
    expect(new Set(TAGS.map((entry) => entry.key)).size).toBe(TAGS.length);
    expect(TAGS.every((entry) => entry.label.en && entry.label.hi && entry.label.pa)).toBe(true);
    expect(tagLabel('sports', 'hi')).toBe('खेल');
  });
  it('groups a brief by tag in the fixed order, untagged last', () => {
    const blocks = buildBlocks([story('Plain', []), story('Match', ['sports']), story('Rates', ['economy_banking']), story('Tournament', ['sports'])], options);
    const outline = blocks.filter((block) => block.kind === 'group' || block.kind === 'heading').map((block) => block.text);
    expect(outline).toEqual(['Economy & Banking', '1. Rates', 'Sports', '2. Match', '3. Tournament', 'Other', '4. Plain']);
    expect(buildBlocks([story('A', ['sports'])], { ...options, groupByTag: false }).some((block) => block.kind === 'group')).toBe(false);
  });
});
