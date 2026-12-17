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

  it('prints a day\'s questions after all of that day\'s stories, then the answers', () => {
    const second: ExportStory = { ...story, title: 'Second', url: '' };
    const next: ExportStory = { ...story, title: 'Next day', date: '2026-11-30' };
    const blocks = buildBlocks([story, second, next], options);
    const text = blocks.map((block) => `${block.kind}:${block.text}`);
    const headings = blocks.map((block, index) => (block.kind === 'heading' ? index : -1)).filter((index) => index >= 0);
    const groups = blocks.map((block, index) => (block.kind === 'group' ? index : -1)).filter((index) => index >= 0);
    // Day 1 has two stories, so its questions come after the second heading and before the next day.
    expect(groups).toHaveLength(2);
    expect(groups[0]).toBeGreaterThan(headings[1]!);
    expect(groups[0]).toBeLessThan(headings[2]!);
    expect(text.filter((line) => line === 'label:Question 1' || line === 'label:Question 2' || line === 'label:Question 3')).toHaveLength(3);
    expect(blocks.at(-1)?.text).toBe('3. (D) x');
  });

  it('skips stories without the chosen translation', () => {
    expect(buildBlocks([story], { ...options, language: 'hi' }).some((block) => block.kind === 'heading')).toBe(false);
  });

  it('prints a regular bullet without the web emphasis markers', () => {
    const emphasized = { ...story, keyFacts: ['The **River Renewal Scheme** was announced.'] };
    const blocks = buildBlocks([emphasized], options);
    const expected = 'The River Renewal Scheme was announced.';
    expect(blocks.find((block) => block.kind === 'bullet')?.text).toBe(expected);
    expect(briefHtml(blocks, options)).toContain(expected);
    expect(new TextDecoder().decode(briefDocx(blocks, options))).toContain(expected);
  });

  it('escapes text and writes a zip container', () => {
    const blocks = buildBlocks([story], options);
    expect(briefHtml(blocks, options)).toContain('Brief &lt;1&gt;');
    expect(Array.from(briefDocx(blocks, options).slice(0, 4))).toEqual([80, 75, 3, 4]);
  });
});
