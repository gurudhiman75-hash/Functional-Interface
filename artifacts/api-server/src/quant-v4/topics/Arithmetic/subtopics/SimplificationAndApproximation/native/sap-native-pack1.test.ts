/**
 * SAP exam-readiness pack 1 proof.
 *
 * - CP-001 (QL-001..016) and CP-002 (QL-017..033) explanations are built
 *   from the shown numbers in en/hi/pa and agree with the frozen answer (no
 *   silent fallbacks).
 * - hi/pa stems and native explanations contain no English prose.
 * - No floating-point noise anywhere in the chapter.
 * - QL-015 worked solutions never repeat a line, and the keyed step is still
 *   the first step whose value changes.
 * - No two adjacent identical explanation lines.
 */
import { sapCp008SlipValues } from "./sap-native-cp008-v1";
import { sapCp009SlipValues } from "./sap-native-cp009-v1";
import assert from "node:assert/strict";

import { SAP_QUESTION_STUDIO_QLS, runSapQuestionStudioPipeline } from "../question-studio-adapter";
import { localizeSapQuestionPackage } from "../localization/runtime";
import { buildSapNativeExplanationV1, buildSapNativeStemV1 } from "./sap-native-layer-v1";
import { eq, parseExpression, parseRationalText, valueOf } from "./sap-exact-stepper-v1";

const CP009_NATIVE = [147, 148, 149, 152, 153, 154, 155, 156, 159, 161, 162, 163, 164];
const CP011_NATIVE = [186, 187, 188, 189, 190, 191, 193, 196, 197, 207, 208, 210, 211];
const CP010_NATIVE = [165, 166, 167, 168, 169, 170, 171, 172, 174, 175, 176, 177, 178, 179, 180, 182];
const isNative = (n: number) => (n >= 1 && n <= 146) || (n >= 183 && n <= 185) || CP009_NATIVE.includes(n) || CP010_NATIVE.includes(n) || CP011_NATIVE.includes(n);
const SEEDS = Number(process.env.SAP_PACK1_SEEDS ?? 40);
const LATIN_WORD = /\b[A-Za-z]{2,}\b/gu;
const ALLOWED = new Set(["x", "y", "A", "B", "C", "D", "E", "I", "II"]);
const HI_BAD = /(?:का सटीक मान क्या है|ज्ञात कीजिए मान का|ज्ञात कीजिए अंतिम मान)/u;
const PA_BAD = /(?:ਦਾ ਸਟੀਕ ਮੁੱਲ ਕੀ ਹੈ|ਕੱਢੋ ਮੁੱਲ ਦਾ|ਕੱਢੋ: ਕੱਢੋ)/u;
const FLOAT_NOISE = /\d\.\d*?(?:0{6,}|9{6,})\d/u;

function latin(text: string) {
  const prose = text.replace(/\\\([\s\S]*?\\\)/gu, " ");
  return [...new Set(prose.match(LATIN_WORD) ?? [])].filter((w) => !ALLOWED.has(w));
}

const failures: string[] = [];
let nativeQuestions = 0;
let nativeBuilt = 0;
let nativeStems = 0;

for (const descriptor of SAP_QUESTION_STUDIO_QLS) {
  const n = Number(descriptor.qlId.slice(-3));
  for (let seed = 1; seed <= SEEDS; seed += 1) {
    const en: any = runSapQuestionStudioPipeline(descriptor.checkpointId, {
      language: "en",
      questionLanguageId: descriptor.qlId,
      seed: `sap-native-pack1:${descriptor.qlId}:${seed}`,
    });
    const tag = `${descriptor.qlId}/${seed}`;
    const enLines: string[] = [...en.explanation.lines];
    const enText = [en.stem, ...en.options, ...enLines].join("\n");
    if (FLOAT_NOISE.test(enText)) failures.push(`${tag}: floating-point noise`);
    if (String(en.options[en.correctIndex]) !== String(en.answer)) failures.push(`${tag}: answer binding`);
    for (let i = 1; i < enLines.length; i += 1) {
      if (enLines[i] === enLines[i - 1]) failures.push(`${tag}: repeated explanation line`);
    }

    if (isNative(n)) {
      nativeQuestions += 1;
      const native = buildSapNativeExplanationV1(descriptor.qlId, en.stem, String(en.answer), en.options);
      if (!native) {
        failures.push(`${tag}: native explanation fell back (${en.stem.split("\n")[0]})`);
      } else {
        nativeBuilt += 1;
        assert.deepEqual(enLines, native.en, `${tag}: English explanation is not the native one`);
        const last = enLines[enLines.length - 1] ?? "";
        if (!last.includes(String(en.answer))) failures.push(`${tag}: final line lacks the answer`);
      }
    }

    // pack 4: CP-005 distractors come from misconceptions, not answer ± 1 / negatives
    if (n >= 72 && n <= 89 && n !== 85) {
      const ans = parseRationalText(String(en.answer));
      const vals = en.options.map((o: string) => parseRationalText(String(o)));
      if (new Set(en.options).size !== en.options.length) failures.push(`${tag}: duplicate options`);
      let pattern = 0;
      vals.forEach((v: any, i: number) => {
        if (i === en.correctIndex || !v || !ans) return;
        if (eq(v, ans)) failures.push(`${tag}: a wrong option equals the answer`);
        if (v.numerator <= 0n) pattern += 1;
        const d = v.numerator * ans.denominator - ans.numerator * v.denominator;
        const dd = v.denominator * ans.denominator;
        if (d === dd || d === -dd) pattern += 1;
      });
      if (pattern > 1) failures.push(`${tag}: ${pattern} pattern-only distractors (answer ± 1 or negative)`);
    }

    // pack 4b: CP-001 distractors come from wrong-order / operator-slip values, not −answer / answer ± 1
    if ((n >= 1 && n <= 8) || n === 16) {
      const ans = parseRationalText(String(en.answer));
      const vals = en.options.map((o: string) => parseRationalText(String(o)));
      if (new Set(en.options).size !== en.options.length) failures.push(`${tag}: duplicate options`);
      let pattern = 0;
      vals.forEach((v: any, i: number) => {
        if (i === en.correctIndex || !v || !ans) return;
        if (eq(v, ans)) failures.push(`${tag}: a wrong option equals the answer`);
        if (ans.numerator !== 0n && v.numerator === -ans.numerator && v.denominator === ans.denominator) pattern += 1;
        const d = v.numerator * ans.denominator - ans.numerator * v.denominator;
        const dd = v.denominator * ans.denominator;
        if (d === dd || d === -dd) pattern += 1;
      });
      if (pattern > 1) failures.push(`${tag}: ${pattern} pattern-only distractors (−answer or answer ± 1)`);
    }

    // pack 4c: CP-008/009 estimate distractors include the common slip values
    if ([129, 130, 131, 132, 133, 134, 136, 138, 147, 148].includes(n)) {
      if (new Set(en.options).size !== en.options.length) failures.push(`${tag}: duplicate options`);
      const slips = (n >= 147 ? sapCp009SlipValues : sapCp008SlipValues)(descriptor.qlId, String(en.stem)).filter((v) => v !== String(en.answer));
      const shown = en.options.filter((o: string, i: number) => i !== en.correctIndex && slips.includes(String(o))).length;
      if (slips.length && shown === 0) failures.push(`${tag}: no slip-based distractor`);
    }

    if (n === 15) {
      const steps = [...String(en.stem).matchAll(/^Step (\d+): (.+)$/gmu)].map((m) => m[2]!.trim());
      if (new Set(steps).size !== steps.length) failures.push(`${tag}: QL-015 repeats a working line`);
      const header = /(?:simplifies|solution of|used for|solution for) (.+?)(?: as shown below)?:\s*$/mu.exec(en.stem)?.[1];
      const original = header ? parseExpression(header) : undefined;
      if (original) {
        const truth = valueOf(original);
        const firstWrong = steps.findIndex((s) => {
          const node = parseExpression(s);
          return !node || !eq(valueOf(node), truth);
        });
        if (`Step ${firstWrong + 1}` !== String(en.answer)) failures.push(`${tag}: QL-015 key is not the first wrong step`);
      }
    }

    for (const language of ["hi", "pa"] as const) {
      const loc: any = localizeSapQuestionPackage(en, language);
      const lines: string[] = [...loc.explanation.lines];
      if (loc.correctIndex !== en.correctIndex) failures.push(`${tag}/${language}: correct index drift`);
      const nativeStem = buildSapNativeStemV1(descriptor.qlId, en.stem, language);
      if (nativeStem) {
        nativeStems += 1;
        if (loc.stem !== nativeStem.split("\n").map((l) => l.replace(/(?<!\d)\.\s*$/u, "।").replace(/(\d)\.\s*$/u, "$1।").replace(/\.\s+(?=[ऀ-ॿ਀-੿])/gu, "। ")).join("\n")) {
          failures.push(`${tag}/${language}: native stem not applied`);
        }
        const leaks = latin(loc.stem);
        if (leaks.length) failures.push(`${tag}/${language}: English in stem: ${leaks.join(",")}`);
      }
      if (n === 14) {
        const leaks = latin(loc.options.join("\n"));
        if (leaks.length) failures.push(`${tag}/${language}: English in QL-014 options: ${leaks.join(",")}`);
        if (loc.answer !== undefined && loc.options[loc.correctIndex] !== loc.answer) failures.push(`${tag}/${language}: QL-014 answer binding`);
      }
      if ((language === "hi" ? HI_BAD : PA_BAD).test(loc.stem)) failures.push(`${tag}/${language}: broken word order in stem`);
      if (isNative(n)) {
        const leaks = latin(lines.join("\n"));
        if (leaks.length) failures.push(`${tag}/${language}: English in explanation: ${leaks.join(",")}`);
        const key = String(en.answer).replace(/^Step /u, "");
        if (/^[−-]?[\d\s/.]+$/u.test(key) && !lines[lines.length - 1]?.includes(key)) {
          failures.push(`${tag}/${language}: final line lacks the answer`);
        }
      }
      for (const line of lines) {
        if (/[ऀ-ॿ਀-੿][^.]*[^\d.]\.\s*$/u.test(line)) failures.push(`${tag}/${language}: Latin full stop`);
      }
    }
  }
}

console.log(JSON.stringify({
  version: "SAP-NATIVE-PACK1",
  seedsPerQl: SEEDS,
  qlCount: SAP_QUESTION_STUDIO_QLS.length,
  nativeQuestions,
  nativeBuilt,
  nativeStemsChecked: nativeStems,
  failureCount: failures.length,
  failures: failures.slice(0, 40),
}, null, 2));

assert.equal(failures.length, 0, `${failures.length} pack-1 checks failed`);
console.log("PASS_SAP_NATIVE_PACK1");
