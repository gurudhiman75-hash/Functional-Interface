// DIR-CP-001 (turning), DIR-CP-002 (relative paths), DIR-CP-003 (distance) — QL-001..010.
import {
  P0, add, angleOf, dirFromAngle, dir8, dirName, g, metres, name, norm, offset, opposite, pythagoras, scale, sub, t, unit,
  type Lang, type Pt, type R,
} from "./core";
import { answerLine } from "./answer-line";
import type { LearnerBuilder, LearnerInput, LearnerOutput } from "./types";

// ---------- turning ----------

function signedTurn(turn: R): number {
  const d = Number(turn.degrees ?? 0);
  return turn.sense === "ANTICLOCKWISE" ? -d : d;
}

function turnPhrase(lang: Lang, turn: R): string {
  const d = Number(turn.degrees);
  const cw = turn.sense !== "ANTICLOCKWISE";
  if (d === 180) return t(lang, "turn around (180°)", "पीछे मुड़ना (180°)", "ਪਿੱਛੇ ਮੁੜਨਾ (180°)");
  if (d === 90) return cw
    ? t(lang, "turn right (90° clockwise)", "दाएँ मुड़ना (घड़ी की दिशा में 90°)", "ਸੱਜੇ ਮੁੜਨਾ (ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ 90°)")
    : t(lang, "turn left (90° anticlockwise)", "बाएँ मुड़ना (घड़ी की विपरीत दिशा में 90°)", "ਖੱਬੇ ਮੁੜਨਾ (ਘੜੀ ਦੀ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ 90°)");
  return cw
    ? t(lang, `${d}° clockwise`, `घड़ी की दिशा में ${d}°`, `ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ${d}°`)
    : t(lang, `${d}° anticlockwise`, `घड़ी की विपरीत दिशा में ${d}°`, `ਘੜੀ ਦੀ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ ${d}°`);
}

function undoPhrase(lang: Lang, turn: R): string {
  const d = Number(turn.degrees);
  const cw = turn.sense !== "ANTICLOCKWISE";
  if (d === 180) return t(lang, "undo the about-turn: turn 180°", "पीछे मुड़ने को उलटें: 180° घूमें", "ਪਿੱਛੇ ਮੁੜਨ ਨੂੰ ਉਲਟਾਓ: 180° ਘੁੰਮੋ");
  if (d === 90) return cw
    ? t(lang, "undo the right turn: turn left", "दाएँ मुड़ने को उलटें: बाएँ मुड़ें", "ਸੱਜੇ ਮੁੜਨ ਨੂੰ ਉਲਟਾਓ: ਖੱਬੇ ਮੁੜੋ")
    : t(lang, "undo the left turn: turn right", "बाएँ मुड़ने को उलटें: दाएँ मुड़ें", "ਖੱਬੇ ਮੁੜਨ ਨੂੰ ਉਲਟਾਓ: ਸੱਜੇ ਮੁੜੋ");
  return cw
    ? t(lang, `undo ${d}° clockwise: turn ${d}° anticlockwise`, `घड़ी की दिशा में ${d}° को उलटें: घड़ी की विपरीत दिशा में ${d}° घूमें`, `ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ${d}° ਨੂੰ ਉਲਟਾਓ: ਘੜੀ ਦੀ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ ${d}° ਘੁੰਮੋ`)
    : t(lang, `undo ${d}° anticlockwise: turn ${d}° clockwise`, `घड़ी की विपरीत दिशा में ${d}° को उलटें: घड़ी की दिशा में ${d}° घूमें`, `ਘੜੀ ਦੀ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ ${d}° ਨੂੰ ਉਲਟਾਓ: ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ${d}° ਘੁੰਮੋ`);
}

function compassTip(lang: Lang): string {
  return t(lang,
    "Clockwise means turning to the right. On the 8-point compass every 45° moves the facing by one point (North → North-East → East …).",
    "घड़ी की दिशा का अर्थ है दाईं ओर घूमना। 8 दिशाओं वाले कंपास पर हर 45° घूमने से मुख एक दिशा आगे बढ़ता है (उत्तर → उत्तर-पूर्व → पूर्व …)।",
    "ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਦਾ ਅਰਥ ਹੈ ਸੱਜੇ ਪਾਸੇ ਘੁੰਮਣਾ। 8 ਦਿਸ਼ਾਵਾਂ ਵਾਲੇ ਕੰਪਾਸ ਉੱਤੇ ਹਰ 45° ਘੁੰਮਣ ਨਾਲ ਮੂੰਹ ਇੱਕ ਦਿਸ਼ਾ ਅੱਗੇ ਜਾਂਦਾ ਹੈ (ਉੱਤਰ → ਉੱਤਰ-ਪੂਰਬ → ਪੂਰਬ …)।");
}

function netLine(lang: Lang, turns: readonly R[], fromDir: string, toDir: string): string {
  const net = turns.reduce((sum, turn) => sum + signedTurn(turn), 0);
  const terms = turns.map((turn, i) => {
    const v = signedTurn(turn);
    return i === 0 ? `${v}°` : v < 0 ? `− ${-v}°` : `+ ${v}°`;
  }).join(" ");
  const n = norm(net);
  const netText = n === 0 ? t(lang, "0° (no change)", "0° (कोई बदलाव नहीं)", "0° (ਕੋਈ ਬਦਲਾਅ ਨਹੀਂ)")
    : n === 180 ? "180°"
      : n < 180 ? t(lang, `${n}° clockwise`, `घड़ी की दिशा में ${n}°`, `ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ${n}°`)
        : t(lang, `${360 - n}° anticlockwise`, `घड़ी की विपरीत दिशा में ${360 - n}°`, `ਘੜੀ ਦੀ ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ ${360 - n}°`);
  return t(lang,
    `Quick check: net turn = ${terms} (clockwise +, anticlockwise −) = ${netText}, which takes ${dirName(lang, fromDir)} to ${dirName(lang, toDir)}.`,
    `जाँच: कुल घुमाव = ${terms} (घड़ी की दिशा +, विपरीत −) = ${netText}, जिससे ${dirName(lang, fromDir)} बदलकर ${dirName(lang, toDir)} हो जाता है।`,
    `ਜਾਂਚ: ਕੁੱਲ ਘੁਮਾਅ = ${terms} (ਘੜੀ ਦੀ ਦਿਸ਼ਾ +, ਉਲਟ −) = ${netText}, ਜਿਸ ਨਾਲ ${dirName(lang, fromDir)} ਬਦਲ ਕੇ ${dirName(lang, toDir)} ਹੋ ਜਾਂਦਾ ਹੈ।`);
}

function hiTurnVerb(turn: R, person: unknown): string {
  const d = Number(turn.degrees);
  const cw = turn.sense !== "ANTICLOCKWISE";
  const ghoom = g(person, "घूमता है", "घूमती है"), mud = g(person, "मुड़ता है", "मुड़ती है");
  if (d === 180) return `पीछे ${mud}`;
  if (d === 90) return `${cw ? "दाएँ" : "बाएँ"} ${mud}`;
  return `${cw ? "घड़ी की दिशा" : "घड़ी की विपरीत दिशा"} में ${d}° ${ghoom}`;
}

function hiTurnSentence(turns: readonly R[], person: unknown): string {
  const parts = turns.map((turn) => hiTurnVerb(turn, person));
  if (parts.length === 1) return parts[0];
  return `पहले ${parts.slice(0, -1).join(", फिर ")} और अंत में ${parts[parts.length - 1]}`;
}

const ql001: LearnerBuilder = ({ lang, english, answerLabel }) => {
  const s = english.structuredPrompt as R;
  const turns: R[] = s.turns ?? [];
  let facing = angleOf(s.initialFacing);
  const lines: string[] = [];
  for (const turn of turns) {
    const before = dirFromAngle(facing);
    facing = norm(facing + signedTurn(turn));
    lines.push(`${turnPhrase(lang, turn)}: ${dirName(lang, before)} → ${dirName(lang, dirFromAngle(facing))}`);
  }
  const final = dirFromAngle(facing);
  const who = name(lang, s.person);
  const steps = [
    compassTip(lang),
    t(lang, `${who} starts facing ${dirName(lang, s.initialFacing)}. Apply the turns in order:`,
      `${who} का मुख आरंभ में ${dirName(lang, s.initialFacing)} की ओर है। मोड़ों को क्रम से लगाएँ:`,
      `ਸ਼ੁਰੂ ਵਿੱਚ ${who} ਦਾ ਮੂੰਹ ${dirName(lang, s.initialFacing)} ਵੱਲ ਹੈ। ਮੋੜਾਂ ਨੂੰ ਤਰਤੀਬ ਨਾਲ ਲਾਓ:`)
      + "\n" + lines.map((line, i) => `${i + 1}) ${line}`).join("\n"),
    ...(turns.length > 1 ? [netLine(lang, turns, String(s.initialFacing), final)] : []),
    answerLine(lang, answerLabel),
  ];
  const stem = lang === "hi"
    ? `${who} का मुख ${dirName(lang, s.initialFacing)} की ओर है। वह ${hiTurnSentence(turns, s.person)}। अब उसका मुख किस दिशा में है?`
    : undefined;
  return { stem, steps, verified: final === String(english.correctAnswer) };
};

const ql002: LearnerBuilder = ({ lang, english, answerLabel }) => {
  const s = english.structuredPrompt as R;
  const turns: R[] = s.turns ?? [];
  let facing = angleOf(s.finalFacing);
  const lines: string[] = [];
  for (const turn of [...turns].reverse()) {
    const before = dirFromAngle(facing);
    facing = norm(facing - signedTurn(turn));
    lines.push(`${undoPhrase(lang, turn)}: ${dirName(lang, before)} → ${dirName(lang, dirFromAngle(facing))}`);
  }
  const initial = dirFromAngle(facing);
  const who = name(lang, s.person);
  const steps = [
    t(lang,
      `Work backwards. ${who} ends facing ${dirName(lang, s.finalFacing)}. Take the turns from last to first and reverse each one (clockwise becomes anticlockwise):`,
      `उलटी दिशा में हल करें। अंत में ${who} का मुख ${dirName(lang, s.finalFacing)} की ओर है। मोड़ों को आख़िरी से पहले तक लें और हर मोड़ को उलट दें (घड़ी की दिशा ↔ घड़ी की विपरीत दिशा):`,
      `ਪਿੱਛੇ ਵੱਲ ਹੱਲ ਕਰੋ। ਅੰਤ ਵਿੱਚ ${who} ਦਾ ਮੂੰਹ ${dirName(lang, s.finalFacing)} ਵੱਲ ਹੈ। ਮੋੜਾਂ ਨੂੰ ਆਖ਼ਰੀ ਤੋਂ ਪਹਿਲੇ ਤੱਕ ਲਓ ਅਤੇ ਹਰ ਮੋੜ ਨੂੰ ਉਲਟਾਓ (ਘੜੀ ਦੀ ਦਿਸ਼ਾ ↔ ਉਲਟ ਦਿਸ਼ਾ):`)
      + "\n" + lines.map((line, i) => `${i + 1}) ${line}`).join("\n"),
    t(lang,
      `Check forwards: starting from ${dirName(lang, initial)} and applying the turns in the given order ends at ${dirName(lang, s.finalFacing)}.`,
      `आगे से जाँच: ${dirName(lang, initial)} से शुरू करके दिए गए क्रम में मोड़ लगाने पर मुख ${dirName(lang, s.finalFacing)} की ओर आता है।`,
      `ਅੱਗੇ ਤੋਂ ਜਾਂਚ: ${dirName(lang, initial)} ਤੋਂ ਸ਼ੁਰੂ ਕਰਕੇ ਦਿੱਤੀ ਤਰਤੀਬ ਵਿੱਚ ਮੋੜ ਲਾਉਣ ਨਾਲ ਮੂੰਹ ${dirName(lang, s.finalFacing)} ਵੱਲ ਆਉਂਦਾ ਹੈ।`),
    answerLine(lang, answerLabel),
  ];
  const forward = dirFromAngle(turns.reduce((a, turn) => a + signedTurn(turn), angleOf(initial)));
  const stem = lang === "hi"
    ? `${who} ${hiTurnSentence(turns, s.person)}। अब उसका मुख ${dirName(lang, s.finalFacing)} की ओर है। आरंभ में उसका मुख किस दिशा में था?`
    : undefined;
  return { stem, steps, verified: initial === String(english.correctAnswer) && forward === String(s.finalFacing) };
};

const ql003: LearnerBuilder = ({ lang, english, answerLabel }) => {
  const s = english.structuredPrompt as R;
  const a = angleOf(s.initialFacing), b = angleOf(s.finalFacing);
  const cw = norm(b - a);
  const kind = cw === 90 ? "RIGHT_TURN" : cw === 270 ? "LEFT_TURN" : cw === 180 ? "ABOUT_TURN" : cw === 0 ? "NO_TURN" : "OTHER";
  const meaning = kind === "RIGHT_TURN"
    ? t(lang, "A 90° clockwise change is a right turn.", "घड़ी की दिशा में 90° का बदलाव दाएँ मुड़ना है।", "ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ 90° ਦਾ ਬਦਲਾਅ ਸੱਜੇ ਮੁੜਨਾ ਹੈ।")
    : kind === "LEFT_TURN"
      ? t(lang, "Going 270° clockwise is the same as 90° anticlockwise, which is a left turn.", "घड़ी की दिशा में 270° घूमना, घड़ी की विपरीत दिशा में 90° घूमने के बराबर है, यानी बाएँ मुड़ना।", "ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ 270° ਘੁੰਮਣਾ, ਉਲਟ ਦਿਸ਼ਾ ਵਿੱਚ 90° ਘੁੰਮਣ ਦੇ ਬਰਾਬਰ ਹੈ, ਯਾਨੀ ਖੱਬੇ ਮੁੜਨਾ।")
      : t(lang, "A 180° change means facing the opposite way: an about-turn.", "180° का बदलाव यानी बिल्कुल उलटी दिशा: पीछे मुड़ना।", "180° ਦਾ ਬਦਲਾਅ ਯਾਨੀ ਬਿਲਕੁਲ ਉਲਟੀ ਦਿਸ਼ਾ: ਪਿੱਛੇ ਮੁੜਨਾ।");
  const steps = [
    t(lang,
      `Measure the change clockwise: from ${dirName(lang, s.initialFacing)} to ${dirName(lang, s.finalFacing)} is ${cw}° clockwise (each step of the 8-point compass is 45°).`,
      `बदलाव को घड़ी की दिशा में मापें: ${dirName(lang, s.initialFacing)} से ${dirName(lang, s.finalFacing)} तक घड़ी की दिशा में ${cw}° है (8 दिशाओं वाले कंपास का हर कदम 45° है)।`,
      `ਬਦਲਾਅ ਨੂੰ ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਮਾਪੋ: ${dirName(lang, s.initialFacing)} ਤੋਂ ${dirName(lang, s.finalFacing)} ਤੱਕ ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ${cw}° ਹੈ (8 ਦਿਸ਼ਾਵਾਂ ਵਾਲੇ ਕੰਪਾਸ ਦਾ ਹਰ ਕਦਮ 45° ਹੈ)।`),
    meaning,
    answerLine(lang, answerLabel),
  ];
  return { steps, verified: kind === String(english.correctAnswer) };
};

// ---------- relative paths (CP-002 / CP-003) ----------

interface Leg { readonly turn?: R; readonly facing: string; readonly distance: number | null; readonly before: Pt; readonly after: Pt }

export function walkRelative(initialFacing: unknown, operations: readonly R[], fillUnknown?: (leg: { facing: string; before: Pt }) => number): { legs: Leg[]; end: Pt; finalFacing: string } {
  let facing = angleOf(initialFacing);
  let pos: Pt = P0;
  let pending: R | undefined;
  const legs: Leg[] = [];
  for (const op of operations) {
    if (op.kind === "TURN") {
      pending = op;
      facing = norm(facing + signedTurn(op));
      continue;
    }
    const dir = dirFromAngle(facing);
    const known = op.distance == null ? null : Number(op.distance);
    const d = known ?? (fillUnknown ? fillUnknown({ facing: dir, before: pos }) : 0);
    const after = add(pos, scale(unit(dir), d));
    legs.push({ turn: pending, facing: dir, distance: known, before: pos, after });
    pos = after;
    pending = undefined;
  }
  return { legs, end: pos, finalFacing: dirFromAngle(facing) };
}

function simpleTurnWord(lang: Lang, turn: R): string {
  const d = Number(turn.degrees);
  const cw = turn.sense !== "ANTICLOCKWISE";
  if (d === 180) return t(lang, "turns around", "पीछे मुड़कर", "ਪਿੱਛੇ ਮੁੜ ਕੇ");
  if (d === 90) return cw ? t(lang, "turns right", "दाएँ मुड़कर", "ਸੱਜੇ ਮੁੜ ਕੇ") : t(lang, "turns left", "बाएँ मुड़कर", "ਖੱਬੇ ਮੁੜ ਕੇ");
  return turnPhrase(lang, turn);
}

export function startLabel(lang: Lang): string {
  return t(lang, "the start", "आरंभिक बिंदु", "ਸ਼ੁਰੂਆਤੀ ਬਿੰਦੂ");
}

/** "now 5 metres West of the start" */
export function nowAt(lang: Lang, p: Pt, ref?: string): string {
  const r = ref ?? startLabel(lang);
  if (p.x === 0 && p.y === 0) return t(lang, `now back at ${r}`, `अब फिर ${r} पर`, `ਹੁਣ ਫਿਰ ${r} ਉੱਤੇ`);
  return t(lang, `now ${offset(lang, p)} of ${r}`, `अब ${r} से ${offset(lang, p)}`, `ਹੁਣ ${r} ਤੋਂ ${offset(lang, p)}`);
}

export function legLines(lang: Lang, person: unknown, legs: readonly Leg[], unknownText?: string): string {
  const walk = t(lang, "walks", g(person, "चलता है", "चलती है"), g(person, "ਚੱਲਦਾ ਹੈ", "ਚੱਲਦੀ ਹੈ"));
  return legs.map((leg, i) => {
    const dist = leg.distance == null ? (unknownText ?? "?") : metres(lang, leg.distance);
    const dir = dirName(lang, leg.facing);
    const turn = leg.turn ? simpleTurnWord(lang, leg.turn) : "";
    const pos = leg.distance == null ? "" : ` → ${nowAt(lang, leg.after)}`;
    const body = lang === "en"
      ? `${turn ? `${turn[0].toUpperCase()}${turn.slice(1)} to face ${dir}, ${walk}` : `Walks`} ${dist}${turn ? "" : ` ${dir}`}`
      : lang === "hi"
        ? `${turn ? `${turn} ` : ""}${dir} की ओर ${dist} ${walk}`
        : `${turn ? `${turn} ` : ""}${dir} ਵੱਲ ${dist} ${walk}`;
    return `${i + 1}) ${body}${pos}${lang === "en" ? "." : "।"}`;
  }).join("\n");
}

function intro(lang: Lang, person: unknown, facing: unknown): string {
  const who = name(lang, person);
  return t(lang,
    `${who} starts facing ${dirName(lang, facing)}. Left and right depend on the way ${who} is facing at that moment, so follow the facing after every turn:`,
    `${who} का मुख आरंभ में ${dirName(lang, facing)} की ओर है। बाएँ-दाएँ हमेशा उस समय के मुख के अनुसार होते हैं, इसलिए हर मोड़ के बाद मुख की दिशा देखें:`,
    `ਸ਼ੁਰੂ ਵਿੱਚ ${who} ਦਾ ਮੂੰਹ ${dirName(lang, facing)} ਵੱਲ ਹੈ। ਖੱਬਾ-ਸੱਜਾ ਹਮੇਸ਼ਾ ਉਸ ਵੇਲੇ ਦੇ ਮੂੰਹ ਅਨੁਸਾਰ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਹਰ ਮੋੜ ਤੋਂ ਬਾਅਦ ਮੂੰਹ ਦੀ ਦਿਸ਼ਾ ਵੇਖੋ:`);
}

function finalLine(lang: Lang, end: Pt): string {
  const d = dir8(end);
  if (!d) return t(lang, "The final position is the starting point itself.", "अंतिम स्थान आरंभिक बिंदु ही है।", "ਅੰਤਿਮ ਥਾਂ ਸ਼ੁਰੂਆਤੀ ਬਿੰਦੂ ਹੀ ਹੈ।");
  return t(lang,
    `Final position: ${offset(lang, end)} of the start, so it is ${dirName(lang, d)} of the starting point.`,
    `अंतिम स्थान: आरंभिक बिंदु से ${offset(lang, end)}, यानी आरंभिक बिंदु के ${dirName(lang, d)} में।`,
    `ਅੰਤਿਮ ਥਾਂ: ਸ਼ੁਰੂਆਤੀ ਬਿੰਦੂ ਤੋਂ ${offset(lang, end)}, ਯਾਨੀ ਸ਼ੁਰੂਆਤੀ ਬਿੰਦੂ ਤੋਂ ${dirName(lang, d)} ਵੱਲ।`);
}

function reverseLine(lang: Lang, end: Pt): string {
  const d = dir8(end)!;
  return t(lang,
    `The question asks about the starting point as seen from the final position, so take the opposite direction: the start is ${dirName(lang, opposite(d))} of the final position.`,
    `प्रश्न में आरंभिक बिंदु को अंतिम स्थान से देखना है, इसलिए उलटी दिशा लें: आरंभिक बिंदु, अंतिम स्थान के ${dirName(lang, opposite(d))} में है।`,
    `ਸਵਾਲ ਵਿੱਚ ਸ਼ੁਰੂਆਤੀ ਬਿੰਦੂ ਨੂੰ ਅੰਤਿਮ ਥਾਂ ਤੋਂ ਵੇਖਣਾ ਹੈ, ਇਸ ਲਈ ਉਲਟ ਦਿਸ਼ਾ ਲਓ: ਸ਼ੁਰੂਆਤੀ ਬਿੰਦੂ, ਅੰਤਿਮ ਥਾਂ ਤੋਂ ${dirName(lang, opposite(d))} ਵੱਲ ਹੈ।`);
}

export function distanceLine(lang: Lang, v: Pt, mode: "INTEGER" | "RADICAL" | "DECIMAL_1" = "INTEGER"): string {
  const p = pythagoras(v, mode);
  if (!p.working) {
    return t(lang,
      `Both points lie on one straight line, so the shortest distance is simply ${metres(lang, p.exact)}.`,
      `दोनों बिंदु एक ही सीधी रेखा पर हैं, इसलिए न्यूनतम दूरी सीधे ${metres(lang, p.exact)} है।`,
      `ਦੋਵੇਂ ਬਿੰਦੂ ਇੱਕੋ ਸਿੱਧੀ ਰੇਖਾ ਉੱਤੇ ਹਨ, ਇਸ ਲਈ ਘੱਟੋ-ਘੱਟ ਦੂਰੀ ਸਿੱਧੀ ${metres(lang, p.exact)} ਹੈ।`);
  }
  return t(lang,
    `The East–West and North–South parts are at right angles, so use Pythagoras: shortest distance = ${p.working} metres.`,
    `पूर्व–पश्चिम और उत्तर–दक्षिण भाग एक-दूसरे से समकोण पर हैं, इसलिए पाइथागोरस प्रमेय लगाएँ: न्यूनतम दूरी = ${p.working} मीटर।`,
    `ਪੂਰਬ–ਪੱਛਮ ਅਤੇ ਉੱਤਰ–ਦੱਖਣ ਹਿੱਸੇ ਇੱਕ-ਦੂਜੇ ਨਾਲ ਸਮਕੋਣ ਉੱਤੇ ਹਨ, ਇਸ ਲਈ ਪਾਇਥਾਗੋਰਸ ਪ੍ਰਮੇਯ ਲਾਓ: ਘੱਟੋ-ਘੱਟ ਦੂਰੀ = ${p.working} ਮੀਟਰ।`);
}

// Hindi stems for the relative path questions.
function hiWalkStem(person: unknown, initialFacing: unknown, legs: readonly Leg[]): string {
  const who = name("hi", person);
  const walk = g(person, "चलता है", "चलती है");
  const parts = legs.map((leg, i) => {
    const dist = leg.distance == null ? "कुछ दूरी" : metres("hi", leg.distance);
    if (i === 0 && !leg.turn) return `${who} एक बिंदु से ${dirName("hi", initialFacing)} की ओर मुँह करके ${dist} ${walk}।`;
    const lead = i === legs.length - 1 && legs.length > 1 ? "अंत में वह" : "फिर वह";
    const turn = leg.turn ? simpleTurnWord("hi", leg.turn) : "सीधे";
    return `${i === 0 ? `${who} एक बिंदु से ${dirName("hi", initialFacing)} की ओर मुँह करके खड़ा है। ` : ""}${lead} ${turn} ${dist} ${walk}।`;
  });
  return parts.join(" ");
}

function hiFromTo(end: "START_FROM_FINAL" | "FINAL_FROM_START", person: unknown): string {
  return end === "START_FROM_FINAL"
    ? `आरंभिक बिंदु, ${name("hi", person)} के अंतिम स्थान से`
    : `${name("hi", person)} का अंतिम स्थान, आरंभिक बिंदु से`;
}

function queryReference(english: R): "START_FROM_FINAL" | "FINAL_FROM_START" {
  const s = english.structuredPrompt as R;
  if (s.queryReference === "START_FROM_FINAL" || s.queryReference === "FINAL_FROM_START") return s.queryReference;
  return /starting point from/i.test(String(english.stem)) ? "START_FROM_FINAL" : "FINAL_FROM_START";
}

function pathBuilder(qlId: string): LearnerBuilder {
  return ({ lang, english, answerLabel }: LearnerInput): LearnerOutput => {
    const s = english.structuredPrompt as R;
    const ans = english.correctAnswer as any;
    const person = s.person;
    const target = s.targetEndpoint ? { x: Number(s.targetEndpoint.x), y: Number(s.targetEndpoint.y) } : undefined;
    let unknown: { facing: string; before: Pt; d: number } | undefined;
    const run = walkRelative(s.initialFacing, s.operations ?? [], (leg) => {
      if (!target) return 0;
      const diff = sub(target, leg.before);
      const u = unit(leg.facing);
      const d = diff.x * u.x + diff.y * u.y;
      unknown = { ...leg, d };
      return d;
    });
    const steps: string[] = [intro(lang, person, s.initialFacing), legLines(lang, person, run.legs, t(lang, "some distance", "कुछ दूरी", "ਕੁਝ ਦੂਰੀ"))];
    let verified = false;
    let hiQuestion = "";
    const ref = queryReference(english);
    const endDir = dir8(run.end);
    const askedDir = endDir ? (ref === "START_FROM_FINAL" ? opposite(endDir) : endDir) : null;
    const mode = s.displayMode === "RADICAL" ? "RADICAL" : s.displayMode === "DECIMAL_1" ? "DECIMAL_1" : "INTEGER";
    const dist = pythagoras(run.end, mode);
    switch (qlId) {
      case "DIR-QL-004": {
        steps.push(finalLine(lang, run.end));
        if (ref === "START_FROM_FINAL") steps.push(reverseLine(lang, run.end));
        verified = askedDir === (typeof ans === "string" ? ans : ans?.direction);
        hiQuestion = `${hiFromTo(ref, person)} किस दिशा में है?`;
        break;
      }
      case "DIR-QL-005": {
        steps.push(finalLine(lang, run.end));
        steps.push(t(lang,
          `After the last turn ${name(lang, person)} is facing ${dirName(lang, run.finalFacing)}, and walking does not change the facing.`,
          `आख़िरी मोड़ के बाद ${name(lang, person)} का मुख ${dirName(lang, run.finalFacing)} की ओर है; चलने से मुख की दिशा नहीं बदलती।`,
          `ਆਖ਼ਰੀ ਮੋੜ ਤੋਂ ਬਾਅਦ ${name(lang, person)} ਦਾ ਮੂੰਹ ${dirName(lang, run.finalFacing)} ਵੱਲ ਹੈ; ਤੁਰਨ ਨਾਲ ਮੂੰਹ ਦੀ ਦਿਸ਼ਾ ਨਹੀਂ ਬਦਲਦੀ।`));
        verified = endDir === ans?.endpointDirection && run.finalFacing === ans?.finalFacing;
        hiQuestion = `${name("hi", person)} का अंतिम स्थान आरंभिक बिंदु से किस दिशा में है, और अंत में उसका मुख किस दिशा में है?`;
        break;
      }
      case "DIR-QL-006": case "DIR-QL-010": {
        steps.push(t(lang, `Final position: ${offset(lang, run.end)} of the start.`, `अंतिम स्थान: आरंभिक बिंदु से ${offset(lang, run.end)}।`, `ਅੰਤਿਮ ਥਾਂ: ਸ਼ੁਰੂਆਤੀ ਬਿੰਦੂ ਤੋਂ ${offset(lang, run.end)}।`));
        steps.push(distanceLine(lang, run.end, mode));
        if (mode === "DECIMAL_1" && !Number.isInteger(dist.exact)) {
          steps.push(t(lang, `Rounded to one decimal place this is ${dist.value} metres.`, `एक दशमलव स्थान तक पूर्णांकित करने पर यह ${dist.value} मीटर है।`, `ਇੱਕ ਦਸ਼ਮਲਵ ਥਾਂ ਤੱਕ ਪੂਰਨ ਕਰਨ ਉੱਤੇ ਇਹ ${dist.value} ਮੀਟਰ ਹੈ।`));
        }
        verified = sqOk(run.end, ans);
        hiQuestion = qlId === "DIR-QL-010"
          ? `${name("hi", person)} के आरंभिक बिंदु और अंतिम स्थान के बीच न्यूनतम दूरी कितनी है? ${mode === "DECIMAL_1" ? "उत्तर एक दशमलव स्थान तक दीजिए।" : "उत्तर को सरलतम करणी (√) रूप में दीजिए।"}`
          : `${name("hi", person)} के आरंभिक बिंदु और अंतिम स्थान के बीच न्यूनतम दूरी कितनी है?`;
        break;
      }
      case "DIR-QL-007": {
        steps.push(finalLine(lang, run.end));
        if (ref === "START_FROM_FINAL") steps.push(reverseLine(lang, run.end));
        steps.push(distanceLine(lang, run.end));
        verified = askedDir === ans?.direction && sqOk(run.end, ans);
        hiQuestion = `${hiFromTo(ref, person)} किस दिशा में और कितनी न्यूनतम दूरी पर है?`;
        break;
      }
      case "DIR-QL-008": {
        const total = run.legs.reduce((sum, leg) => sum + Number(leg.distance ?? 0), 0);
        steps.push(t(lang,
          `Total distance travelled = ${run.legs.map((leg) => leg.distance).join(" + ")} = ${metres(lang, total)} (add every stretch walked).`,
          `कुल चली गई दूरी = ${run.legs.map((leg) => leg.distance).join(" + ")} = ${metres(lang, total)} (हर चाल की दूरी जोड़ें)।`,
          `ਕੁੱਲ ਤੈਅ ਕੀਤੀ ਦੂਰੀ = ${run.legs.map((leg) => leg.distance).join(" + ")} = ${metres(lang, total)} (ਹਰ ਚਾਲ ਦੀ ਦੂਰੀ ਜੋੜੋ)।`));
        steps.push(t(lang, `Final position: ${offset(lang, run.end)} of the start.`, `अंतिम स्थान: आरंभिक बिंदु से ${offset(lang, run.end)}।`, `ਅੰਤਿਮ ਥਾਂ: ਸ਼ੁਰੂਆਤੀ ਬਿੰਦੂ ਤੋਂ ${offset(lang, run.end)}।`));
        steps.push(distanceLine(lang, run.end));
        verified = total === Number(ans?.totalDistance) && dist.exact === Number(ans?.displacement);
        hiQuestion = `${name("hi", person)} द्वारा चली गई कुल दूरी और आरंभिक बिंदु से ${g(person, "उसकी", "उसकी")} न्यूनतम दूरी क्रमशः कितनी है?`;
        break;
      }
      case "DIR-QL-009": {
        if (unknown && target) {
          const before = unknown.before;
          steps.push(t(lang,
            `Before the last stretch ${name(lang, person)} is ${offset(lang, before)} of the start and is facing ${dirName(lang, unknown.facing)}.`,
            `आख़िरी चाल से पहले ${name(lang, person)} आरंभिक बिंदु से ${offset(lang, before)} में है और उसका मुख ${dirName(lang, unknown.facing)} की ओर है।`,
            `ਆਖ਼ਰੀ ਚਾਲ ਤੋਂ ਪਹਿਲਾਂ ${name(lang, person)} ਸ਼ੁਰੂਆਤੀ ਬਿੰਦੂ ਤੋਂ ${offset(lang, before)} ਉੱਤੇ ਹੈ ਅਤੇ ਮੂੰਹ ${dirName(lang, unknown.facing)} ਵੱਲ ਹੈ।`));
          const axisX = unit(unknown.facing).x !== 0;
          const from = Math.abs(axisX ? before.x : before.y), to = Math.abs(axisX ? target.x : target.y);
          steps.push(t(lang,
            `The end point is ${offset(lang, target)} of the start. Only the ${axisX ? "East–West" : "North–South"} part changes in the last stretch: ${Math.max(from, to)} − ${Math.min(from, to)} = ${metres(lang, unknown.d)}.`,
            `अंतिम बिंदु आरंभ से ${offset(lang, target)} है। आख़िरी चाल में केवल ${axisX ? "पूर्व–पश्चिम" : "उत्तर–दक्षिण"} भाग बदलता है: ${Math.max(from, to)} − ${Math.min(from, to)} = ${metres(lang, unknown.d)}।`,
            `ਅੰਤਿਮ ਬਿੰਦੂ ਸ਼ੁਰੂ ਤੋਂ ${offset(lang, target)} ਹੈ। ਆਖ਼ਰੀ ਚਾਲ ਵਿੱਚ ਸਿਰਫ਼ ${axisX ? "ਪੂਰਬ–ਪੱਛਮ" : "ਉੱਤਰ–ਦੱਖਣ"} ਹਿੱਸਾ ਬਦਲਦਾ ਹੈ: ${Math.max(from, to)} − ${Math.min(from, to)} = ${metres(lang, unknown.d)}।`));
          verified = unknown.d > 0 && same(run.end, target) && unknown.d === Number(ans?.distance);
          hiQuestion = `अब वह आरंभिक बिंदु से ${offset("hi", target)} में है। आख़िरी चाल में ${g(person, "उसने", "उसने")} कितनी दूरी तय की?`;
        }
        break;
      }
      default: break;
    }
    steps.push(answerLine(lang, answerLabel));
    const stem = lang === "hi" && hiQuestion ? `${hiWalkStem(person, s.initialFacing, run.legs)} ${hiQuestion}` : undefined;
    return { stem, steps, verified };
  };
}

function same(a: Pt, b: Pt): boolean { return a.x === b.x && a.y === b.y; }

function sqOk(end: Pt, ans: any): boolean {
  const s = end.x * end.x + end.y * end.y;
  if (ans?.squaredDistance != null) return s === Number(ans.squaredDistance);
  return Math.abs(Math.sqrt(s) - Number(ans?.distance)) < 1e-9;
}

export const CP001_003_BUILDERS: Readonly<Record<string, LearnerBuilder>> = {
  "DIR-QL-001": ql001,
  "DIR-QL-002": ql002,
  "DIR-QL-003": ql003,
  "DIR-QL-004": pathBuilder("DIR-QL-004"),
  "DIR-QL-005": pathBuilder("DIR-QL-005"),
  "DIR-QL-006": pathBuilder("DIR-QL-006"),
  "DIR-QL-007": pathBuilder("DIR-QL-007"),
  "DIR-QL-008": pathBuilder("DIR-QL-008"),
  "DIR-QL-009": pathBuilder("DIR-QL-009"),
  "DIR-QL-010": pathBuilder("DIR-QL-010"),
};
