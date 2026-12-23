import {
  POL_001_ADDED_TOPIC_SOURCES_V1,
  POL_001_ADDED_TOPIC_SOURCE_IDS_V1,
  resolvePolAddedTopicSourcesV1,
} from "./pol-001-added-topics-v1";
import { POL_001_EDITORIAL_CORRECTIONS_V1, applyPolEditorialCorrectionV1 } from "./pol-001-editorial-corrections-v1";
import { generatePolCp001Cp027LocalizedReviewV1 } from "./localization-v1/pol-localization-generator-v1";
import { applyPolPunjabiVocabularyV1 } from "./localization-v1/pol-punjabi-vocabulary-v1";
import { applyPolityFinalEditorialStemPass } from "./pol-001-final-editorial-stem-pass-v1";
import { generatePolCp001ReviewBatchV1 } from "./constitutional-history/pol-cp001-review-generator-v1";
import { generatePolCp002ReviewBatchV2 } from "./constituent-assembly/pol-cp002-review-generator-v2";
import { generatePolCp003ReviewBatchV3 } from "./preamble-union-citizenship/pol-cp003-review-generator-v3";
import { generatePolCp004ReviewBatchV3 } from "./fundamental-rights/pol-cp004-review-generator-v3";
import { generatePolCp005ReviewBatchV3 } from "./directive-principles-duties/pol-cp005-review-generator-v3";
import { generatePolCp006ReviewBatchV3 } from "./amendments-basic-structure-schedules/pol-cp006-review-generator-v3";
import { generatePolCp007ReviewBatchV7 } from "./president/pol-cp007-review-generator-v7";
import { generatePolCp008ReviewBatchV7 } from "./vice-president/pol-cp008-review-generator-v7";
import { generatePolCp009ReviewBatchV1 } from "./prime-minister-union-council/pol-cp009-review-generator-v1";
import { generatePolCp010ReviewBatchV1 } from "./parliament-structure-officers/pol-cp010-review-generator-v1";
import { generatePolCp011ReviewBatchV2 } from "./parliament-procedure-finance/pol-cp011-review-generator-v2";
import { generatePolCp012ReviewBatchV3 } from "./supreme-court/pol-cp012-review-generator-v3";
import { generatePolCp013ReviewBatchV3 } from "./high-courts-subordinate-judiciary-writs/pol-cp013-review-generator-v3";
import { generatePolCp014ReviewBatchV3 } from "./governor/pol-cp014-review-generator-v3";
import { generatePolCp015ReviewBatchV1 } from "./chief-minister-state-council/pol-cp015-review-generator-v1";
import { generatePolCp016ReviewBatchV2 } from "./state-legislature/pol-cp016-review-generator-v2";
import { generatePolCp017ReviewBatchV2 } from "./centre-state-relations/pol-cp017-review-generator-v2";
import { generatePolCp018ReviewBatchV1 } from "./emergency-provisions/pol-cp018-review-generator-v1";
import { generatePolCp019ReviewBatchV1 } from "./panchayati-raj/pol-cp019-review-generator-v1";
import { generatePolCp020ReviewBatchV1 } from "./municipalities/pol-cp020-review-generator-v1";
import { generatePolCp021ReviewBatchV1 } from "./elections-representation-anti-defection/pol-cp021-review-candidate-v1";
import { generatePolCp022ReviewBatchV2 } from "./constitutional-bodies/pol-cp022-review-candidate-v2";
import { generatePolCp023ReviewBatchV1 } from "./statutory-executive-bodies/pol-cp023-review-candidate-v1";
import { generatePolCp024ReviewBatchV1 } from "./official-language-scheduled-tribal-areas/pol-cp024-review-candidate-v1";
import { generatePolCp025ReviewBatchV1 } from "./union-territories-special-state-provisions/pol-cp025-review-candidate-v1";
import { generatePolCp026ReviewBatchV3 } from "./public-services-administrative-tribunals/pol-cp026-review-candidate-v3";
import { generatePolCp027ReviewBatchV1 } from "./trade-commerce-cooperative-societies/pol-cp027-review-candidate-v1";

type AuditQuestion = {
  questionId: string;
  qlId: string;
  difficulty: string;
  stem: string;
  options: readonly string[];
  correctIndex: number;
  canonicalAnswer?: string;
  explanation: string;
  sourceIds: readonly string[];
  sourceFactIds?: readonly string[];
  reviewOnly?: boolean;
  runtimeRegistered?: boolean;
};

const rawBatches: Array<[string, AuditQuestion[]]> = [
  ["POL-CP-001", generatePolCp001ReviewBatchV1()],
  ["POL-CP-002", generatePolCp002ReviewBatchV2()],
  ["POL-CP-003", generatePolCp003ReviewBatchV3()],
  ["POL-CP-004", generatePolCp004ReviewBatchV3()],
  ["POL-CP-005", generatePolCp005ReviewBatchV3()],
  ["POL-CP-006", generatePolCp006ReviewBatchV3()],
  ["POL-CP-007", generatePolCp007ReviewBatchV7()],
  ["POL-CP-008", generatePolCp008ReviewBatchV7()],
  ["POL-CP-009", generatePolCp009ReviewBatchV1()],
  ["POL-CP-010", generatePolCp010ReviewBatchV1()],
  ["POL-CP-011", generatePolCp011ReviewBatchV2()],
  ["POL-CP-012", generatePolCp012ReviewBatchV3()],
  ["POL-CP-013", generatePolCp013ReviewBatchV3()],
  ["POL-CP-014", generatePolCp014ReviewBatchV3()],
  ["POL-CP-015", generatePolCp015ReviewBatchV1()],
  ["POL-CP-016", generatePolCp016ReviewBatchV2()],
  ["POL-CP-017", generatePolCp017ReviewBatchV2()],
  ["POL-CP-018", generatePolCp018ReviewBatchV1()],
  ["POL-CP-019", generatePolCp019ReviewBatchV1()],
  ["POL-CP-020", generatePolCp020ReviewBatchV1()],
  ["POL-CP-021", generatePolCp021ReviewBatchV1()],
  ["POL-CP-022", generatePolCp022ReviewBatchV2()],
  ["POL-CP-023", generatePolCp023ReviewBatchV1()],
  ["POL-CP-024", generatePolCp024ReviewBatchV1()],
  ["POL-CP-025", generatePolCp025ReviewBatchV1()],
  ["POL-CP-026", generatePolCp026ReviewBatchV3()],
  ["POL-CP-027", generatePolCp027ReviewBatchV1()],
];

const batches: Array<[string, AuditQuestion[]]> = rawBatches.map(([cpId, questions]) => [
  cpId,
  questions.map((q) =>
    applyPolEditorialCorrectionV1(
      {
        ...applyPolityFinalEditorialStemPass(q),
        ...resolvePolAddedTopicSourcesV1(q.questionId, q.sourceIds, q.sourceFactIds ?? ["UNSPECIFIED"]),
        canonicalAnswer: q.canonicalAnswer ?? q.options[q.correctIndex] ?? "",
      },
      q.questionId,
      "en",
    ),
  ),
]);

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function norm(text: string): string {
  return text.toLowerCase().replace(/\s+/g, " ").replace(/[?.!,;:'"“”‘’()]/g, "").trim();
}

const globalIds = new Set<string>();
const exactSemanticSignature = new Map<string, Array<{ cpId: string; questionId: string }>>();
let total = 0;
const editorialDefects: string[] = [];
const DATABASE_STEM = /^Article\s+\d+[A-Z]?\s+(mainly\s+)?deals with:$/i;
const INTERNAL_STEM = /best known here for|this was done by the|review candidate|content[- ]frozen|question studio|ownership|reimplemented|POL-CP-|POL-\d{3}-QL/i;
const GENERIC_EXPLANATION = /high-yield|is the correct match because|numerical position|this CP\b|Correct answer:|This is the exact|Remember the word|Match the topic|nearby Articles/i;

for (const [cpId, questions] of batches) {
  assert(questions.length > 0, `${cpId}: empty review batch`);
  const ids = new Set<string>();
  const signatures = new Set<string>();
  const answerPositions = new Set<number>();

  for (const q of questions) {
    total += 1;
    assert(q.questionId && !ids.has(q.questionId), `${cpId}: duplicate question ID ${q.questionId}`);
    ids.add(q.questionId);
    assert(!globalIds.has(q.questionId), `Global duplicate question ID ${q.questionId}`);
    globalIds.add(q.questionId);

    assert(q.qlId?.length > 0, `${q.questionId}: missing QL ID`);
    assert(["Easy", "Medium", "Hard"].includes(q.difficulty), `${q.questionId}: invalid difficulty ${q.difficulty}`);
    assert(q.stem?.trim().length > 0, `${q.questionId}: empty stem`);
    if (DATABASE_STEM.test(q.stem)) editorialDefects.push(`${cpId}/${q.questionId}: database-style stem -> ${q.stem}`);
    if (INTERNAL_STEM.test(q.stem)) editorialDefects.push(`${cpId}/${q.questionId}: internal project wording -> ${q.stem}`);
    if (GENERIC_EXPLANATION.test(q.explanation)) editorialDefects.push(`${cpId}/${q.questionId}: generic explanation clutter`);

    assert(q.options?.length === 4, `${q.questionId}: expected four options`);
    assert(new Set(q.options).size === 4, `${q.questionId}: duplicate option values`);
    assert(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < 4, `${q.questionId}: invalid correct index`);
    const resolvedAnswer = q.options[q.correctIndex];
    assert(resolvedAnswer?.trim().length > 0, `${q.questionId}: empty resolved answer`);
    if (q.canonicalAnswer !== undefined) {
      assert(resolvedAnswer === q.canonicalAnswer, `${q.questionId}: canonical answer/index mismatch`);
    }
    answerPositions.add(q.correctIndex);

    assert(q.explanation?.trim().length > 0, `${q.questionId}: empty explanation`);
    assert(q.sourceIds?.length > 0, `${q.questionId}: missing source IDs`);
    if ("sourceFactIds" in q && q.sourceFactIds !== undefined) {
      assert(q.sourceFactIds.length > 0, `${q.questionId}: empty source-fact IDs`);
    }
    if ("runtimeRegistered" in q) assert(q.runtimeRegistered !== true, `${q.questionId}: review content unexpectedly runtime-registered`);

    const semanticSignature = [
      norm(q.stem),
      [...q.options].map(norm).sort().join("||"),
      norm(q.canonicalAnswer ?? q.options[q.correctIndex]),
    ].join("|||");
    assert(!signatures.has(semanticSignature), `${cpId}: duplicate semantic question ${q.questionId}`);
    signatures.add(semanticSignature);
    const list = exactSemanticSignature.get(semanticSignature) ?? [];
    list.push({ cpId, questionId: q.questionId });
    exactSemanticSignature.set(semanticSignature, list);
  }

  assert(answerPositions.size === 4, `${cpId}: all four correct-option positions are not represented`);
}

const crossCpExactDuplicates = [...exactSemanticSignature.entries()]
  .map(([key, refs]) => ({ key, refs }))
  .filter(({ refs }) => new Set(refs.map(r => r.cpId)).size > 1);

if (crossCpExactDuplicates.length) {
  const details = crossCpExactDuplicates
    .map(d => d.refs.map(r => `${r.cpId}/${r.questionId}`).join(" <-> "))
    .join("\n");
  throw new Error(`Cross-CP exact semantic duplicates found:\n${details}`);
}

if (editorialDefects.length) {
  throw new Error(`Editorial defects found in canonical review surface:\n${editorialDefects.join("\n")}`);
}

function requireQualification(cpId: string, predicate: (q: AuditQuestion) => boolean, snippets: string[]) {
  const batch = batches.find(([id]) => id === cpId)?.[1] ?? [];
  const targets = batch.filter(predicate);
  assert(targets.length > 0, `${cpId}: no qualification targets found`);
  for (const q of targets) for (const snippet of snippets) {
    assert(q.explanation.includes(snippet), `${q.questionId}: qualification explanation missing "${snippet}"`);
  }
}

requireQualification("POL-CP-007", q => q.qlId === "POL-007-QL-007", [
  "• Citizen of India", "• At least 35 years old", "• Qualified for election to Lok Sabha",
]);
requireQualification("POL-CP-008", q => q.qlId === "POL-008-QL-009", [
  "• Citizen of India", "• At least 35 years old", "• Qualified for election to Rajya Sabha",
]);
requireQualification("POL-CP-012", q => q.qlId === "POL-012-QL-004", [
  "• Citizen of India", "• At least 5 years as a High Court Judge", "• At least 10 years as a High Court advocate",
]);
requireQualification("POL-CP-013", q => q.qlId === "POL-013-QL-005", [
  "• Citizen of India", "• At least 10 years in judicial office in India", "• At least 10 years as an advocate of a High Court",
]);

const governor = batches.find(([id]) => id === "POL-CP-014")![1];
for (const q of [governor[16], governor[17]]) {
  assert(q.explanation.includes("• Citizen of India") && q.explanation.includes("• At least 35 years old"), `${q.questionId}: incomplete Governor qualifications`);
}

const stateLeg = batches.find(([id]) => id === "POL-CP-016")![1];
for (const q of [stateLeg[18], stateLeg[19]]) {
  assert(q.explanation.includes("• Citizen of India"), `${q.questionId}: missing citizenship qualification`);
  assert(q.explanation.includes("• Make the prescribed oath or affirmation"), `${q.questionId}: missing oath qualification`);
  assert(q.explanation.includes("• Meet any other qualifications prescribed by Parliament by law"), `${q.questionId}: missing statutory qualification link`);
}

const highCourtWritOwnership = batches.find(([id]) => id === "POL-CP-013")![1];
for (const q of highCourtWritOwnership.filter(q => ["POL-013-QL-009","POL-013-QL-010"].includes(q.qlId))) {
  assert(/Article 226|High Court|High Court writ jurisdiction/i.test(q.stem), `${q.questionId}: generic writ definition leaked into CP013 without Article 226 context`);
}

const governorOwnership = batches.find(([id]) => id === "POL-CP-014")![1];
const governorDirectText = governorOwnership.map(q => `${q.stem} ${q.canonicalAnswer ?? q.options[q.correctIndex]}`).join("\n");
assert(!/Who appoints the Advocate-General|Advocate-General must be qualified|Advocate-General.*holds office|remuneration of the Advocate-General/i.test(governorDirectText), "POL-CP-014: direct Advocate-General ownership leak remains");
assert(!/maximum size of a State Council of Ministers|minimum number of Ministers|remain in office without becoming a member/i.test(governorDirectText), "POL-CP-014: standalone ministry ownership leak remains");

const servicesOwnership = batches.find(([id]) => id === "POL-CP-026")![1];
const ql013 = servicesOwnership.filter(q => q.qlId === "POL-026-QL-013");
assert(ql013.length === 4, "POL-CP-026: expected four QL013 ownership-remediation questions");
for (const q of ql013) {
  const answer = q.canonicalAnswer ?? q.options[q.correctIndex];
  assert(!/Public Service Commission|Article 315/i.test(answer), `${q.questionId}: CP022-owned PSC fact remains as direct answer`);
}

// Corrections and added topics must reach every language, stay on real questions and carry a source.
for (const id of Object.keys(POL_001_EDITORIAL_CORRECTIONS_V1)) {
  assert(globalIds.has(id), `${id}: correction targets a question that does not exist`);
}
for (const [id, sourceIds] of Object.entries(POL_001_ADDED_TOPIC_SOURCE_IDS_V1)) {
  assert(sourceIds.length > 0, `${id}: added topic has no source`);
  for (const locale of ["en", "hi", "pa"] as const) {
    const text = POL_001_EDITORIAL_CORRECTIONS_V1[id]?.[locale];
    assert(text?.stem && text.options && text.explanation, `${id}/${locale}: added topic is not fully written`);
  }
}
for (const [sourceId, source] of Object.entries(POL_001_ADDED_TOPIC_SOURCES_V1)) {
  assert(source.title.length > 0, `${sourceId}: source has no title`);
  assert(source.url === undefined || source.url.startsWith("https://"), `${sourceId}: source link must be https`);
}
const englishById = new Map(batches.flatMap(([, questions]) => questions).map((q) => [q.questionId, q]));
const GENERIC_LOCALIZED = /^(सही उत्तर|ਸਹੀ ਜਵਾਬ)( है)?:?\s*[^।]*।?$|मिलाकर देखें|मिलान करना चाहिए|ਮਿਲਾ ਕੇ ਵੇਖੋ/u;
const NUMERIC_ORDINAL = /(?<!\d)[1-9](वाँ|वीं|वें|ਲੀ|ਥੀ|ਵੀਂ)/u;
for (const locale of ["hi", "pa"] as const) {
  for (const q of generatePolCp001Cp027LocalizedReviewV1(locale)) {
    const id = q.localizationV1.englishQuestionId;
    const texts = [q.stem, ...q.options, q.explanation];
    assert(q.correctIndex === englishById.get(id)?.correctIndex, `${id}/${locale}: answer position differs from English`);
    assert(new Set(q.options).size === 4, `${id}/${locale}: duplicate option values`);
    assert(!GENERIC_LOCALIZED.test(q.explanation), `${id}/${locale}: explanation only restates the answer`);
    for (const text of texts) {
      assert(!NUMERIC_ORDINAL.test(text), `${id}/${locale}: write small ordinals in words -> ${text}`);
      if (locale === "pa") {
        assert(applyPolPunjabiVocabularyV1(text) === text, `${id}: retired Punjabi wording -> ${text}`);
        assert(!/ਕਨੂੰਨ/u.test(text), `${id}: the house spelling is ਕਾਨੂੰਨ -> ${text}`);
      }
    }
  }
}

console.log(JSON.stringify({
  chapter: "POL-001",
  cpCount: batches.length,
  questionCount: total,
  crossCpExactStemAnswerDuplicates: 0,
  qualificationBackfill: "PASS",
  structuralAudit: "PASS",
}, null, 2));
