/**
 * CLK-001 exam-v2 runtime: turns a question form into a finished question with
 * four options (SSC and state papers) or five options (banking papers).
 */

import { renderClockSvg } from "../runtime/clock-svg";
import { hash32, LANGS, Rng, tri, val, type Diff, type Lang, type Tri, type Val } from "./clk2-core";
import { W, type Built, type ClkQl, type Form } from "./clk2-form";
import { FAULTY_FORMS } from "./clk2-forms-faulty";
import { HAND_FORMS } from "./clk2-forms-hands";
import { OTHER_FORMS } from "./clk2-forms-other";

export const CLK2_FORMS: readonly Form[] = [...HAND_FORMS, ...FAULTY_FORMS, ...OTHER_FORMS];

export const CLK2_QL_IDS: readonly ClkQl[] = Array.from({ length: 23 }, (_, i) => `CLK-QL-${String(i + 1).padStart(3, "0")}` as ClkQl);

const NONE_OF_THESE: Val = val("none", tri("None of these", "इनमें से कोई नहीं", "ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ"));

export function clk2FormsFor(ql: ClkQl, diff?: Diff): Form[] {
  const forms = CLK2_FORMS.filter((f) => f.ql === ql);
  if (!diff) return forms;
  const order: Record<Diff, Diff[]> = { Easy: ["Easy", "Medium", "Hard"], Medium: ["Medium", "Easy", "Hard"], Hard: ["Hard", "Medium", "Easy"] };
  for (const d of order[diff]) {
    const hit = forms.filter((f) => f.diff === d);
    if (hit.length) return hit;
  }
  return forms;
}

export function clk2Difficulties(ql: ClkQl): Diff[] {
  return (["Easy", "Medium", "Hard"] as const).filter((d) => CLK2_FORMS.some((f) => f.ql === ql && f.diff === d));
}

/** A wrong option is usable when it is a sensible value of its kind. */
function usable(v: Val): boolean {
  if (/:-/.test(v.key)) return false;
  const dial = /^dial:(\d+):(-?\d+)\/(\d+)$/.exec(v.key);
  if (dial) {
    const m = Number(dial[2]) / Number(dial[3]);
    if (m < 0 || m >= 60) return false;
  }
  const degKey = /^deg:(-?\d+)\/(\d+)$/.exec(v.key);
  if (degKey) {
    const d = Number(degKey[1]) / Number(degKey[2]);
    if (d <= 0 || d >= 360) return false;
  }
  for (const prefix of ["min:", "sec:", "n:", "days:", "sp:", "cm:", "hr:"]) {
    if (v.key.startsWith(prefix)) {
      const [n, d] = v.key.slice(prefix.length).split("/").map(Number);
      if (!(Number(n) / (d ?? 1) > 0)) return false;
    }
  }
  if (v.key.startsWith("gl:0/")) return false;
  return true;
}

export interface Clk2Item {
  formId: string;
  formTitle: string;
  ql: ClkQl;
  diff: Diff;
  banking: boolean;
  params: Built["params"];
  stem: Tri;
  options: Tri[];
  optionKeys: string[];
  correctIndex: number;
  steps: Tri[];
  explanation: Tri;
  answerKey: string;
  media: Built["media"];
  semanticFingerprint: string;
}

/** Builds one question from a form. The same seed gives the same question in every language. */
/**
 * Final tidy-up of printed text: no doubled full stop after "a.m."/"p.m.",
 * and singular units after a bare 1 ("1 minute", not "1 minutes").
 */
function polishEn(t: string): string {
  return t
    .replace(/\b([ap])\.m\.\./g, "$1.m.")
    .replace(/(^|[^\d/])1 (minute|second|hour|day)s\b/g, (_m, pre: string, unit: string) => `${pre}1 ${unit}`);
}
function polish(t: Tri): Tri {
  return tri(polishEn(t.en), t.hi, t.pa);
}

export function buildClk2Item(form: Form, seed: string, banking: boolean): Clk2Item {
  const rng = new Rng(seed);
  const n = banking ? 5 : 4;
  for (let attempt = 0; attempt < 400; attempt += 1) {
    const built = form.build(rng);
    if (!built) continue;
    let options: Val[];
    let correctIndex: number;
    if (built.fixedOptions) {
      options = [...built.fixedOptions];
      if (banking) options.push(NONE_OF_THESE);
      options = options.slice(0, n);
      correctIndex = options.findIndex((o) => o.key === built.answer.key);
      if (correctIndex < 0 || options.length !== n) continue;
    } else {
      const seenKeys = new Set([built.answer.key]);
      const seenText = LANGS.map((l) => new Set([built.answer.t[l]]));
      const wrongs: Val[] = [];
      for (const w of built.wrongs) {
        if (wrongs.length >= n - 1) break;
        if (!usable(w) || seenKeys.has(w.key)) continue;
        if (LANGS.some((l, i) => seenText[i]!.has(w.t[l]))) continue;
        seenKeys.add(w.key);
        LANGS.forEach((l, i) => seenText[i]!.add(w.t[l]));
        wrongs.push(w);
      }
      if (wrongs.length < n - 1) continue;
      correctIndex = hash32(seed + ":position:" + attempt) % n;
      const shuffled = rng.shuffle(wrongs);
      options = [...shuffled.slice(0, correctIndex), built.answer, ...shuffled.slice(correctIndex)];
    }
    const answerLine = tri(
      `${W.answer.en}: ${built.answer.t.en}`,
      `${W.answer.hi}: ${built.answer.t.hi}`,
      `${W.answer.pa}: ${built.answer.t.pa}`,
    );
    const steps = [...built.steps, answerLine].map(polish);
    const explanation = tri(steps.map((s) => s.en).join("\n"), steps.map((s) => s.hi).join("\n"), steps.map((s) => s.pa).join("\n"));
    const fingerprintSource = JSON.stringify([form.id, built.params, built.answer.key]);
    return {
      formId: form.id,
      formTitle: form.title,
      ql: form.ql,
      diff: form.diff,
      banking,
      params: built.params,
      stem: polish(built.stem),
      options: options.map((o) => polish(o.t)),
      optionKeys: options.map((o) => o.key),
      correctIndex,
      steps,
      explanation,
      answerKey: built.answer.key,
      media: built.media,
      semanticFingerprint: "CLK2:" + form.id + ":" + hash32(fingerprintSource).toString(16),
    };
  }
  throw new Error(`CLK-001 exam-v2 form ${form.id} could not build a clean question for seed ${seed}.`);
}

export function renderClk2Media(item: Clk2Item, lang: Lang) {
  if (!item.media) return null;
  const aria: Tri = tri("Analog clock for this question", "इस प्रश्न की घड़ी", "ਇਸ ਪ੍ਰਸ਼ਨ ਦੀ ਘੜੀ");
  const rendered = renderClockSvg({
    hour: item.media.hour,
    minute: item.media.minute,
    showNumerals: true,
    showMinuteTicks: true,
    ariaLabel: aria[lang],
  });
  return {
    prompt: {
      id: "CLK-001-" + item.formId,
      role: "PROMPT_DIAGRAM" as const,
      mimeType: "image/svg+xml" as const,
      svg: rendered.svg,
      ariaLabel: aria[lang],
      semanticKey: rendered.semanticKey,
      fingerprint: rendered.fingerprint,
    },
  };
}
