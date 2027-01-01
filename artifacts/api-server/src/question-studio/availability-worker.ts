/**
 * Counts how many different questions each checkpoint can give at each difficulty.
 * Run through `node scripts/question-studio-availability.mjs`, never by the live API.
 */
import { appendFileSync } from "node:fs";
import { AVAILABILITY_CAP } from "./availability";
import { DistinctQuestions, pickDistinctQuestions, questionContentKey } from "./distinct-questions";
import { generateQuestionStudioQuestions, listQuestionStudioPackages } from "./engine-registry";

const [, , out, packageList] = process.argv;
if (!out) throw new Error("Usage: availability-worker <out.jsonl> [package,package]");
console.warn = () => {};

const SSC = "SSC CGL Tier 1";
const BANKING = "IBPS PO Prelims";
/** These chapters offer different questions to banking and SSC exams. */
const EXAM_SPECIFIC = new Set(["IOP-001", "DI-003", "DI-004", "DI-014", "WFM-001", "DSF-001"]);
const BUDGET_MS = 25_000;

type Package = ReturnType<typeof listQuestionStudioPackages>[number];

/** The same question with two answers means distinct-questions.ts misses a visible field (or a question is wrong). */
const answers = new Map<string, string>();
const conflicts = new Set<string>();
function checkAnswers(cpId: string, questions: Array<Record<string, unknown>>) {
  for (const question of questions) {
    const answer = JSON.stringify((question.options as unknown[] | undefined)?.[Number(question.correctIndex ?? question.correct)]);
    const key = questionContentKey(question);
    if (!key) continue;
    const known = answers.get(key);
    if (known === undefined) answers.set(key, answer);
    else if (known !== answer && !conflicts.has(cpId)) {
      conflicts.add(cpId);
      console.error(`CHECK ${cpId}: ${JSON.stringify(question.stem ?? question.text)} -> ${known} or ${answer}`);
    }
  }
}

async function countDistinct(pkg: Package, cpId: string, difficulty: string | undefined, exam: string) {
  const startedAt = Date.now();
  let timedOut = false;
  const draw = async (count: number, seed: string) => {
    if (Date.now() - startedAt > BUDGET_MS) { timedOut = true; throw new Error("time budget used"); }
    const result = await generateQuestionStudioQuestions({
      engineId: pkg.engineId, packageId: pkg.packageId, canonicalProblemId: cpId,
      language: pkg.supportedLanguages.includes("en") ? "en" : pkg.supportedLanguages[0], difficulty, exam, count, seed,
    } as Parameters<typeof generateQuestionStudioQuestions>[0]);
    const questions = result.questions as Array<Record<string, unknown>>;
    checkAnswers(cpId, questions);
    return questions;
  };
  const seed = `availability:${pkg.packageId}:${cpId}:${difficulty ?? "any"}`;
  // Some engines refuse a batch bigger than their pool, so step down to a size they accept.
  let step = 0;
  let first: Array<Record<string, unknown>> = [];
  for (const [size, suffix] of [[25, ""], [10, ""], [5, ""], [3, ""], [2, ""], [1, ""], [1, ":b"], [1, ":c"]] as const) {
    try { first = await draw(size, seed + suffix); step = size; break; } catch { /* smaller batch next */ }
  }
  if (!first.length) return timedOut ? null : 0;
  const distinct = new DistinctQuestions();
  const picked = await pickDistinctQuestions({
    count: AVAILABILITY_CAP, first, distinct,
    more: (round, missing) => draw(Math.min(step, missing), `${seed}:${round}`),
  });
  // A slow chapter may have more than was counted in time, so no number is better than a low one.
  return timedOut && picked.length < AVAILABILITY_CAP ? null : picked.length;
}

const wanted = packageList ? new Set(packageList.split(",")) : undefined;
for (const pkg of listQuestionStudioPackages()) {
  // Punjabi Grammar already shows its own live count per family.
  if (!pkg.enabled || pkg.packageId === "PUN-001" || (wanted && !wanted.has(pkg.packageId))) continue;
  const difficulties = pkg.difficultyFilterSupported === false ? ["Any"] : pkg.supportedDifficulties ?? ["Easy", "Medium", "Hard"];
  for (const cpId of pkg.cpIds) {
    for (const difficulty of difficulties) {
      const requested = difficulty === "Any" ? undefined : difficulty;
      const count = await countDistinct(pkg, cpId, requested, SSC);
      const banking = count === 0 || EXAM_SPECIFIC.has(pkg.packageId)
        ? await countDistinct(pkg, cpId, requested, BANKING) : count;
      appendFileSync(out, `${JSON.stringify({ packageId: pkg.packageId, cpId, difficulty, count, banking })}\n`);
    }
  }
  appendFileSync(out, `${JSON.stringify({ finished: pkg.packageId })}\n`);
}
process.exit(0);
