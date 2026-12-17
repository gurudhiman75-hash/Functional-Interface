// The editable Quick Desk document for one date: cleaning, approval state,
// change summaries and the Markdown published to students.
import { createHash } from "node:crypto";

export const LANGUAGES = ["en", "hi", "pa"] as const;
export type DeskLanguage = (typeof LANGUAGES)[number];
export type Translation = Exclude<DeskLanguage, "en">;
export const TRANSLATIONS: Translation[] = ["hi", "pa"];

export type Mcq = { question: string; options: string[]; answer: number; explanation: string };
/** Learner-facing text of a story in one language. */
/** A small "quick facts" box about the story's institution or country: name, then label/value rows. */
export type Profile = { name: string; rows: { label: string; value: string }[] };
export type StoryText = { title: string; note: string; why: string; keyFacts: string[]; background: string; revision: string; mcqs: Mcq[]; profile?: Profile };
export type StoryTags = {
  subjectId: string; subject: string; topicId: string; topic: string; chapter: string;
  exams: string[]; relevantOn: string;
};
/** Fixed topic tags for grouping a brief. Keep in step with the admin list. */
export const STORY_CATEGORIES = [
  "national", "economy_banking", "international", "sports", "science_tech", "environment", "punjab", "defence_security",
  "appointments", "awards", "obituaries", "schemes_policy", "reports_indices", "agreements", "summits", "important_days",
] as const;
const MAX_CATEGORIES = 4;

/** The source link is kept in the desk and exports, but is not shown to readers for now. */
const SHOW_SOURCE_TO_READERS = false;

/** Topic names as readers see them. Keep in step with the admin list. */
export const CATEGORY_LABELS: Record<(typeof STORY_CATEGORIES)[number], Record<DeskLanguage, string>> = {
  national: { en: "National", hi: "राष्ट्रीय", pa: "ਰਾਸ਼ਟਰੀ" },
  economy_banking: { en: "Economy & Banking", hi: "अर्थव्यवस्था और बैंकिंग", pa: "ਅਰਥਵਿਵਸਥਾ ਅਤੇ ਬੈਂਕਿੰਗ" },
  international: { en: "International", hi: "अंतरराष्ट्रीय", pa: "ਅੰਤਰਰਾਸ਼ਟਰੀ" },
  sports: { en: "Sports", hi: "खेल", pa: "ਖੇਡਾਂ" },
  science_tech: { en: "Science & Tech", hi: "विज्ञान और प्रौद्योगिकी", pa: "ਵਿਗਿਆਨ ਅਤੇ ਤਕਨਾਲੋਜੀ" },
  environment: { en: "Environment", hi: "पर्यावरण", pa: "ਵਾਤਾਵਰਣ" },
  punjab: { en: "Punjab", hi: "पंजाब", pa: "ਪੰਜਾਬ" },
  defence_security: { en: "Defence & Security", hi: "रक्षा और सुरक्षा", pa: "ਰੱਖਿਆ ਅਤੇ ਸੁਰੱਖਿਆ" },
  appointments: { en: "Appointments", hi: "नियुक्तियां", pa: "ਨਿਯੁਕਤੀਆਂ" },
  awards: { en: "Awards & Honours", hi: "पुरस्कार और सम्मान", pa: "ਪੁਰਸਕਾਰ ਅਤੇ ਸਨਮਾਨ" },
  obituaries: { en: "Obituaries", hi: "निधन", pa: "ਦੇਹਾਂਤ" },
  schemes_policy: { en: "Schemes & Policy", hi: "योजनाएं और नीति", pa: "ਯੋਜਨਾਵਾਂ ਅਤੇ ਨੀਤੀ" },
  reports_indices: { en: "Reports & Indices", hi: "रिपोर्ट और सूचकांक", pa: "ਰਿਪੋਰਟਾਂ ਅਤੇ ਸੂਚਕਾਂਕ" },
  agreements: { en: "MoUs & Agreements", hi: "समझौते", pa: "ਸਮਝੌਤੇ" },
  summits: { en: "Summits & Conferences", hi: "शिखर सम्मेलन", pa: "ਸਿਖਰ ਸੰਮੇਲਨ" },
  important_days: { en: "Important Days", hi: "महत्वपूर्ण दिवस", pa: "ਮਹੱਤਵਪੂਰਨ ਦਿਨ" },
};

export type StoryImage = { url: string; caption: string; credit: string };

export type Story = StoryText & {
  id: string; url: string; sourceName: string; tags: StoryTags; categories: string[];
  /** An optional picture; the credit is optional too. */
  image?: StoryImage;
  assigneeId: string; editorNote: string;
  translations: Partial<Record<Translation, StoryText>>;
};
export type Approval = { hash: string; by: string; at: string };
export type DeskDocument = { stories: Story[]; approvals: Partial<Record<DeskLanguage, Approval>> };

export const MAX_STORIES = 60;
const MAX_FACTS = 10;
const MAX_MCQS = 5;
const MAX_PROFILE_ROWS = 8;

const record = (value: unknown) => (value && typeof value === "object" && !Array.isArray(value) ? value : {}) as Record<string, unknown>;
const list = (value: unknown, max: number) => (Array.isArray(value) ? value.slice(0, max) : []);

// The student renderer treats these characters as formatting. Only key facts
// admit a narrow, paired emphasis format; all other fields keep the original cleaning.
const clean = (value: unknown, max: number, allowFactEmphasis = false) => String(value ?? "")
  .replace(/\[/g, "(").replace(/\]/g, ")").replace(allowFactEmphasis ? /[`|]/g : /[`*|]/g, "")
  .replace(/\s+/g, " ").trim().replace(/^[#>\s-]+/, "").slice(0, max).trim();

function cleanFact(value: unknown) {
  const chunks = clean(value, 400, true).split(/((?<![\\*])\*\*[^*\n]+\*\*(?!\*))/g);
  let emphasized = 0;
  return chunks.map((chunk, index) => {
    const text = chunk.replace(/\*/g, "");
    if (index % 2 === 1 && text.trim() && emphasized < 2) {
      emphasized += 1;
      return text.replace(/^(\s*)(\S(?:.*\S)?)(\s*)$/, "$1**$2**$3");
    }
    return text;
  }).join("").replace(/\s+/g, " ").trim().replace(/^[#>\s-]+/, "");
}

function cleanUrl(value: unknown) {
  const text = String(value ?? "").trim();
  if (!text) return "";
  let url: URL;
  try { url = new URL(text); } catch { throw new Error("A story has an invalid source link"); }
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("Source links must be web addresses");
  return url.toString().replace(/\(/g, "%28").replace(/\)/g, "%29");
}

function cleanImage(value: unknown): StoryImage | undefined {
  const item = record(value);
  const text = String(item.url ?? "").trim();
  if (!text) return undefined;
  let url: URL;
  try { url = new URL(text); } catch { throw new Error("A story has an invalid image link"); }
  if (url.protocol !== "https:") throw new Error("Image links must start with https://");
  const quoteless = (input: unknown) => clean(input, 160).replace(/"/g, "'");
  return { url: url.toString().replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/ /g, "%20"), caption: quoteless(item.caption), credit: quoteless(item.credit) };
}

function cleanMcq(value: unknown): Mcq {
  const item = record(value);
  const options = list(item.options, 4).map((option) => clean(option, 300));
  while (options.length < 4) options.push("");
  const answer = Number(item.answer);
  return {
    question: clean(item.question, 600),
    options,
    answer: Number.isInteger(answer) && answer >= 0 && answer < 4 ? answer : 0,
    explanation: clean(item.explanation, 800),
  };
}

function cleanProfile(value: unknown, positional: boolean): Profile | undefined {
  const item = record(value);
  const name = clean(item.name, 120);
  const rows = list(item.rows, MAX_PROFILE_ROWS).map((raw) => {
    const row = record(raw);
    // The label ends at the first colon when the box is rendered, so it cannot contain one.
    return { label: clean(row.label, 60).replace(/:/g, ""), value: clean(row.value, 200) };
  });
  const kept = positional ? rows : rows.filter((row) => row.label && row.value);
  return name || kept.some((row) => row.label || row.value) ? { name, rows: kept } : undefined;
}

/** Translations stay positional so each line lines up with its English original. */
export function cleanStoryText(value: unknown, positional = false): StoryText {
  const item = record(value);
  const facts = list(item.keyFacts, MAX_FACTS).map(cleanFact);
  const questions = list(item.mcqs, MAX_MCQS).map(cleanMcq);
  const filled = (mcq: Mcq) => Boolean(mcq.question || mcq.options.some(Boolean));
  const trim = <T,>(values: T[], keep: (value: T) => boolean) => values.slice(0, values.reduce((end, value, i) => (keep(value) ? i + 1 : end), 0));
  const profile = cleanProfile(item.profile, positional);
  return {
    ...(profile ? { profile } : {}),
    title: clean(item.title, 300),
    note: clean(item.note, 4000),
    why: clean(item.why, 1500),
    keyFacts: positional ? trim(facts, Boolean) : facts.filter(Boolean),
    background: clean(item.background, 2000),
    revision: clean(item.revision, 1500),
    mcqs: positional ? trim(questions, filled) : questions.filter(filled),
  };
}

const hasText = (text: StoryText) => Boolean(text.profile || text.title || text.note || text.why || text.background || text.revision || text.keyFacts.length || text.mcqs.length);

function cleanTags(value: unknown): StoryTags {
  const item = record(value);
  const relevantOn = String(item.relevantOn ?? "");
  return {
    subjectId: clean(item.subjectId, 60), subject: clean(item.subject, 120),
    topicId: clean(item.topicId, 60), topic: clean(item.topic, 160),
    chapter: clean(item.chapter, 160),
    exams: [...new Set(list(item.exams, 40).map((exam) => clean(exam, 60)).filter(Boolean))],
    relevantOn: /^\d{4}-\d{2}-\d{2}$/.test(relevantOn) ? relevantOn : "",
  };
}

export function normalizeStories(input: unknown): Story[] {
  if (!Array.isArray(input)) throw new Error("Stories are missing");
  if (input.length > MAX_STORIES) throw new Error(`Keep at most ${MAX_STORIES} stories in one day`);
  const seen = new Set<string>();
  return input.map((raw, index) => {
    const item = record(raw);
    let id = clean(item.id, 60) || `story-${index + 1}`;
    while (seen.has(id)) id = `${id}x`;
    seen.add(id);
    const url = cleanUrl(item.url);
    const translations: Story["translations"] = {};
    for (const language of TRANSLATIONS) {
      const text = cleanStoryText(record(item.translations)[language], true);
      if (hasText(text)) translations[language] = text;
    }
    const image = cleanImage(item.image);
    return {
      ...cleanStoryText(item),
      id, url,
      ...(image ? { image } : {}),
      sourceName: url ? clean(item.sourceName, 120) || "Source" : "",
      tags: cleanTags(item.tags),
      categories: [...new Set(list(item.categories, 20).map((key) => String(key)).filter((key) => (STORY_CATEGORIES as readonly string[]).includes(key)))].slice(0, MAX_CATEGORIES),
      assigneeId: clean(item.assigneeId, 60),
      editorNote: String(item.editorNote ?? "").trim().slice(0, 2000),
      translations,
    };
  });
}

// An empty background is left out so approvals saved before it existed stay valid.
const textOf = ({ title, note, why, keyFacts, background, revision, mcqs, profile }: StoryText) =>
  [title, note, why, keyFacts, revision, mcqs, ...(background ? [background] : []), ...(profile ? [profile] : [])];

/** Fingerprint of everything a student would see; a translation also depends on the English. */
export function contentHash(stories: Story[], language: DeskLanguage) {
  const content = stories.map((story) => {
    const { subject, topic, chapter, exams, relevantOn } = story.tags;
    return [
      story.id, story.url, story.sourceName, textOf(story), [subject, topic, chapter, exams, relevantOn],
      language === "en" ? null : story.translations[language] ? textOf(story.translations[language]!) : null,
      ...(story.categories.length ? [story.categories] : []),
      ...(story.image ? [story.image] : []),
    ];
  });
  return createHash("sha256").update(JSON.stringify(content)).digest("hex");
}

/** Approvals survive only while the approved content is unchanged. */
export function currentApprovals(stories: Story[], approvals: DeskDocument["approvals"]) {
  const result: DeskDocument["approvals"] = {};
  for (const language of LANGUAGES) {
    const approval = approvals[language];
    if (approval && approval.hash === contentHash(stories, language)) result[language] = approval;
  }
  return result;
}

/** What still has to be filled in before a language can be approved. */
export function approvalProblems(stories: Story[], language: DeskLanguage): string[] {
  if (stories.length === 0) return ["Add at least one story"];
  const problems: string[] = [];
  stories.forEach((story, index) => {
    const label = `Story ${index + 1}`;
    if (!story.title) problems.push(`${label}: headline is empty`);
    if (story.mcqs.some((mcq) => !mcq.question || mcq.options.some((option) => !option))) {
      problems.push(`${label}: complete or remove the unfinished question`);
    }
    if (language === "en") return;
    const text = story.translations[language];
    const complete = text && text.title
      && (!story.note || text.note) && (!story.why || text.why) && (!story.background || text.background) && (!story.revision || text.revision)
      && text.keyFacts.length === story.keyFacts.length && text.keyFacts.every(Boolean)
      && text.mcqs.length === story.mcqs.length
      && text.mcqs.every((mcq, i) => mcq.question && mcq.options.every(Boolean) && mcq.answer === story.mcqs[i].answer);
    if (!complete) problems.push(`${label}: translation is incomplete or its answers differ from English`);
  });
  return problems;
}

export function describeChanges(before: Story[], after: Story[]) {
  const old = new Map(before.map((story) => [story.id, story]));
  const added = after.filter((story) => !old.has(story.id)).length;
  const removed = before.filter((story) => !after.some((next) => next.id === story.id)).length;
  const edited = after.filter((story) => old.has(story.id) && JSON.stringify(old.get(story.id)) !== JSON.stringify(story))
    .map((story) => story.title || "untitled");
  const reordered = !added && !removed && before.some((story, index) => after[index]?.id !== story.id);
  return [
    added ? `${added} added` : "",
    removed ? `${removed} removed` : "",
    edited.length ? `edited: ${edited.slice(0, 3).join("; ")}${edited.length > 3 ? ` +${edited.length - 3} more` : ""}` : "",
    reordered ? "reordered" : "",
  ].filter(Boolean).join(", ").slice(0, 600);
}

const PROFILE_LABEL: Record<DeskLanguage, string> = { en: "Quick facts", hi: "संक्षिप्त जानकारी", pa: "ਸੰਖੇਪ ਜਾਣਕਾਰੀ" };

/** A quote block: "> **Quick facts:** Name", then one "> Label: Value" line per row. */
function renderProfile(profile: Profile | undefined, language: DeskLanguage) {
  const rows = (profile?.rows ?? []).filter((row) => row.label && row.value);
  if (!profile || !profile.name || rows.length === 0) return "";
  return [`> **${PROFILE_LABEL[language]}:** ${profile.name}`, ...rows.map((row) => `> ${row.label}: ${row.value}`)].join("\n");
}

const LABELS: Record<DeskLanguage, { news: string; background: string; why: string; facts: string; revision: string; practice: string; answer: string; source: string; tags: string; topics: string }> = {
  en: { news: "Why in news", background: "Background", why: "Why it matters", facts: "Key facts", revision: "Revision note", practice: "Practice questions", answer: "Answer", source: "Source", tags: "Study tags", topics: "Topics" },
  hi: { news: "चर्चा में क्यों", background: "पृष्ठभूमि", why: "यह क्यों महत्वपूर्ण है", facts: "मुख्य तथ्य", revision: "पुनरावृत्ति नोट", practice: "अभ्यास प्रश्न", answer: "उत्तर", source: "स्रोत", tags: "विषय टैग", topics: "विषय" },
  pa: { news: "ਚਰਚਾ ਵਿੱਚ ਕਿਉਂ", background: "ਪਿਛੋਕੜ", why: "ਇਹ ਕਿਉਂ ਮਹੱਤਵਪੂਰਨ ਹੈ", facts: "ਮੁੱਖ ਤੱਥ", revision: "ਦੁਹਰਾਈ ਨੋਟ", practice: "ਅਭਿਆਸ ਪ੍ਰਸ਼ਨ", answer: "ਉੱਤਰ", source: "ਸਰੋਤ", tags: "ਵਿਸ਼ਾ ਟੈਗ", topics: "ਵਿਸ਼ੇ" },
};

export function renderDeskMarkdown(stories: Story[], language: DeskLanguage) {
  const label = LABELS[language];
  return stories.map((story, index) => {
    const text: StoryText = language === "en" ? story : story.translations[language]!;
    const { subject, topic, chapter, exams } = story.tags;
    const tags = [subject, topic, chapter, ...exams.map((exam) => exam.replaceAll("_", " "))].filter(Boolean);
    return [
      `## ${index + 1}. ${text.title}`,
      // Standard markdown image: the title carries the optional credit.
      story.image ? `![${story.image.caption}](${story.image.url}${story.image.credit ? ` "${story.image.credit}"` : ""})` : "",
      // A story with a background uses the structured exam format.
      text.note && text.background ? `**${label.news}:** ${text.note}` : text.note,
      renderProfile(text.profile, language),
      text.keyFacts.length ? `**${label.facts}**\n\n${text.keyFacts.map((fact) => `- ${fact}`).join("\n")}` : "",
      text.background ? `**${label.background}:** ${text.background}` : "",
      text.why ? `**${label.why}:** ${text.why}` : "",
      text.revision ? `> **${label.revision}:** ${text.revision}` : "",
      // The topic: links carry the key for filters; other readers just see the names.
      story.categories.length ? `**${label.topics}:** ${story.categories.map((key) => `[${CATEGORY_LABELS[key as keyof typeof CATEGORY_LABELS]?.[language] ?? key}](topic:${key})`).join(" · ")}` : "",
      tags.length ? `**${label.tags}:** ${tags.join(" · ")}` : "",
      SHOW_SOURCE_TO_READERS && story.url ? `[${label.source}: ${story.sourceName}](${story.url})` : "",
    ].filter(Boolean).join("\n\n");
  }).join("\n\n---\n\n");
}

/** The day's questions on their own, numbered through the day, each with its answer. */
export function renderQuizMarkdown(stories: Story[], language: DeskLanguage) {
  const label = LABELS[language];
  let number = 0;
  return stories.flatMap((story) => {
    const text: StoryText = language === "en" ? story : story.translations[language]!;
    return text.mcqs.map((mcq) => [
      `**${++number}.** ${mcq.question}`,
      mcq.options.map((option, i) => `- (${"ABCD"[i]}) ${option}`).join("\n"),
      `**${label.answer}:** (${"ABCD"[mcq.answer]}) ${mcq.explanation}`.trim(),
      `*${text.title}*`,
    ].join("\n\n"));
  }).join("\n\n---\n\n");
}
