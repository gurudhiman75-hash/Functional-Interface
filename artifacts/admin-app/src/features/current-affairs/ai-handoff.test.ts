import { describe, expect, it } from 'vitest';

import { buildHandoff, extractJson, readHandoff } from './ai-handoff';

const headlines = [
  { id: 'h1', title: 'Cabinet approves scheme', url: 'https://a.example/1', sourceName: 'PIB', summary: 'The Union Cabinet approved X.' },
  { id: 'h2', title: 'RBI holds repo rate', url: 'https://a.example/2', sourceName: 'RBI', summary: '' },
];
const mcq = { question: 'Who approved?', options: ['A) Cabinet', 'B) Court', 'C) RBI', 'D) SEBI'], answer: 0, explanation: 'Cabinet.' };
const hi = { headline: 'कैबिनेट ने योजना को मंजूरी दी', summary: 'केंद्रीय कैबिनेट ने मंजूरी दी।', keyPoints: ['बिंदु'], mcqs: [{ ...mcq, question: 'किसने मंजूरी दी?', options: ['कैबिनेट', 'अदालत', 'आरबीआई', 'सेबी'] }] };
const reply = { stories: [{ id: 'h1', headline: 'Cabinet approves scheme', summary: 'It was approved.', keyPoints: ['Point one', 'Point two'], whyItMatters: 'Scheme question.', categories: ['national', 'bogus'], mcqs: [mcq], hi }] };

describe('ai handoff', () => {
  it('lists headlines and the reply format for the outside AI', () => {
    const text = buildHandoff('2026-12-05', headlines, 15);
    expect(text).toContain('"id":"h1"');
    expect(text).toContain('stories-2026-12-05.json');
    expect(text).toContain('HEADLINES (2)');
    expect(buildHandoff('2026-12-05', headlines, 15, new Set(['https://a.example/1']))).toContain('HEADLINES (1)');
  });

  it('finds JSON in files, code blocks and chat text', () => {
    const json = JSON.stringify(reply);
    expect(extractJson(json)).toEqual(reply);
    expect(extractJson(`Here you go:\n\`\`\`json\n${json}\n\`\`\`\nDone!`)).toEqual(reply);
    expect(extractJson(`Sure! ${json} Hope it helps`)).toEqual(reply);
    expect(() => extractJson('no json here')).toThrow(/readable JSON/);
  });

  it('turns the reply into desk stories with translations and checks', () => {
    const { stories, skipped, warnings } = readHandoff(JSON.stringify(reply), headlines);
    expect(skipped).toEqual([]);
    expect(stories).toHaveLength(1);
    const story = stories[0]!;
    expect(story).toMatchObject({ title: 'Cabinet approves scheme', note: 'It was approved.', keyFacts: ['Point one', 'Point two'], why: 'Scheme question.', url: 'https://a.example/1', sourceName: 'PIB', categories: ['national'] });
    expect(story.mcqs[0]).toEqual({ question: 'Who approved?', options: ['Cabinet', 'Court', 'RBI', 'SEBI'], answer: 0, explanation: 'Cabinet.' });
    expect(story.translations.hi?.title).toBe('कैबिनेट ने योजना को मंजूरी दी');
    expect(warnings).toContain('Cabinet approves scheme: no Punjabi version');
  });

  it('skips unknown, repeated and already-added stories, and flags the wrong script', () => {
    const wrong = { ...reply.stories[0]!, pa: { ...hi } };
    const result = readHandoff(JSON.stringify({ stories: [wrong, { ...wrong }, { id: 'zzz', headline: 'Invented' }, { ...wrong, id: 'h2' }] }), headlines, new Set(['https://a.example/2']));
    expect(result.stories).toHaveLength(1);
    expect(result.skipped).toHaveLength(3);
    expect(result.warnings.some((note) => /Punjabi has words in the wrong script/.test(note))).toBe(true);
  });

  it('drops malformed questions and accepts letter answers', () => {
    const odd = { stories: [{ id: 'h1', headline: 'T', summary: 'S', keyPoints: ['a'], mcqs: [{ question: 'Q', options: ['1', '2', '3'], answer: 1 }, { question: 'Q2', options: ['1', '2', '3', '4'], answer: 'C' }] }] };
    const { stories, warnings } = readHandoff(JSON.stringify(odd), headlines);
    expect(stories[0]!.mcqs).toHaveLength(1);
    expect(stories[0]!.mcqs[0]!.answer).toBe(2);
    expect(warnings.some((note) => /question was dropped/.test(note))).toBe(true);
  });

  it('rejects replies with no stories', () => {
    expect(() => readHandoff('{"stories":[]}', headlines)).toThrow(/no stories/);
  });
});
