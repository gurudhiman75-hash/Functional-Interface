import { describe, expect, it } from 'vitest';

import { buildOneRoundRequest, buildPickRequest, buildWriteRequest, extractJson, permutationFor, pictureIdeaOf, readHandoff, readOneRoundReply, readPicks, shuffleMcq, UNCHECKED_NOTE } from './ai-handoff';

const headlines = [
  { id: 'h1', title: 'Cabinet approves scheme', url: 'https://a.example/1', sourceName: 'PIB', summary: 'The Union Cabinet approved X.' },
  { id: 'h2', title: 'RBI holds repo rate', url: 'https://a.example/2', sourceName: 'RBI', summary: '' },
  { id: 'h3', title: 'Cheetah count hits 66', url: 'https://a.example/3', sourceName: 'The Hindu', summary: '' },
];
const mcq = { question: 'Who approved the scheme?', options: ['Cabinet', 'Court', 'RBI', 'SEBI'], answer: 0, explanation: 'Cabinet.' };
const hi = { headline: 'कैबिनेट ने योजना को मंजूरी दी', summary: 'केंद्रीय कैबिनेट ने मंजूरी दी।', keyPoints: ['बिंदु'], mcqs: [{ ...mcq, question: 'किसने मंजूरी दी?', options: ['कैबिनेट', 'अदालत', 'आरबीआई', 'सेबी'] }] };
const reply = { stories: [{ id: 'h1', headline: 'Cabinet approves scheme', summary: 'It was approved.', keyPoints: ['Point one', 'Point two'], whyItMatters: 'Scheme question.', categories: ['national', 'bogus'], pictureIdea: 'Parliament House', mcqs: [{ ...mcq, options: ['A) Cabinet', 'B) Court', 'C) RBI', 'D) SEBI'] }], hi }] };

describe('step 1: choosing the news', () => {
  it('asks for picks only, with the reply format', () => {
    const text = buildPickRequest('2026-12-05', headlines, 15);
    expect(text).toContain('"id":"h1"');
    expect(text).toContain('picks-2026-12-05.json');
    expect(text).toContain('HEADLINES (3)');
    expect(text).toContain('no more than 3 stories on routine RBI');
    expect(buildPickRequest('2026-12-05', headlines, 15, new Set(['https://a.example/1']))).toContain('HEADLINES (2)');
  });

  it('reads picks, ranks them and drops unknown or repeated ids', () => {
    const { picks, skipped } = readPicks(JSON.stringify({ picks: [{ id: 'h2', score: 4, reason: 'routine' }, { id: 'h3', score: 9, reason: 'figure', alsoSee: ['h2', 'zzz'] }, { id: 'h3', score: 9 }, { id: 'nope', score: 8 }] }), headlines);
    expect(picks.map((pick) => pick.id)).toEqual(['h3', 'h2']);
    expect(picks[0]).toMatchObject({ title: 'Cheetah count hits 66', alsoSee: ['h2'], reason: 'figure' });
    expect(skipped).toHaveLength(2);
    expect(() => readPicks('{"picks":[]}', headlines)).toThrow(/no picks/);
  });
});

describe('step 2: writing request', () => {
  it('includes article text, the glossary and the quality rules', () => {
    const text = buildWriteRequest('2026-12-05', [{ id: 'h1', title: 'Cabinet approves scheme', sourceName: 'PIB', text: 'Full article text here.' }, { id: 'h2', title: 'RBI holds repo rate', sourceName: 'RBI', text: '' }]);
    expect(text).toContain('Full article text here.');
    expect(text).toContain('no article text available');
    expect(text).toContain('repo rate = रेपो दर (Hindi) = ਰੈਪੋ ਦਰ (Punjabi)');
    expect(text).toContain('crore and lakh instead of million');
    expect(text).toContain('should not always be 0');
    expect(text).toContain('pictureIdea');
    expect(text).not.toContain('pictureCredit');
    expect(text).toContain('STORIES (2)');
  });
});

describe('student story format in future writing downloads', () => {
  it('imports selectively emphasized facts and keeps the revision and Quick Facts separate', () => {
    const { stories } = readHandoff(JSON.stringify({ stories: [{
      id: 'h1', headline: 'Scheme announced', summary: 'The Cabinet announced it.',
      keyPoints: ['The **River Renewal Scheme** targets polluted waterways.'], background: 'Earlier work.',
      whyItMatters: '', revision: 'The Cabinet announced the River Renewal Scheme.',
      quickFacts: { name: 'Planning body', rows: [{ label: 'Headquarters', value: 'New Delhi' }] },
    }] }), headlines);
    expect(stories[0]).toMatchObject({
      keyFacts: ['The **River Renewal Scheme** targets polluted waterways.'], background: 'Earlier work.', why: '',
      revision: 'The Cabinet announced the River Renewal Scheme.',
      profile: { name: 'Planning body', rows: [{ label: 'Headquarters', value: 'New Delhi' }] },
    });
  });
});

describe('step 3: reading the stories', () => {
  it('finds JSON in files, code blocks and chat text', () => {
    const json = JSON.stringify(reply);
    expect(extractJson(json)).toEqual(reply);
    expect(extractJson(`Here you go:\n\`\`\`json\n${json}\n\`\`\`\nDone!`)).toEqual(reply);
    expect(extractJson(`Sure! ${json} Hope it helps`)).toEqual(reply);
    expect(() => extractJson('no json here')).toThrow(/readable JSON/);
  });

  it('shuffles options the same way in every language and keeps the right answer', () => {
    const order = permutationFor('h1:0');
    expect([...order].sort()).toEqual([0, 1, 2, 3]);
    expect(permutationFor('h1:0')).toEqual(order);
    const { stories } = readHandoff(JSON.stringify(reply), headlines);
    const story = stories[0]!;
    const english = story.mcqs[0]!;
    expect(english.options[english.answer]).toBe('Cabinet');
    expect([...english.options].sort()).toEqual(['Cabinet', 'Court', 'RBI', 'SEBI']);
    const hindi = story.translations.hi!.mcqs[0]!;
    expect(hindi.options[hindi.answer]).toBe('कैबिनेट');
    expect(hindi.answer).toBe(english.answer);
    expect(shuffleMcq(mcq, [0, 1, 2, 3])).toEqual(mcq);
  });

  it('spreads correct answers over positions across questions', () => {
    const positions = new Set(Array.from({ length: 24 }, (_, index) => permutationFor(`s${index}:0`).indexOf(0)));
    expect(positions.size).toBeGreaterThan(1);
  });

  it('turns the reply into desk stories with picture idea, translations and checks', () => {
    const { stories, skipped, warnings } = readHandoff(JSON.stringify(reply), headlines);
    expect(skipped).toEqual([]);
    const story = stories[0]!;
    expect(story).toMatchObject({ title: 'Cabinet approves scheme', note: 'It was approved.', keyFacts: ['Point one', 'Point two'], why: 'Scheme question.', url: 'https://a.example/1', sourceName: 'PIB', categories: ['national'], editorNote: 'Picture idea: Parliament House' });
    expect(story.translations.hi?.title).toBe('कैबिनेट ने योजना को मंजूरी दी');
    expect(warnings).toContain('Cabinet approves scheme: no Punjabi version');
  });

  it('keeps exam recall even when the answer appears in the headline or the scheme name', () => {
    const heads = [{ ...headlines[0]!, title: 'Punjab launches the Punjab Water Renewal scheme' }];
    const result = readHandoff(JSON.stringify({ stories: [{
      id: 'h1', headline: heads[0]!.title, summary: 'The state announced a water scheme.', keyPoints: ['The scheme aims to conserve water.'],
      mcqs: [{ question: 'Which state launched the Punjab Water Renewal scheme?', options: ['Punjab', 'Haryana', 'Rajasthan', 'Himachal Pradesh'], answer: 0 }],
    }] }), heads);
    const [question] = result.stories[0]!.mcqs;
    expect(question?.options[question.answer]).toBe('Punjab');
    expect(result.warnings).not.toContainEqual(expect.stringMatching(/question 1/));
  });

  it.each([
    'Punjab launched the Water Renewal scheme. Which state launched it?',
    'The Water Renewal scheme was launched by Punjab. Which state launched it?',
  ])('flags obvious answer disclosures in the question for editor review: %s', (question) => {
    const result = readHandoff(JSON.stringify({ stories: [{
      id: 'h1', headline: 'A new water scheme launches', summary: 'A new scheme was announced.', keyPoints: ['Water conservation'],
      mcqs: [{ question, options: ['Punjab', 'Haryana', 'Rajasthan', 'Himachal Pradesh'], answer: 0 }],
    }] }), [{ ...headlines[0]!, title: 'A new water scheme launches' }]);
    expect(result.warnings).toContain('A new water scheme launches: question 1 may give away its answer in the question itself');
    expect(result.stories[0]!.mcqs).toHaveLength(1);
  });

  it('skips unknown, repeated and already-added stories, and flags the wrong script and mismatched questions', () => {
    const wrong = { ...reply.stories[0]!, pa: { ...hi } };
    const result = readHandoff(JSON.stringify({ stories: [wrong, { ...wrong }, { id: 'zzz', headline: 'Invented' }, { ...wrong, id: 'h2' }] }), headlines, new Set(['https://a.example/2']));
    expect(result.stories).toHaveLength(1);
    expect(result.skipped).toHaveLength(3);
    expect(result.warnings.some((note) => /Punjabi has words in the wrong script/.test(note))).toBe(true);
    const mismatch = { stories: [{ ...reply.stories[0]!, hi: { ...hi, mcqs: [] } }] };
    expect(readHandoff(JSON.stringify(mismatch), headlines).warnings.some((note) => /Hindi has 0 questions, English has 1/.test(note))).toBe(true);
  });

  it('drops malformed questions and accepts letter answers', () => {
    const odd = { stories: [{ id: 'h1', headline: 'T', summary: 'S', keyPoints: ['a'], mcqs: [{ question: 'Q', options: ['1', '2', '3'], answer: 1 }, { question: 'Q2', options: ['1', '2', '3', '4'], answer: 'C' }] }] };
    const { stories, warnings } = readHandoff(JSON.stringify(odd), headlines);
    expect(stories[0]!.mcqs).toHaveLength(1);
    const kept = stories[0]!.mcqs[0]!;
    expect(kept.options[kept.answer]).toBe('3');
    expect(warnings.some((note) => /question was dropped/.test(note))).toBe(true);
  });

  it('rejects replies with no stories', () => {
    expect(() => readHandoff('{"stories":[]}', headlines)).toThrow(/no stories/);
  });
});

it('reads a quick facts box in every language and warns to check it', () => {
  const heads = [{ id: 'h1', title: 'RBI keeps rate', url: 'https://x.test/1', sourceName: 'RBI', summary: '' }];
  const box = { name: 'Reserve Bank of India', rows: [{ label: 'Headquarters:', value: 'Mumbai' }] };
  const reply = JSON.stringify({ stories: [{ id: 'h1', headline: 'RBI', summary: 's', keyPoints: ['a'], quickFacts: box,
    hi: { headline: 'आरबीआई', summary: 'सा', keyPoints: ['क'], quickFacts: { name: 'भारतीय रिज़र्व बैंक', rows: [{ label: 'मुख्यालय', value: 'मुंबई' }] } } }] });
  const { stories, warnings } = readHandoff(reply, heads);
  expect(stories[0]!.profile).toEqual({ name: 'Reserve Bank of India', rows: [{ label: 'Headquarters', value: 'Mumbai' }] });
  expect(stories[0]!.translations.hi!.profile!.rows[0]!.value).toBe('मुंबई');
  expect(warnings.some((warning) => warning.includes('quick facts'))).toBe(true);
  const headed = readHandoff(JSON.stringify({ stories: [{ id: 'h1', headline: 'RBI', summary: 's', keyPoints: ['a'], quickFacts: { name: 'RBI', rows: [{ label: 'Governor', value: 'A B' }, { label: 'Headquarters', value: 'Mumbai' }] } }] }), heads);
  expect(headed.warnings.some((warning) => warning.includes('CHECK the current head (Governor: A B)'))).toBe(true);
  expect(readHandoff(JSON.stringify({ stories: [{ id: 'h1', headline: 'x', summary: 's', keyPoints: ['a'], quickFacts: { name: '', rows: [] } }] }), heads).stories[0]!.profile).toBeUndefined();
});

describe('picks with a mangled id', () => {
  it('matches on the echoed headline and says why an entry was left out', () => {
    const heads = [{ id: 'aaaa-1111', title: 'RBI keeps repo rate at 5.25%', url: 'https://x.test/1', sourceName: 'RBI', summary: '' }];
    const { picks, skipped } = readPicks(JSON.stringify({ picks: [{ id: 'aaaa-11', headline: 'RBI keeps repo rate at 5.25 %', score: 8 }, { id: 'zzz', score: 5 }] }), heads);
    expect(picks.map((pick) => pick.id)).toEqual(['aaaa-1111']);
    expect(skipped[0]).toContain('zzz');
  });
});

describe('pick request without a fixed count', () => {
  const heads = [{ id: 'h1', title: 'RBI keeps rate', url: 'https://x.test/1', sourceName: 'RBI', summary: '' }];
  it('lets the AI decide when the count is 0, and names a number otherwise', () => {
    expect(buildPickRequest('2026-12-07', heads, 0)).toContain('NO fixed number');
    expect(buildPickRequest('2026-12-07', heads, 0)).not.toMatch(/Choose the \d+/);
    expect(buildPickRequest('2026-12-07', heads, 25)).toContain('Choose the 25 that');
  });
  it('sends more than 250 headlines', () => {
    const many = Array.from({ length: 330 }, (_, index) => ({ ...heads[0]!, id: `h${index}`, url: `https://x.test/${index}` }));
    expect(buildPickRequest('2026-12-07', many, 0).split('\n').filter((line) => /^\{"id":"h\d+"/.test(line)).length).toBe(330);
  });
});

describe('picture links from the AI', () => {
  const heads = [{ id: 'h1', title: 'RBI keeps rate', url: 'https://x.test/1', sourceName: 'RBI', summary: '' }];
  const read = (extra: object) => readHandoff(JSON.stringify({ stories: [{ id: 'h1', headline: 'RBI', summary: 's', keyPoints: ['a'], pictureIdea: 'RBI headquarters Mumbai', ...extra }] }), heads).stories[0]!;
  it('imports the image link without filling caption or credit, even from an older reply', () => {
    const story = read({ pictureUrl: 'https://example.test/RBI.jpg', pictureCaption: 'AI caption', pictureCredit: 'AI credit' });
    expect(story.image).toEqual({ url: 'https://example.test/RBI.jpg', caption: '', credit: '' });
    expect(story.editorNote).toBe('Picture idea: RBI headquarters Mumbai');
  });
  it('accepts any https address, since the browser check decides if it is a picture', () => {
    expect(read({ pictureUrl: 'https://cdn.example.com/images/abc?w=1200' }).image?.url).toBe('https://cdn.example.com/images/abc?w=1200');
  });
  it('ignores empty and non-https links', () => {
    expect(read({ pictureUrl: 'http://x.test/a.jpg' }).image).toBeUndefined();
    expect(read({ pictureUrl: 'see the PIB website' }).image).toBeUndefined();
    expect(read({ pictureUrl: '' }).image).toBeUndefined();
  });
});

describe('English-only writing file', () => {
  const items = [{ id: 'h1', title: 'Cabinet approves scheme', sourceName: 'PIB', text: 'Full article text here.' }];
  it('asks for all three languages by default and leaves them out on request', () => {
    const english = buildWriteRequest('2026-12-08', items, false);
    expect(english).toContain('English only');
    expect(english).not.toContain('Devanagari');
    expect(english).not.toContain('"hi":{');
    expect(buildWriteRequest('2026-12-08', items)).toContain('"hi":{');
    expect(buildWriteRequest('2026-12-08', items)).toContain('Devanagari');
  });
  it('does not warn about missing translations when the reply is English only', () => {
    const heads = [{ id: 'h1', title: 'Cabinet approves scheme', url: 'https://x.test/1', sourceName: 'PIB', summary: '' }];
    const reply = JSON.stringify({ stories: [{ id: 'h1', headline: 'Cabinet approves scheme', summary: 's', keyPoints: ['a'] }] });
    expect(readHandoff(reply, heads).warnings.filter((warning) => warning.includes('version'))).toEqual([]);
  });
});

describe('picture source rule', () => {
  it('tells Gemini not to use Wikimedia or Wikipedia', () => {
    const text = buildWriteRequest('2026-12-08', [{ id: 'h1', title: 'X', sourceName: 'PIB', text: 'T' }]);
    expect(text).toContain('Do NOT use Wikimedia');
    expect(text).toContain('wikipedia.org');
  });
});

describe('one round: choose and write in the same chat', () => {
  const pickRules = (text: string) => text.slice(text.indexOf('PREFER (highest first)'), text.indexOf('"alsoSee".') + 10);

  it('uses exactly the same picking rules as the two-round picks file', () => {
    const one = buildOneRoundRequest('2026-12-30', headlines);
    expect(pickRules(one).length).toBeGreaterThan(500);
    expect(pickRules(one)).toBe(pickRules(buildPickRequest('2026-12-30', headlines, 0)));
    expect(one).toContain('There is NO fixed number');
    expect(buildOneRoundRequest('2026-12-30', headlines, { count: 25 })).toContain('Choose the 25 that are most likely');
  });

  it('gives each headline its link, marks the editor\'s includes and leaves out skipped ones', () => {
    const text = buildOneRoundRequest('2026-12-30', headlines, { skipUrls: new Set(['https://a.example/2']), include: new Set(['h3']) });
    expect(text).toContain('"link":"https://a.example/1"');
    expect(text).toContain('HEADLINES (2)');
    expect(text).not.toContain('"id":"h2"');
    expect(text).toMatch(/"id":"h3"[^\n]*"editorInclude"/);
    expect(text).toContain('Always include headlines marked editorInclude.');
  });

  it('carries the writing rules and asks for stories in batches', () => {
    const text = buildOneRoundRequest('2026-12-30', headlines, { batch: 8 });
    expect(text).toContain('Open the link and read the article whenever you can');
    expect(text).toContain('repo rate = रेपो दर (Hindi) = ਰੈਪੋ ਦਰ (Punjabi)');
    expect(text).toContain('should not always be 0');
    expect(text).toContain('Do NOT use Wikimedia');
    expect(text).toContain('first 8 picks only');
    expect(text).toContain('"hi":{');
    const english = buildOneRoundRequest('2026-12-30', headlines, { withTranslations: false });
    expect(english).toContain('in English only');
    expect(english).not.toContain('"hi":{');
  });

  it('reads picks and stories from one reply, and stories alone from the next', () => {
    const first = readOneRoundReply(JSON.stringify({ picks: [{ id: 'h1', score: 9 }, { id: 'h3', score: 6 }], stories: reply.stories }), headlines);
    expect(first.picks?.picks.map((pick) => pick.id)).toEqual(['h1', 'h3']);
    expect(first.stories.stories).toHaveLength(1);
    expect(first.stories.stories[0]!.translations.hi?.title).toBe(hi.headline);

    const next = readOneRoundReply('Here you go\n```json\n' + JSON.stringify({ stories: [{ id: 'h3', headline: 'Cheetahs', summary: 'Count rose.', keyPoints: ['66'] }] }) + '\n```\nMORE STORIES: type next', headlines);
    expect(next.picks).toBeNull();
    expect(next.stories.stories[0]!.url).toBe('https://a.example/3');

    const picksOnly = readOneRoundReply(JSON.stringify({ picks: [{ id: 'h2', score: 5 }] }), headlines);
    expect(picksOnly.stories.stories).toEqual([]);
    expect(() => readOneRoundReply('{"picks":[],"stories":[]}', headlines)).toThrow(/no picks or stories/);
  });

  it('leaves out stories already on the desk', () => {
    const { picks, stories } = readOneRoundReply(JSON.stringify({ picks: [{ id: 'h1', score: 9 }], stories: reply.stories }), headlines, new Set(['https://a.example/1']));
    expect(picks?.picks).toEqual([]);
    expect(stories.stories).toEqual([]);
    expect(stories.skipped[0]).toMatch(/already on the desk/);
  });

  it('asks Gemini to say whether it read each article, and flags the stories it did not', () => {
    const text = buildOneRoundRequest('2026-12-30', headlines);
    expect(text).toContain('"articleRead": true only if you opened the link');
    expect(text).toContain('"articleRead":<true or false>');
    expect(buildWriteRequest('2026-12-30', [{ id: 'h1', title: 'x', sourceName: 'PIB', text: 'y' }])).not.toContain('articleRead');

    const { stories } = readOneRoundReply(JSON.stringify({ stories: [
      { id: 'h1', articleRead: false, headline: 'Scheme', summary: 'Approved.', keyPoints: ['A'], pictureIdea: 'Parliament House' },
      { id: 'h2', articleRead: true, headline: 'Repo', summary: 'Held.', keyPoints: ['B'] },
      { id: 'h3', articleRead: 'false', headline: 'Cheetahs', summary: 'Rose.', keyPoints: ['C'] },
    ] }), headlines);
    expect(stories.stories[0]!.editorNote).toBe(`Picture idea: Parliament House\n${UNCHECKED_NOTE}`);
    expect(pictureIdeaOf(stories.stories[0]!.editorNote)).toBe('Parliament House');
    expect(stories.stories[1]!.editorNote).toBe('');
    expect(stories.stories[2]!.editorNote).toBe(UNCHECKED_NOTE);
    expect(pictureIdeaOf(stories.stories[2]!.editorNote)).toBe('');
    expect(stories.warnings.filter((note) => /could not open the article/.test(note))).toHaveLength(2);
    expect(pictureIdeaOf('Use the dam photo')).toBe('Use the dam photo');
  });
});
