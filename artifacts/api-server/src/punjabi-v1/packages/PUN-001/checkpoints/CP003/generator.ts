import { related, relevance } from "../../../../core/related";
import { nounRows, pronounRows, agreementRows, objectRows } from "./CP003-contexts";
import { createRng } from "../../../../core/deterministic-rng";
import { semanticHash } from "../../../../core/semantic-hash";
import type { PunjabiDifficulty, PunjabiGeneratedQuestion, PunjabiQuestionFamilyDefinition } from "../../../../core/types";
import { CP003_NOUN_AUTHORITIES, CP003_NOUN_CATEGORY_NAMES, type CP003NounAuthority, type CP003NounCategory } from "./CP003-noun-corpus";
import { CP003_PRONOUN_CONTEXTS, CP003_PRONOUN_CATEGORY_NAMES, type CP003PronounCategory } from "./CP003-pronoun-corpus";
import { CP003_PRONOUN_PARADIGMS, CP003_PRONOUN_RELATION_NAMES, CP003_PRONOUN_INFLECTION_AUTHORITY_COUNT, type CP003PronounRelation } from "./CP003-authorities";

function norm(value: string): string { return value.normalize("NFC").trim(); }
function choose(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  const r = Math.min(k, n - k); let result = 1;
  for (let i = 1; i <= r; i++) result = (result * (n - r + i)) / i;
  return Math.round(result);
}
// Adjacent ranks often change only the last word. A coprime stride
// disperses history retries while still visiting every rank before wrapping.
export function cp003RetryStride(capacity: number): number {
  let stride = Math.max(1, Math.floor(capacity * 0.381966));
  while (stride > 1) {
    let a = capacity, b = stride;
    while (b) [a, b] = [b, a % b];
    if (a === 1) break;
    stride--;
  }
  return stride;
}
// Exam wordings of one task. Selection history matches these families by answer, not stem.
function wording(seed: number, list: readonly string[]): string { return list[ordinal(Math.ceil(seed * 0.618) + seed, list.length)]!; }
function ordinal(seed: number, capacity: number): number {
  if (!Number.isSafeInteger(capacity) || capacity <= 0) throw new Error(`Invalid CP003 capacity ${capacity}`);
  const value = Math.trunc(seed) - 1;
  return ((value % capacity) + capacity) % capacity;
}
function combinationAt<T>(items: readonly T[], k: number, index: number): T[] {
  let rank = ordinal(index + 1, choose(items.length, k));
  const out: T[] = []; let start = 0;
  for (let position = 0; position < k; position++) {
    const remaining = k - position - 1;
    for (let candidate = start; candidate <= items.length - (k - position); candidate++) {
      const block = choose(items.length - candidate - 1, remaining);
      if (rank < block) { out.push(items[candidate]!); start = candidate + 1; break; }
      rank -= block;
    }
  }
  if (out.length !== k) throw new Error(`Unable to unrank CP003 combination k=${k}, index=${index}`);
  return out;
}
function assemble(input: { seed: number; difficulty: PunjabiDifficulty; familyId: string; subtype: string; stem: string; correctAnswer: string; distractors: readonly string[]; explanation: string; authorityIds: readonly string[] }): PunjabiGeneratedQuestion {
  const rng = createRng(`CP003:${input.familyId}:${input.seed}`);
  const correct = norm(input.correctAnswer);
  const distractors = [...new Set(input.distractors.map(norm))].filter((x) => x && x !== correct);
  if (distractors.length < 3) throw new Error(`CP003 ${input.familyId}: fewer than three distinct distractors`);
  const selected = related(correct, input.stem, rng.shuffle(distractors));
  // Balance consecutive source ranks without fixing a target to a letter across cycles.
  const block = Math.floor((input.seed - 1) / 4);
  const positions = createRng(`CP003:positions:${input.familyId}:${block}`).shuffle([0, 1, 2, 3]);
  const options = rng.shuffle(selected);
  options.splice(positions[ordinal(input.seed, 4)]!, 0, correct);
  const fingerprint = `CP003-${semanticHash([input.familyId, input.subtype, input.difficulty, norm(input.stem), correct, [...selected].sort().join("|"), [...input.authorityIds].sort().join(",")])}`;
  return { id: `PUN-001-CP003-${input.familyId}-${fingerprint}`, stem: norm(input.stem), options, correctIndex: options.indexOf(correct), explanation: norm(input.explanation), difficulty: input.difficulty, metadata: { engine: "punjabi-v1", packageId: "PUN-001", cpId: "PUN-001-CP003", familyId: input.familyId, subtype: input.subtype, difficulty: input.difficulty, language: "pa-Guru", seed: input.seed, authorityIds: input.authorityIds, generatorRevision: "2.4.1-choices", fingerprint, lifecycle: "REVIEW_ONLY" } };
}

const NOUN_CATEGORIES = Object.keys(CP003_NOUN_CATEGORY_NAMES) as CP003NounCategory[];
const PRONOUN_CATEGORIES = Object.keys(CP003_PRONOUN_CATEGORY_NAMES) as CP003PronounCategory[];
const NOUN_CATEGORY_LABELS = NOUN_CATEGORIES.map((x) => CP003_NOUN_CATEGORY_NAMES[x]);
const PRONOUN_CATEGORY_LABELS = PRONOUN_CATEGORIES.map((x) => CP003_PRONOUN_CATEGORY_NAMES[x]);
const nounsByCategory = new Map<CP003NounCategory, CP003NounAuthority[]>(NOUN_CATEGORIES.map((c) => [c, CP003_NOUN_AUTHORITIES.filter((x) => x.category === c)]));
const pronounsByCategory = new Map(PRONOUN_CATEGORIES.map((c) => [c, CP003_PRONOUN_CONTEXTS.filter((x) => x.category === c)]));
const PERSON_NUMBER_PARADIGMS = CP003_PRONOUN_PARADIGMS.slice(0, 4);
const RELATIONS = Object.keys(CP003_PRONOUN_RELATION_NAMES) as CP003PronounRelation[];
const NON_KARTA_RELATIONS = RELATIONS.filter((x) => x !== "KARTA");
const INFLECTIONS = CP003_PRONOUN_PARADIGMS.flatMap((p) => RELATIONS.map((r) => ({ id: `${p.id}-${r}`, paradigm: p, relation: r, relationNamePa: CP003_PRONOUN_RELATION_NAMES[r], form: p.forms[r] })));
const REVERSE_INFLECTIONS = CP003_PRONOUN_PARADIGMS.flatMap((p) => NON_KARTA_RELATIONS.map((r) => ({ id: `${p.id}-${r}`, paradigm: p, relation: r, relationNamePa: CP003_PRONOUN_RELATION_NAMES[r], form: p.forms[r] })));

const nounExamples: Readonly<Record<string, string>> = {
  "ਜਥਾ": "ਸ਼ਰਧਾਲੂਆਂ ਦਾ ਜਥਾ ਰਵਾਨਾ ਹੋਇਆ।",
  "ਲੜੀ": "ਮੰਚ ਉੱਤੇ ਦੀਵਿਆਂ ਦੀ ਲੜੀ ਜਗਮਗਾ ਰਹੀ ਸੀ।",
  "ਕਤਾਰ": "ਟਿਕਟ ਲੈਣ ਵਾਲਿਆਂ ਦੀ ਲੰਮੀ ਕਤਾਰ ਲੱਗੀ ਸੀ।",
  "ਵਰਗ": "ਮਜ਼ਦੂਰ ਵਰਗ ਨੇ ਆਪਣੀਆਂ ਮੰਗਾਂ ਰੱਖੀਆਂ।",
  "ਟੁਕੜੀ": "ਫ਼ੌਜ ਦੀ ਇੱਕ ਟੁਕੜੀ ਸਰਹੱਦ ਵੱਲ ਰਵਾਨਾ ਹੋਈ।",
  "ਦਲ": "ਬਚਾਅ ਦਲ ਨੇ ਤਿੰਨ ਯਾਤਰੀਆਂ ਨੂੰ ਬਚਾਇਆ।",
  "ਸੰਗਤ": "ਗੁਰਦੁਆਰੇ ਵਿੱਚ ਸੰਗਤ ਜੁੜੀ ਸੀ।",
  "ਜਮਾਤ": "ਸਾਰੀ ਜਮਾਤ ਨੇ ਰਲ ਕੇ ਗੀਤ ਗਾਇਆ।",
  "ਗੁੱਛਾ": "ਵੇਲ ਨਾਲ ਅੰਗੂਰਾਂ ਦਾ ਗੁੱਛਾ ਲਟਕ ਰਿਹਾ ਸੀ।",
  "ਢੇਰ": "ਵਿਹੜੇ ਵਿੱਚ ਸੁੱਕੇ ਪੱਤਿਆਂ ਦਾ ਢੇਰ ਸੀ।",
  "ਗੱਠਰ": "ਕਿਸਾਨ ਨੇ ਲੱਕੜਾਂ ਦਾ ਗੱਠਰ ਬੰਨ੍ਹਿਆ।",
  "ਕਾਫ਼ਲਾ": "ਊਠਾਂ ਦਾ ਕਾਫ਼ਲਾ ਮਾਰੂਥਲ ਵਿੱਚੋਂ ਲੰਘਿਆ।",
  "ਪਾਰਾ": "ਪੁਰਾਣੇ ਥਰਮਾਮੀਟਰ ਵਿੱਚ ਪਾਰਾ ਸੀ।",
  "ਚਾਹ": "ਕੇਤਲੀ ਵਿੱਚ ਚਾਹ ਉਬਲ ਰਹੀ ਹੈ।",
  "ਚਾਂਦੀ": "ਸੁਨਿਆਰੇ ਨੇ ਗਹਿਣੇ ਬਣਾਉਣ ਲਈ ਚਾਂਦੀ ਖ਼ਰੀਦੀ।",
  "ਸ਼ਕਤੀ": "ਏਕਤਾ ਵਿੱਚ ਬਹੁਤ ਸ਼ਕਤੀ ਹੁੰਦੀ ਹੈ।",
  "ਮਿਠਾਸ": "ਉਸ ਦੀ ਆਵਾਜ਼ ਵਿੱਚ ਮਿਠਾਸ ਹੈ।",
  "ਸਰਦੀ": "ਮੈਨੂੰ ਬਹੁਤ ਸਰਦੀ ਲੱਗ ਰਹੀ ਹੈ।",
  "ਗਰਮੀ": "ਦੁਪਹਿਰ ਵੇਲੇ ਗਰਮੀ ਵਧ ਗਈ।",
  "ਪੰਜਾਬ": "ਸਤਲੁਜ ਪੰਜਾਬ ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ।", "ਭਾਰਤ": "ਭਾਰਤ ਦੀ ਰਾਜਧਾਨੀ ਨਵੀਂ ਦਿੱਲੀ ਹੈ।",
  "ਚੰਡੀਗੜ੍ਹ": "ਸਾਡੀ ਬੱਸ ਚੰਡੀਗੜ੍ਹ ਪਹੁੰਚ ਗਈ।", "ਰਾਵੀ": "ਰਾਵੀ ਦੇ ਕੰਢੇ ਇੱਕ ਪਿੰਡ ਹੈ।",
  "ਮੁੰਡਾ": "ਇੱਕ ਮੁੰਡਾ ਮੈਦਾਨ ਵਿੱਚ ਦੌੜ ਰਿਹਾ ਸੀ।", "ਕਿਸਾਨ": "ਕਿਸਾਨ ਖੇਤ ਵਿੱਚ ਕਣਕ ਬੀਜ ਰਿਹਾ ਸੀ।",
  "ਅਧਿਆਪਕ": "ਅਧਿਆਪਕ ਨੇ ਕਵਿਤਾ ਪੜ੍ਹ ਕੇ ਸੁਣਾਈ।", "ਘੋੜਾ": "ਘੋੜਾ ਤੇਜ਼ ਦੌੜਦਾ ਹੈ।",
  "ਭੀੜ": "ਮੇਲੇ ਵਿੱਚ ਬਹੁਤ ਭੀੜ ਸੀ।", "ਝੁੰਡ": "ਪੰਛੀਆਂ ਦਾ ਝੁੰਡ ਉੱਡ ਗਿਆ।",
  "ਟੀਮ": "ਸਾਡੀ ਟੀਮ ਨੇ ਮੈਚ ਜਿੱਤ ਲਿਆ।", "ਬੇੜਾ": "ਜਹਾਜ਼ਾਂ ਦਾ ਬੇੜਾ ਬੰਦਰਗਾਹ ਤੋਂ ਰਵਾਨਾ ਹੋਇਆ।",
  "ਪਾਣੀ": "ਘੜੇ ਵਿੱਚ ਥੋੜ੍ਹਾ ਪਾਣੀ ਬਚਿਆ ਸੀ।", "ਦੁੱਧ": "ਦੁੱਧ ਉਬਲ ਰਿਹਾ ਹੈ।",
  "ਸੋਨਾ": "ਸੁਨਿਆਰੇ ਨੇ ਸੋਨਾ ਪਿਘਲਾਇਆ।", "ਕੱਚ": "ਖਿੜਕੀ ਵਿੱਚ ਨਵਾਂ ਕੱਚ ਲੱਗਿਆ ਹੈ।",
  "ਖ਼ੁਸ਼ੀ": "ਨਤੀਜਾ ਸੁਣ ਕੇ ਮੈਨੂੰ ਬਹੁਤ ਖ਼ੁਸ਼ੀ ਹੋਈ।", "ਬਚਪਨ": "ਮੇਰਾ ਬਚਪਨ ਪਿੰਡ ਵਿੱਚ ਬੀਤਿਆ।",
  "ਡਰ": "ਬੱਚੇ ਦਾ ਡਰ ਦੂਰ ਹੋ ਗਿਆ।", "ਇਮਾਨਦਾਰੀ": "ਲੋਕ ਉਸ ਦੀ ਇਮਾਨਦਾਰੀ ਦੀ ਕਦਰ ਕਰਦੇ ਹਨ।",
};
const nounReason = {
  NIJJ: "ਕਿਸੇ ਖ਼ਾਸ ਵਿਅਕਤੀ, ਥਾਂ, ਸੰਸਥਾ ਜਾਂ ਚੀਜ਼ ਦਾ ਨਾਂ ਹੈ",
  JATI: "ਆਪਣੀ ਕਿਸਮ ਦੇ ਕਿਸੇ ਵੀ ਜੀਵ, ਥਾਂ ਜਾਂ ਚੀਜ਼ ਲਈ ਵਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ",
  IKATH: "ਕਈ ਜੀਵਾਂ ਜਾਂ ਚੀਜ਼ਾਂ ਦੇ ਸਮੂਹ ਦਾ ਨਾਂ ਹੈ",
  VASTU: "ਕਿਸੇ ਪਦਾਰਥ ਦਾ ਨਾਂ ਹੈ",
  BHAV: "ਕਿਸੇ ਭਾਵ, ਗੁਣ ਜਾਂ ਅਵਸਥਾ ਦਾ ਨਾਂ ਹੈ",
};
function nounNote(t: CP003NounAuthority) {
  return `‘${t.word}’ ${nounReason[t.category]}। ਇਸ ਲਈ ਇਹ ${t.categoryNamePa} ਹੈ।`;
}
type Context = (typeof CP003_PRONOUN_CONTEXTS)[number];
function marked(t: Context) {
  return t.sentence.replace(t.target, `‘${t.target}’`);
}
function pronounNote(t: Context) {
  const reason = {
    PURAKH: "ਵਿਅਕਤੀ ਦੇ ਨਾਂ ਦੀ ਥਾਂ ਆਇਆ ਹੈ",
    NIJJ: "ਕੰਮ ਕਰਨ ਵਾਲੇ ਵੱਲ ਹੀ ਮੁੜ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ",
    NISHCHAY: "ਕਿਸੇ ਖ਼ਾਸ ਜੀਅ ਜਾਂ ਚੀਜ਼ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ",
    ANISHCHAY: "ਕਿਸੇ ਖ਼ਾਸ ਜੀਅ ਜਾਂ ਚੀਜ਼ ਦੀ ਪਛਾਣ ਨਹੀਂ ਦੱਸਦਾ",
    SAMBANDH: "ਵਾਕ ਦੇ ਪਹਿਲੇ ਹਿੱਸੇ ਨੂੰ ਦੂਜੇ ਹਿੱਸੇ ਨਾਲ ਜੋੜਦਾ ਹੈ",
    PRASHAN: "ਕਿਸੇ ਜੀਅ ਜਾਂ ਚੀਜ਼ ਬਾਰੇ ਸਵਾਲ ਪੁੱਛਣ ਲਈ ਵਰਤਿਆ ਗਿਆ ਹੈ",
  }[t.category];
  return `‘${t.target}’ ${reason}। ਇਸ ਲਈ ਇਹ ${t.categoryNamePa} ਹੈ।`;
}
const subjects: Readonly<Record<string, string>> = {
  "PAR-01": "___ ਕੱਲ੍ਹ ਸਕੂਲ ਜਾਵਾਂਗਾ।",
  "PAR-02": "___ ਕੱਲ੍ਹ ਸਕੂਲ ਜਾਵਾਂਗੇ।",
  "PAR-03": "___ ਕੱਲ੍ਹ ਸਕੂਲ ਜਾਵੇਂਗਾ।",
  "PAR-04": "___ ਕੱਲ੍ਹ ਸਕੂਲ ਜਾਓਗੇ।",
  "PAR-05": "___ ਮੇਰੀ ਕਿਤਾਬ ਹੈ।",
  "PAR-06": "___ ਮੇਰਾ ਭਰਾ ਹੈ।",
  "PAR-07": "___ ਮੇਰੀਆਂ ਕਿਤਾਬਾਂ ਹਨ।",
  "PAR-08": "___ ਮੇਰੇ ਭਰਾ ਹਨ।",
};
function usage(t: (typeof INFLECTIONS)[number]) {
  const form = t.form.split(" / ")[0]!;
  switch (t.relation) {
    case "KARTA": return subjects[t.paradigm.id]!.replace("___", form);
    case "KARAM": return `ਅਧਿਆਪਕ ਨੇ ${form} ਬੁਲਾਇਆ।`;
    case "SAMBANDH": return `ਇਹ ${form} ਬੈਗ ਹੈ।`;
    case "APADAN": return `${form} ਇੱਕ ਗ਼ਲਤੀ ਹੋ ਗਈ।`;
    case "SAATH": return `ਬੱਚੇ ${form} ਖੇਡਦੇ ਹਨ।`;
  }
}
const role = {
  KARTA: "ਕੰਮ ਕੌਣ ਕਰਦਾ ਹੈ",
  KARAM: "ਕਿਸ ਨੂੰ",
  SAMBANDH: "ਕਿਸ ਦਾ, ਕਿਸ ਦੀ ਜਾਂ ਕਿਸ ਦੇ",
  APADAN: "ਕਿਸ ਤੋਂ",
  SAATH: "ਕਿਸ ਨਾਲ",
};
export function generateCP003F01(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Easy") throw new Error("CP003 F01 supports Easy only");
  const t = CP003_NOUN_AUTHORITIES[ordinal(seed, 225)]!;
  const example = nounExamples[t.word];
  return assemble({ seed, difficulty, familyId: "F01", subtype: "NOUN_CATEGORY_RECOGNITION", stem: example ? `“${example}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${t.word}’ ਕਿਸ ਕਿਸਮ ਦਾ ਨਾਂਵ ਹੈ?` : `‘${t.word}’ ਕਿਸ ਕਿਸਮ ਦਾ ਨਾਂਵ ਹੈ?`, correctAnswer: t.categoryNamePa, distractors: NOUN_CATEGORY_LABELS.filter((x) => x !== t.categoryNamePa), explanation: nounNote(t), authorityIds: [t.id] });
}
export function generateCP003F02(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Easy") throw new Error("CP003 F02 supports Easy only");
  const t = CP003_PRONOUN_CONTEXTS[ordinal(seed, 60)]!;
  return assemble({ seed, difficulty, familyId: "F02", subtype: "PRONOUN_CATEGORY_IN_CONTEXT", stem: `“${t.sentence}”\nਇਸ ਵਾਕ ਵਿੱਚ ‘${t.target}’ ਕਿਸ ਕਿਸਮ ਦਾ ਪੜਨਾਂਵ ਹੈ?`, correctAnswer: t.categoryNamePa, distractors: PRONOUN_CATEGORY_LABELS.filter((x) => x !== t.categoryNamePa), explanation: pronounNote(t), authorityIds: [t.id] });
}
export function generateCP003F03(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Easy") throw new Error("CP003 F03 supports Easy only");
  const rank = ordinal(seed, PERSON_NUMBER_PARADIGMS.length * 3);
  const t = PERSON_NUMBER_PARADIGMS[rank % PERSON_NUMBER_PARADIGMS.length]!;
  const example = [
    ["ਮੈਂ ਅੱਜ ਆਪਣੀ ਕਿਤਾਬ ਘਰ ਭੁੱਲ ਆਈ ਹਾਂ।", "ਬੋਲਣ ਵਾਲੀ ਕੁੜੀ ਸਿਰਫ਼ ਆਪਣੇ ਬਾਰੇ ਗੱਲ ਕਰ ਰਹੀ ਹੈ।"],
    ["ਅਸੀਂ ਤਿੰਨੇ ਇਕੱਠੇ ਸਕੂਲ ਜਾਂਦੇ ਹਾਂ।", "ਬੋਲਣ ਵਾਲਾ ਆਪਣੇ ਨਾਲ ਦੋ ਹੋਰ ਜਣਿਆਂ ਨੂੰ ਵੀ ਸ਼ਾਮਲ ਕਰਦਾ ਹੈ।"],
    ["ਤੂੰ ਮੇਰੇ ਨਾਲ ਮੇਲੇ ਚੱਲੇਂਗੀ?", "ਇਹ ਸਵਾਲ ਇੱਕੋ ਕੁੜੀ ਨੂੰ ਪੁੱਛਿਆ ਗਿਆ ਹੈ।"],
    ["ਤੁਸੀਂ ਦੋਵੇਂ ਆਪਣੀਆਂ ਕਾਪੀਆਂ ਲੈ ਆਓ।", "‘ਦੋਵੇਂ’ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਹਦਾਇਤ ਦੋ ਜਣਿਆਂ ਨੂੰ ਦਿੱਤੀ ਗਈ ਹੈ।"],
    ["ਮੇਲੇ ਵਿੱਚ ਮੈਂ ਪਹਿਲੀ ਵਾਰ ਚਰਖਾ ਚਲਾਇਆ।", "‘ਮੈਂ’ ਨਾਲ ਇੱਕ ਜਣਾ ਆਪਣਾ ਤਜਰਬਾ ਦੱਸ ਰਿਹਾ ਹੈ।"],
    ["ਕੱਲ੍ਹ ਅਸੀਂ ਦੋਵੇਂ ਲਾਇਬ੍ਰੇਰੀ ਜਾਵਾਂਗੀਆਂ।", "ਬੋਲਣ ਵਾਲੀ ਆਪਣੇ ਨਾਲ ਇੱਕ ਹੋਰ ਜਣੀ ਨੂੰ ਸ਼ਾਮਲ ਕਰਦੀ ਹੈ।"],
    ["ਰਵੀ, ਤੂੰ ਇਹ ਚਿੱਤਰ ਕਦੋਂ ਬਣਾਇਆ ਸੀ?", "ਸਵਾਲ ਸਿੱਧਾ ਰਵੀ ਨੂੰ ਪੁੱਛਿਆ ਹੈ। ਸੁਣਨ ਵਾਲਾ ਇੱਕ ਜਣਾ ਹੈ।"],
    ["ਬੱਚਿਓ, ਤੁਸੀਂ ਸਾਰੇ ਕਤਾਰ ਵਿੱਚ ਖੜ੍ਹੇ ਹੋ ਜਾਓ।", "‘ਬੱਚਿਓ’ ਤੇ ‘ਸਾਰੇ’ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਗੱਲ ਕਈ ਬੱਚਿਆਂ ਨਾਲ ਹੋ ਰਹੀ ਹੈ।"],
  ][rank - PERSON_NUMBER_PARADIGMS.length];
  const correct = `${t.personPa} — ${t.numberPa}`;
  return assemble({ seed, difficulty, familyId: "F03", subtype: "PRONOUN_PERSON_NUMBER", stem: example ? `“${example[0]}” ਇਸ ਵਾਕ ਵਿੱਚ ‘${t.labelPa}’ ਕਿਹੜੇ ਪੁਰਖ ਤੇ ਵਚਨ ਵਿੱਚ ਵਰਤਿਆ ਗਿਆ ਹੈ?` : `${t.id === 'PAR-04' ? '“ਤੁਸੀਂ ਸਾਰੇ ਇੱਥੇ ਬੈਠੋ।” ਇਸ ਵਾਕ ਵਿੱਚ ' : ''}ਪੜਨਾਂਵ ‘${t.labelPa}’ ਦਾ ਪੁਰਖ ਅਤੇ ਵਚਨ ਚੁਣੋ।`, correctAnswer: correct, distractors: PERSON_NUMBER_PARADIGMS.map((x) => `${x.personPa} — ${x.numberPa}`).filter((x) => x !== correct), explanation: example ? `${example[1]} ਇਸ ਲਈ ‘${t.labelPa}’ ਦਾ ਪੁਰਖ ਤੇ ਵਚਨ ਹੈ — ${correct}।` : `‘${t.labelPa}’ ${t.id === "PAR-01" || t.id === "PAR-02" ? "ਬੋਲਣ ਵਾਲੇ" : "ਸੁਣਨ ਵਾਲੇ"} ਲਈ ਵਰਤਿਆ ਗਿਆ ਹੈ। ${t.id === "PAR-04" ? "‘ਸਾਰੇ’ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਗੱਲ ਕਈ ਜਣਿਆਂ ਨਾਲ ਹੋ ਰਹੀ ਹੈ। " : ""}ਇਸ ਲਈ ਸਹੀ ਉੱਤਰ ਹੈ ${correct}।`, authorityIds: [t.id] });
}
export function generateCP003F04(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP003 F04 supports Medium only");
  const t = CP003_NOUN_AUTHORITIES[ordinal(seed, 225)]!;
  const score = relevance(t.word, "");
  const rng = createRng("CP003:membership:" + seed);
  const others = NOUN_CATEGORIES.filter(c => c !== t.category).map(c => {
    const candidates = rng.shuffle(nounsByCategory.get(c)!).map(x => x.word);
    return candidates.map(word => ({word, weight:score(word)}))
      .sort((a,b) => b.weight-a.weight)[0]!.word;
  });
  return assemble({ seed, difficulty, familyId: "F04", subtype: "NOUN_CATEGORY_MEMBERSHIP", stem: wording(seed, [`ਹੇਠਾਂ ਦਿੱਤੇ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ${t.categoryNamePa} ਹੈ?`, `ਦਿੱਤੇ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ ${t.categoryNamePa} ਚੁਣੋ।`, `ਇਹਨਾਂ ਵਿੱਚੋਂ ${t.categoryNamePa} ਪਛਾਣੋ।`, `ਕਿਹੜਾ ਸ਼ਬਦ ${t.categoryNamePa} ਵਜੋਂ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?`]), correctAnswer: t.word, distractors: others, explanation: nounNote(t), authorityIds: [t.id] });
}
export function generateCP003F05(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP003 F05 supports Medium only");
  const trioCount = choose(45, 3); const perCategory = trioCount * 180; const rank = ordinal(seed, 5 * perCategory);
  const category = NOUN_CATEGORIES[Math.floor(rank / perCategory)]!; const local = rank % perCategory;
  const trio = combinationAt(nounsByCategory.get(category)!, 3, Math.floor(local / 180));
  const outlier = CP003_NOUN_AUTHORITIES.filter((x) => x.category !== category)[local % 180]!;
  return assemble({ seed, difficulty, familyId: "F05", subtype: "NOUN_ODD_ONE_OUT", stem: wording(seed, ["ਕਿਹੜਾ ਸ਼ਬਦ ਬਾਕੀ ਤਿੰਨਾਂ ਤੋਂ ਵੱਖਰੀ ਕਿਸਮ ਦਾ ਨਾਂਵ ਹੈ?", `ਕਿਹੜਾ ਸ਼ਬਦ ${CP003_NOUN_CATEGORY_NAMES[category]} ਨਹੀਂ ਹੈ?`, "ਨਾਂਵ ਦੀ ਕਿਸਮ ਪੱਖੋਂ ਬੇਮੇਲ ਸ਼ਬਦ ਚੁਣੋ।"]), correctAnswer: outlier.word, distractors: trio.map((x) => x.word), explanation: `${trio.map(x => x.word).join(", ")} ਇੱਕੋ ਕਿਸਮ ਦੇ ਨਾਂਵ ਹਨ (${CP003_NOUN_CATEGORY_NAMES[category]})। ${nounNote(outlier)}`, authorityIds: [...trio.map((x) => x.id), outlier.id] });
}
export function generateCP003F06(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP003 F06 supports Medium only");
  const t = CP003_PRONOUN_CONTEXTS[ordinal(seed, 60)]!;
  const distractors = PRONOUN_CATEGORIES.filter((x) => x !== t.category).map((c, i) => pronounsByCategory.get(c)![ordinal(seed + i * 7, 10)]!).map(marked);
  return assemble({ seed, difficulty, familyId: "F06", subtype: "PRONOUN_CATEGORY_SENTENCE_SELECTION", stem: wording(seed, [`ਕਿਹੜੇ ਵਾਕ ਵਿੱਚ ਉਧਰਣ ਚਿੰਨ੍ਹਾਂ ਵਿਚਲਾ ਹਿੱਸਾ ${t.categoryNamePa} ਹੈ?`, `${t.categoryNamePa} ਦੀ ਵਰਤੋਂ ਕਿਸ ਵਾਕ ਦੇ ਚਿੰਨ੍ਹਿਤ ਹਿੱਸੇ ਵਿੱਚ ਹੋਈ ਹੈ?`, `ਚਿੰਨ੍ਹਿਤ ਸ਼ਬਦ ਕਿਸ ਵਾਕ ਵਿੱਚ ${t.categoryNamePa} ਵਜੋਂ ਆਇਆ ਹੈ?`]), correctAnswer: marked(t), distractors, explanation: pronounNote(t), authorityIds: [t.id] });
}
// Contrast all four person/number or distance/number forms of the same relation.
function parallelForms(t: (typeof INFLECTIONS)[number]) {
  const personal = PERSON_NUMBER_PARADIGMS.includes(t.paradigm);
  return personal ? PERSON_NUMBER_PARADIGMS : CP003_PRONOUN_PARADIGMS.slice(4);
}
export function generateCP003F07(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP003 F07 supports Medium only");
  const t = INFLECTIONS[ordinal(seed, INFLECTIONS.length)]!;
  const distractors = t.relation === "KARTA" && !PERSON_NUMBER_PARADIGMS.includes(t.paradigm)
    ? [t.form === "ਇਹ" ? "ਉਹ" : "ਇਹ", ...createRng("CP003:subject:" + seed).pickDistinct(PERSON_NUMBER_PARADIGMS.map(p => p.forms.KARTA), 2)]
    : parallelForms(t).filter(x => x.id !== t.paradigm.id).map(x => x.forms[t.relation]);
  return assemble({ seed, difficulty, familyId: "F07", subtype: "PRONOUN_INFLECTION_FORWARD", stem: t.relation === "KARTA"
    ? `“${subjects[t.paradigm.id]}”\nਖ਼ਾਲੀ ਥਾਂ ਲਈ ${!PERSON_NUMBER_PARADIGMS.includes(t.paradigm) ? (t.paradigm.personPa.includes("ਨੇੜਲਾ") ? "ਨੇੜੇ ਦੀ ਚੀਜ਼ ਜਾਂ ਚੀਜ਼ਾਂ ਵੱਲ" : "ਦੂਰ ਖੜ੍ਹੇ ਵਿਅਕਤੀ ਜਾਂ ਵਿਅਕਤੀਆਂ ਵੱਲ") + " ਇਸ਼ਾਰਾ ਕਰਨ ਲਈ" : "ਕਿਰਿਆ ਅਨੁਸਾਰ"} ਢੁਕਵਾਂ ਪੜਨਾਂਵ ਚੁਣੋ।`
    : `‘${t.paradigm.labelPa}’ ਦਾ ${t.relationNamePa} ਕਿਹੜਾ ਹੈ?`, correctAnswer: t.form, distractors, explanation: `“${usage(t)}” ਇੱਥੇ ‘${t.form.split(" / ")[0]}’ ${t.relationNamePa} ਹੈ।`, authorityIds: [t.id] });
}
export function generateCP003F08(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Medium") throw new Error("CP003 F08 supports Medium only");
  const t = REVERSE_INFLECTIONS[ordinal(seed, REVERSE_INFLECTIONS.length)]!;
  return assemble({ seed, difficulty, familyId: "F08", subtype: "PRONOUN_INFLECTION_REVERSE", stem: `‘${t.form}’ ਰੂਪ ਕਿਸ ਪੜਨਾਂਵ ਨਾਲ ਸੰਬੰਧਿਤ ਹੈ?`, correctAnswer: t.paradigm.labelPa, distractors: parallelForms(t).filter((x) => x.id !== t.paradigm.id).map((x) => x.labelPa), explanation: `“${usage(t)}” ਇੱਥੇ ‘${role[t.relation]}?’ ਦਾ ਜਵਾਬ ‘${t.form.split(" / ")[0]}’ ਹੈ। ਇਹ ‘${t.paradigm.labelPa}’ ਦਾ ਰੂਪ ਹੈ।`, authorityIds: [t.id] });
}
export function generateCP003F09(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Hard") throw new Error("CP003 F09 supports Hard only");
  const pairCount = choose(45, 2); const rank = ordinal(seed, 5 * pairCount); const category = NOUN_CATEGORIES[Math.floor(rank / pairCount)]!;
  const pair = combinationAt(nounsByCategory.get(category)!, 2, rank % pairCount); const others = createRng("CP003:foil:" + seed).shuffle(NOUN_CATEGORIES.filter(x => x !== category));
  const pick = (c: CP003NounCategory, offset: number) => nounsByCategory.get(c)![ordinal(seed + offset, 45)]!.word;
  const distractors = [`${pick(others[0]!, 3)} — ${pick(others[1]!, 9)}`, `${pair[0]!.word} — ${pick(others[1]!, 9)}`, `${pick(others[0]!, 3)} — ${pair[1]!.word}`];
  return assemble({ seed, difficulty, familyId: "F09", subtype: "NOUN_SAME_CATEGORY_PAIR", stem: wording(seed, [`ਕਿਹੜੇ ਜੋੜੇ ਦੇ ਦੋਵੇਂ ਸ਼ਬਦ ${CP003_NOUN_CATEGORY_NAMES[category]} ਹਨ?`, `ਦੋਵੇਂ ਸ਼ਬਦ ${CP003_NOUN_CATEGORY_NAMES[category]} ਹੋਣ, ਅਜਿਹਾ ਜੋੜਾ ਚੁਣੋ।`, `ਕਿਹੜਾ ਜੋੜਾ ਸਿਰਫ਼ ${CP003_NOUN_CATEGORY_NAMES[category]} ਦਾ ਹੈ?`]), correctAnswer: `${pair[0]!.word} — ${pair[1]!.word}`, distractors, explanation: `‘${pair[0]!.word}’ ਅਤੇ ‘${pair[1]!.word}’ ਦੋਵੇਂ ${CP003_NOUN_CATEGORY_NAMES[category]} ਹਨ। ਇਹਨਾਂ ਵਿੱਚੋਂ ਹਰ ਸ਼ਬਦ ${nounReason[category]}।`, authorityIds: pair.map((x) => x.id) });
}
// Each half appears twice, so knowing only one classification leaves two choices.
function pairedChoices(a: string, b: string, left: string[], right: string[], seed: number) {
  const rng = createRng("CP003:pair:" + seed);
  const x = rng.pickOne(left.filter(v => v !== a && v !== b));
  const y = rng.pickOne(right.filter(v => v !== a && v !== b && v !== x));
  return [a, x].flatMap(l => [b, y].map(r => l + " — " + r));
}
export function generateCP003F10(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Hard") throw new Error("CP003 F10 supports Hard only");
  const rank = ordinal(seed, 1500); const cats = combinationAt(PRONOUN_CATEGORIES, 2, Math.floor(rank / 100)); const local = rank % 100;
  const left = pronounsByCategory.get(cats[0]!)![Math.floor(local / 10)]!; const right = pronounsByCategory.get(cats[1]!)![local % 10]!;
  const [first, second] = createRng(`CP003:F10:ORDER:${seed}`).shuffle([left, right]) as [Context, Context];
  const correct = `${first.categoryNamePa} — ${second.categoryNamePa}`;
  const labels = pairedChoices(first.categoryNamePa, second.categoryNamePa, PRONOUN_CATEGORY_LABELS, PRONOUN_CATEGORY_LABELS, seed);
  return assemble({ seed, difficulty, familyId: "F10", subtype: "TWO_SENTENCE_PRONOUN_CLASSIFICATION", stem: `ਹੇਠ ਲਿਖੇ ਵਾਕ ਪੜ੍ਹੋ:\n1. ${marked(first)}\n2. ${marked(second)}\nਹਵਾਲਾ ਚਿੰਨ੍ਹਾਂ ਵਿੱਚ ਦਿੱਤੇ ਪੜਨਾਂਵਾਂ ਦੀਆਂ ਕਿਸਮਾਂ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`, correctAnswer: correct, distractors: labels.filter((x) => x !== correct), explanation: `ਪਹਿਲਾ ਵਾਕ — ${pronounNote(first)}\nਦੂਜਾ ਵਾਕ — ${pronounNote(second)}`, authorityIds: [first.id, second.id] });
}
export function generateCP003F11(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Hard") throw new Error("CP003 F11 supports Hard only");
  const rank = ordinal(seed, 225 * 60); const noun = CP003_NOUN_AUTHORITIES[Math.floor(rank / 60)]!; const pronoun = CP003_PRONOUN_CONTEXTS[rank % 60]!;
  const correct = `${noun.categoryNamePa} — ${pronoun.categoryNamePa}`;
  const labels = pairedChoices(noun.categoryNamePa, pronoun.categoryNamePa, NOUN_CATEGORY_LABELS, PRONOUN_CATEGORY_LABELS, seed);
  return assemble({ seed, difficulty, familyId: "F11", subtype: "MIXED_NOUN_PRONOUN_CLASSIFICATION", stem: `“${pronoun.sentence}”\nਨਾਂਵ ‘${noun.word}’ ਅਤੇ ਇਸ ਵਾਕ ਵਿੱਚ ਆਏ ਪੜਨਾਂਵ ‘${pronoun.target}’ ਦੀ ਕਿਸਮ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`, correctAnswer: correct, distractors: labels.filter((x) => x !== correct), explanation: `${nounNote(noun)}\n${pronounNote(pronoun)}`, authorityIds: [noun.id, pronoun.id] });
}
export function generateCP003F12(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion {
  if (difficulty !== "Hard") throw new Error("CP003 F12 supports Hard only");
  const rank = ordinal(seed, 911250); const cats = combinationAt(NOUN_CATEGORIES, 3, Math.floor(rank / (45 * 45 * 45))); const local = rank % (45 * 45 * 45);
  const indices = [Math.floor(local / (45 * 45)), Math.floor(local / 45) % 45, local % 45];
  const items = createRng(`CP003:F12:ORDER:${seed}`).shuffle(cats.map((c, i) => nounsByCategory.get(c)![indices[i]!]!));
  const correct = items.map((x) => x.categoryNamePa).join(" — ");
  // Swap two positions and vary the remaining one independently. Each label
  // occurs twice in its column and all four triples contain distinct classes.
  const rng = createRng("CP003:triple:" + seed);
  const classes = items.map(item => item.categoryNamePa);
  const [i, j, k] = rng.shuffle([0, 1, 2]) as [number, number, number];
  const alternative = rng.pickOne(NOUN_CATEGORY_LABELS.filter(label => !classes.includes(label)));
  const swapped = [...classes];
  swapped[i] = classes[j]!;
  swapped[j] = classes[i]!;
  const labels = [classes, swapped].flatMap(row => {
    const other = [...row];
    other[k] = alternative;
    return [row.join(" — "), other.join(" — ")];
  });
  return assemble({ seed, difficulty, familyId: "F12", subtype: "THREE_NOUN_CLASSIFICATION", stem: `ਨਾਂਵਾਂ ${items.map((x) => `‘${x.word}’`).join(", ")} ਦੀ ਕਿਸਮ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।`, correctAnswer: correct, distractors: labels.filter((x) => x !== correct), explanation: items.map(nounNote).join("\n"), authorityIds: items.map((x) => x.id) });
}

// Each context has one marked span. Pair only different classes within a taxonomy.
const nounTasks = nounRows.map(([id, category, target, sentence]) => {
  const label = CP003_NOUN_CATEGORY_NAMES[category];
  return { id: "CP003-" + id, category, target, sentence, label,
    reason: nounNote({id, category, categoryNamePa: label, word: target, sourceStatus:"REVIEW_PENDING"}) };
});
const pronounTasks = pronounRows.map(([id, category, target, sentence]) => {
  const label = CP003_PRONOUN_CATEGORY_NAMES[category];
  return { id: "CP003-" + id, category, target, sentence, label,
    reason: pronounNote({id, category, categoryNamePa: label, target, sentence, sourceStatus:"REVIEW_PENDING"}) };
});
type Task = typeof nounTasks[number] | typeof pronounTasks[number];
function combinations(left: Task[], right: Task[]) {
  return left.flatMap((a,i) => right.flatMap((b,j) =>
    left !== right || (i < j && a.category !== b.category) ? [[a,b] as const] : []));
}
const pairTasks = {
  F18: combinations(nounTasks, pronounTasks),
  F19: combinations(nounTasks, nounTasks),
  F20: combinations(pronounTasks, pronounTasks),
};
const knownNouns = new Set(CP003_NOUN_AUTHORITIES.map(n => n.word));
const newNouns = nounTasks.filter(t => !knownNouns.has(t.target));
const contextLimits = {
  F14: newNouns.length, F15: pronounTasks.length,
  F16: agreementRows.length, F17: objectRows.length,
  F18: pairTasks.F18.length, F19: pairTasks.F19.length, F20: pairTasks.F20.length,
};
export const contextCount = nounTasks.length + pronounTasks.length + agreementRows.length + objectRows.length;
export const contextCapacity = Object.values(contextLimits).reduce((a,b) => a+b, 0);
const highlight = (t: Task) => t.sentence.replace(t.target, "‘" + t.target + "’");
const forms = ["ਪੁਲਿੰਗ ਇਕਵਚਨ", "ਇਸਤਰੀ ਲਿੰਗ ਇਕਵਚਨ", "ਪੁਲਿੰਗ ਬਹੁਵਚਨ", "ਇਸਤਰੀ ਲਿੰਗ ਬਹੁਵਚਨ"];
function contextFamily(familyId: keyof typeof contextLimits, subtype: string, name: string, level: PunjabiDifficulty): PunjabiQuestionFamilyDefinition {
  return { familyId, subtype, name, targetDifficulties: [level], generate(seed, difficulty) {
    if (difficulty !== level) throw new Error("CP003 " + familyId + " supports " + level + " only");
    const i = ordinal(seed, contextLimits[familyId]);
    const common = {familyId, subtype, seed, difficulty};
    if (familyId === "F14" || familyId === "F15") {
      const noun = familyId === "F14";
      const t = (noun ? newNouns : pronounTasks)[i]!;
      const labels = noun ? NOUN_CATEGORY_LABELS : PRONOUN_CATEGORY_LABELS;
      return assemble({...common, stem: "“" + highlight(t) + "”\n‘" + t.target + "’ ਇੱਥੇ ਕਿਸ ਕਿਸਮ ਦਾ " + (noun ? "ਨਾਂਵ" : "ਪੜਨਾਂਵ") + " ਹੈ?",
        correctAnswer: t.label, distractors: labels.filter(v => v !== t.label),
        explanation: t.reason, authorityIds: [t.id]});
    }
    if (familyId === "F16" || familyId === "F17") {
      const possessive = familyId === "F16";
      const [id, base, correctAnswer, sentence] = (possessive ? agreementRows : objectRows)[i]!;
      const choices = possessive ? agreementRows.filter(r => r[1] === base).map(r => r[2]) : objectRows.map(r => r[2]);
      const word = sentence.split(" ")[1]!;
      const why = possessive
        ? "‘" + word + "’ " + forms[i % 4] + " ਹੈ। ਇਸ ਲਈ ‘" + base + "’ ਦਾ ਸੰਬੰਧ ਰੂਪ ‘" + correctAnswer + "’ ਹੋਵੇਗਾ।"
        : "‘" + base + "’ ਨਾਲ ‘ਨੂੰ’ ਜੋੜਨ ਵੇਲੇ ‘" + correctAnswer + "’ ਰੂਪ ਵਰਤਦੇ ਹਾਂ।";
      return assemble({...common, stem: "“" + sentence + "”\n‘" + base + "’ ਦਾ ਢੁਕਵਾਂ ਰੂਪ ਚੁਣ ਕੇ ਖ਼ਾਲੀ ਥਾਂ ਭਰੋ।",
        correctAnswer, distractors: [...new Set(choices.filter(v => v !== correctAnswer))],
        explanation: sentence.replace("___", correctAnswer) + " " + why, authorityIds: ["CP003-" + id]});
    }
    const [a,b] = pairTasks[familyId][i]!;
    const left = familyId === "F20" ? PRONOUN_CATEGORY_LABELS : NOUN_CATEGORY_LABELS;
    const right = familyId === "F19" ? NOUN_CATEGORY_LABELS : PRONOUN_CATEGORY_LABELS;
    const correctAnswer = a.label + " — " + b.label;
    return assemble({...common, stem: "1. " + highlight(a) + "\n2. " + highlight(b) + "\nਦੋਹਾਂ ਵਾਕਾਂ ਵਿੱਚ ਉਧਰਣ ਚਿੰਨ੍ਹਾਂ ਵਿਚਲੇ ਸ਼ਬਦਾਂ ਦੀਆਂ ਕਿਸਮਾਂ ਕ੍ਰਮਵਾਰ ਚੁਣੋ।",
      correctAnswer, distractors: pairedChoices(a.label,b.label,left,right,seed).filter(v => v !== correctAnswer),
      explanation: "1. "+highlight(a)+" "+a.reason+"\n2. "+highlight(b)+" "+b.reason, authorityIds: [a.id,b.id]});
  }};
}

export function getCP003BreadthReport() {
  const capacities = { ...contextLimits, F01: 225, F02: 60, F03: PERSON_NUMBER_PARADIGMS.length * 3, F04: 225, F05: 5 * choose(45, 3) * 180, F06: 60, F07: CP003_PRONOUN_INFLECTION_AUTHORITY_COUNT, F08: REVERSE_INFLECTIONS.length, F09: 5 * choose(45, 2), F10: 1500, F11: 225 * 60, F12: choose(5, 3) * 45 * 45 * 45 } as const;
  return { nounAuthorityCount: CP003_NOUN_AUTHORITIES.length, pronounContextAuthorityCount: CP003_PRONOUN_CONTEXTS.length, pronounInflectionAuthorityCount: CP003_PRONOUN_INFLECTION_AUTHORITY_COUNT, totalAtomicAuthorities: CP003_NOUN_AUTHORITIES.length + CP003_PRONOUN_CONTEXTS.length + CP003_PRONOUN_INFLECTION_AUTHORITY_COUNT + contextCount, nounCategoryCount: NOUN_CATEGORIES.length, pronounCategoryCount: PRONOUN_CATEGORIES.length, familyCount: 19, capacities, totalSemanticCapacity: Object.values(capacities).reduce((sum, value) => sum + value, 0) } as const;
}

export const CP003_FAMILIES: readonly PunjabiQuestionFamilyDefinition[] = [
  { familyId: "F01", subtype: "NOUN_CATEGORY_RECOGNITION", name: "ਨਾਂਵ-ਭੇਦ ਪਛਾਣ", targetDifficulties: ["Easy"], generate: generateCP003F01 },
  { familyId: "F02", subtype: "PRONOUN_CATEGORY_IN_CONTEXT", name: "ਸੰਦਰਭ ਵਿੱਚ ਪੜਨਾਂਵ-ਭੇਦ", targetDifficulties: ["Easy"], generate: generateCP003F02 },
  { familyId: "F03", subtype: "PRONOUN_PERSON_NUMBER", name: "ਪੜਨਾਂਵ ਦਾ ਪੁਰਖ ਅਤੇ ਵਚਨ", targetDifficulties: ["Easy"], generate: generateCP003F03 },
  { familyId: "F04", subtype: "NOUN_CATEGORY_MEMBERSHIP", name: "ਨਾਂਵ-ਭੇਦ ਮੈਂਬਰਸ਼ਿਪ", targetDifficulties: ["Medium"], generate: generateCP003F04 },
  { familyId: "F05", subtype: "NOUN_ODD_ONE_OUT", name: "ਵੱਖਰਾ ਨਾਂਵ ਚੁਣੋ", targetDifficulties: ["Medium"], generate: generateCP003F05 },
  { familyId: "F06", subtype: "PRONOUN_CATEGORY_SENTENCE_SELECTION", name: "ਵਾਕ ਅਧਾਰਿਤ ਪੜਨਾਂਵ ਚੋਣ", targetDifficulties: ["Medium"], generate: generateCP003F06 },
  { familyId: "F07", subtype: "PRONOUN_INFLECTION_FORWARD", name: "ਪੜਨਾਂਵ ਰੂਪਾਂਤਰਨ", targetDifficulties: ["Medium"], generate: generateCP003F07 },
  { familyId: "F08", subtype: "PRONOUN_INFLECTION_REVERSE", name: "ਰੂਪ ਤੋਂ ਪੜਨਾਂਵ ਪਛਾਣ", targetDifficulties: ["Medium"], generate: generateCP003F08 },
  { familyId: "F09", subtype: "NOUN_SAME_CATEGORY_PAIR", name: "ਇੱਕੋ ਨਾਂਵ-ਭੇਦ ਦਾ ਜੋੜਾ", targetDifficulties: ["Hard"], generate: generateCP003F09 },
  { familyId: "F10", subtype: "TWO_SENTENCE_PRONOUN_CLASSIFICATION", name: "ਦੋ ਵਾਕਾਂ ਵਿੱਚ ਪੜਨਾਂਵ ਪਛਾਣ", targetDifficulties: ["Hard"], generate: generateCP003F10 },
  { familyId: "F11", subtype: "MIXED_NOUN_PRONOUN_CLASSIFICATION", name: "ਨਾਂਵ-ਪੜਨਾਂਵ ਮਿਲੀ-ਜੁਲੀ ਪਛਾਣ", targetDifficulties: ["Hard"], generate: generateCP003F11 },
  { familyId: "F12", subtype: "THREE_NOUN_CLASSIFICATION", name: "ਤਿੰਨ ਨਾਂਵਾਂ ਦੀ ਕ੍ਰਮਵਾਰ ਪਛਾਣ", targetDifficulties: ["Hard"], generate: generateCP003F12 },
  contextFamily("F14", "CONTEXT_NOUN", "ਵਾਕ ਵਿੱਚ ਨਾਂਵ ਦੀ ਕਿਸਮ", "Easy"),
  contextFamily("F15", "CONTEXT_PRONOUN", "ਵਾਕ ਵਿੱਚ ਪੜਨਾਂਵ ਦੀ ਕਿਸਮ", "Easy"),
  contextFamily("F16", "POSSESSIVE_AGREEMENT", "ਸੰਬੰਧ ਰੂਪ ਦਾ ਮੇਲ", "Medium"),
  contextFamily("F17", "DATIVE_FORM", "ਪੜਨਾਂਵ ਦਾ ਢੁਕਵਾਂ ਰੂਪ", "Medium"),
  contextFamily("F18", "CONTEXT_MIXED_PAIR", "ਨਾਂਵ ਤੇ ਪੜਨਾਂਵ ਦੀ ਪਛਾਣ", "Hard"),
  contextFamily("F19", "CONTEXT_NOUN_PAIR", "ਦੋ ਵਾਕਾਂ ਵਿੱਚ ਨਾਂਵਾਂ ਦੀ ਪਛਾਣ", "Hard"),
  contextFamily("F20", "CONTEXT_PRONOUN_PAIR", "ਦੋ ਵਾਕਾਂ ਵਿੱਚ ਪੜਨਾਂਵਾਂ ਦੀ ਪਛਾਣ", "Hard"),
] as const;
