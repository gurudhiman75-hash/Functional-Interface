import { describe, expect, it } from 'vitest';

import { buildTranslationPrompt, withoutEnglishBrackets } from './local-translate';
import { emptyText } from './quick-desk-api';
import { decodeEntities, stripEnglishBrackets } from './text-clean';

describe('text clean-up', () => {
  it('decodes named and numeric HTML codes and leaves unknown ones', () => {
    expect(decodeEntities('this year&rsquo;s &ldquo;Study&rdquo; &amp; &#8211; &#x2019; &unknown;')).toBe('this year’s “Study” & – ’ &unknown;');
  });
  it('removes English brackets a translation added', () => {
    expect(stripEnglishBrackets('लोकपाल योजना (Ombudsman Scheme) की रिपोर्ट', 'Ombudsman Scheme report')).toBe('लोकपाल योजना की रिपोर्ट');
  });
  it('keeps brackets the English also has', () => {
    expect(stripEnglishBrackets('बैंक (RBI-IOS) रिपोर्ट', 'The bank (RBI-IOS) report')).toBe('बैंक (RBI-IOS) रिपोर्ट');
  });
  it('cleans every field of a translation and keeps answers', () => {
    const english = { ...emptyText(), title: 'T', note: 'N', keyFacts: ['F'], mcqs: [{ question: 'Q', options: ['a', 'b', 'c', 'd'], answer: 2, explanation: 'E' }] };
    const result = withoutEnglishBrackets({ ...english, title: 'शीर्षक (Title)', note: 'नोट (Note)', keyFacts: ['तथ्य (Fact)'], mcqs: [{ question: 'प्र (Q)', options: ['क (a)', 'ख', 'ग', 'घ'], answer: 2, explanation: 'व्या (E)' }] }, english);
    expect(result).toMatchObject({ title: 'शीर्षक', note: 'नोट', keyFacts: ['तथ्य'] });
    expect(result.mcqs[0]).toMatchObject({ question: 'प्र', options: ['क', 'ख', 'ग', 'घ'], answer: 2, explanation: 'व्या' });
  });
  it('tells the model not to add English in brackets', () => {
    expect(buildTranslationPrompt(emptyText(), 'hi')).toMatch(/Do not put English words in brackets/);
  });
});

describe('wrong script check', () => {
  it('finds Devanagari words in Punjabi and Gurmukhi words in Hindi, but not the shared danda', async () => {
    const { wrongScriptWords } = await import('./local-translate');
    const base = emptyText();
    expect(wrongScriptWords({ ...base, title: 'ਮਿਆਦ अवधि ਲਈ।' }, 'pa')).toEqual(['अवधि']);
    expect(wrongScriptWords({ ...base, title: 'अवधि ਮਿਆਦ है।' }, 'hi')).toEqual(['ਮਿਆਦ']);
    expect(wrongScriptWords({ ...base, title: 'ਮਿਆਦ ਲਈ।' }, 'pa')).toEqual([]);
  });
});
