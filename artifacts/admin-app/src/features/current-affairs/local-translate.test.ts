import { describe, expect, it } from 'vitest';

import { isComplete, missingFigures, parseTranslation } from './local-translate';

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
});
