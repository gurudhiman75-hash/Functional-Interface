import { describe, expect, it } from 'vitest';

import { emptyStory } from './quick-desk-api';
import { briefDocx, briefHtml, buildBlocks, type BriefOptions, type ExportStory } from './quick-desk-export';

const options: BriefOptions = { title: 'Brief <1>', subtitle: 'November', accent: 'bad', language: 'en', layout: 'practice' };
const story: ExportStory = {
  ...emptyStory({ title: 'A & B', why: 'because', mcqs: [{ question: 'Q?', options: ['1', '2', '3', '4'], answer: 3, explanation: 'x' }] }),
  date: '2026-11-29',
};

describe('quick desk export', () => {
  it('puts answers after the questions and honours the layout', () => {
    const blocks = buildBlocks([story], options);
    expect(blocks.at(-1)?.text).toBe('1. (D) x');
    expect(buildBlocks([story], { ...options, layout: 'compact' }).some((block) => block.text === 'because')).toBe(false);
  });

  it('skips stories without the chosen translation', () => {
    expect(buildBlocks([story], { ...options, language: 'hi' }).some((block) => block.kind === 'heading')).toBe(false);
  });

  it('escapes text and writes a zip container', () => {
    const blocks = buildBlocks([story], options);
    expect(briefHtml(blocks, options)).toContain('Brief &lt;1&gt;');
    expect(Array.from(briefDocx(blocks, options).slice(0, 4))).toEqual([80, 75, 3, 4]);
  });
});
