import type { DayStory, QuizQuestion } from "@/lib/current-affairs-day";
import { studentStoryDetails } from "@/lib/current-affairs-story-format";

export type PdfLanguage = "en" | "hi" | "pa";
type Edition = { date: string; id?: string; stories: DayStory[]; questions: QuizQuestion[] };
export type CurrentAffairsPrint = { kind: "daily" | "monthly"; period: string; editions: Edition[]; practiceUnavailable?: boolean };
export const PDF_COPY = {
  en: { daily: "Daily Current Affairs", monthly: "Monthly Current Affairs", published: "Published editions", source: "Source", noSummary: "No published takeaway for this headline.", month: "Month (YYYY-MM)", load: "Find editions", loading: "Loading published editions…", none: "No editions were published for this month and language.", error: "Could not prepare this month. Try again.", save: "Download PDF", hint: "The pack includes study notes, a recap and selected published questions when available." },
  hi: { daily: "दैनिक करेंट अफेयर्स", monthly: "मासिक करेंट अफेयर्स", published: "प्रकाशित अंक", source: "स्रोत", noSummary: "इस खबर का प्रकाशित सार उपलब्ध नहीं है।", month: "महीना (YYYY-MM)", load: "अंक खोजें", loading: "प्रकाशित अंक लोड हो रहे हैं…", none: "इस महीने और भाषा में कोई अंक प्रकाशित नहीं हुआ।", error: "इस महीने का संकलन तैयार नहीं हो सका। फिर कोशिश करें।", save: "PDF डाउनलोड करें", hint: "इसमें अध्ययन नोट्स, संक्षिप्त पुनरावृत्ति और उपलब्ध होने पर चुनिंदा प्रकाशित प्रश्न हैं।" },
  pa: { daily: "ਰੋਜ਼ਾਨਾ ਕਰੰਟ ਅਫੇਅਰਜ਼", monthly: "ਮਹੀਨਾਵਾਰ ਕਰੰਟ ਅਫੇਅਰਜ਼", published: "ਪ੍ਰਕਾਸ਼ਿਤ ਅੰਕ", source: "ਸਰੋਤ", noSummary: "ਇਸ ਖ਼ਬਰ ਦਾ ਪ੍ਰਕਾਸ਼ਿਤ ਸਾਰ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।", month: "ਮਹੀਨਾ (YYYY-MM)", load: "ਅੰਕ ਲੱਭੋ", loading: "ਪ੍ਰਕਾਸ਼ਿਤ ਅੰਕ ਲੋਡ ਹੋ ਰਹੇ ਹਨ…", none: "ਇਸ ਮਹੀਨੇ ਅਤੇ ਭਾਸ਼ਾ ਵਿੱਚ ਕੋਈ ਅੰਕ ਪ੍ਰਕਾਸ਼ਿਤ ਨਹੀਂ ਹੋਇਆ।", error: "ਇਸ ਮਹੀਨੇ ਦਾ ਸੰਗ੍ਰਹਿ ਤਿਆਰ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।", save: "PDF ਡਾਊਨਲੋਡ ਕਰੋ", hint: "ਇਸ ਵਿੱਚ ਪੜ੍ਹਨ ਲਈ ਨੋਟਸ, ਝਟਪਟ ਦੁਹਰਾਈ ਅਤੇ ਉਪਲਬਧ ਹੋਣ ’ਤੇ ਚੁਣੇ ਹੋਏ ਪ੍ਰਕਾਸ਼ਿਤ ਸਵਾਲ ਹਨ।" },
} as const;

const PUNJABI_MONTHS = ["ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ", "ਮਾਰਚ", "ਅਪ੍ਰੈਲ", "ਮਈ", "ਜੂਨ", "ਜੁਲਾਈ", "ਅਗਸਤ", "ਸਤੰਬਰ", "ਅਕਤੂਬਰ", "ਨਵੰਬਰ", "ਦਸੰਬਰ"] as const;

export function dateLabel(date: string, language: PdfLanguage, monthOnly = false) {
  // Some browser ICU builds emit placeholders such as “M10” for pa-IN.
  if (language === "pa") {
    const [year, month, day] = date.split("-");
    return [monthOnly ? "" : Number(day), PUNJABI_MONTHS[Number(month) - 1], year].filter(Boolean).join(" ");
  }
  return new Date(`${monthOnly ? date + "-01" : date}T12:00:00Z`).toLocaleDateString(`${language}-IN`, {
    day: monthOnly ? undefined : "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}

export const PDF_DESIGN = {
  en: { daily: "Daily study edition", monthly: "Monthly revision edition", general: "Other topics", facts: "Key facts", exam: "Exam fact", profile: "Quick facts", recap: "Quick recap", practice: "Practice questions", try: "Try these before looking at the answer key.", answer: "Answer key", none: "No published questions are available for this edition.", unavailable: "The quiz could not be loaded. Download again to include practice questions.", index: "Topics in this edition" },
  hi: { daily: "दैनिक अध्ययन अंक", monthly: "मासिक पुनरावृत्ति अंक", general: "अन्य विषय", facts: "मुख्य तथ्य", exam: "परीक्षा के लिए याद रखें", profile: "संक्षिप्त जानकारी", recap: "झटपट पुनरावृत्ति", practice: "अभ्यास प्रश्न", try: "उत्तर देखने से पहले खुद हल करें।", answer: "उत्तर और व्याख्या", none: "इस अंक के लिए कोई प्रकाशित प्रश्न उपलब्ध नहीं है।", unavailable: "क्विज़ लोड नहीं हुआ। अभ्यास प्रश्नों के लिए फिर से डाउनलोड करें।", index: "इस अंक के विषय" },
  pa: { daily: "ਰੋਜ਼ਾਨਾ ਪੜ੍ਹਾਈ ਅੰਕ", monthly: "ਮਹੀਨਾਵਾਰ ਦੁਹਰਾਈ ਅੰਕ", general: "ਹੋਰ ਵਿਸ਼ੇ", facts: "ਮੁੱਖ ਤੱਥ", exam: "ਪ੍ਰੀਖਿਆ ਲਈ ਯਾਦ ਰੱਖੋ", profile: "ਸੰਖੇਪ ਜਾਣਕਾਰੀ", recap: "ਝਟਪਟ ਦੁਹਰਾਈ", practice: "ਅਭਿਆਸ ਸਵਾਲ", try: "ਉੱਤਰ ਦੇਖਣ ਤੋਂ ਪਹਿਲਾਂ ਆਪ ਹੱਲ ਕਰੋ।", answer: "ਉੱਤਰ ਅਤੇ ਵਿਆਖਿਆ", none: "ਇਸ ਅੰਕ ਲਈ ਕੋਈ ਪ੍ਰਕਾਸ਼ਿਤ ਸਵਾਲ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।", unavailable: "ਕੁਇਜ਼ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਅਭਿਆਸ ਸਵਾਲਾਂ ਲਈ ਮੁੜ ਡਾਊਨਲੋਡ ਕਰੋ।", index: "ਇਸ ਅੰਕ ਦੇ ਵਿਸ਼ੇ" },
} as const;

const PALETTE = [
  ["#a51b54", "#fce9f1"], ["#2548b4", "#ecf0ff"], ["#076759", "#e6f6f1"],
  ["#854008", "#fff1df"], ["#6433a4", "#f1eafa"], ["#145b83", "#e6f3fb"],
] as const;
const SUBJECTS: Record<string, number> = { punjab: 0, economy_banking: 1, environment: 2, schemes_policy: 3, national: 3, appointments: 4, awards: 4, science_tech: 5, international: 5 };
export const PDF_OPTIONS = ["A", "B", "C", "D"];
type StoryEntry = { story: DayStory; edition: Edition; number: number; topic: string; label: string };
export function topicColour(topic: string, index: number) {
  return PALETTE[SUBJECTS[topic] ?? index % PALETTE.length]!;
}
export function publishedTakeaway(story: DayStory) {
  return studentStoryDetails(story.more).revision || story.points.find((point) => point.trim()) || story.summary.trim();
}
export function groupStories(editions: Edition[], fallback: string) {
  const entries: StoryEntry[] = [];
  const groups = new Map<string, { label: string; items: StoryEntry[] }>();
  for (const edition of editions) for (const story of edition.stories) {
    const topic = story.topics.find((key) => key !== "national" && key !== "international") ?? story.topics[0] ?? "other";
    const label = story.topicLabels[topic] ?? fallback;
    const entry = { story, edition, number: entries.length + 1, topic, label };
    entries.push(entry);
    const group = groups.get(topic) ?? { label, items: [] };
    group.items.push(entry);
    groups.set(topic, group);
  }
  return { entries, groups: [...groups.entries()] };
}
// Authored questions only. For a month, spread the selection across available dates;
// for a day sample across the published quiz rather than stopping on its first headline.
function sampleEvenly<T>(items: T[], limit: number) {
  if (items.length <= limit) return items;
  return Array.from({ length: limit }, (_, i) => items[Math.round(i * (items.length - 1) / (limit - 1))]!);
}
export function practiceQuestions(editions: Edition[], monthly: boolean) {
  const perDay = editions.map(({ date, questions }) => questions
    .filter((q) => q.answer >= 0 && q.answer <= 3 && PDF_OPTIONS.every((_, index) => Boolean(q.options[index]?.trim())))
    .map((q) => ({ q, date }))).filter((questions) => questions.length);
  if (!monthly) return sampleEvenly(perDay[0] ?? [], 6);
  const days = sampleEvenly(perDay, 24);
  const result: (typeof days)[number] = [];
  const seen = new Set<string>();
  for (let round = 0; round < Math.max(0, ...days.map((items) => items.length)) && result.length < 24; round++) {
    for (const day of days) {
      const entry = day[round];
      if (entry && !seen.has(entry.q.question)) {
        result.push(entry);
        seen.add(entry.q.question);
      }
      if (result.length === 24) break;
    }
  }
  return result;
}

export function monthlyRecap(topics: StoryEntry[][]) {
  const candidates = sampleEvenly(topics.map((items) => items.filter(({ story }) => publishedTakeaway(story))).filter((items) => items.length), 12);
  const selected: StoryEntry[] = [];
  const max = Math.max(0, ...candidates.map((items) => items.length));
  for (let i = 0; i < max && selected.length < 12; i++) {
    for (const topic of candidates) {
      if (topic[i]) selected.push(topic[i]!);
      if (selected.length >= 12) break;
    }
  }
  return selected;
}
