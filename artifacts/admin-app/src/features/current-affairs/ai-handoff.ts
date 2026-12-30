// Hand the day's headlines to any outside AI (such as the Gemini app), then read its finished stories back.
import { emptyStory, TRANSLATIONS, type Mcq, type Profile, type Story, type StoryText, type Translation } from './quick-desk-api';
import { englishOf, wrongScriptWords, withoutEnglishBrackets } from './local-translate';
import { TAGS } from './quick-desk-tags';
import { glossaryLines } from './translation-glossary';

export type HandoffHeadline = { id: string; title: string; url: string; sourceName: string; summary: string; bankingReview?: string | null; priorityReview?: string | null; mustInclude?: string | null; relatedUrls?: string[] };

const HEAD_LABEL = /governor|chairman|chairperson|president|prime minister|chief|director|\bhead\b|minister|secretary|ceo|managing|commissioner|speaker|leader|general/i;
// PIB's full list alone can add a couple of hundred headlines a day.
const MAX_HEADLINES = 800;
/** Stories per writing file: three languages each make a long reply, so big days are split. */
/** Stories per writing file. A reply with Hindi and Punjabi is far longer, so fewer fit; task mode may manage more. */
export const BATCH_OPTIONS = [4, 8, 12, 15] as const;
export const DEFAULT_BATCH = 12;
const LANGUAGE_NAME: Record<Translation, string> = { hi: 'Hindi (Devanagari script only)', pa: 'Punjabi (Gurmukhi script only)' };

const crore = 'Write Indian figures the Indian way in Hindi and Punjabi: crore and lakh instead of million (75.6 crore, not 756 million), and keep rupee signs and digits as in English.';

const priorityOf = (item: HandoffHeadline) => item.priorityReview || item.bankingReview;

/** The headlines still open for the day, must-include and priority leads first, one JSON object per line. */
function headlineLines(headlines: HandoffHeadline[], skipUrls: ReadonlySet<string>, extra: (item: HandoffHeadline) => Record<string, unknown> = () => ({})) {
  const available = headlines.filter((item) => !skipUrls.has(item.url) && !item.relatedUrls?.some((url) => skipUrls.has(url)));
  const rank = (item: HandoffHeadline) => (item.mustInclude ? 0 : priorityOf(item) ? 1 : 2);
  const open = [...available].sort((a, b) => rank(a) - rank(b)).slice(0, MAX_HEADLINES);
  return open.map((item) => JSON.stringify({ id: item.id, headline: item.title, source: item.sourceName, summary: item.summary, ...extra(item), ...(item.bankingReview ? { bankingReview: item.bankingReview } : {}), ...(item.priorityReview ? { priorityReview: item.priorityReview } : {}), ...(item.mustInclude ? { mustInclude: item.mustInclude } : {}) }));
}

const countRule = (count: number) => (count > 0 ? `Choose the ${count} that are most likely to be asked in exams.` : 'Choose every headline that deserves a place in an exam-prep daily brief. There is NO fixed number: a quiet day may have 20, a busy day 50 or more. Include anything likely to be asked; skip routine, repeated and weak items, and never pad the list.');

/** What to choose. Both the two-round and the one-round requests use exactly these rules. */
const PICK_GUIDANCE = `PREFER (highest first): Parliament, Constitution, laws, bills and court rulings; Union Cabinet and government schemes; RBI rate decisions and economy figures (GDP, inflation, rates, budget numbers); international summits, treaties and visits; appointments; awards and rankings; reports and indices with figures; science, space and defence; national-level sports results and squads; Punjab state policy and Punjab-related news.
MUST INCLUDE: disease outbreaks, major disasters with mass casualties, India's role in global groups, inter-state water disputes, Supreme Court rulings and national sports titles. Include one story for each such event among headlines marked mustInclude, unless it has nothing examinable.
AVOID: crime or accidents involving individuals (a mass-casualty disaster is not one), gossip, local civic news, party-political rows and quotes, routine notices (bank-specific directions, auction results, weekly statistics) unless they carry an examinable change.
BALANCE: Use no more than 3 stories on routine RBI or regulator notices, and normally no more than 4 from one source. Prioritise exam-relevant development-bank loans, rural finance, schemes and regulator decisions flagged as bankingReview. Review priorityReview items for state schemes, national decisions, official reports, appointments, honours, science and major sports. No category quotas. The routine-notice cap does not apply to substantive banking developments. Cover different subjects; do not skip a major item merely because the same provider published other stories.
If several headlines are about the same event, choose the one with the most information and mention the others' ids in "alsoSee".`;

export function buildPickRequest(date: string, headlines: HandoffHeadline[], count: number, skipUrls: ReadonlySet<string> = new Set()) {
  const lines = headlineLines(headlines, skipUrls);
  return `TASK: Pick the most exam-relevant news for ${date} for Indian government exam preparation (SSC, Banking, Punjab state exams).

Below are news headlines, one JSON object per line. ${countRule(count)} Do NOT write stories yet; only choose.

${PICK_GUIDANCE}

REPLY FORMAT: one JSON object only, in a code block, and if you can also offer it as a downloadable file named picks-${date}.json:
{"picks":[{"id":"<id from the list, copied exactly>","headline":"<the headline, copied exactly>","score":<1-10, how likely to be asked>,"reason":"<at most 12 words>","alsoSee":["<id>"]}]}

HEADLINES (${lines.length}):
${lines.join('\n')}
`;
}

/** Starts the internal note on a story that Gemini wrote without reading its article (one round only). */
export const UNCHECKED_NOTE = 'Not checked against the article: Gemini could not open its link and wrote from the summary only. Check the facts before publishing.';

/** The picture idea in a story's internal note, which may hold other lines too. */
export function pictureIdeaOf(note: string) {
  const line = /^Picture idea:\s*(.*)$/im.exec(note);
  return line ? line[1]!.trim() : note.includes(UNCHECKED_NOTE) ? '' : note.trim();
}

export type WriteItem = { id: string; title: string; sourceName: string; text: string };
const MAX_TEXT = 3500;

/** Writing rules 2-9, shared by the two-round writing file and the one-round request. */
const writingRules = (withTranslations: boolean) => `2. "background" is optional, separate from the description. Add one or two short sentences of reliable STATIC context only if it helps explain the story. Do not repeat the description or add new event facts. Use "" when it adds nothing.
3. Give 2–4 short "keyPoints" when the source supports them. Use fewer when the source is thin. Each point should add an exam-worthy detail, not repeat the headline or description. Use **paired asterisks** around at most one or two short terms per bullet (such as the scheme name, state, figure, date or provision), not whole sentences. Do not add list markers or any other Markdown.
4. Leave "whyItMatters" empty ("") in every language. "revision" is the student’s What to remember line: state the single most exam-worthy verified takeaway, such as which state launched a named scheme or which body issued a report. Use one short sentence, no generic advice. Use "" only if there is no useful verified takeaway.
5. Practice questions (0-2 per story) are for exam revision after students have read the news. Test facts worth recalling, such as which state launched a scheme, which body released a report, who received an award, or an important figure, date, place, provision or concept. A fact is eligible even if it appears in the headline. Make the question stand alone: name the scheme, report or event without giving the answer away in the question itself.
   Example: keep "Which state launched the [scheme name]?" even when the headline names the state. Rewrite "Punjab launched the [scheme name]. Which state launched it?" because the question itself gives away the answer.
   Verify the correct answer against the supplied source. Give four distinct, plausible options of the same kind, with exactly one correct answer and a short explanation. Never use options from unrelated stories. Skip the question if there is no worthwhile, verified fact to test. Vary the correct answer position: "answer" is 0, 1, 2 or 3 and should not always be 0.
${withTranslations ? `6. Hindi uses only Devanagari script and Punjabi only Gurmukhi script. No English words in brackets. Keep names, numbers and dates the same as English. ${crore}
7. Use these preferred terms. If you are not sure of a Hindi or Punjabi term, write the English word in that script instead of inventing a word:
${glossaryLines()}
` : `6. Write clear, simple English. Do not write Hindi or Punjabi.
7. Write Indian figures the Indian way: crore and lakh instead of million where natural.
`}8. "pictureIdea": the exact proper name of the ONE real, photographable subject of the story: an institution or building ("Reserve Bank of India headquarters Mumbai"), a named place ("Kovalam Vizhinjam port"), a named person who holds office, a named ship, aircraft, satellite or monument. 2-5 words. Do NOT use events, topics, agreements, reports or concepts ("rate cut", "trade deal", "inflation"), and do not describe a scene. If the story has no such subject, use "". An empty idea is better than a loose one.
8b. "pictureUrl": a direct https link to ONE image file of the subject in rule 8. Do NOT use Wikimedia, Wikimedia Commons or Wikipedia, and no address containing "wikimedia.org" or "wikipedia.org". Take the picture from another relevant source: PIB or the ministry for government events and officials, the institution's or organisation's own website, a news agency or a newspaper or magazine photo, or any other site with a good photo. Search the web and give the best real image you actually found for EVERY story that has a picture idea. Prefer a large, recent, clear photo of exactly that subject. The link must open the image file itself (usually ending .jpg, .jpeg, .png or .webp), not a web page. Never invent or guess a link; the panel checks every link and drops any that do not load.
9. "quickFacts" is the separate box at the bottom of the student story. Include it only for the main institution or country when a few verified reference facts are useful. Institutions: headquarters, current head, year established or type. Countries: capital, currency and current head of state or government, as relevant. Use short label/value rows, not event bullets. Verify any current officeholder against an official source; leave out uncertain rows rather than guessing or filling a quota. Use {"name":"","rows":[]} if there is no useful box.`;

const storyFormat = (withTranslations: boolean) => `STORY FORMAT (plain text in JSON, except paired asterisks inside "keyPoints"):
- "headline": short, clear headline
- "summary": 1-2 short sentences telling the student what happened; distinguish an announcement from an action already completed
- "keyPoints": an array of short, selectively emphasized exam facts (see rule 3)
- "background": see rule 2
- "whyItMatters": "" (kept for compatibility)
- "revision": the one-line What to remember takeaway (see rule 4)
- "categories": up to 3 keys from: ${TAGS.map((tag) => tag.key).join(', ')}
- "pictureIdea": see rule 8
- "pictureUrl": see rule 8b
- "quickFacts": see rule 9${withTranslations ? ' (also give it in "hi" and "pa", in their script, with the same rows in the same order)' : ''}
- "mcqs": each has "question", "options" (exactly 4), "answer" (0-3) and "explanation"
${withTranslations ? `- "hi" and "pa": the same fields (headline, summary, keyPoints, background, whyItMatters, revision, mcqs), with the same number of questions and the same option order as English` : ''}`;

/** One story in the reply, as a JSON template. */
const storyTemplate = (withTranslations: boolean) => `{"id":"<id from the list>","headline":"","summary":"","keyPoints":[""],"background":"","whyItMatters":"","revision":"","categories":[""],"pictureIdea":"","pictureUrl":"","quickFacts":{"name":"","rows":[{"label":"","value":""}]},"mcqs":[{"question":"","options":["","","",""],"answer":0,"explanation":""}]${withTranslations ? `,"hi":{"headline":"","summary":"","keyPoints":[""],"background":"","whyItMatters":"","revision":"","quickFacts":{"name":"","rows":[]},"mcqs":[]},"pa":{"headline":"","summary":"","keyPoints":[""],"background":"","whyItMatters":"","revision":"","quickFacts":{"name":"","rows":[]},"mcqs":[]}` : ''}}`;

export function buildWriteRequest(date: string, items: WriteItem[], withTranslations = true) {
  const stories = items.map((item) => JSON.stringify({ id: item.id, headline: item.title, source: item.sourceName, text: item.text.slice(0, MAX_TEXT) || '(no article text available, so use the headline only and write less)' }));
  return `TASK: Write the Current Affairs stories for ${date} for Indian government exam preparation (SSC, Banking, Punjab state exams), ${withTranslations ? 'in English, Hindi and Punjabi' : 'in English only (Hindi and Punjabi are made later, so do not write them)'}.

Below are the chosen news items, one JSON object per line, with the article text. Write one finished story for each.

RULES
1. Facts about the event come ONLY from the given text. Never invent names, dates, figures or reasons. If the text does not say something, leave it out.
${writingRules(withTranslations)}

${storyFormat(withTranslations)}

REPLY FORMAT: one JSON object only, in a code block, and if you can also offer it as a downloadable file named stories-${date}.json:
{"stories":[${storyTemplate(withTranslations)}]}

STORIES (${items.length}):
${stories.join('\n')}
`;
}

/**
 * One round: the AI chooses the day's news and writes the stories in the same chat.
 * There is no article text here (it would mean fetching every headline), so the AI reads each
 * pick's own link where it can and otherwise writes from the summary.
 */
export function buildOneRoundRequest(date: string, headlines: HandoffHeadline[], { count = 0, skipUrls = new Set<string>(), include = new Set<string>(), withTranslations = true, batch = DEFAULT_BATCH }: {
  count?: number; skipUrls?: ReadonlySet<string>; include?: ReadonlySet<string>; withTranslations?: boolean; batch?: number;
} = {}) {
  const lines = headlineLines(headlines, skipUrls, (item) => ({ link: item.url, ...(include.has(item.id) ? { editorInclude: 'The editor asked for this story' } : {}) }));
  return `TASK: Choose the most exam-relevant news for ${date} for Indian government exam preparation (SSC, Banking, Punjab state exams), then write a finished story for each one you choose, ${withTranslations ? 'in English, Hindi and Punjabi' : 'in English only (Hindi and Punjabi are made later, so do not write them)'}. Do both in this chat.

Below are news headlines, one JSON object per line, each with a short summary and the link to its article.

PART 1. CHOOSE THE NEWS
${countRule(count)} Choose as carefully as if you were not writing anything afterwards: the choice decides what students read.
${PICK_GUIDANCE}
Always include headlines marked editorInclude.

PART 2. WRITE A STORY FOR EACH PICK
1. Facts about the event come ONLY from that headline's summary and the article at its link. Open the link and read the article whenever you can. If you cannot open it, write from the summary only and write less. Never invent names, dates, figures or reasons. If the sources do not say something, leave it out.
1b. "articleRead": true only if you opened the link and checked the story against the article; false if you could not open it and wrote from the summary only. Be honest: the editor checks every story marked false before publishing.
${writingRules(withTranslations)}

${storyFormat(withTranslations)}

REPLY FORMAT: one JSON object only, in a code block, and if you can also offer it as a downloadable file named stories-${date}.json.
- "picks" lists EVERY headline you chose, highest score first.
- "stories" holds the finished stories for the first ${batch} picks only, in the same order, so the reply is not cut off.
- If you chose more than ${batch}, end the reply with the line: MORE STORIES: type next. Each time I type next, reply with the next ${batch} stories in the same format, {"stories":[…]} only, until every pick has a story.
{"picks":[{"id":"<id from the list, copied exactly>","headline":"<the headline, copied exactly>","score":<1-10, how likely to be asked>,"reason":"<at most 12 words>","alsoSee":["<id>"]}],"stories":[${storyTemplate(withTranslations).replace('{"id":"<id from the list>",', '{"id":"<id from the list>","articleRead":<true or false>,')}]}

HEADLINES (${lines.length}):
${lines.join('\n')}
`;
}

export type OneRoundResult = { picks: { picks: Picked[]; skipped: string[] } | null; stories: HandoffResult };

/** Reads a one-round reply: the picks (first reply only) and the stories written so far. */
export function readOneRoundReply(text: string, headlines: HandoffHeadline[], existingUrls: ReadonlySet<string> = new Set()): OneRoundResult {
  const data = extractJson(text);
  const body = Array.isArray(data) ? { stories: data } : record(data);
  const hasPicks = Array.isArray(body.picks) && body.picks.length > 0;
  const hasStories = Array.isArray(body.stories) && body.stories.length > 0;
  if (!hasPicks && !hasStories) throw new Error('The reply has no picks or stories. It should look like {"picks":[…],"stories":[…]}.');
  return {
    picks: hasPicks ? readPicks(JSON.stringify({ picks: body.picks }), headlines, existingUrls) : null,
    stories: hasStories ? readHandoff(JSON.stringify({ stories: body.stories }), headlines, existingUrls) : { stories: [], skipped: [], warnings: [] },
  };
}

export type Picked = { id: string; title: string; sourceName: string; score: number; reason: string; alsoSee: string[] };

/** Reads the first reply: which headlines the outside AI chose. */
export function readPicks(text: string, headlines: HandoffHeadline[], existingUrls: ReadonlySet<string> = new Set()): { picks: Picked[]; skipped: string[] } {
  const data = extractJson(text);
  const list = Array.isArray(data) ? data : record(data).picks;
  if (!Array.isArray(list) || list.length === 0) throw new Error('The reply has no picks. It should look like {"picks":[…]}.');
  const byId = new Map(headlines.map((item) => [item.id, item]));
  const normalTitle = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const byTitle = new Map(headlines.map((item) => [normalTitle(item.title), item]));
  const seen = new Set<string>();
  const picks: Picked[] = [];
  const skipped: string[] = [];
  for (const raw of list) {
    const item = record(raw);
    // An id the AI copied wrongly still matches when it also echoed the headline.
    const headline = byId.get(asText(item.id)) ?? byTitle.get(normalTitle(asText(item.headline)));
    const id = headline?.id ?? asText(item.id);
    if (!headline) { skipped.push(`id "${asText(item.id).slice(0, 40)}" matches no headline on this day (is this reply for another day?)`); continue; }
    if (seen.has(id)) { skipped.push(`"${headline.title.slice(0, 50)}": picked twice`); continue; }
    if (existingUrls.has(headline.url)) { skipped.push(`"${headline.title.slice(0, 50)}": already on the desk`); continue; }
    seen.add(id);
    picks.push({ id, title: headline.title, sourceName: headline.sourceName, score: Math.min(10, Math.max(1, Math.round(Number(item.score) || 5))), reason: asText(item.reason).slice(0, 120), alsoSee: asList(item.alsoSee).filter((other) => byId.has(other)) });
  }
  return { picks: picks.sort((a, b) => b.score - a.score), skipped };
}

/** The same shuffle every time for one story and question, so re-reading a reply never changes the answer position. */
export function permutationFor(seed: string): number[] {
  let state = 2166136261;
  for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619) >>> 0;
  const next = () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
  const order = [0, 1, 2, 3];
  for (let i = 3; i > 0; i -= 1) { const j = Math.floor(next() * (i + 1)); [order[i], order[j]] = [order[j]!, order[i]!]; }
  return order;
}

export function shuffleMcq(mcq: Mcq, order: number[]): Mcq {
  if (mcq.options.length !== 4) return mcq;
  return { ...mcq, options: order.map((from) => mcq.options[from]!), answer: order.indexOf(mcq.answer) };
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

function parseProfile(value: unknown): Profile | undefined {
  const item = record(value);
  const name = asText(item.name);
  const rows = (Array.isArray(item.rows) ? item.rows : []).map((raw) => {
    const row = record(raw);
    return { label: asText(row.label).replace(/:/g, ''), value: asText(row.value) };
  }).filter((row) => row.label && row.value);
  return name && rows.length ? { name, rows } : undefined;
}

function parseText(value: unknown, notes: string[]): StoryText {
  const item = record(value);
  const profile = parseProfile(first(item, 'quickFacts', 'profile'));
  return {
    ...(profile ? { profile } : {}),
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

const stemWords = (text: string) => text.normalize('NFKC').toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu)?.join(' ') ?? '';

/** Flag clear answer disclosures in the stem, not overlap with the original headline or a scheme name. */
function stemGivesAnswer(mcq: Mcq): boolean {
  const answer = stemWords(mcq.options[mcq.answer] ?? '');
  if (!answer) return false;
  const parts = mcq.question.split(/[.!?;:।]\s+(?=(?:which|what|who|where|when|how|whom|whose|identify|name|select|choose)\b)/iu);
  if (parts.length < 2) return false;
  return parts.slice(0, -1).some((part) => {
    const context = stemWords(part);
    const subject = [answer, 'the ' + answer].find((candidate) => context.startsWith(candidate + ' '));
    const afterSubject = subject ? context.slice(subject.length + 1) : '';
    return /^(?:has |have |had |will )?(?:launched|announced|introduced|approved|released|published|won|received|hosted|appointed|passed|issued|signed|headed|chairs|chaired|is|was|are|were)\b/u.test(afterSubject)
      || (context.endsWith(' by ' + answer) && /\b(?:launched|announced|introduced|approved|released|published|won|hosted|issued|signed|written|prepared|chaired|established) by /u.test(context));
  });
}

export type HandoffResult = { stories: Story[]; skipped: string[]; warnings: string[] };

export function readHandoff(text: string, headlines: HandoffHeadline[], existingUrls: ReadonlySet<string> = new Set()): HandoffResult {
  const data = extractJson(text);
  const list = Array.isArray(data) ? data : record(data).stories;
  if (!Array.isArray(list) || list.length === 0) throw new Error('The reply has no stories. It should look like {"stories":[…]}.');
  // An English-only reply is expected, not a mistake: only complain about missing translations when some story has them.
  const replyHasTranslations = list.some((entry) => TRANSLATIONS.some((language) => Object.keys(record(record(entry)[language])).length > 0));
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
    // Questions get their options shuffled the same way in every language, so the answer is not always A.
    const orders = text.mcqs.map((_, number) => permutationFor(`${id}:${number}`));
    text.mcqs.forEach((mcq, number) => {
      if (stemGivesAnswer(mcq)) notes.push(`question ${number + 1} may give away its answer in the question itself`);
    });
    text.mcqs = text.mcqs.map((mcq, number) => shuffleMcq(mcq, orders[number]!));
    const translations: Story['translations'] = {};
    for (const language of TRANSLATIONS) {
      const piece = record(item[language]);
      if (Object.keys(piece).length === 0) { if (replyHasTranslations) notes.push(`no ${language === 'hi' ? 'Hindi' : 'Punjabi'} version`); continue; }
      const raw = parseText(piece, notes);
      const aligned = raw.mcqs.length === text.mcqs.length;
      // The English was shuffled, so a translation is shuffled the same way (question by question).
      const translated = withoutEnglishBrackets({ ...raw, mcqs: aligned ? raw.mcqs.map((mcq, number) => shuffleMcq(mcq, orders[number]!)) : raw.mcqs }, englishOf({ ...emptyStory(), ...text }));
      const wrong = wrongScriptWords(translated, language);
      if (wrong.length) notes.push(`${LANGUAGE_NAME[language].split(' ')[0]} has words in the wrong script (${wrong.slice(0, 3).join(', ')})`);
      if (!aligned) notes.push(`${LANGUAGE_NAME[language].split(' ')[0]} has ${raw.mcqs.length} questions, English has ${text.mcqs.length}`);
      translations[language] = translated;
    }
    if (text.profile) {
      const heads = text.profile.rows.filter((row) => HEAD_LABEL.test(row.label)).map((row) => `${row.label}: ${row.value}`);
      notes.push(heads.length ? `quick facts: CHECK the current head (${heads.join('; ')}) and the dates before publishing` : 'quick facts box added, so check the dates and details');
    }
    const categories = asList(item.categories).filter((key) => keys.has(key)).slice(0, 4);
    const idea = asText(item.pictureIdea).slice(0, 80);
    // Any https address is accepted here; the browser check afterwards drops anything that is not a loadable picture.
    const pictureUrl = asText(item.pictureUrl);
    const image = /^https:\/\/[^\s"<>]+$/i.test(pictureUrl)
      ? { url: pictureUrl, caption: '', credit: '' } : undefined;
    // Only a one-round reply carries articleRead; false means Gemini never saw the article, so the editor is told on the story itself.
    const unchecked = item.articleRead === false || asText(item.articleRead).toLowerCase() === 'false';
    if (unchecked) notes.push('Gemini could not open the article and wrote from the summary only, so check the facts before publishing');
    const editorNote = [idea ? `Picture idea: ${idea}` : '', unchecked ? UNCHECKED_NOTE : ''].filter(Boolean).join('\n');
    stories.push(emptyStory({ ...text, url: source.url, sourceName: source.sourceName, categories, translations, ...(editorNote ? { editorNote } : {}), ...(image ? { image } : {}) }));
    for (const note of [...new Set(notes)]) warnings.push(`${text.title.slice(0, 60)}: ${note}`);
  });
  return { stories, skipped, warnings };
}

/** Adds newly read stories to ones read earlier and not yet added, so several Gemini replies can be brought back in a row. */
export function mergeResults(previous: HandoffResult | null, next: HandoffResult): HandoffResult {
  if (!previous) return next;
  const urls = new Set(next.stories.map((story) => story.url));
  return {
    stories: [...previous.stories.filter((story) => !urls.has(story.url)), ...next.stories],
    skipped: [...new Set([...previous.skipped, ...next.skipped])],
    warnings: [...new Set([...previous.warnings, ...next.warnings])],
  };
}
