import { createHash, randomUUID } from "node:crypto";

export const fields = [
  "question",
  "a",
  "b",
  "c",
  "d",
  "answer",
  "explanation",
  "language",
  "ref",
  "subject",
  "chapter",
  "topic",
  "difficulty",
  "type",
  "source",
  "exam",
  "year",
  "questionImage",
  "explanationImage",
  "hint",
  "tags",
  "reference",
] as const;
export type DataRow = Record<(typeof fields)[number], string>;
export type Path = {
  subject: string;
  chapter: string;
  topic: string;
  subjectName: string;
  chapterName: string;
  topicName: string;
};
export type Item = {
  id: string;
  rowNo: number;
  groupId: string;
  data: DataRow;
  fingerprint: string;
  issues: string[];
  duplicate: string | null;
  review: string | null;
  status: string;
  questionId: string | null;
};
export function clean(value: unknown): string {
  return typeof value === "string" || typeof value === "number"
    ? String(value).replaceAll("\0", "").trim()
    : "";
}
const norm = (s: string) => s.toLowerCase().replace(/\s+/gu, " ").trim();
export function normalize(
  input: Partial<DataRow>,
  paths: Path[],
  defaults: Partial<DataRow> = {},
): DataRow {
  const data = Object.fromEntries(
    fields.map((k) => [k, clean(input[k]) || clean(defaults[k])]),
  ) as DataRow;
  const lang = norm(data.language);
  const aliases: Record<string, string> = {
    english: "en",
    hindi: "hi",
    punjabi: "pa",
    ਪੰਜਾਬੀ: "pa",
    हिन्दी: "hi",
    हिंदी: "hi",
  };
  data.language = Object.hasOwn(aliases, lang) ? aliases[lang] : lang;
  data.answer = data.answer.toUpperCase();
  data.difficulty = norm(data.difficulty || "medium").replace(/^./, (s) =>
    s.toUpperCase(),
  );
  data.type = data.type || "mcq_single";
  const match = paths.filter((p) =>
    (["subject", "chapter", "topic"] as const).every(
      (k) =>
        !data[k] ||
        data[k] === p[k] ||
        norm(data[k]) ===
          norm(p[(k + "Name") as "subjectName" | "chapterName" | "topicName"]),
    ),
  );
  if (match.length === 1 && data.topic) {
    const [p] = match;
    data.subject = p.subject;
    data.chapter = p.chapter;
    data.topic = p.topic;
  }
  return data;
}
export function makeItem(data: DataRow, rowNo: number): Item {
  const id = randomUUID();
  return {
    id,
    rowNo,
    groupId: id,
    data,
    fingerprint: "",
    issues: [],
    duplicate: null,
    review: null,
    status: "invalid",
    questionId: null,
  };
}
export const stemKey = (question: string) => norm(question);
export function groups(items: Item[]) {
  const map = new Map<string, Item[]>();
  for (const i of items) {
    const key = i.data.ref ? "ref:" + i.data.ref : i.id;
    const g = map.get(key) ?? [];
    g.push(i);
    map.set(key, g);
  }
  return [...map.values()];
}
export function validate(
  items: Item[],
  paths: Path[],
  bank: Map<string, string>,
) {
  const seen = new Map<string, Item>();
  const locked = new Set(
    items
      .filter((i) => i.status === "approved")
      .map((i) => i.data.ref)
      .filter(Boolean),
  );
  const pending = items.filter(
    (i) => i.status !== "approved" && i.status !== "deleted",
  );
  for (const i of pending) {
    const d = i.data,
      issues: string[] = [],
      key = stemKey(d.question);
    i.fingerprint = createHash("sha256").update(key).digest("hex");
    for (const k of ["question", "a", "b", "c", "d", "explanation"] as const)
      if (!d[k])
        issues.push(
          "Missing " + (k.length === 1 ? "option " + k.toUpperCase() : k),
        );
    if (
      new Set([d.a, d.b, d.c, d.d].map((v) => v.normalize().trim())).size !== 4
    )
      issues.push("Options must be distinct");
    if (!/^[A-D]$/.test(d.answer)) issues.push("Answer must be A–D");
    if (!["en", "hi", "pa"].includes(d.language))
      issues.push("Choose English, Hindi or Punjabi");
    if (!["Easy", "Medium", "Hard"].includes(d.difficulty))
      issues.push("Choose Easy, Medium or Hard");
    if (
      !/^(mcq_single|mcq|single choice|single_choice|single choice mcq)$/i.test(
        d.type,
      )
    )
      issues.push("Only single-choice MCQs are supported");
    if (
      !paths.some(
        (p) =>
          p.topic === d.topic &&
          p.subject === d.subject &&
          p.chapter === d.chapter,
      )
    )
      issues.push("Choose an active taxonomy path");
    for (const k of ["questionImage", "explanationImage"] as const)
      if (d[k] && (!URL.canParse(d[k]) || !/^https:\/\//i.test(d[k])))
        issues.push(k + " requires an HTTPS URL");
    if (locked.has(d.ref))
      issues.push("Reference already approved in this batch");
    i.issues = issues;
    const other = seen.get(key);
    i.duplicate = key
      ? (bank.get(key) ??
        (other && (!d.ref || d.ref !== other.data.ref)
          ? "Row " + other.rowNo
          : null))
      : null;
    if (key && !issues.length && !seen.has(key)) seen.set(key, i);
  }
  for (const g of groups(pending)) {
    const first = g[0],
      unique = new Set(g.map((i) => i.data.language));
    for (const i of g) {
      i.groupId = first.id;
      if (unique.size !== g.length)
        i.issues.push("Repeated language for reference");
      if (
        ["answer", "topic", "subject", "chapter", "difficulty"].some(
          (k) => i.data[k as keyof DataRow] !== first.data[k as keyof DataRow],
        )
      )
        i.issues.push("Linked answers, difficulty and taxonomy must agree");
    }
    const invalid = g.some((i) => i.issues.length),
      duplicate = g.some((i) => i.duplicate && i.duplicate !== i.review);
    for (const i of g) {
      if (invalid && !i.issues.length) i.issues.push("Fix linked row first");
      i.status = invalid ? "invalid" : duplicate ? "duplicate" : "ready";
    }
  }
  return groups(pending.filter((i) => i.status === "ready"));
}
export function promotion(g: Item[]) {
  const base = g.find((i) => i.data.language === "en") ?? g[0],
    d = base.data;
  const options = [d.a, d.b, d.c, d.d],
    correctIndex = "ABCD".indexOf(d.answer);
  return {
    qid: randomUUID(),
    vid: randomUUID(),
    gid: base.groupId,
    base: d,
    options,
    model: {
      kind: "single_choice",
      correctIndex,
      correctOptionKey: d.answer,
      canonicalAnswer: options[correctIndex],
      sourceType: "IMPORTED",
      sourceLanguage: d.language,
      languageGroupId: base.groupId,
      locales: Object.fromEntries(
        g.map(({ data: x }) => [
          x.language,
          {
            source: x.source,
            exam: x.exam,
            year: x.year,
            hint: x.hint,
            tags: x.tags,
            reference: x.reference,
            questionImage: x.questionImage,
            explanationImage: x.explanationImage,
          },
        ]),
      ),
    },
    translations: g.map(({ data: x }) => ({
      id: randomUUID(),
      lang: x.language,
      stem: x.question,
      explanation: x.explanation,
      options: [x.a, x.b, x.c, x.d],
    })),
  };
}
