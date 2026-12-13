// DIR-CP-004 (positions from statements) and DIR-CP-005 (several walkers) — QL-011..022.
import {
  P0, add, dir8, gender as genderOf, dirName, joinList, metres, name, offset, offsetFrom, pt, pythagoras, same, scale, sq, sub, t, unit,
  type Lang, type Pt, type R,
} from "./core";
import { answerLine } from "./answer-line";
import { distanceLine } from "./cp001-003";
import type { LearnerBuilder, LearnerInput, LearnerOutput } from "./types";

const end = (lang: Lang): string => t(lang, ".", "।", "।");

// ---------- shared wording ----------

/** "Neha is 4 metres East of Isha" */
function statement(lang: Lang, subject: string, distance: number, direction: string, reference: string): string {
  const s = name(lang, subject), r = name(lang, reference), m = metres(lang, distance), d = dirName(lang, direction);
  return t(lang, `${s} is ${m} ${d} of ${r}`, `${s}, ${r} से ${m} ${d} में है`, `${s}, ${r} ਤੋਂ ${m} ${d} ਵੱਲ ਹੈ`);
}

/** Signed position on one axis in words: "3 West", "5 East", "0". */
function axisText(lang: Lang, axis: "x" | "y", n: number): string {
  if (n === 0) return "0";
  const d = axis === "x" ? (n > 0 ? "EAST" : "WEST") : (n > 0 ? "NORTH" : "SOUTH");
  return `${Math.abs(n)} ${dirName(lang, d)}`;
}

function axisLabel(lang: Lang, axis: "x" | "y"): string {
  return axis === "x" ? t(lang, "East–West", "पूर्व–पश्चिम", "ਪੂਰਬ–ਪੱਛਮ") : t(lang, "North–South", "उत्तर–दक्षिण", "ਉੱਤਰ–ਦੱਖਣ");
}

/** Axis-by-axis comparison of a (subject) against b (reference), both measured from the same origin. */
function diffWorking(lang: Lang, a: Pt, b: Pt, aName: string, bName: string, origin: string): string {
  const parts = (["y", "x"] as const).map((axis) => {
    const d = a[axis] - b[axis];
    const res = d === 0 ? t(lang, "no difference", "कोई अंतर नहीं", "ਕੋਈ ਫ਼ਰਕ ਨਹੀਂ") : metres(lang, Math.abs(d)) + " " + dirName(lang, axis === "x" ? (d > 0 ? "EAST" : "WEST") : (d > 0 ? "NORTH" : "SOUTH"));
    return `${axisLabel(lang, axis)}: ${aName} ${axisText(lang, axis, a[axis])}, ${bName} ${axisText(lang, axis, b[axis])} → ${res}`;
  });
  return t(lang,
    `Measure both from ${origin} and compare one direction at a time.\n${parts.join("\n")}`,
    `दोनों को ${origin} से मापें और एक बार में एक दिशा की तुलना करें।\n${parts.join("\n")}`,
    `ਦੋਵਾਂ ਨੂੰ ${origin} ਤੋਂ ਮਾਪੋ ਅਤੇ ਇੱਕ ਵਾਰ ਵਿੱਚ ਇੱਕ ਦਿਸ਼ਾ ਦੀ ਤੁਲਨਾ ਕਰੋ।\n${parts.join("\n")}`);
}

/** "So X is 12 metres South and 5 metres West of Y, i.e. South-West of Y." */
function relationConclusion(lang: Lang, v: Pt, subject: string, reference: string): string {
  const d = dir8(v);
  if (!d) throw new Error("DIR learner: subject and reference coincide");
  const o = offset(lang, v);
  return t(lang,
    `So ${subject} is ${o} of ${reference}, which means ${subject} is ${dirName(lang, d)} of ${reference}.`,
    `अतः ${subject}, ${reference} से ${o} में है, यानी ${subject}, ${reference} के ${dirName(lang, d)} में है।`,
    `ਇਸ ਲਈ ${subject}, ${reference} ਤੋਂ ${o} ਵੱਲ ਹੈ, ਯਾਨੀ ${subject}, ${reference} ਤੋਂ ${dirName(lang, d)} ਵੱਲ ਹੈ।`);
}

const tick = " ✓";

function optionEntities(english: R): string[][] {
  return (english.options ?? []).map((o: R) => {
    const v = o.value ?? {};
    if (Array.isArray(v.entities)) return v.entities.map(String);
    if (v.entity != null) return [String(v.entity)];
    return [];
  });
}

function sameSet(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && [...a].sort().join("|") === [...b].sort().join("|");
}

function collinear(points: readonly Pt[]): boolean {
  const [a, b] = points;
  return points.every((p) => (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x) === 0);
}

function lineKind(lang: Lang, points: readonly Pt[]): string {
  if (points.every((p) => p.x === points[0].x)) return t(lang,
    "same East–West position, so they stand on one North–South line", "पूर्व–पश्चिम स्थिति एक ही है, यानी तीनों एक उत्तर–दक्षिण रेखा पर हैं", "ਪੂਰਬ–ਪੱਛਮ ਥਾਂ ਇੱਕੋ ਹੈ, ਯਾਨੀ ਤਿੰਨੇ ਇੱਕ ਉੱਤਰ–ਦੱਖਣ ਰੇਖਾ ਉੱਤੇ ਹਨ");
  if (points.every((p) => p.y === points[0].y)) return t(lang,
    "same North–South position, so they stand on one East–West line", "उत्तर–दक्षिण स्थिति एक ही है, यानी तीनों एक पूर्व–पश्चिम रेखा पर हैं", "ਉੱਤਰ–ਦੱਖਣ ਥਾਂ ਇੱਕੋ ਹੈ, ਯਾਨੀ ਤਿੰਨੇ ਇੱਕ ਪੂਰਬ–ਪੱਛਮ ਰੇਖਾ ਉੱਤੇ ਹਨ");
  return t(lang, "they lie on one slanting straight line", "तीनों एक तिरछी सीधी रेखा पर हैं", "ਤਿੰਨੇ ਇੱਕ ਤਿਰਛੀ ਸਿੱਧੀ ਰੇਖਾ ਉੱਤੇ ਹਨ");
}

function notInLine(lang: Lang): string {
  return t(lang, "not in one straight line", "एक सीधी रेखा में नहीं", "ਇੱਕ ਸਿੱਧੀ ਰੇਖਾ ਵਿੱਚ ਨਹੀਂ");
}

// ---------- CP-004: placing people from statements ----------

interface Placement {
  readonly anchor: string;
  readonly pos: Map<string, Pt>;
  readonly lines: string[];
}

function placeAll(lang: Lang, relations: readonly R[]): Placement {
  if (!relations.length) throw new Error("DIR learner: no relations");
  const anchor = String(relations[0].fromEntity);
  const pos = new Map<string, Pt>([[anchor, P0]]);
  const lines: string[] = [];
  const left = [...relations];
  const anchorName = name(lang, anchor);
  while (left.length) {
    const i = left.findIndex((r) => pos.has(String(r.fromEntity)) || pos.has(String(r.toEntity)));
    if (i < 0) throw new Error("DIR learner: relations are not connected");
    const r = left.splice(i, 1)[0];
    const from = String(r.fromEntity), to = String(r.toEntity), v = pt(r.vector);
    const say = statement(lang, to, Number(r.distance), String(r.direction), from);
    let newcomer: string | undefined;
    if (pos.has(from) && pos.has(to)) {
      if (!same(add(pos.get(from)!, v), pos.get(to)!)) throw new Error("DIR learner: relations disagree");
    } else if (pos.has(from)) { pos.set(to, add(pos.get(from)!, v)); newcomer = to; }
    else { pos.set(from, sub(pos.get(to)!, v)); newcomer = from; }
    const trivial = newcomer === to && from === anchor;
    lines.push(newcomer && !trivial
      ? `${say} → ${t(lang, `${name(lang, newcomer)} is ${offsetFrom(lang, pos.get(newcomer)!, anchorName)}`, `${name(lang, newcomer)}, ${offsetFrom(lang, pos.get(newcomer)!, anchorName)} में है`, `${name(lang, newcomer)}, ${offsetFrom(lang, pos.get(newcomer)!, anchorName)} ਵੱਲ ਹੈ`)}${end(lang)}`
      : `${say}${end(lang)}`);
  }
  return { anchor, pos, lines };
}

function placementIntro(lang: Lang, anchor: string): string {
  const a = name(lang, anchor);
  return t(lang,
    `Take ${a} as the reference point and place everyone from ${a}, one statement at a time:`,
    `${a} को संदर्भ बिंदु मानें और एक-एक कथन लेकर सबकी स्थिति ${a} से तय करें:`,
    `${a} ਨੂੰ ਸੰਦਰਭ ਬਿੰਦੂ ਮੰਨੋ ਅਤੇ ਇੱਕ-ਇੱਕ ਕਥਨ ਲੈ ਕੇ ਸਾਰਿਆਂ ਦੀ ਥਾਂ ${a} ਤੋਂ ਤੈਅ ਕਰੋ:`);
}

function cp004(qlId: string): LearnerBuilder {
  return ({ lang, english, localized, answerLabel }: LearnerInput): LearnerOutput => {
    const s = english.structuredPrompt as R;
    const ans = english.correctAnswer as R;
    const q = (s.query ?? {}) as R;
    const pl = placeAll(lang, s.relations ?? []);
    const at = (e: string): Pt => {
      const p = pl.pos.get(e);
      if (!p) throw new Error(`DIR learner: ${e} not placed`);
      return p;
    };
    const anchorName = name(lang, pl.anchor);
    const steps: string[] = [`${placementIntro(lang, pl.anchor)}\n${pl.lines.map((l, i) => `${i + 1}) ${l}`).join("\n")}`];
    let verified = false;
    const compare = (subject: string, reference: string): Pt => {
      const v = sub(at(subject), at(reference));
      if (subject !== pl.anchor && reference !== pl.anchor) {
        steps.push(diffWorking(lang, at(subject), at(reference), name(lang, subject), name(lang, reference), anchorName));
      }
      steps.push(relationConclusion(lang, v, name(lang, subject), name(lang, reference)));
      return v;
    };
    switch (qlId) {
      case "DIR-QL-011": {
        const v = compare(String(q.subject), String(q.reference));
        verified = dir8(v) === ans.direction;
        break;
      }
      case "DIR-QL-012": {
        const v = compare(String(q.subject), String(q.reference));
        steps.push(distanceLine(lang, v));
        verified = dir8(v) === ans.direction && Math.abs(Math.sqrt(sq(v)) - Number(ans.distance)) < 1e-9;
        break;
      }
      case "DIR-QL-013": {
        const ref = String(q.reference), want = String(q.direction);
        const hits: string[] = [];
        const lines = optionEntities(english).map(([e]) => {
          if (e === ref) return t(lang, `${name(lang, e)} is the reference person.`, `${name(lang, e)} स्वयं संदर्भ व्यक्ति है।`, `${name(lang, e)} ਆਪ ਸੰਦਰਭ ਵਿਅਕਤੀ ਹੈ।`);
          const v = sub(at(e), at(ref));
          const d = dir8(v);
          if (d === want) hits.push(e);
          const where = d ? `${offsetFrom(lang, v, name(lang, ref))} → ${dirName(lang, d)}` : t(lang, `same place as ${name(lang, ref)}`, `${name(lang, ref)} वाले स्थान पर`, `${name(lang, ref)} ਵਾਲੀ ਥਾਂ ਉੱਤੇ`);
          return `${name(lang, e)}: ${where}${d === want ? tick : ""}`;
        });
        steps.push(t(lang,
          `Check each option's position from ${name(lang, ref)}; we need ${dirName(lang, want)}:`,
          `हर विकल्प की स्थिति ${name(lang, ref)} से देखें; हमें ${dirName(lang, want)} चाहिए:`,
          `ਹਰ ਵਿਕਲਪ ਦੀ ਥਾਂ ${name(lang, ref)} ਤੋਂ ਵੇਖੋ; ਸਾਨੂੰ ${dirName(lang, want)} ਚਾਹੀਦਾ ਹੈ:`) + "\n" + lines.join("\n"));
        verified = hits.length === 1 && hits[0] === ans.entity;
        break;
      }
      case "DIR-QL-014": {
        const hits: string[][] = [];
        const lines = optionEntities(english).map((group) => {
          const pts = group.map(at);
          const ok = collinear(pts);
          if (ok) hits.push(group);
          return `${joinList(lang, group.map((e) => name(lang, e)))}: ${ok ? `${lineKind(lang, pts)}${tick}` : notInLine(lang)}`;
        });
        steps.push(t(lang,
          "Three people are in one straight line when they share the same East–West position, the same North–South position, or lie on one slanting line. Check each option:",
          "तीन व्यक्ति एक सीधी रेखा में तब होते हैं जब उनकी पूर्व–पश्चिम स्थिति एक हो, या उत्तर–दक्षिण स्थिति एक हो, या वे एक तिरछी रेखा पर हों। हर विकल्प जाँचें:",
          "ਤਿੰਨ ਵਿਅਕਤੀ ਇੱਕ ਸਿੱਧੀ ਰੇਖਾ ਵਿੱਚ ਤਦ ਹੁੰਦੇ ਹਨ ਜਦੋਂ ਉਨ੍ਹਾਂ ਦੀ ਪੂਰਬ–ਪੱਛਮ ਥਾਂ ਇੱਕੋ ਹੋਵੇ, ਜਾਂ ਉੱਤਰ–ਦੱਖਣ ਥਾਂ ਇੱਕੋ ਹੋਵੇ, ਜਾਂ ਉਹ ਇੱਕ ਤਿਰਛੀ ਰੇਖਾ ਉੱਤੇ ਹੋਣ। ਹਰ ਵਿਕਲਪ ਜਾਂਚੋ:") + "\n" + lines.join("\n"));
        verified = hits.length === 1 && sameSet(hits[0], (ans.entities ?? []).map(String));
        break;
      }
      case "DIR-QL-015": {
        const hits: string[][] = [];
        const lines = optionEntities(english).map((pair) => {
          const [a, b] = pair;
          const ok = same(at(a), at(b));
          if (ok) hits.push(pair);
          const label = joinList(lang, pair.map((e) => name(lang, e)));
          return ok
            ? t(lang, `${label}: both are ${offsetFrom(lang, at(a), anchorName)}, the same spot${tick}`, `${label}: दोनों ${offsetFrom(lang, at(a), anchorName)} में हैं, यानी एक ही स्थान${tick}`, `${label}: ਦੋਵੇਂ ${offsetFrom(lang, at(a), anchorName)} ਵੱਲ ਹਨ, ਯਾਨੀ ਇੱਕੋ ਥਾਂ${tick}`)
            : t(lang, `${label}: different spots`, `${label}: अलग-अलग स्थान`, `${label}: ਵੱਖ-ਵੱਖ ਥਾਂਵਾਂ`);
        });
        steps.push(t(lang, "Compare the positions of each pair:", "हर युग्म की स्थिति की तुलना करें:", "ਹਰ ਜੋੜੀ ਦੀ ਥਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ:") + "\n" + lines.join("\n"));
        verified = hits.length === 1 && sameSet(hits[0], (ans.entities ?? []).map(String));
        break;
      }
      default: break;
    }
    steps.push(answerLine(lang, answerLabel));
    // Hindi stems read well already; only the direction question used "के किस दिशा".
    const stem = lang === "hi" ? String(localized.stem).replace(/ के किस दिशा में/g, " से किस दिशा में") : undefined;
    return { stem, steps, verified };
  };
}

// ---------- CP-005: several walkers ----------

interface Walk { readonly who: string; readonly label: string; readonly start: Pt; readonly steps: readonly R[]; readonly endAt: Pt }

function walks(s: R): Walk[] {
  return (s.paths ?? []).map((p: R) => {
    const start = pt(p.start);
    const endAt = (p.steps ?? []).reduce((acc: Pt, st: R) => add(acc, scale(unit(st.direction), Number(st.distance))), start);
    return { who: String(p.name), label: String(p.startLabel ?? "O"), start, steps: p.steps ?? [], endAt };
  });
}

function legsText(lang: Lang, steps: readonly R[]): string {
  return steps.map((st) => `${metres(lang, Number(st.distance))} ${dirName(lang, st.direction)}`).join(t(lang, ", then ", ", फिर ", ", ਫਿਰ "));
}

/** "North–South: 4 North, 4 South → net 0", only for an axis with two or more moves. */
function netWorking(lang: Lang, steps: readonly R[]): string {
  const out: string[] = [];
  for (const axis of ["y", "x"] as const) {
    const moves = steps.map((st) => scale(unit(st.direction), Number(st.distance))[axis]).filter((n) => n !== 0);
    if (moves.length < 2) continue;
    const total = moves.reduce((a, b) => a + b, 0);
    out.push(`${axisLabel(lang, axis)}: ${moves.map((n) => axisText(lang, axis, n)).join(", ")} → ${t(lang, "net", "कुल", "ਕੁੱਲ")} ${axisText(lang, axis, total)}`);
  }
  return out.join("; ");
}

function walkLines(lang: Lang, ws: readonly Walk[], originLabel: string): string {
  return ws.map((w, i) => {
    const net = netWorking(lang, w.steps);
    const fromOwn = sub(w.endAt, w.start);
    const viaOther = !same(w.start, P0);
    const ending = viaOther
      ? t(lang,
        `ends ${offsetFrom(lang, fromOwn, w.label)}, which is ${offsetFrom(lang, w.endAt, originLabel)}`,
        `अंत में ${offsetFrom(lang, fromOwn, w.label)} में, यानी ${offsetFrom(lang, w.endAt, originLabel)} में`,
        `ਅੰਤ ਵਿੱਚ ${offsetFrom(lang, fromOwn, w.label)} ਵੱਲ, ਯਾਨੀ ${offsetFrom(lang, w.endAt, originLabel)} ਵੱਲ`)
      : same(w.endAt, P0)
        ? t(lang, `ends back at ${originLabel}`, `अंत में फिर ${originLabel} पर`, `ਅੰਤ ਵਿੱਚ ਫਿਰ ${originLabel} ਉੱਤੇ`)
        : t(lang, `ends ${offsetFrom(lang, w.endAt, originLabel)}`, `अंत में ${offsetFrom(lang, w.endAt, originLabel)} में`, `ਅੰਤ ਵਿੱਚ ${offsetFrom(lang, w.endAt, originLabel)} ਵੱਲ`);
    return `${i + 1}) ${name(lang, w.who)}: ${legsText(lang, w.steps)}${net ? ` (${net})` : ""} → ${ending}${end(lang)}`;
  }).join("\n");
}

function hiWalkSentence(w: Walk): string {
  const legs = w.steps.map((st) => `${metres("hi", Number(st.distance))} ${dirName("hi", st.direction)} की ओर`);
  const verb = genderOf(w.who) === "F" ? "चलती है" : "चलता है";
  if (legs.length === 1) return `${name("hi", w.who)} ${legs[0]} ${verb}।`;
  const body = legs.length === 2
    ? `पहले ${legs[0]} और फिर ${legs[1]}`
    : `पहले ${legs.slice(0, -1).join(", फिर ")} और अंत में ${legs[legs.length - 1]}`;
  return `${name("hi", w.who)} ${body} ${verb}।`;
}

function hiCp005Stem(ws: readonly Walk[], localizedStem: string): string | undefined {
  const question = localizedStem.match(/[^।?]*\?\s*$/)?.[0]?.trim();
  if (!question) return undefined;
  const labels = [...new Set(ws.map((w) => w.label))];
  let opening: string;
  if (labels.length === 1) {
    opening = `${joinList("hi", ws.map((w) => name("hi", w.who)))} एक ही बिंदु ${labels[0]} से चलना शुरू करते हैं।`;
  } else {
    const origin = ws.find((w) => same(w.start, P0));
    const other = ws.find((w) => !same(w.start, P0));
    if (!origin || !other || ws.length !== 2) return undefined;
    opening = `${name("hi", origin.who)} बिंदु ${origin.label} से और ${name("hi", other.who)} बिंदु ${other.label} से चलना शुरू करते हैं। बिंदु ${other.label}, बिंदु ${origin.label} से ${offset("hi", other.start)} में है।`;
  }
  return `${opening} ${ws.map(hiWalkSentence).join(" ")} ${question}`;
}

function cp005(qlId: string): LearnerBuilder {
  return ({ lang, english, localized, answerLabel }: LearnerInput): LearnerOutput => {
    const s = english.structuredPrompt as R;
    const ans = english.correctAnswer as R;
    const q = (s.query ?? {}) as R;
    const ws = walks(s);
    const byName = new Map(ws.map((w) => [w.who, w]));
    const get = (e: unknown): Walk => {
      const w = byName.get(String(e));
      if (!w) throw new Error(`DIR learner: no walker ${String(e)}`);
      return w;
    };
    const originWalk = ws.find((w) => same(w.start, P0));
    if (!originWalk) throw new Error("DIR learner: no walker starts at the origin");
    const origin = originWalk.label;
    const shared = ws.every((w) => w.label === origin);
    const steps: string[] = [];
    if (shared) {
      steps.push(t(lang,
        `Everyone starts at ${origin}, so measure every end point from ${origin}. Only where each person finishes matters:`,
        `सभी ${origin} से चलते हैं, इसलिए हर अंतिम स्थान ${origin} से मापें। केवल यह मायने रखता है कि हर व्यक्ति कहाँ रुकता है:`,
        `ਸਾਰੇ ${origin} ਤੋਂ ਚੱਲਦੇ ਹਨ, ਇਸ ਲਈ ਹਰ ਅੰਤਿਮ ਥਾਂ ${origin} ਤੋਂ ਮਾਪੋ। ਸਿਰਫ਼ ਇਹ ਮਾਇਨੇ ਰੱਖਦਾ ਹੈ ਕਿ ਹਰ ਵਿਅਕਤੀ ਕਿੱਥੇ ਰੁਕਦਾ ਹੈ:`));
    } else {
      const others = ws.filter((w) => !same(w.start, P0));
      steps.push(t(lang,
        `Measure everything from ${origin}. ${others.map((w) => `${w.label} is ${offsetFrom(lang, w.start, origin)}`).join("; ")}.`,
        `सब कुछ ${origin} से मापें। ${others.map((w) => `${w.label}, ${offsetFrom(lang, w.start, origin)} में है`).join("; ")}।`,
        `ਸਭ ਕੁਝ ${origin} ਤੋਂ ਮਾਪੋ। ${others.map((w) => `${w.label}, ${offsetFrom(lang, w.start, origin)} ਵੱਲ ਹੈ`).join("; ")}।`));
    }
    steps.push(walkLines(lang, ws, origin));
    const endName = (e: string): string => t(lang, `${name(lang, e)}'s end point`, `${name(lang, e)} का अंतिम स्थान`, `${name(lang, e)} ਦਾ ਅੰਤਿਮ ਬਿੰਦੂ`);
    // Oblique form, used before से / के and ਤੋਂ / ਨਾਲ.
    const endObl = (e: string): string => t(lang, `${name(lang, e)}'s end point`, `${name(lang, e)} के अंतिम स्थान`, `${name(lang, e)} ਦੇ ਅੰਤਿਮ ਬਿੰਦੂ`);
    let verified = false;
    const compareEnds = (subject: string, reference: string): Pt => {
      const a = get(subject).endAt, b = get(reference).endAt;
      steps.push(diffWorking(lang, a, b, name(lang, subject), name(lang, reference), origin));
      return sub(a, b);
    };
    const conclude = (v: Pt, subject: string, reference: string): void => {
      steps.push(relationConclusion(lang, v, endName(subject), endObl(reference)));
    };
    switch (s.answerDemand) {
      case "ENDPOINT_RELATIVE_DIRECTION": {
        const v = compareEnds(String(q.subject), String(q.reference));
        conclude(v, String(q.subject), String(q.reference));
        verified = dir8(v) === ans.direction;
        break;
      }
      case "ENDPOINT_SEPARATION_DISTANCE": {
        const v = compareEnds(String(q.left), String(q.right));
        steps.push(t(lang, `The two end points are ${offset(lang, v)} apart.`, `दोनों अंतिम स्थानों के बीच ${offset(lang, v)} का अंतर है।`, `ਦੋਵਾਂ ਅੰਤਿਮ ਬਿੰਦੂਆਂ ਵਿਚਕਾਰ ${offset(lang, v)} ਦਾ ਫ਼ਰਕ ਹੈ।`));
        steps.push(distanceLine(lang, v));
        verified = Math.abs(Math.sqrt(sq(v)) - Number(ans.distance)) < 1e-9;
        break;
      }
      case "ENDPOINT_DIRECTION_AND_DISTANCE": {
        const v = compareEnds(String(q.subject), String(q.reference));
        conclude(v, String(q.subject), String(q.reference));
        steps.push(distanceLine(lang, v));
        verified = dir8(v) === ans.direction && Math.abs(Math.sqrt(sq(v)) - Number(ans.distance)) < 1e-9;
        break;
      }
      case "MOVER_AT_RELATION": {
        const ref = String(q.reference), want = String(q.direction);
        const hits: string[] = [];
        const lines = optionEntities(english).map(([e]) => {
          if (e === ref) return t(lang, `${name(lang, e)} is the reference person.`, `${name(lang, e)} स्वयं संदर्भ व्यक्ति है।`, `${name(lang, e)} ਆਪ ਸੰਦਰਭ ਵਿਅਕਤੀ ਹੈ।`);
          const v = sub(get(e).endAt, get(ref).endAt);
          const d = dir8(v);
          if (d === want) hits.push(e);
          const where = d ? `${offset(lang, v)} → ${dirName(lang, d)}` : t(lang, "same spot", "एक ही स्थान", "ਇੱਕੋ ਥਾਂ");
          return `${name(lang, e)}: ${where}${d === want ? tick : ""}`;
        });
        steps.push(t(lang,
          `Now compare each end point with ${endName(ref)}; we need ${dirName(lang, want)}:`,
          `अब हर अंतिम स्थान की तुलना ${endObl(ref)} से करें; हमें ${dirName(lang, want)} चाहिए:`,
          `ਹੁਣ ਹਰ ਅੰਤਿਮ ਬਿੰਦੂ ਦੀ ਤੁਲਨਾ ${endObl(ref)} ਨਾਲ ਕਰੋ; ਸਾਨੂੰ ${dirName(lang, want)} ਚਾਹੀਦਾ ਹੈ:`) + "\n" + lines.join("\n"));
        verified = hits.length === 1 && hits[0] === ans.entity;
        break;
      }
      case "ENDPOINT_EXTREMUM": {
        const dir = String(q.extremumDirection);
        const u = unit(dir);
        if (u.x !== 0 && u.y !== 0) throw new Error("DIR learner: diagonal extremum");
        const axis: "x" | "y" = u.x !== 0 ? "x" : "y";
        const score = (w: Walk): number => w.endAt[axis] * (u.x + u.y);
        const best = Math.max(...ws.map(score));
        const winners = ws.filter((w) => score(w) === best);
        steps.push(t(lang,
          `Only the ${axisLabel(lang, axis)} part matters here. ${ws.map((w) => `${name(lang, w.who)}: ${axisText(lang, axis, w.endAt[axis])}`).join(", ")}. The farthest ${dirName(lang, dir)} is ${name(lang, winners[0].who)}.`,
          `यहाँ केवल ${axisLabel(lang, axis)} भाग देखना है। ${ws.map((w) => `${name(lang, w.who)}: ${axisText(lang, axis, w.endAt[axis])}`).join(", ")}। ${dirName(lang, dir)} में सबसे दूर ${name(lang, winners[0].who)} है।`,
          `ਇੱਥੇ ਸਿਰਫ਼ ${axisLabel(lang, axis)} ਹਿੱਸਾ ਵੇਖਣਾ ਹੈ। ${ws.map((w) => `${name(lang, w.who)}: ${axisText(lang, axis, w.endAt[axis])}`).join(", ")}। ${dirName(lang, dir)} ਵੱਲ ਸਭ ਤੋਂ ਦੂਰ ${name(lang, winners[0].who)} ਹੈ।`));
        verified = winners.length === 1 && winners[0].who === String(ans.entity) && String(q.answer ?? ans.entity) === String(ans.entity);
        break;
      }
      case "NEAREST_OR_FARTHEST_FROM_REFERENCE": {
        if (String(q.referencePoint ?? origin) !== origin) throw new Error("DIR learner: unexpected reference point");
        const far = q.comparison !== "NEAREST";
        const lines = ws.map((w) => {
          const p = pythagoras(w.endAt);
          const val = p.working ? `${p.working} ${t(lang, "metres", "मीटर", "ਮੀਟਰ")}` : metres(lang, p.exact);
          return `${name(lang, w.who)}: ${val}`;
        });
        const target = far ? Math.max(...ws.map((w) => sq(w.endAt))) : Math.min(...ws.map((w) => sq(w.endAt)));
        const winners = ws.filter((w) => sq(w.endAt) === target);
        steps.push(t(lang,
          `Straight-line distance of each end point from ${origin}:`,
          `हर अंतिम स्थान की ${origin} से सीधी दूरी:`,
          `ਹਰ ਅੰਤਿਮ ਬਿੰਦੂ ਦੀ ${origin} ਤੋਂ ਸਿੱਧੀ ਦੂਰੀ:`) + "\n" + lines.join("\n"));
        steps.push(far
          ? t(lang, `The largest is ${name(lang, winners[0].who)}'s, so ${name(lang, winners[0].who)} finishes farthest from ${origin}.`, `सबसे अधिक दूरी ${name(lang, winners[0].who)} की है, इसलिए ${name(lang, winners[0].who)} ${origin} से सबसे दूर है।`, `ਸਭ ਤੋਂ ਵੱਧ ਦੂਰੀ ${name(lang, winners[0].who)} ਦੀ ਹੈ, ਇਸ ਲਈ ${name(lang, winners[0].who)} ${origin} ਤੋਂ ਸਭ ਤੋਂ ਦੂਰ ਹੈ।`)
          : t(lang, `The smallest is ${name(lang, winners[0].who)}'s, so ${name(lang, winners[0].who)} finishes nearest to ${origin}.`, `सबसे कम दूरी ${name(lang, winners[0].who)} की है, इसलिए ${name(lang, winners[0].who)} ${origin} के सबसे पास है।`, `ਸਭ ਤੋਂ ਘੱਟ ਦੂਰੀ ${name(lang, winners[0].who)} ਦੀ ਹੈ, ਇਸ ਲਈ ${name(lang, winners[0].who)} ${origin} ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਹੈ।`));
        verified = winners.length === 1 && winners[0].who === String(ans.entity);
        break;
      }
      case "FINAL_COINCIDENCE_PAIR": {
        const hits: string[][] = [];
        for (let i = 0; i < ws.length; i += 1) for (let j = i + 1; j < ws.length; j += 1) {
          if (same(ws[i].endAt, ws[j].endAt)) hits.push([ws[i].who, ws[j].who]);
        }
        if (hits.length === 1) {
          const [a, b] = hits[0];
          steps.push(t(lang,
            `${name(lang, a)} and ${name(lang, b)} both end ${offsetFrom(lang, get(a).endAt, origin)}, so they finish at the same position. Every other pair ends at different spots.`,
            `${name(lang, a)} और ${name(lang, b)} दोनों अंत में ${offsetFrom(lang, get(a).endAt, origin)} में हैं, इसलिए दोनों एक ही स्थान पर पहुँचते हैं। बाकी हर युग्म अलग-अलग स्थानों पर रुकता है।`,
            `${name(lang, a)} ਅਤੇ ${name(lang, b)} ਦੋਵੇਂ ਅੰਤ ਵਿੱਚ ${offsetFrom(lang, get(a).endAt, origin)} ਵੱਲ ਹਨ, ਇਸ ਲਈ ਦੋਵੇਂ ਇੱਕੋ ਥਾਂ ਉੱਤੇ ਪਹੁੰਚਦੇ ਹਨ। ਬਾਕੀ ਹਰ ਜੋੜੀ ਵੱਖ-ਵੱਖ ਥਾਂਵਾਂ ਉੱਤੇ ਰੁਕਦੀ ਹੈ।`));
        }
        verified = hits.length === 1 && sameSet(hits[0], (ans.entities ?? []).map(String));
        break;
      }
      default: break;
    }
    steps.push(answerLine(lang, answerLabel));
    let stem: string | undefined;
    if (lang === "hi") stem = hiCp005Stem(ws, String(localized.stem));
    if (lang === "en") stem = String(english.stem).replace(/\b1 metres\b/g, "1 metre");
    void qlId;
    return { stem, steps, verified };
  };
}

export const CP004_005_BUILDERS: Readonly<Record<string, LearnerBuilder>> = {
  "DIR-QL-011": cp004("DIR-QL-011"),
  "DIR-QL-012": cp004("DIR-QL-012"),
  "DIR-QL-013": cp004("DIR-QL-013"),
  "DIR-QL-014": cp004("DIR-QL-014"),
  "DIR-QL-015": cp004("DIR-QL-015"),
  "DIR-QL-016": cp005("DIR-QL-016"),
  "DIR-QL-017": cp005("DIR-QL-017"),
  "DIR-QL-018": cp005("DIR-QL-018"),
  "DIR-QL-019": cp005("DIR-QL-019"),
  "DIR-QL-020": cp005("DIR-QL-020"),
  "DIR-QL-021": cp005("DIR-QL-021"),
  "DIR-QL-022": cp005("DIR-QL-022"),
};
