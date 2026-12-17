import { storySectionKind } from "./current-affairs-story-format";

// Reads the markdown that the Quick Desk publishes for one day: the stories, and the day's quiz.
export type DayStory = {
  title: string;
  /** Optional picture, with an optional credit. */
  image: { url: string; caption: string; credit: string } | null;
  /** Optional quick-facts box about the institution or country in the story. */
  profile: { name: string; rows: { label: string; value: string }[] } | null;
  summary: string;
  points: string[];
  /** Background, why it matters and revision note, each with the label the editor's language uses. */
  more: { label: string; text: string }[];
  topics: string[];
  topicLabels: Record<string, string>;
  source: { name: string; url: string } | null;
};

export type QuizQuestion = { number: number; question: string; options: string[]; answer: number; explanation: string; from: string };

export const DAY_CODE = /^CA-QUICK-(\d{4})(\d{2})(\d{2})(?:-(HI|PA))?(-QUIZ)?$/;

/** The day and kind of a Quick Desk resource, or null for any other resource. */
export function quickDay(publicCode: string): { date: string; quiz: boolean } | null {
  const match = DAY_CODE.exec(publicCode);
  return match ? { date: `${match[1]}-${match[2]}-${match[3]}`, quiz: Boolean(match[5]) } : null;
}

const PROFILE_HEAD = /^>\s*\*\*(?:Quick facts|संक्षिप्त जानकारी|ਸੰਖੇਪ ਜਾਣਕਾਰੀ):\*\*\s*(.+)$/;
const TAG_LABELS = new Set(["Study tags", "विषय टैग", "ਵਿਸ਼ਾ ਟੈਗ"]);
const ANSWER_LABELS = /^\*\*(?:Answer|उत्तर|ਉੱਤਰ):\*\*/;

const blocksOf = (text: string) => text.replace(/\r\n/g, "\n").split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);

export function parseDay(markdown: string): DayStory[] {
  return markdown.replace(/\r\n/g, "\n").split(/\n\s*---+\s*\n/).map((chunk) => {
    const story: DayStory = { title: "", image: null, profile: null, summary: "", points: [], more: [], topics: [], topicLabels: {}, source: null };
    const summary: string[] = [];
    for (const block of blocksOf(chunk)) {
      const heading = /^##\s+(?:\d+\.\s*)?(.+)$/.exec(block);
      if (heading) { story.title = heading[1]!.trim(); continue; }
      const picture = /^!\[([^\]]*)\]\((https:\/\/[^)\s]+)(?:\s+"([^"]*)")?\)$/.exec(block);
      if (picture) { story.image = { url: picture[2]!, caption: picture[1]!.trim(), credit: (picture[3] ?? "").trim() }; continue; }
      const profileLines = block.split("\n");
      const profileHead = PROFILE_HEAD.exec(profileLines[0]!.trim());
      if (profileHead) {
        const rows = profileLines.slice(1).map((line) => /^>\s*([^:]+):\s*(.+)$/.exec(line.trim())).filter((row): row is RegExpExecArray => Boolean(row))
          .map((row) => ({ label: row[1]!.trim(), value: row[2]!.trim() }));
        if (rows.length) story.profile = { name: profileHead[1]!.trim(), rows };
        continue;
      }
      if (block.includes("(topic:")) {
        for (const match of block.matchAll(/\[([^\]]+)\]\(topic:([a-z_]+)\)/g)) { story.topics.push(match[2]!); story.topicLabels[match[2]!] = match[1]!; }
        continue;
      }
      const source = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/.exec(block);
      if (source) { story.source = { name: source[1]!.replace(/^[^:]+:\s*/, ""), url: source[2]! }; continue; }
      // Older articles carried their questions inline; the quiz now has its own page.
      if (/^\*\*[^*]+\s\d+\.\*\*/.test(block) || /^[-*]\s+\([A-D]\)/.test(block) || ANSWER_LABELS.test(block)) continue;
      if (/^[-*]\s+/.test(block)) {
        story.points.push(...block.split("\n").map((line) => line.replace(/^[-*]\s+/, "").trim()).filter(Boolean));
        continue;
      }
      if (/^\*\*[^*:]+\*\*$/.test(block)) continue; // the "Key facts" label
      const quoted = /^>\s*\*\*([^*]+?):\*\*\s*([\s\S]*)$/.exec(block);
      if (quoted) { story.more.push({ label: quoted[1]!.trim(), text: quoted[2]!.replace(/\n>\s?/g, " ").trim() }); continue; }
      const labelled = /^\*\*([^*]+?):\*\*\s*([\s\S]*)$/.exec(block);
      if (labelled) {
        const label = labelled[1]!.trim();
        if (TAG_LABELS.has(label)) continue;
        // Recognized extras must never become the summary, even on short legacy stories. Otherwise preserve the original labelled-summary convention.
        if (storySectionKind(label) === "other" && story.points.length === 0 && story.more.length === 0 && summary.length === 0) summary.push(labelled[2]!.trim());
        else story.more.push({ label, text: labelled[2]!.replace(/\s*\n\s*/g, " ").trim() });
        continue;
      }
      if (story.points.length === 0 && story.more.length === 0) summary.push(block.replace(/\s*\n\s*/g, " "));
    }
    story.summary = summary.join(" ");
    return story;
  }).filter((story) => story.title);
}

export function parseQuiz(markdown: string): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  for (const chunk of markdown.replace(/\r\n/g, "\n").split(/\n\s*---+\s*\n/)) {
    let number = 0;
    let question = "";
    const options: string[] = [];
    let answer = -1;
    let explanation = "";
    let from = "";
    for (const block of blocksOf(chunk)) {
      const asked = /^\*\*(\d+)\.\*\*\s*([\s\S]*)$/.exec(block);
      if (asked) { number = Number(asked[1]); question = asked[2]!.replace(/\s*\n\s*/g, " ").trim(); continue; }
      if (/^[-*]\s+\([A-D]\)/.test(block)) {
        for (const line of block.split("\n")) {
          const option = /^[-*]\s+\(([A-D])\)\s*(.*)$/.exec(line.trim());
          if (option) options[option[1]!.charCodeAt(0) - 65] = option[2]!.trim();
        }
        continue;
      }
      const answered = /^\*\*(?:Answer|उत्तर|ਉੱਤਰ):\*\*\s*\(([A-D])\)\s*([\s\S]*)$/.exec(block);
      if (answered) { answer = answered[1]!.charCodeAt(0) - 65; explanation = answered[2]!.replace(/\s*\n\s*/g, " ").trim(); continue; }
      const origin = /^\*([^*]+)\*$/.exec(block);
      if (origin) from = origin[1]!.trim();
    }
    if (question && options.length === 4 && options.every(Boolean) && answer >= 0) questions.push({ number: number || questions.length + 1, question, options, answer, explanation, from });
  }
  return questions;
}
