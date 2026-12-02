import { describe, expect, it } from 'vitest';

import { afterEach, vi } from 'vitest';

import { isComplete, missingFigures, parseTranslation, translateByPiece, westernDigits } from './local-translate';

const english = { title: 'T', note: 'N 5', why: '', keyFacts: ['A 5', 'B'], background: '', revision: '', mcqs: [{ question: 'Q', options: ['a', 'b', 'c', 'd'], answer: 2, explanation: 'e' }] };
const reply = (extra = {}) => JSON.stringify({ title: 'ट', note: 'न 5', why: 'x', background: 'y', revision: '', keyFacts: ['क 5', 'ख'],
  mcqs: [{ question: 'प्र', options: ['1', '2', '3', '4'], explanation: 'व्या' }], ...extra });

describe('local translation', () => {
  it('keeps the English answer and ignores fields the English leaves empty', () => {
    const result = parseTranslation(reply(), english);
    expect(result.mcqs[0]!.answer).toBe(2);
    expect(result.why).toBe('');
    expect(result.background).toBe('');
    expect(isComplete(english, result)).toBe(true);
  });
  it('rejects a translation that changes how many facts there are', () => {
    expect(() => parseTranslation(reply({ keyFacts: ['क'] }), english)).toThrow(/did not match/);
    expect(() => parseTranslation('nope', english)).toThrow(/unreadable/);
  });
  it('flags lost figures', () => {
    expect(missingFigures(english, parseTranslation(reply({ note: 'न' }), english))).toEqual([]);
    expect(missingFigures(english, parseTranslation(reply({ note: 'न', keyFacts: ['क', 'ख'] }), english))).toEqual(['5']);
  });

  it('converts native digits to Western digits', () => {
    expect(westernDigits('੨੦੨੬ ਅਤੇ ५ ਹਜ਼ਾਰ 7')).toBe('2026 ਅਤੇ 5 ਹਜ਼ਾਰ 7');
  });
  it('translates piece by piece and keeps the English answer', async () => {
    const fetchMock = vi.fn().mockImplementation(async (_url: string, init: RequestInit) => {
      const body = JSON.parse(String(init.body)) as { messages: { content: string }[] };
      return new Response(JSON.stringify({ message: { content: `pa:${body.messages[1]!.content}` } }));
    });
    vi.stubGlobal('fetch', fetchMock);
    const result = await translateByPiece('sarvam', english, 'pa');
    expect(result.title).toBe('pa:T');
    expect(result.why).toBe('');
    expect(result.keyFacts).toEqual(['pa:A 5', 'pa:B']);
    expect(result.mcqs[0]!.answer).toBe(2);
    // title, note, 2 facts, question, 4 options and explanation (10); empty fields are skipped
    expect(fetchMock).toHaveBeenCalledTimes(10);
    vi.unstubAllGlobals();
  });
});
