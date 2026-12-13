// DIR-CP-008 (puzzles: missing links, contradictions, working backwards, caselets) — QL-036..044.
import {
  P0, add, angleOf, dir8, dirFromAngle, dirName, g, metres, name, offset, offsetFrom, pt, pythagoras, same, scale, sub, t, unit,
  type Lang, type Pt, type R,
} from "./core";
import { answerLine } from "./answer-line";
import { distanceLine } from "./cp001-003";
import type { LearnerBuilder, LearnerInput, LearnerOutput } from "./types";
import { placeHi } from "../localization/hindi-foundation";

const fmtDist = (n: number): string => `${n}-metre`;
const cap = (x: string): string => x.charAt(0).toUpperCase() + x.slice(1);
const stop = (lang: Lang): string => t(lang, ".", "।", "।");
const tick = " ✓";
const cross = " ✗";

// ---------- shared ----------

/** "R is 6 metres North of Q" for a relation {fromEntity, toEntity, vector} (toEntity = fromEntity + vector). */
function relText(lang: Lang, r: R, withDistance = true): string {
  const v = pt(r.vector);
  const to = name(lang, r.toEntity), from = name(lang, r.fromEntity);
  const where = withDistance ? offset(lang, v) : dirName(lang, dir8(v) ?? "");
  return t(lang, `${to} is ${where} of ${from}`, `${to}, ${from} से ${where} में है`, `${to}, ${from} ਤੋਂ ${where} ਵੱਲ ਹੈ`);
}

/** Positions of every entity measured from `anchor`, following the relations in any order. */
function placeGraph(relations: readonly R[], anchor: string): Map<string, Pt> {
  const pos = new Map<string, Pt>([[anchor, P0]]);
  const left = [...relations];
  while (left.length) {
    const i = left.findIndex((r) => pos.has(String(r.fromEntity)) || pos.has(String(r.toEntity)));
    if (i < 0) throw new Error("DIR learner: relations are not connected");
    const r = left.splice(i, 1)[0];
    const v = pt(r.vector), from = String(r.fromEntity), to = String(r.toEntity);
    if (pos.has(from) && !pos.has(to)) pos.set(to, add(pos.get(from)!, v));
    else if (pos.has(to) && !pos.has(from)) pos.set(from, sub(pos.get(to)!, v));
    else if (!same(add(pos.get(from)!, v), pos.get(to)!)) throw new Error("DIR learner: relations disagree");
  }
  return pos;
}

/** One line per relation: the statement, then where that puts the new person measured from the anchor. */
function placementLines(lang: Lang, relations: readonly R[], anchor: string): { text: string; pos: Map<string, Pt> } {
  const pos = placeGraph(relations, anchor);
  const a = name(lang, anchor);
  const lines = relations.map((r, i) => {
    const to = String(r.toEntity), from = String(r.fromEntity);
    const placed = from === anchor || to === anchor ? "" : ` → ${name(lang, to)}: ${offsetFrom(lang, pos.get(to)!, a)}`;
    return `${i + 1}) ${relText(lang, r)}${placed}${stop(lang)}`;
  });
  return {
    text: t(lang, `Measure everyone from ${a}:`, `सबकी स्थिति ${a} से मापें:`, `ਸਭ ਦੀ ਥਾਂ ${a} ਤੋਂ ਮਾਪੋ:`) + "\n" + lines.join("\n"),
    pos,
  };
}

function conclude(lang: Lang, v: Pt, subject: string, reference: string): string {
  const d = dir8(v);
  if (!d) throw new Error("DIR learner: subject and reference coincide");
  return t(lang,
    `So ${subject} is ${offset(lang, v)} of ${reference}, which means ${subject} is ${dirName(lang, d)} of ${reference}.`,
    `अतः ${subject}, ${reference} से ${offset(lang, v)} में है, यानी ${subject}, ${reference} के ${dirName(lang, d)} में है।`,
    `ਇਸ ਲਈ ${subject}, ${reference} ਤੋਂ ${offset(lang, v)} ਵੱਲ ਹੈ, ਯਾਨੀ ${subject}, ${reference} ਤੋਂ ${dirName(lang, d)} ਵੱਲ ਹੈ।`);
}

function hiPlace(place: unknown): string | null {
  const p = placeHi(place);
  return /[A-Za-z]/.test(p) ? null : p;
}

function hiRelSentence(r: R): string {
  return `${relText("hi", r)}।`;
}

// Relative walking (CP-008 operations use LEFT / RIGHT / ABOUT).
const TURN_DEG: Readonly<Record<string, number>> = { LEFT: -90, RIGHT: 90, ABOUT: 180, NO_TURN: 0 };

function turnWord(lang: Lang, turn: string): string {
  switch (turn) {
    case "LEFT": return t(lang, "turn left", "बाएँ मुड़कर", "ਖੱਬੇ ਮੁੜ ਕੇ");
    case "RIGHT": return t(lang, "turn right", "दाएँ मुड़कर", "ਸੱਜੇ ਮੁੜ ਕੇ");
    case "ABOUT": return t(lang, "turn around", "पीछे मुड़कर", "ਪਿੱਛੇ ਮੁੜ ਕੇ");
    default: return t(lang, "go straight on", "बिना मुड़े", "ਬਿਨਾਂ ਮੁੜੇ");
  }
}

interface Seg { readonly turn?: string; readonly facing: string; readonly distance: number; readonly after: Pt }

function walk(initialFacing: string, operations: readonly R[]): { segs: Seg[]; end: Pt; facing: string } {
  let facing = angleOf(initialFacing);
  let pos: Pt = P0;
  let pending: string | undefined;
  const segs: Seg[] = [];
  for (const op of operations) {
    if (op.kind === "TURN") {
      const k = TURN_DEG[String(op.turn)];
      if (k == null) throw new Error(`DIR learner: unknown turn ${op.turn}`);
      facing += k;
      pending = String(op.turn);
      continue;
    }
    const dir = dirFromAngle(facing);
    pos = add(pos, scale(unit(dir), Number(op.distance)));
    segs.push({ turn: pending, facing: dir, distance: Number(op.distance), after: pos });
    pending = undefined;
  }
  if (pending) throw new Error("DIR learner: path ends with a turn");
  return { segs, end: pos, facing: dirFromAngle(facing) };
}

function segLines(lang: Lang, segs: readonly Seg[], origin: string): string {
  return segs.map((s, i) => {
    const lead = s.turn
      ? t(lang, `${turnWord(lang, s.turn)[0].toUpperCase()}${turnWord(lang, s.turn).slice(1)} → facing ${dirName(lang, s.facing)}; walk ${metres(lang, s.distance)}`,
        `${turnWord(lang, s.turn)} मुख ${dirName(lang, s.facing)} की ओर; ${metres(lang, s.distance)} चलें`,
        `${turnWord(lang, s.turn)} ਮੂੰਹ ${dirName(lang, s.facing)} ਵੱਲ; ${metres(lang, s.distance)} ਚੱਲੋ`)
      : t(lang, `Walk ${metres(lang, s.distance)} ${dirName(lang, s.facing)}`, `${dirName(lang, s.facing)} की ओर ${metres(lang, s.distance)} चलें`, `${dirName(lang, s.facing)} ਵੱਲ ${metres(lang, s.distance)} ਚੱਲੋ`);
    return `${i + 1}) ${lead} → ${t(lang, "now", "अब", "ਹੁਣ")} ${offsetFrom(lang, s.after, origin)}`;
  }).join("\n");
}

/** Hindi: "पहले सीधे 10 मीटर चलता है, फिर बाएँ मुड़कर 6 मीटर चलता है और अंत में ..." */
function hiOpsSentence(person: unknown, operations: readonly R[]): string {
  const verb = g(person, "चलता है", "चलती है");
  const parts: string[] = [];
  let pending: string | undefined;
  for (const op of operations) {
    if (op.kind === "TURN") { pending = String(op.turn); continue; }
    parts.push(`${pending ? turnWord("hi", pending) : "सीधे"} ${metres("hi", Number(op.distance))} ${verb}`);
    pending = undefined;
  }
  if (parts.length === 1) return parts[0];
  return `पहले ${parts.slice(0, -1).join(", फिर ")} और अंत में ${parts[parts.length - 1]}`;
}

function startName(lang: Lang): string {
  return t(lang, "the start", "आरंभिक बिंदु", "ਸ਼ੁਰੂਆਤੀ ਬਿੰਦੂ");
}

function targetLine(lang: Lang, target: Pt): string {
  return t(lang, `The final point should be ${offsetFrom(lang, target, startName(lang))}.`,
    `अंतिम स्थान ${offsetFrom(lang, target, startName(lang))} में होना चाहिए।`,
    `ਅੰਤਿਮ ਥਾਂ ${offsetFrom(lang, target, startName(lang))} ਵੱਲ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।`);
}

// ---------- QL-037: which statement does not fit ----------

const AXIS_DIRS = new Set(["NORTH", "SOUTH", "EAST", "WEST"]);

function sign(n: number): number {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}

/**
 * Positions with random positive lengths: anchors plus the straight (N/S/E/W) statements place people;
 * the slanting statements are checks. Returns null if a straight statement is the odd one out.
 */
function contradictionModel(s: R): { define: number[]; check: number[] } | null {
  const rels: R[] = s.relations ?? [];
  const define: number[] = [], check: number[] = [];
  rels.forEach((r, i) => (AXIS_DIRS.has(String(dir8(pt(r.vector)))) ? define : check).push(i));
  if (define.includes(Number(s.inconsistentIndex))) return null;
  return { define, check };
}

function randomPlace(s: R, define: readonly number[], rand: () => number): Map<string, Pt> {
  const rels: R[] = s.relations ?? [];
  const scaled = (r: R): R => {
    const v = pt(r.vector), k = 1 + Math.floor(rand() * 9);
    const u = { x: sign(v.x), y: sign(v.y) };
    return { ...r, vector: scale(u, k) };
  };
  const anchors: R[] = (s.anchorRelations ?? []).map(scaled);
  const defs = define.map((i) => scaled(rels[i]));
  return placeGraph([...anchors, ...defs], String(anchors[0].fromEntity));
}

function cp037(lang: Lang, english: R, localized: R): { steps: string[]; verified: boolean; hiStem?: string } {
  const s = english.structuredPrompt as R;
  const rels: R[] = s.relations ?? [];
  const model = contradictionModel(s);
  if (!model) throw new Error("DIR learner: odd statement is a placing statement");
  // Robustness: the verdict must hold for any positive lengths.
  let seed = 12345;
  const rand = (): number => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const verdicts = new Map<number, string>();
  for (let trial = 0; trial < 60; trial += 1) {
    const pos = randomPlace(s, model.define, rand);
    for (const i of model.check) {
      const r = rels[i];
      const v = sub(pos.get(String(r.toEntity))!, pos.get(String(r.fromEntity))!);
      const key = `${sign(v.x)},${sign(v.y)}`;
      if (verdicts.has(i) && verdicts.get(i) !== key) throw new Error("DIR learner: statement depends on lengths");
      verdicts.set(i, key);
    }
  }
  const pos = randomPlace(s, model.define, () => 0.5);
  const anchors: R[] = s.anchorRelations ?? [];
  const steps: string[] = [];
  steps.push(t(lang,
    "No distances are given, so only which side each person is on matters. First use the given facts and the statements that point straight North, South, East or West to place everyone:",
    "दूरियाँ नहीं दी गई हैं, इसलिए केवल यह देखना है कि कौन किस ओर है। पहले दी गई जानकारी और सीधे उत्तर, दक्षिण, पूर्व या पश्चिम बताने वाले कथनों से सबको रखें:",
    "ਦੂਰੀਆਂ ਨਹੀਂ ਦਿੱਤੀਆਂ, ਇਸ ਲਈ ਸਿਰਫ਼ ਇਹ ਵੇਖਣਾ ਹੈ ਕਿ ਕੌਣ ਕਿਸ ਪਾਸੇ ਹੈ। ਪਹਿਲਾਂ ਦਿੱਤੀ ਜਾਣਕਾਰੀ ਅਤੇ ਸਿੱਧੇ ਉੱਤਰ, ਦੱਖਣ, ਪੂਰਬ ਜਾਂ ਪੱਛਮ ਦੱਸਣ ਵਾਲੇ ਕਥਨਾਂ ਨਾਲ ਸਭ ਨੂੰ ਰੱਖੋ:") + "\n" +
    [...anchors.map((r) => relText(lang, r, false)), ...model.define.map((i) => `${t(lang, "Statement", "कथन", "ਕਥਨ")} ${i + 1}: ${relText(lang, rels[i], false)}`)]
      .map((line) => `• ${line}${stop(lang)}`).join("\n"));
  let odd = -1;
  const checks = model.check.map((i) => {
    const r = rels[i];
    const a = String(r.toEntity), b = String(r.fromEntity);
    const v = sub(pos.get(a)!, pos.get(b)!);
    const actual = dir8(v);
    const ok = actual === dir8(pt(r.vector));
    if (!ok) odd = i;
    const ns = v.y === 0 ? t(lang, "level", "बराबर", "ਬਰਾਬਰ") : dirName(lang, v.y > 0 ? "NORTH" : "SOUTH");
    const ew = v.x === 0 ? t(lang, "level", "बराबर", "ਬਰਾਬਰ") : dirName(lang, v.x > 0 ? "EAST" : "WEST");
    const A = name(lang, a), B = name(lang, b);
    const body = t(lang,
      `${A} compared with ${B}: North–South → ${ns}; East–West → ${ew}. So ${A} is ${dirName(lang, actual ?? "")} of ${B}`,
      `${A} की तुलना ${B} से: उत्तर–दक्षिण → ${ns}; पूर्व–पश्चिम → ${ew}। अतः ${A}, ${B} के ${dirName(lang, actual ?? "")} में है`,
      `${A} ਦੀ ਤੁਲਨਾ ${B} ਨਾਲ: ਉੱਤਰ–ਦੱਖਣ → ${ns}; ਪੂਰਬ–ਪੱਛਮ → ${ew}। ਇਸ ਲਈ ${A}, ${B} ਤੋਂ ${dirName(lang, actual ?? "")} ਵੱਲ ਹੈ`);
    return `${t(lang, "Statement", "कथन", "ਕਥਨ")} ${i + 1} (${relText(lang, r, false)}): ${body}${ok ? tick : `, ${t(lang, "not", "न कि", "ਨਾ ਕਿ")} ${dirName(lang, dir8(pt(r.vector)) ?? "")}${cross}`}`;
  });
  steps.push(t(lang, "Now test the slanting statements:", "अब तिरछी दिशा वाले कथन जाँचें:", "ਹੁਣ ਤਿਰਛੀ ਦਿਸ਼ਾ ਵਾਲੇ ਕਥਨ ਜਾਂਚੋ:") + "\n" + checks.join("\n"));
  if (odd >= 0) steps.push(t(lang,
    `Only Statement ${odd + 1} does not fit, and this stays true whatever the actual distances are.`,
    `केवल कथन ${odd + 1} मेल नहीं खाता, और यह दूरियाँ कुछ भी हों, तब भी सही रहता है।`,
    `ਸਿਰਫ਼ ਕਥਨ ${odd + 1} ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ, ਅਤੇ ਦੂਰੀਆਂ ਭਾਵੇਂ ਕੁਝ ਵੀ ਹੋਣ, ਇਹ ਗੱਲ ਬਦਲਦੀ ਨਹੀਂ।`));
  const verified = odd === Number(s.inconsistentIndex) && model.check.filter((i) => {
    const r = rels[i];
    return dir8(sub(pos.get(String(r.toEntity))!, pos.get(String(r.fromEntity))!)) !== dir8(pt(r.vector));
  }).length === 1 && Number((english.correctAnswer as R).statementIndex) === odd;
  let hiStem: string | undefined;
  if (lang === "hi") {
    hiStem = `${anchors.map((r) => `${relText("hi", r, false)}।`).join(" ")} अब इन चार कथनों पर विचार कीजिए: ${rels.map((r, i) => `(${i + 1}) ${relText("hi", r, false)}।`).join(" ")} इनमें से कौन-सा कथन दी गई जानकारी से मेल नहीं खाता?`;
  }
  void localized;
  return { steps, verified, hiStem };
}

// ---------- builders ----------

function cp008(qlId: string): LearnerBuilder {
  return ({ lang, english, localized, answerLabel }: LearnerInput): LearnerOutput => {
    const s = english.structuredPrompt as R;
    const ans = english.correctAnswer as R;
    const steps: string[] = [];
    let stem: string | undefined;
    let verified = false;
    switch (qlId) {
      case "DIR-QL-036": {
        const rels: R[] = s.visibleRelations ?? [];
        const anchor = String(s.missingFrom);
        const { text, pos } = placementLines(lang, rels, String(rels[0].fromEntity));
        steps.push(text);
        const v = sub(pos.get(String(s.missingTo))!, pos.get(anchor)!);
        const p = pythagoras(v);
        steps.push(conclude(lang, v, name(lang, s.missingTo), name(lang, anchor)));
        if (p.exact === Number(s.missingDistance)) steps.push(t(lang,
          `This also matches the given distance of ${metres(lang, Number(s.missingDistance))}.`,
          `यह दी गई ${metres(lang, Number(s.missingDistance))} की दूरी से भी मेल खाता है।`,
          `ਇਹ ਦਿੱਤੀ ਗਈ ${metres(lang, Number(s.missingDistance))} ਦੀ ਦੂਰੀ ਨਾਲ ਵੀ ਮੇਲ ਖਾਂਦਾ ਹੈ।`));
        verified = dir8(v) === ans.direction && p.exact === Number(s.missingDistance);
        if (lang === "hi") {
          const to = name("hi", s.missingTo), from = name("hi", anchor);
          stem = `${rels.map(hiRelSentence).join(" ")} ${to}, ${from} से ठीक ${metres("hi", Number(s.missingDistance))} दूर है। ${to}, ${from} से किस दिशा में है?`;
        }
        break;
      }
      case "DIR-QL-037": {
        const r = cp037(lang, english, localized);
        steps.push(...r.steps);
        verified = r.verified;
        stem = r.hiStem;
        break;
      }
      case "DIR-QL-038": {
        const legs: R[] = s.legs ?? [];
        const k = Number(s.unknownIndex);
        const target = pt(s.target);
        let known: Pt = P0;
        legs.forEach((leg, i) => { if (i !== k) known = add(known, scale(unit(leg.direction), Number(leg.distance))); });
        const missing = sub(target, known);
        const d = dir8(missing);
        const dist = Number(legs[k].distance);
        const ok = Boolean(d) && AXIS_DIRS.has(d!) && Math.abs(missing.x) + Math.abs(missing.y) === dist;
        const knownList = legs.map((leg, i) => (i === k ? `? ${metres(lang, dist)}` : `${metres(lang, Number(leg.distance))} ${dirName(lang, leg.direction)}`)).join(", ");
        steps.push(t(lang,
          `Add up the moves whose direction is known (${knownList}): together they take ${s.subject ? name(lang, s.subject) : "the person"} ${offsetFrom(lang, known, startName(lang))}.`,
          `जिन चालों की दिशा पता है, उन्हें जोड़ें (${knownList}): मिलकर वे ${name(lang, s.subject)} को ${offsetFrom(lang, known, startName(lang))} तक ले जाती हैं।`,
          `ਜਿਨ੍ਹਾਂ ਚਾਲਾਂ ਦੀ ਦਿਸ਼ਾ ਪਤਾ ਹੈ, ਉਨ੍ਹਾਂ ਨੂੰ ਜੋੜੋ (${knownList}): ਮਿਲ ਕੇ ਉਹ ${name(lang, s.subject)} ਨੂੰ ${offsetFrom(lang, known, startName(lang))} ਤੱਕ ਲੈ ਜਾਂਦੀਆਂ ਹਨ।`));
        steps.push(targetLine(lang, target));
        if (ok) steps.push(t(lang,
          `The gap between the two is ${offset(lang, missing)}, which is exactly the ${fmtDist(dist)} move. So the unknown move was ${dirName(lang, d)}.`,
          `दोनों में ${offset(lang, missing)} का अंतर है, जो ठीक ${metres(lang, dist)} वाली चाल है। अतः अज्ञात चाल ${dirName(lang, d)} की ओर थी।`,
          `ਦੋਵਾਂ ਵਿੱਚ ${offset(lang, missing)} ਦਾ ਫ਼ਰਕ ਹੈ, ਜੋ ਠੀਕ ${metres(lang, dist)} ਵਾਲੀ ਚਾਲ ਹੈ। ਇਸ ਲਈ ਅਣਜਾਣ ਚਾਲ ${dirName(lang, d)} ਵੱਲ ਸੀ।`));
        verified = ok && d === ans.direction && d === s.answerDirection;
        if (lang === "hi") {
          const place = hiPlace(s.place);
          const verb = g(s.subject, "चलता है", "चलती है");
          const parts = legs.map((leg, i) => (i === k ? `${metres("hi", Number(leg.distance))} किसी अज्ञात दिशा में` : `${metres("hi", Number(leg.distance))} ${dirName("hi", leg.direction)} की ओर`));
          const seq = parts.length === 1 ? parts[0] : `पहले ${parts.slice(0, -1).join(", फिर ")} और अंत में ${parts[parts.length - 1]}`;
          if (place) stem = `${place} में ${name("hi", s.subject)} एक बिंदु से ${seq} ${verb}। ${g(s.subject, "उसका", "उसका")} अंतिम स्थान आरंभिक बिंदु से ${offset("hi", target)} में है। अज्ञात चाल किस दिशा में थी?`;
        }
        break;
      }
      case "DIR-QL-039": {
        const target = pt(s.target);
        const options = ["NO_TURN", "LEFT", "RIGHT", "ABOUT"];
        const hits: string[] = [];
        const ops = (turn: string): R[] => [
          { kind: "MOVE", distance: s.firstDistance },
          ...(turn === "NO_TURN" ? [] : [{ kind: "TURN", turn }]),
          { kind: "MOVE", distance: s.secondDistance },
          { kind: "TURN", turn: s.knownTurn },
          { kind: "MOVE", distance: s.thirdDistance },
        ];
        const lines = options.map((turn) => {
          const end = walk(String(s.initialFacing), ops(turn)).end;
          const ok = same(end, target);
          if (ok) hits.push(turn);
          return `${cap(turnWord(lang, turn))} → ${t(lang, "ends", "अंत", "ਅੰਤ")} ${offsetFrom(lang, end, startName(lang))}${ok ? tick : cross}`;
        });
        steps.push(t(lang,
          "There are only four possibilities for the missing turn. Try each one and see where the walk ends:",
          "छूटे हुए मोड़ की केवल चार संभावनाएँ हैं। हर एक को आज़माकर देखें कि चलना कहाँ खत्म होता है:",
          "ਛੱਡੇ ਗਏ ਮੋੜ ਦੀਆਂ ਸਿਰਫ਼ ਚਾਰ ਸੰਭਾਵਨਾਵਾਂ ਹਨ। ਹਰ ਇੱਕ ਨੂੰ ਅਜ਼ਮਾ ਕੇ ਵੇਖੋ ਕਿ ਚੱਲਣਾ ਕਿੱਥੇ ਖ਼ਤਮ ਹੁੰਦਾ ਹੈ:") + "\n" + lines.join("\n"));
        steps.push(targetLine(lang, target));
        if (hits.length === 1) {
          const run = walk(String(s.initialFacing), ops(hits[0]));
          steps.push(t(lang, "The matching walk, step by step:", "मेल खाने वाला रास्ता, कदम-दर-कदम:", "ਮੇਲ ਖਾਂਦਾ ਰਸਤਾ, ਕਦਮ-ਦਰ-ਕਦਮ:") + "\n" + segLines(lang, run.segs, startName(lang)));
        }
        verified = hits.length === 1 && hits[0] === ans.turn;
        if (lang === "hi") {
          const place = hiPlace(s.place);
          const who = name("hi", s.subject);
          const go = g(s.subject, "चलता है", "चलती है");
          if (place) stem = `${place} में ${who} का मुख आरंभ में ${dirName("hi", s.initialFacing)} की ओर है। ${who} पहले सीधे ${metres("hi", Number(s.firstDistance))} ${go}। इसके बाद ${g(s.subject, "वह", "वह")} कोई मोड़ लेकर (या बिना मुड़े) ${metres("hi", Number(s.secondDistance))} ${go} और फिर ${turnWord("hi", String(s.knownTurn))} ${metres("hi", Number(s.thirdDistance))} ${go}। ${g(s.subject, "उसका", "उसका")} अंतिम स्थान आरंभिक बिंदु से ${offset("hi", target)} में है। बीच का मोड़ कौन-सा था?`;
        }
        break;
      }
      case "DIR-QL-040": {
        const target = pt(s.target);
        const ops: R[] = s.operations ?? [];
        const hits: string[] = [];
        const lines = ["NORTH", "EAST", "SOUTH", "WEST"].map((f) => {
          const end = walk(f, ops).end;
          const ok = same(end, target);
          if (ok) hits.push(f);
          return t(lang, `Start facing ${dirName(lang, f)}`, `आरंभ में मुख ${dirName(lang, f)}`, `ਸ਼ੁਰੂ ਵਿੱਚ ਮੂੰਹ ${dirName(lang, f)}`) + ` → ${t(lang, "ends", "अंत", "ਅੰਤ")} ${offsetFrom(lang, end, startName(lang))}${ok ? tick : cross}`;
        });
        steps.push(t(lang,
          "Turns are left or right of the way the person faces, so the path keeps the same shape whichever way they start. Try the four starting directions:",
          "मोड़ हमेशा मुख के अनुसार होते हैं, इसलिए रास्ते का आकार वही रहता है, बस उसकी दिशा बदलती है। चारों आरंभिक दिशाएँ आज़माएँ:",
          "ਮੋੜ ਹਮੇਸ਼ਾ ਮੂੰਹ ਅਨੁਸਾਰ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਰਸਤੇ ਦੀ ਸ਼ਕਲ ਉਹੀ ਰਹਿੰਦੀ ਹੈ, ਸਿਰਫ਼ ਦਿਸ਼ਾ ਬਦਲਦੀ ਹੈ। ਚਾਰੇ ਸ਼ੁਰੂਆਤੀ ਦਿਸ਼ਾਵਾਂ ਅਜ਼ਮਾਓ:") + "\n" + lines.join("\n"));
        steps.push(targetLine(lang, target));
        if (hits.length === 1) {
          const run = walk(hits[0], ops);
          steps.push(t(lang, "Check the matching start step by step:", "मेल खाने वाली दिशा से कदम-दर-कदम जाँच:", "ਮੇਲ ਖਾਂਦੀ ਦਿਸ਼ਾ ਨਾਲ ਕਦਮ-ਦਰ-ਕਦਮ ਜਾਂਚ:") + "\n" + segLines(lang, run.segs, startName(lang)));
        }
        verified = hits.length === 1 && hits[0] === ans.direction && hits[0] === s.answerFacing;
        if (lang === "hi") {
          const place = hiPlace(s.place);
          if (place) stem = `${place} में ${name("hi", s.subject)} एक बिंदु से ${hiOpsSentence(s.subject, ops)}। ${g(s.subject, "उसका", "उसका")} अंतिम स्थान आरंभिक बिंदु से ${offset("hi", target)} में है। आरंभ में ${name("hi", s.subject)} का मुख किस दिशा में था?`;
        }
        break;
      }
      case "DIR-QL-041": {
        const rels: R[] = s.relations ?? [];
        const anchor = String(rels[0].fromEntity);
        const { text, pos } = placementLines(lang, rels, anchor);
        steps.push(text);
        let p = pos.get(String(s.startEntity))!;
        const moves: R[] = s.movements ?? [];
        moves.forEach((m) => { p = add(p, scale(unit(m.direction), Number(m.distance))); });
        const moveText = moves.map((m) => `${metres(lang, Number(m.distance))} ${dirName(lang, m.direction)}`).join(t(lang, ", then ", ", फिर ", ", ਫਿਰ "));
        steps.push(t(lang,
          `The person starts at ${name(lang, s.startEntity)} and walks ${moveText}, ending up ${offsetFrom(lang, p, name(lang, anchor))}.`,
          `व्यक्ति ${name(lang, s.startEntity)} से ${moveText} चलता है और ${offsetFrom(lang, p, name(lang, anchor))} पहुँचता है।`,
          `ਵਿਅਕਤੀ ${name(lang, s.startEntity)} ਤੋਂ ${moveText} ਚੱਲਦਾ ਹੈ ਅਤੇ ${offsetFrom(lang, p, name(lang, anchor))} ਪਹੁੰਚਦਾ ਹੈ।`));
        const ref = pos.get(String(s.referenceEntity))!;
        const v = sub(p, ref);
        const finalName = t(lang, "the final position", "अंतिम स्थान", "ਅੰਤਿਮ ਥਾਂ");
        steps.push(conclude(lang, v, finalName, name(lang, s.referenceEntity)).replace(/^So the final/, "So the final"));
        steps.push(distanceLine(lang, v));
        const pyth = pythagoras(v);
        verified = same(p, pt(s.endpoint)) && dir8(v) === ans.direction && pyth.exact === Number(ans.distance);
        if (lang === "hi") {
          const moveHi = moves.map((m) => `${metres("hi", Number(m.distance))} ${dirName("hi", m.direction)} की ओर`);
          const seq = moveHi.length === 1 ? moveHi[0] : `पहले ${moveHi.slice(0, -1).join(", फिर ")} और फिर ${moveHi[moveHi.length - 1]}`;
          stem = `${rels.map(hiRelSentence).join(" ")} एक व्यक्ति ${name("hi", s.startEntity)} से चलकर ${seq} जाता है। उसका अंतिम स्थान ${name("hi", s.referenceEntity)} से किस दिशा में और कितनी न्यूनतम दूरी पर है?`;
        }
        break;
      }
      case "DIR-QL-042":
      case "DIR-QL-043": {
        const ops: R[] = s.operations ?? [];
        const run = walk(String(s.initialFacing), ops);
        const cp = String(s.checkpoint);
        const cpName = t(lang, `checkpoint ${cp}`, `चौकी ${cp}`, `ਚੌਕੀ ${cp}`);
        steps.push(t(lang,
          `${name(lang, s.subject)} starts at ${cpName} facing ${dirName(lang, s.initialFacing)}. Left and right depend on the way ${name(lang, s.subject)} is facing at that moment:`,
          `${name(lang, s.subject)} ${cpName} से ${dirName(lang, s.initialFacing)} की ओर मुँह करके चलना शुरू ${g(s.subject, "करता", "करती")} है। बाएँ-दाएँ हमेशा उस समय के मुख के अनुसार होते हैं:`,
          `${name(lang, s.subject)} ${cpName} ਤੋਂ ${dirName(lang, s.initialFacing)} ਵੱਲ ਮੂੰਹ ਕਰਕੇ ਚੱਲਣਾ ਸ਼ੁਰੂ ${g(s.subject, "ਕਰਦਾ", "ਕਰਦੀ")} ਹੈ। ਖੱਬਾ-ਸੱਜਾ ਹਮੇਸ਼ਾ ਉਸ ਵੇਲੇ ਦੇ ਮੂੰਹ ਅਨੁਸਾਰ ਹੁੰਦਾ ਹੈ:`) + "\n" + segLines(lang, run.segs, cpName));
        const finalName = t(lang, "the final position", "अंतिम स्थान", "ਅੰਤਿਮ ਥਾਂ");
        if (qlId === "DIR-QL-042") {
          steps.push(conclude(lang, run.end, finalName, cpName));
          verified = same(run.end, pt(s.endpoint)) && dir8(run.end) === ans.direction;
        } else {
          steps.push(t(lang, `The final position is ${offsetFrom(lang, run.end, cpName)}.`, `अंतिम स्थान ${offsetFrom(lang, run.end, cpName)} में है।`, `ਅੰਤਿਮ ਥਾਂ ${offsetFrom(lang, run.end, cpName)} ਵੱਲ ਹੈ।`));
          steps.push(distanceLine(lang, run.end));
          verified = same(run.end, pt(s.endpoint)) && pythagoras(run.end).exact === Number(ans.distance);
        }
        if (lang === "hi") {
          const place = hiPlace(s.place);
          const q = qlId === "DIR-QL-042"
            ? `${g(s.subject, "उसका", "उसका")} अंतिम स्थान चौकी ${cp} से किस दिशा में है?`
            : `${g(s.subject, "उसके", "उसके")} अंतिम स्थान और चौकी ${cp} के बीच न्यूनतम दूरी कितनी है?`;
          if (place) stem = `${place} में ${name("hi", s.subject)} चौकी ${cp} से चलना शुरू ${g(s.subject, "करता", "करती")} है। आरंभ में ${g(s.subject, "उसका", "उसका")} मुख ${dirName("hi", s.initialFacing)} की ओर है। ${g(s.subject, "वह", "वह")} ${hiOpsSentence(s.subject, ops)}। ${q}`;
        }
        break;
      }
      case "DIR-QL-044": {
        const rels: R[] = [...(s.diagramRelations ?? []), s.textRelation];
        const anchor = String(s.queryFrom);
        const { text, pos } = placementLines(lang, rels, String(rels[0].fromEntity));
        steps.push(text);
        const v = sub(pos.get(String(s.queryTo))!, pos.get(anchor)!);
        steps.push(conclude(lang, v, name(lang, s.queryTo), name(lang, anchor)));
        verified = dir8(v) === ans.direction && dir8(v) === s.answerDirection;
        if (lang === "hi") {
          const diag: R[] = s.diagramRelations ?? [];
          stem = `${diag.map(hiRelSentence).join(" ")} साथ ही, ${hiRelSentence(s.textRelation)} तीनों जानकारियों को मिलाकर बताइए कि ${name("hi", s.queryTo)}, ${name("hi", anchor)} से किस दिशा में है?`;
        }
        break;
      }
      default: break;
    }
    steps.push(answerLine(lang, answerLabel));
    return { stem, steps, verified };
  };
}

export const CP008_BUILDERS: Readonly<Record<string, LearnerBuilder>> = Object.fromEntries(
  ["036", "037", "038", "039", "040", "041", "042", "043", "044"].map((n) => [`DIR-QL-${n}`, cp008(`DIR-QL-${n}`)]),
);
