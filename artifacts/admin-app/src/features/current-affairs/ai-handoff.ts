// Hand the day's headlines to any outside AI (such as the Gemini app), then read its finished stories back.
import { emptyStory, TRANSLATIONS, type Mcq, type Story, type StoryText, type Translation } from './quick-desk-api';
import { englishOf, wrongScriptWords, withoutEnglishBrackets } from './local-translate';
import { TAGS } from './quick-desk-tags';

export type HandoffHeadline = { id: string; title: string; url: string; sourceName: string; summary: string };

const MAX_HEADLINES = 250;
const LANGUAGE_NAME: Record<Translation, string> = { hi: 'Hindi (Devanagari script only)', pa: 'Punjabi (Gurmukhi script only)' };

export function buildHandoff(date: string, headlines: HandoffHeadline[], count: number, skipUrls: ReadonlySet<string> = new Set()) {
  const open = headlines.filter((item) => !skipUrls.has(item.url)).slice(0, MAX_HEADLINES);
  const keys = TAGS.map((tag) => tag.key).join(', ');
  const lines = open.map((item) => JSON.stringify({ id: item.id, headline: item.title, source: item.sourceName, summary: item.summary }));
  return `TASK: Build the Current Affairs briefing for ${date} for Indian government exam preparation (SSC, Banking, Punjab state exams).

Below is a list of news headlines, one JSON object per line. Do this:
1. Choose the ${count} headlines most likely to be asked in these exams: government decisions, schemes, laws and court rulings, RBI and economy figures, appointments, awards, summits and treaties, science and space, important sports results, reports and rankings, Punjab state policy. Skip crime stories about individuals, gossip and routine local news.
2. For each chosen headline write a finished story in English, Hindi and Punjabi.
3. Use ONLY facts found in the headline and summary given. Do not invent names, dates or figures. If a detail is not given, leave that field empty or write less.
4. Hindi must use only Devanagari script and Punjabi only Gurmukhi script. No English words in brackets. Keep numbers, names and dates the same as English.

STORY FORMAT (all fields are plain text, no markdown):
- "headline": short, clear headline
- "summary": 2-3 sentences explaining the event
- "keyPoints": 3-5 short bullet points with the examinable facts
- "background": one or two sentences, or "" if there is nothing to add
- "whyItMatters": one sentence on exam relevance, or ""
- "revision": one short revision line, or ""
- "categories": up to 3 keys from: ${keys}
- "mcqs": 1-2 practice questions. Each has "question", "options" (exactly 4), "answer" (0 for the first option, 1 for the second, 2, or 3) and "explanation"
- "hi" and "pa": the same fields (headline, summary, keyPoints, background, whyItMatters, revision, mcqs) written in that language

REPLY FORMAT: reply with one JSON object only, in a code block, and if you can also offer it as a downloadable file named stories-${date}.json. Use exactly this shape:
{"stories":[{"id":"<id from the list>","headline":"","summary":"","keyPoints":[""],"background":"","whyItMatters":"","revision":"","categories":[""],"mcqs":[{"question":"","options":["","","",""],"answer":0,"explanation":""}],"hi":{"headline":"","summary":"","keyPoints":[""],"background":"","whyItMatters":"","revision":"","mcqs":[]},"pa":{"headline":"","summary":"","keyPoints":[""],"background":"","whyItMatters":"","revision":"","mcqs":[]}}]}

HEADLINES (${open.length}):
${lines.join('\n')}
`;
}

const asText = (value: unknown) => (typeof value === 'string' ? value : typeof value === 'number' ? String(value) : '').replace(/\s+/g, ' ').trim();
const asList = (value: unknown) => (Array.isArray(value) ? value.map(asText).filter(Boolean) : typeof value === 'string' && value.trim() ? [asText(value)] : []);
const record = (value: unknown): Record<string, unknown> => (value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {});
const first = (item: Record<string, unknown>, ...keys: string[]) => keys.map((key) => item[key]).find((value) => value !== undefined && value !== null);

function parseMcqs(value: unknown, notes: string[]): Mcq[] {
  if (!Array.isArray(value)) return [];
  const result: Mcq[] = [];
  for (const raw of value) {
    const item = record(raw);
    const options = asList(item.options).map((option) => option.replace(/^\(?[A-Da-d][).:]\s+/, ''));
    const answerRaw = item.answer;
    const letter = typeof answerRaw === 'string' ? 'ABCD'.indexOf(answerRaw.trim().charAt(0).toUpperCase()) : -1;
    const answer = typeof answerRaw === 'number' ? answerRaw : letter >= 0 && /^[A-Da-d]\b/.test(String(answerRaw).trim()) ? letter : Number.NaN;
    const question = asText(item.question);
    if (!question || options.length !== 4 || !Number.isInteger(answer) || answer < 0 || answer > 3) { notes.push('a practice question was dropped (it needs a question, 4 options and an answer)'); continue; }
    result.push({ question, options, answer, explanation: asText(item.explanation) });
  }
  return result;
}

function parseText(value: unknown, notes: string[]): StoryText {
  const item = record(value);
  return {
    title: asText(first(item, 'headline', 'title')),
    note: asText(first(item, 'summary', 'note', 'whyInNews')),
    keyFacts: asList(first(item, 'keyPoints', 'keyFacts', 'points')),
    background: asText(item.background),
    why: asText(first(item, 'whyItMatters', 'why', 'examRelevance')),
    revision: asText(first(item, 'revision', 'revisionNote')),
    mcqs: parseMcqs(item.mcqs, notes),
  };
}

/** Finds the JSON in a reply, whether it is a file, a code block or chat text around it. */
export function extractJson(text: string): unknown {
  const body = text.replace(/^﻿/, '').trim();
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(body);
  const candidates = [body, fenced?.[1] ?? '', body.slice(body.indexOf('{'), body.lastIndexOf('}') + 1), body.slice(body.indexOf('['), body.lastIndexOf(']') + 1)];
  for (const candidate of candidates) {
    if (!candidate.trim()) continue;
    try { return JSON.parse(candidate); } catch { /* try the next shape */ }
  }
  throw new Error('No readable JSON found. Ask the AI to reply with the JSON only, then upload that.');
}

export type HandoffResult = { stories: Story[]; skipped: string[]; warnings: string[] };

export function readHandoff(text: string, headlines: HandoffHeadline[], existingUrls: ReadonlySet<string> = new Set()): HandoffResult {
  const data = extractJson(text);
  const list = Array.isArray(data) ? data : record(data).stories;
  if (!Array.isArray(list) || list.length === 0) throw new Error('The reply has no stories. It should look like {"stories":[…]}.');
  const byId = new Map(headlines.map((item) => [item.id, item]));
  const stories: Story[] = [];
  const skipped: string[] = [];
  const warnings: string[] = [];
  const seen = new Set<string>();
  const keys = new Set(TAGS.map((tag) => tag.key));

  list.forEach((raw, index) => {
    const item = record(raw);
    const label = `Story ${index + 1}`;
    const id = asText(item.id);
    const source = byId.get(id);
    const english = parseText(item, []);
    const title = english.title || source?.title || '';
    if (!source) { skipped.push(`${label} ("${title.slice(0, 50)}"): its id does not match a headline, so it was left out`); return; }
    if (seen.has(id) || existingUrls.has(source.url)) { skipped.push(`${label} ("${title.slice(0, 50)}"): already on the desk`); return; }
    seen.add(id);
    const notes: string[] = [];
    const text = parseText(item, notes);
    if (!text.title) text.title = source.title;
    if (!text.note) notes.push('no summary');
    if (text.keyFacts.length === 0) notes.push('no bullet points');
    const translations: Story['translations'] = {};
    for (const language of TRANSLATIONS) {
      const piece = record(item[language]);
      if (Object.keys(piece).length === 0) { notes.push(`no ${language === 'hi' ? 'Hindi' : 'Punjabi'} version`); continue; }
      const translated = withoutEnglishBrackets(parseText(piece, notes), englishOf({ ...emptyStory(), ...text }));
      const wrong = wrongScriptWords(translated, language);
      if (wrong.length) notes.push(`${LANGUAGE_NAME[language].split(' ')[0]} has words in the wrong script (${wrong.slice(0, 3).join(', ')})`);
      if (translated.mcqs.length !== text.mcqs.length) notes.push(`${LANGUAGE_NAME[language].split(' ')[0]} has ${translated.mcqs.length} questions, English has ${text.mcqs.length}`);
      translations[language] = translated;
    }
    const categories = asList(item.categories).filter((key) => keys.has(key)).slice(0, 4);
    stories.push(emptyStory({ ...text, url: source.url, sourceName: source.sourceName, categories, translations }));
    for (const note of [...new Set(notes)]) warnings.push(`${text.title.slice(0, 60)}: ${note}`);
  });
  return { stories, skipped, warnings };
}
