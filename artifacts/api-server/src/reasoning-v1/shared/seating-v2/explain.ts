import { move, stepsTo, numWord, rightSign, idxOf, lineOf, L, cap, freeFacing, type ItemId, type Lang } from "./model";
import type { Puzzle, Step } from "./puzzle";
import { clueItems, clueTrue, relSeat } from "./clues";
import { expand, type Case } from "./solver";
import { clueSentence, facesSentence, familyText, facingWord, name } from "./text";

// Explanations follow the order a student uses: start from a clue that fixes
// someone, draw cases when a clue allows more than one place, rule cases out
// with later clues and fill the last places by elimination. After a step that
// leaves one case the arrangement so far is shown on one line; when cases are
// open they are shown side by side in a table.

const caseWord = (lang: Lang) => L(lang, "Case", "स्थिति", "ਸਥਿਤੀ");
const vacantWord = (lang: Lang) => L(lang, "vacant", "खाली", "ਖਾਲੀ");

/** Facing shown beside each person while solving: only where it varies from person to person. */
function showsFacing(puz: Puzzle): boolean {
  const m = puz.ctx.mode;
  return freeFacing(m) || m === "ROLE";
}

/** The final table also shows facing where a whole row or circle faces one way. */
function showsFacingColumn(puz: Puzzle): boolean {
  const m = puz.ctx.mode;
  return showsFacing(puz) || m === "FACE_TO_FACE" || m === "RINGS";
}

/** Seats in the order they are shown, rotated so a cyclic table starts at the anchor person's seat. */
function displayOrder(puz: Puzzle, c: Case): number[] {
  const g = puz.ctx.g;
  const u = puz.universe;
  let shift = 0;
  if (g.cyclic) {
    const anchor = anchorPerson(puz);
    const s = anchor ? c[u.index.get(anchor)!]! : -1;
    if (s >= 0) {
      const p = Math.max(1, g.period);
      shift = Math.floor(idxOf(g, s) / p) * p;
    }
  }
  const out: number[] = [];
  if (g.kind === "RINGS") {
    for (let i = 0; i < g.lineLen; i += 1) {
      const k = (i + shift) % g.lineLen;
      out.push(k, g.lineLen + k);
    }
    return out;
  }
  for (let line = 0; line < g.lines; line += 1)
    for (let i = 0; i < g.lineLen; i += 1) out.push(line * g.lineLen + ((i + shift) % g.lineLen));
  return out;
}

/** First person placed by the solving steps (the reference for drawing a round table). */
function anchorPerson(puz: Puzzle): ItemId | undefined {
  for (const s of puz.steps) {
    const p = s.items.find((id) => id[0] === "P");
    if (p) return p;
  }
  return undefined;
}

function seatLabel(puz: Puzzle, pos: number, s: number, lang: Lang): string {
  const g = puz.ctx.g;
  const k = idxOf(g, s) + 1;
  switch (g.kind) {
    case "ROW":
      return String(k);
    case "PARALLEL":
      return L(lang, `Row ${lineOf(g, s) + 1}, ${k}`, `पंक्ति ${lineOf(g, s) + 1}, ${k}`, `ਕਤਾਰ ${lineOf(g, s) + 1}, ${k}`);
    case "RINGS": {
      const n = Math.floor(pos / 2) + 1;
      return lineOf(g, s) === 0 ? L(lang, `Inner ${n}`, `भीतरी ${n}`, `ਅੰਦਰਲਾ ${n}`) : L(lang, `Outer ${n}`, `बाहरी ${n}`, `ਬਾਹਰਲਾ ${n}`);
    }
    case "SQUARE8":
    case "SQUARE12":
      return `${pos + 1} (${g.roles![s] === "CORNER" ? L(lang, "corner", "कोना", "ਕੋਨਾ") : L(lang, "side", "भुजा", "ਪਾਸਾ")})`;
    case "RECT6":
    case "RECT8":
      return `${pos + 1} (${g.roles![s] === "SHORT" ? L(lang, "short side", "छोटी भुजा", "ਛੋਟਾ ਪਾਸਾ") : L(lang, "long side", "लंबी भुजा", "ਲੰਮਾ ਪਾਸਾ")})`;
    case "SQUARE_SIDES":
      return `${pos + 1} (${L(lang, "side", "भुजा", "ਪਾਸਾ")} ${Math.floor(pos / 2) + 1})`;
    default:
      return String(pos + 1);
  }
}

function seatHeader(puz: Puzzle, lang: Lang): string {
  const g = puz.ctx.g;
  if (g.kind === "ROW") return L(lang, "Seat (west → east)", "सीट (पश्चिम → पूर्व)", "ਸੀਟ (ਪੱਛਮ → ਪੂਰਬ)");
  if (g.kind === "PARALLEL") return L(lang, "Seat (west → east)", "सीट (पश्चिम → पूर्व)", "ਸੀਟ (ਪੱਛਮ → ਪੂਰਬ)");
  return L(lang, "Seat (clockwise)", "सीट (दक्षिणावर्त)", "ਸੀਟ (ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ)");
}

function idsAt(puz: Puzzle, c: Case, s: number): ItemId[] {
  const u = puz.universe;
  const out: ItemId[] = [];
  for (const i of [...u.persons, ...u.vacants, ...u.families.flat()]) if (c[i] === s) out.push(u.ids[i]!);
  return out;
}

function shortFacing(puz: Puzzle, f: number, lang: Lang): string {
  if (puz.ctx.g.cyclic) return f === 0 ? L(lang, "faces centre", "केंद्र की ओर", "ਕੇਂਦਰ ਵੱਲ") : L(lang, "faces out", "बाहर की ओर", "ਬਾਹਰ ਵੱਲ");
  return f === 0 ? L(lang, "faces north", "उत्तर की ओर", "ਉੱਤਰ ਵੱਲ") : L(lang, "faces south", "दक्षिण की ओर", "ਦੱਖਣ ਵੱਲ");
}

/** Text in one seat: "Aman (north, Red)", "? (Red)", "vacant" or "?". */
function cell(puz: Puzzle, c: Case, s: number, lang: Lang, withFacing: boolean): string {
  const u = puz.universe;
  const ids = idsAt(puz, c, s);
  if (ids.some((id) => id[0] === "V")) return vacantWord(lang);
  const person = ids.find((id) => id[0] === "P");
  const extra: string[] = [];
  if (person && withFacing && showsFacing(puz)) {
    const f = freeFacing(puz.ctx.mode) ? c[u.index.get(`F${person.slice(1)}`)!]! : u.env(c).facing(person);
    if (f >= 0) extra.push(shortFacing(puz, f, lang));
  }
  for (const id of ids) if (id[0] === "A" || id[0] === "B") extra.push(name(puz, id, lang));
  const head = person ? name(puz, person, lang) : "?";
  if (!person && extra.length === 0) return "?";
  return extra.length ? `${head} (${extra.join(", ")})` : head;
}

/** One-line view of a single case. */
function lineView(puz: Puzzle, c: Case, lang: Lang): string {
  const g = puz.ctx.g;
  const order = displayOrder(puz, c);
  const cells = order.map((s) => cell(puz, c, s, lang, true));
  if (g.kind === "ROW") return `(${L(lang, "West", "पश्चिम", "ਪੱਛਮ")}) ${cells.join(" – ")} (${L(lang, "East", "पूर्व", "ਪੂਰਬ")})`;
  if (g.kind === "PARALLEL") {
    const k = g.lineLen;
    const rowNote = (line: number) => (puz.ctx.mode === "FACE_TO_FACE" ? `${shortFacing(puz, line === 0 ? 1 : 0, lang)}; ` : "");
    return [
      `${L(lang, "Row 1", "पंक्ति 1", "ਕਤਾਰ 1")} (${rowNote(0)}${L(lang, "west → east", "पश्चिम → पूर्व", "ਪੱਛਮ → ਪੂਰਬ")}): ${cells.slice(0, k).join(" – ")}`,
      `${L(lang, "Row 2", "पंक्ति 2", "ਕਤਾਰ 2")} (${rowNote(1)}${L(lang, "west → east", "पश्चिम → पूर्व", "ਪੱਛਮ → ਪੂਰਬ")}): ${cells.slice(k).join(" – ")}`,
    ].join("; ");
  }
  if (g.kind === "RINGS") {
    const inner = cells.filter((_, i) => i % 2 === 0);
    const outer = cells.filter((_, i) => i % 2 === 1);
    return [
      `${L(lang, "Inner circle", "भीतरी वृत्त", "ਅੰਦਰਲਾ ਘੇਰਾ")}${puz.ctx.mode === "RINGS" ? ` (${shortFacing(puz, 1, lang)})` : ""}, ${L(lang, "clockwise", "दक्षिणावर्त", "ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ")}: ${inner.join(" → ")}`,
      `${L(lang, "outer circle, the seat opposite each of these", "बाहरी वृत्त, इनके ठीक सामने की सीटें", "ਬਾਹਰਲਾ ਘੇਰਾ, ਇਨ੍ਹਾਂ ਦੇ ਬਿਲਕੁਲ ਸਾਹਮਣੇ ਦੀਆਂ ਸੀਟਾਂ")}: ${outer.join(" → ")}`,
    ].join("; ");
  }
  const marked = order.map((s, i) => {
    const roles = g.roles;
    const isCorner = roles && (roles[s] === "CORNER" || roles[s] === "SHORT");
    return g.kind !== "CIRCLE" && g.kind !== "HEX" && g.kind !== "SQUARE_SIDES" && isCorner ? `[${cells[i]}]` : cells[i]!;
  });
  const sep = g.kind === "SQUARE_SIDES" ? marked.map((m, i) => (i % 2 === 1 && i < marked.length - 1 ? `${m} |` : m)).join(" ") : marked.join(" → ");
  return `${L(lang, "Clockwise", "दक्षिणावर्त", "ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ")}: ${sep}`;
}

/** Note printed once before the first line view, saying what brackets mean. */
function legend(puz: Puzzle, lang: Lang): string | null {
  const g = puz.ctx.g;
  if (g.kind === "SQUARE8" || g.kind === "SQUARE12") return L(lang, "Corner seats are shown in [ ].", "कोने की सीटें [ ] में दिखाई गई हैं।", "ਕੋਨੇ ਦੀਆਂ ਸੀਟਾਂ [ ] ਵਿੱਚ ਦਿਖਾਈਆਂ ਗਈਆਂ ਹਨ।");
  if (g.kind === "RECT6" || g.kind === "RECT8") return L(lang, "Seats on the shorter sides are shown in [ ].", "छोटी भुजाओं की सीटें [ ] में दिखाई गई हैं।", "ਛੋਟੇ ਪਾਸਿਆਂ ਦੀਆਂ ਸੀਟਾਂ [ ] ਵਿੱਚ ਦਿਖਾਈਆਂ ਗਈਆਂ ਹਨ।");
  if (g.kind === "SQUARE_SIDES") return L(lang, "A | separates one side of the table from the next.", "| चिह्न मेज़ की एक भुजा को अगली भुजा से अलग करता है।", "| ਨਿਸ਼ਾਨ ਮੇਜ਼ ਦੇ ਇੱਕ ਪਾਸੇ ਨੂੰ ਅਗਲੇ ਪਾਸੇ ਤੋਂ ਵੱਖ ਕਰਦਾ ਹੈ।");
  if (g.cyclic && g.kind !== "RINGS") return L(lang, "Seats are listed clockwise, as seen from above.", "सीटें ऊपर से देखने पर दक्षिणावर्त क्रम में लिखी गई हैं।", "ਸੀਟਾਂ ਉੱਪਰੋਂ ਦੇਖਣ 'ਤੇ ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਲਿਖੀਆਂ ਗਈਆਂ ਹਨ।");
  return null;
}

/** Table of two or three open cases. */
export function casesTable(puz: Puzzle, cases: readonly Case[], lang: Lang): string {
  const orders = cases.map((c) => displayOrder(puz, c));
  const head = `| ${seatHeader(puz, lang)} | ${cases.map((_, k) => `${caseWord(lang)} ${k + 1}`).join(" | ")} |`;
  const sep = `|---|${cases.map(() => "---").join("|")}|`;
  const rows = orders[0]!.map((_, pos) => `| ${seatLabel(puz, pos, orders[0]![pos]!, lang)} | ${cases.map((c, k) => cell(puz, c, orders[k]![pos]!, lang, true)).join(" | ")} |`);
  return [head, sep, ...rows].join("\n");
}

/** Final arrangement with a column for facing (when it varies) and for each attribute family. */
export function finalTable(puz: Puzzle, lang: Lang): string {
  const c = puz.solution;
  const order = displayOrder(puz, c);
  const fams = puz.attrs.map((fam) => familyText(puz.family.get(fam[0]!)!).noun(lang));
  const capW = (s: string) => (lang === "en" ? cap(s) : s);
  const cols = [seatHeader(puz, lang), L(lang, "Person", "व्यक्ति", "ਵਿਅਕਤੀ")];
  const facing = showsFacingColumn(puz);
  if (facing) cols.push(L(lang, "Faces", "मुख", "ਮੂੰਹ"));
  cols.push(...fams.map(capW));
  const lines = [`| ${cols.join(" | ")} |`, `|${cols.map(() => "---").join("|")}|`];
  const env = puz.universe.env(c);
  order.forEach((s, pos) => {
    const ids = idsAt(puz, c, s);
    const row = [seatLabel(puz, pos, s, lang)];
    const person = ids.find((id) => id[0] === "P");
    if (!person) {
      row.push(vacantWord(lang));
      if (facing) row.push("–");
      fams.forEach(() => row.push("–"));
    } else {
      row.push(name(puz, person, lang));
      if (facing) row.push(facingWord(puz, env.facing(person), lang));
      puz.attrs.forEach((fam) => {
        const a = fam.find((x) => c[puz.universe.index.get(x)!] === s);
        row.push(a ? name(puz, a, lang) : "–");
      });
    }
    lines.push(`| ${row.join(" | ")} |`);
  });
  return lines.join("\n");
}

function extendsCase(a: Case, b: Case): boolean {
  for (let i = 0; i < b.length; i += 1) if (b[i]! >= 0 && a[i] !== b[i]) return false;
  return true;
}

function ruledOut(step: Step): number[] {
  const out: number[] = [];
  step.before.forEach((b, k) => {
    if (!step.after.some((a) => extendsCase(a, b))) out.push(k + 1);
  });
  return out;
}

function survivors(step: Step): number[] {
  const out: number[] = [];
  step.before.forEach((b, k) => {
    if (step.after.some((a) => extendsCase(a, b))) out.push(k + 1);
  });
  return out;
}

function caseList(nums: readonly number[], lang: Lang): string {
  const w = caseWord(lang);
  if (nums.length === 1) return `${w} ${nums[0]}`;
  const and = L(lang, "and", "और", "ਅਤੇ");
  const plural = L(lang, "Cases", "स्थिति", "ਸਥਿਤੀ");
  return `${plural} ${nums.slice(0, -1).join(", ")} ${and} ${nums[nums.length - 1]}`;
}

const twoThree = (n: number, lang: Lang) => L(lang, n === 2 ? "two" : "three", n === 2 ? "दो" : "तीन", n === 2 ? "ਦੋ" : "ਤਿੰਨ");

function keepCases(step: Step, l: Lang): string {
  const keep = caseList(survivors(step), l);
  return L(l, `Continue with ${keep}.`, `अब ${keep} से आगे बढ़िए।`, `ਹੁਣ ${keep} ਤੋਂ ਅੱਗੇ ਵਧੋ।`);
}

function casesSentence(n: number, lang: Lang): string {
  return L(
    lang,
    `This can happen in ${twoThree(n, "en")} ways, so we draw ${twoThree(n, "en")} cases.`,
    `यह ${twoThree(n, "hi")} तरह से हो सकता है, इसलिए ${twoThree(n, "hi")} स्थितियाँ बनती हैं।`,
    `ਇਹ ${twoThree(n, "pa")} ਤਰ੍ਹਾਂ ਹੋ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ${twoThree(n, "pa")} ਸਥਿਤੀਆਂ ਬਣਦੀਆਂ ਹਨ।`,
  );
}

function fillSentence(n: number, lang: Lang): string {
  return L(lang, `Apply this in ${n === 2 ? "both" : "all three"} cases.`, `इसे ${n === 2 ? "दोनों" : "तीनों"} स्थितियों में लागू करें।`, `ਇਸ ਨੂੰ ${n === 2 ? "ਦੋਵਾਂ" : "ਤਿੰਨਾਂ"} ਸਥਿਤੀਆਂ ਵਿੱਚ ਲਾਗੂ ਕਰੋ।`);
}

function restSentences(puz: Puzzle, step: Step, lang: Lang): string[] {
  const c = step.after[0]!;
  const u = puz.universe;
  const seat = (id: ItemId) => c[u.index.get(id)!]!;
  const out: string[] = [];
  const order = displayOrder(puz, c);
  for (const p of step.items.filter(id => id.startsWith("P"))) {
    const last = seatLabel(puz, order.indexOf(seat(p)), seat(p), lang);
    const who = name(puz, p, lang);
    out.push(L(lang, `The remaining seat for ${who} is ${last}.`, `${who} के लिए सीट ${last} बचती है।`, `${who} ਲਈ ਸੀਟ ${last} ਬਚਦੀ ਹੈ।`));
  }
  if (step.items.some((id) => id[0] === "V") && !step.items.some((id) => id[0] === "P"))
    out.push(L(lang, "The seats left empty are the vacant seats.", "जो सीटें बची हैं, वही खाली सीटें हैं।", "ਜੋ ਸੀਟਾਂ ਬਚੀਆਂ ਹਨ, ਉਹੀ ਖਾਲੀ ਸੀਟਾਂ ਹਨ।"));
  for (const f of step.items.filter((id) => id[0] === "F")) {
    const p = `P${f.slice(1)}`;
    const lead = puz.rules.facingZeroCount !== undefined
      ? L(lang, "Counting the persons facing each way, ", "हर दिशा में मुख किए व्यक्तियों को गिनने पर, ", "ਹਰ ਦਿਸ਼ਾ ਵੱਲ ਮੂੰਹ ਕੀਤੇ ਵਿਅਕਤੀਆਂ ਨੂੰ ਗਿਣਨ 'ਤੇ, ")
      : L(lang, "Checking the clues once more, ", "शर्तों को फिर से जाँचने पर, ", "ਸ਼ਰਤਾਂ ਨੂੰ ਮੁੜ ਜਾਂਚਣ 'ਤੇ, ");
    out.push(lead + facesSentence(puz, name(puz, p, lang), c[u.index.get(f)!]!, lang));
  }
  for (const fam of puz.attrs) {
    for (const a of fam.filter((x) => step.items.includes(x))) {
      const ft = familyText(puz.family.get(a)!);
      const owner = puz.persons.find((x) => seat(x) === seat(a))!;
      const noun = ft.noun(lang);
      out.push(L(lang, `Only one ${noun} is left, so `, `अब केवल एक ${noun} बचा है, इसलिए `, `ਹੁਣ ਸਿਰਫ਼ ਇੱਕ ${noun} ਬਚਦਾ ਹੈ, ਇਸ ਲਈ `) + ft.has(name(puz, owner, lang), name(puz, a, lang), lang, false));
    }
  }
  return out;
}

export function explanationLines(puz: Puzzle, lang: Lang): string[] {
  const lines: string[] = [startHere(puz, lang)];
  const lg = puz.ctx.g.cyclic && puz.ctx.g.kind !== "CIRCLE" ? legend(puz, lang) : null;
  if (lg) lines.push(lg);
  const steps = puz.steps;
  steps.forEach((s, i) => {
    const parts: string[] = [];
    const out = ruledOut(s);
    if (s.kind === "REST") {
      for (const n of out) parts.push(placementEvidence(puz, s, n, lang));
      if (out.length) parts.push(keepCases(s, lang));
      parts.push(...restSentences(puz, s, lang));
      if (parts.length) lines.push(`\n${L(lang, "Step", "चरण", "ਕਦਮ")} ${i + 1}. ${parts.join(" ")}`);
      return;
    }
    const keep = survivors(s);
    parts.push(clueSentence(puz, s.clue!, lang));
    const lesson = relativeLesson(puz, s, lang);
    const rowExplained = lesson && puz.ctx.g.kind === "ROW";
    const move = rowExplained ? lesson : [lesson, explainMove(puz, s, lang)].filter(Boolean).join(" ");

    if (out.length && s.before.length > 1 && !rowExplained) {
      for (const n of out) {
        const why = conflict(puz, s, n, lang) || placementEvidence(puz, s, n, lang);
        if (why) parts.push(why);
      }
      parts.push(keepCases(s, lang));
    }
    if (move) parts.push(move);
    if (s.after.length > 1) {
      if (s.after.length > keep.length) parts.push(casesSentence(s.after.length, lang));
      else if (!lesson && out.length === 0) parts.push(fillSentence(s.after.length, lang));
    }
    lines.push(`\n${L(lang, "Step", "चरण", "ਕਦਮ")} ${i + 1}. ${parts.join(" ")}`);
    if (s.after.length === 1) {
      // show the arrangement after a step that fixed something new
      const seatPlaced = s.after[0]!.some((v, k) => v >= 0 && puz.universe.isSeatItem(k));
      const changed = seatPlaced && (s.kind === "PLACE" || s.before.length > 1);
      if (changed && (s.before.length > 1 || i === 0)) lines.push(`→ ${lineView(puz, s.after[0]!, lang)}`);
    } else {
      const next = steps[i + 1];
      const changes = s.after.length !== s.before.length || out.length > 0 || s.kind === "PLACE";
      if (changes || next?.kind === "REST") lines.push(casesTable(puz, s.after, lang));
    }
  });
  lines.push(L(lang, "\nFinal arrangement", "\nअंतिम व्यवस्था", "\nਅੰਤਿਮ ਤਰਤੀਬ"));
  lines.push(finalTable(puz, lang));
  return lines;
}


function startHere(p: Puzzle, l: Lang): string {
  const g = p.ctx.g;
  const draw = g.kind === "RINGS"
    ? L(l, "Draw two circles. Give seats on the same radius the same number.", "दो वृत्त बनाइए। एक ही सीध में अंदर और बाहर की सीटों को एक ही अंक दीजिए।", "ਦੋ ਚੱਕਰ ਬਣਾਓ। ਇੱਕੋ ਸੇਧ ਵਿੱਚ ਅੰਦਰਲੀ ਤੇ ਬਾਹਰਲੀ ਸੀਟ ਨੂੰ ਇੱਕੋ ਨੰਬਰ ਦਿਓ।")
    : g.cyclic
      ? L(l, `Mark ${g.lineLen} seats clockwise. Choose a starting point that fits the clues.`, `घड़ी की दिशा में ${g.lineLen} सीटें बनाइए। संकेतों के अनुसार शुरुआती सीट चुनिए।`, `ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ${g.lineLen} ਸੀਟਾਂ ਬਣਾਓ। ਸੰਕੇਤਾਂ ਮੁਤਾਬਕ ਸ਼ੁਰੂਆਤੀ ਸੀਟ ਚੁਣੋ।`)
      : g.lines === 2
        ? L(l, `Draw two rows of ${g.lineLen} seats. Seats in the same column are opposite each other.`, `${g.lineLen} सीटों की दो पंक्तियाँ बनाइए। एक ही स्तंभ की दोनों सीटें आमने-सामने हैं।`, `${g.lineLen} ਸੀਟਾਂ ਦੀਆਂ ਦੋ ਕਤਾਰਾਂ ਬਣਾਓ। ਇੱਕੋ ਕਾਲਮ ਦੀਆਂ ਦੋਵੇਂ ਸੀਟਾਂ ਆਹਮੋ-ਸਾਹਮਣੇ ਹਨ।`)
        : L(l, `Number the ${g.lineLen} seats from west to east.`, `पश्चिम से पूर्व की ओर ${g.lineLen} सीटों पर क्रम से अंक लिखिए।`, `ਪੱਛਮ ਤੋਂ ਪੂਰਬ ਵੱਲ ${g.lineLen} ਸੀਟਾਂ ਨੂੰ ਕ੍ਰਮਵਾਰ ਨੰਬਰ ਦਿਓ।`);
  const rule = g.cyclic
    ? L(l, "For someone facing the centre, left is clockwise and right is anticlockwise. Reverse this for someone facing out.", "केंद्र की ओर मुख हो तो बायाँ घड़ी की दिशा में और दायाँ उसके उलट होता है। बाहर की ओर मुख हो तो दिशाएँ बदल जाती हैं।", "ਕੇਂਦਰ ਵੱਲ ਮੂੰਹ ਹੋਵੇ ਤਾਂ ਖੱਬਾ ਪਾਸਾ ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਤੇ ਸੱਜਾ ਉਸ ਦੇ ਉਲਟ ਹੁੰਦਾ ਹੈ। ਬਾਹਰ ਵੱਲ ਮੂੰਹ ਹੋਵੇ ਤਾਂ ਦਿਸ਼ਾਵਾਂ ਉਲਟ ਜਾਂਦੀਆਂ ਹਨ।")
    : L(l, "Use the seated person’s left and right. When they face south, their right is west.", "दायाँ और बायाँ बैठे हुए व्यक्ति के अनुसार देखिए। दक्षिण की ओर मुख हो तो दायाँ हाथ पश्चिम की ओर होता है।", "ਸੱਜਾ ਤੇ ਖੱਬਾ ਪਾਸਾ ਬੈਠੇ ਵਿਅਕਤੀ ਮੁਤਾਬਕ ਦੇਖੋ। ਦੱਖਣ ਵੱਲ ਮੂੰਹ ਹੋਵੇ ਤਾਂ ਸੱਜਾ ਹੱਥ ਪੱਛਮ ਵੱਲ ਹੁੰਦਾ ਹੈ।");
  if (p.ctx.mode === "NORTH") return draw + " " + L(l, "Everyone faces north, so left is west and right is east.", "सभी उत्तर की ओर देख रहे हैं। बायाँ पश्चिम है और दायाँ पूर्व।", "ਸਾਰਿਆਂ ਦਾ ਮੂੰਹ ਉੱਤਰ ਵੱਲ ਹੈ। ਖੱਬਾ ਪਾਸਾ ਪੱਛਮ ਹੈ ਤੇ ਸੱਜਾ ਪੂਰਬ।");
  if (p.ctx.mode === "SOUTH") return draw + " " + L(l, "Everyone faces south, so left is east and right is west.", "सभी दक्षिण की ओर देख रहे हैं। बायाँ पूर्व है और दायाँ पश्चिम।", "ਸਾਰਿਆਂ ਦਾ ਮੂੰਹ ਦੱਖਣ ਵੱਲ ਹੈ। ਖੱਬਾ ਪਾਸਾ ਪੂਰਬ ਹੈ ਤੇ ਸੱਜਾ ਪੱਛਮ।");
  return draw + " " + rule;
}

// Explain a discarded placement only when the earlier diagram proves the conflict.
function conflict(p: Puzzle, step: Step, n: number, l: Lang): string {
  const c = step.clue;
  const before = step.before[n - 1]!;
  const env = p.universe.env(before);
  if (!c) return "";
  if (c.t !== "REL" && c.t !== "AREL") {
    // Never treat an unknown seat as a vacancy. Only cite fully placed clues.
    if (c.t === "VAC_NEXT" || c.t === "VAC_BETWEEN") return "";
    const ids = clueItems(p.ctx, c);
    if (!ids.every(id => env.seat(id) >= 0) || clueTrue(env, c)) return "";
    const order = displayOrder(p, before);
    const evidence = ids.map(id => {
      if (id.startsWith("F")) {
        const person = "P" + id.slice(1);
        return name(p, person, l) + " → " + facingWord(p, env.facing(person), l);
      }
      const seat = env.seat(id);
      return name(p, id, l) + " → " + seatLabel(p, order.indexOf(seat), seat, l);
    });
    if (c.t === "BETWEEN" && lineOf(p.ctx.g, env.seat(c.x)) === lineOf(p.ctx.g, env.seat(c.y))) {
      const a = idxOf(p.ctx.g, env.seat(c.x)) + 1, b = idxOf(p.ctx.g, env.seat(c.y)) + 1;
      const sum = `${Math.max(a, b)} − ${Math.min(a, b)} − 1 = ${Math.abs(a - b) - 1}`;
      return L(l, `Case ${n} gives ${sum} seats between them. The clue requires ${c.m}.`,
        `स्थिति ${n} में बीच की सीटें ${sum} हैं। संकेत के अनुसार ${c.m} होनी चाहिए।`,
        `ਸਥਿਤੀ ${n} ਵਿੱਚ ਵਿਚਕਾਰਲੀਆਂ ਸੀਟਾਂ ${sum} ਹਨ। ਸੰਕੇਤ ਮੁਤਾਬਕ ${c.m} ਹੋਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ।`);
    }
    return `${caseWord(l)} ${n} (${evidence.join(", ")}).`;
  }
  const origin = env.seat(c.y);
  if (origin < 0 || env.facing(c.y) < 0) return "";
  const target = relSeat(p.ctx.g, origin, env.facing(c.y), c.k, c.dir);
  const y = name(p, c.y, l);
  if (target === null) {
    return L(l, `In Case ${n}, moving ${c.k} ${c.k === 1 ? "seat" : "seats"} from ${y} in that direction takes us past the end of the row.`,
      `स्थिति ${n} में ${y} से उस ओर ${c.k} कदम चलने पर हम पंक्ति से बाहर पहुँच जाएँगे।`,
      `ਸਥਿਤੀ ${n} ਵਿੱਚ ${y} ਤੋਂ ਉਸ ਪਾਸੇ ${c.k} ਕਦਮ ਚੱਲਣ ਨਾਲ ਅਸੀਂ ਕਤਾਰ ਤੋਂ ਬਾਹਰ ਪਹੁੰਚ ਜਾਵਾਂਗੇ।`);
  }
  if (c.t === "REL") {
    const other = p.persons.find(id => id !== c.x && env.seat(id) === target);
    if (other) {
      const a = name(p, c.x, l), b = name(p, other, l);
      return L(l, `In Case ${n}, ${a} would need the seat already taken by ${b}.`,
        `स्थिति ${n} में ${a} को उसी सीट पर बैठना होगा जहाँ ${b} पहले से बैठे हैं।`,
        `ਸਥਿਤੀ ${n} ਵਿੱਚ ${a} ਨੂੰ ਉਸੇ ਸੀਟ ਉੱਤੇ ਬੈਠਣਾ ਪਵੇਗਾ ਜਿੱਥੇ ${b} ਪਹਿਲਾਂ ਹੀ ਬੈਠੇ ਹਨ।`);
    }
  }
  return "";
}

// Only use information already established at this step, never the hidden solution.
function explainMove(p: Puzzle, s: Step, l: Lang): string {
  const c = s.clue;
  if (!c) return "";
  if (c.t === "BETWEEN" || c.t === "BETWEEN_DIR") {
    return L(l, `Count ${c.m} + 1 = ${c.m + 1} steps from the first seat to reach the second.`,
      `पहली सीट से दूसरी तक पहुँचने के लिए ${c.m} + 1 = ${c.m + 1} कदम गिनिए।`,
      `ਪਹਿਲੀ ਸੀਟ ਤੋਂ ਦੂਜੀ ਤੱਕ ਪਹੁੰਚਣ ਲਈ ${c.m} + 1 = ${c.m + 1} ਕਦਮ ਗਿਣੋ।`);
  }
  if (c.t === "DIFF_FACE" || c.t === "SAME_FACE") {
    const facts = [c.x, c.y].flatMap(id => {
      const i = p.universe.index.get("F" + id.slice(1));
      if (i == null) return [];
      const f = s.after[0]![i]!;
      if (f < 0 || !s.after.every(a => a[i] === f) || s.before.every(a => a[i] === f)) return [];
      return [facesSentence(p, name(p, id, l), f, l)];
    });
    return facts.length ? L(l, "So ", "इसलिए ", "ਇਸ ਲਈ ") + facts.join(" ") : "";
  }
  if ((c.t !== "REL" && c.t !== "AREL") || !p.persons.includes(c.y)) return "";
  const g = p.ctx.g;
  const u = p.universe;
  const faces = s.after.map(a => a[u.index.get(c.y)!]! < 0 ? -1 : u.env(a).facing(c.y));
  const f = faces[0];
  if (f == null || f < 0 || !faces.every(v => v === f)) return "";
  const forward = (c.dir === "R") === (g.cyclic ? f === 1 : f === 0);
  const way = g.cyclic
    ? forward ? L(l, "clockwise", "घड़ी की दिशा में", "ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ") : L(l, "anticlockwise", "घड़ी की उलटी दिशा में", "ਘੜੀ ਦੀ ਉਲਟੀ ਦਿਸ਼ਾ ਵਿੱਚ")
    : forward ? L(l, "east", "पूर्व की ओर", "ਪੂਰਬ ਵੱਲ") : L(l, "west", "पश्चिम की ओर", "ਪੱਛਮ ਵੱਲ");
  const y = name(p, c.y, l);
  const gap = c.k - 1;
  if (g.kind === "ROW" && s.after.length === 1) {
    const origin = u.env(s.after[0]!).seat(c.y) + 1;
    const equation = `${origin} ${forward ? "+" : "−"} ${c.k} = ${origin + (forward ? c.k : -c.k)}`;
    return L(l, `From ${y}’s seat, count ${way}. The required seat is ${equation}.`,
      `${y} की सीट से ${way} गिनिए। सीट का क्रमांक ${equation} है।`,
      `${y} ਦੀ ਸੀਟ ਤੋਂ ${way} ਗਿਣੋ। ਸੀਟ ਦਾ ਨੰਬਰ ${equation} ਹੈ।`);
  }
  return L(l, `Start at ${y} and move ${c.k} ${c.k === 1 ? "seat" : "seats"} ${way}. ${gap === 0 ? "The seats are adjacent." : `That leaves ${gap} ${gap === 1 ? "seat" : "seats"} in between.`}`,
    `${y} से ${way} ${c.k} सीट आगे गिनिए। ${gap ? `बीच में ${gap} ${gap === 1 ? "सीट है" : "सीटें हैं"}।` : "दोनों सीटें पास-पास हैं।"}`,
    `${y} ਤੋਂ ${way} ${c.k} ${c.k === 1 ? "ਸੀਟ" : "ਸੀਟਾਂ"} ਅੱਗੇ ਗਿਣੋ। ${gap ? `ਵਿਚਕਾਰ ${gap} ${gap === 1 ? "ਸੀਟ ਹੈ" : "ਸੀਟਾਂ ਹਨ"}।` : "ਦੋਵੇਂ ਸੀਟਾਂ ਨਾਲੋ-ਨਾਲ ਹਨ।"}`);
}

export function readAnswer(p: Puzzle, q: import("./queries").Query, l: Lang): string {
  const order = displayOrder(p, p.solution);
  const env = p.universe.env(p.solution);
  const positions = [...new Set(q.about)].filter(id => p.persons.includes(id)).map(id => {
    const seat = env.seat(id);
    const label = seatLabel(p, order.indexOf(seat), seat, l);
    const facing = showsFacingColumn(p) ? ", " + facingWord(p, env.facing(id), l) : "";
    return `${name(p, id, l)} (${label}${facing})`;
  });
  const tip = (() => {
    switch (q.kind) {
      case "CHAIN": return L(l, "Find the first person, then count again from that person’s seat using their facing direction.", "पहले अंदर वाले संकेत से व्यक्ति खोजिए। फिर उसी के मुख की दिशा देखकर उसकी सीट से गिनिए।", "ਪਹਿਲਾਂ ਅੰਦਰਲੇ ਸੰਕੇਤ ਤੋਂ ਵਿਅਕਤੀ ਲੱਭੋ। ਫਿਰ ਉਸ ਦੇ ਮੂੰਹ ਦੀ ਦਿਸ਼ਾ ਦੇਖ ਕੇ ਉਸ ਦੀ ਸੀਟ ਤੋਂ ਗਿਣੋ।");
      case "BETWEEN_COUNT": case "VACANT_BETWEEN": case "GENDER_BETWEEN":
        return L(l, "Leave out both end seats. Count only what the question asks for in between.", "दोनों सिरों की सीटें छोड़िए। बीच में केवल वही गिनिए जो पूछा गया है।", "ਦੋਵੇਂ ਸਿਰਿਆਂ ਦੀਆਂ ਸੀਟਾਂ ਛੱਡੋ। ਵਿਚਕਾਰ ਸਿਰਫ਼ ਉਹੀ ਗਿਣੋ ਜੋ ਪੁੱਛਿਆ ਹੈ।");
      case "INTERCHANGE": return L(l, "Swap only the two names. Keep every other seat unchanged.", "केवल दोनों नाम आपस में बदलिए। बाकी सभी को वहीं रहने दीजिए।", "ਸਿਰਫ਼ ਦੋਵੇਂ ਨਾਂ ਆਪਸ ਵਿੱਚ ਬਦਲੋ। ਬਾਕੀ ਸਾਰੇ ਆਪਣੀ ਥਾਂ ਉੱਤੇ ਰਹਿਣਗੇ।");
      case "ALPHA": return L(l, "Write the new order below the original one. Count matching names in the same column.", "पहले क्रम के नीचे नया क्रम लिखिए। एक ही स्तंभ में जो नाम समान हैं, उन्हें गिनिए।", "ਪਹਿਲੇ ਕ੍ਰਮ ਹੇਠਾਂ ਨਵਾਂ ਕ੍ਰਮ ਲਿਖੋ। ਇੱਕੋ ਕਾਲਮ ਵਿੱਚ ਮਿਲਦੇ ਨਾਂ ਗਿਣੋ।");
      case "FALSE_STATEMENT": return L(l, "Look for the statement that contradicts the table.", "वह कथन चुनिए जो तालिका से मेल नहीं खाता।", "ਉਹ ਕਥਨ ਚੁਣੋ ਜੋ ਸਾਰਣੀ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ।");
      case "ATTR_OF": case "WHO_ATTR": case "WHO_REL_ATTR": case "ATTR_REL": case "COMBINATION":
        return L(l, "Match each name with the details on the same line of the table.", "तालिका में नाम और उससे जुड़ी जानकारी एक ही पंक्ति में पढ़िए।", "ਸਾਰਣੀ ਵਿੱਚ ਨਾਂ ਅਤੇ ਉਸ ਨਾਲ ਜੁੜੀ ਜਾਣਕਾਰੀ ਇੱਕੋ ਲਾਈਨ ਵਿੱਚ ਪੜ੍ਹੋ।");
      case "NEIGHBOURS": return L(l, "Check the seats immediately on either side.", "दोनों ओर की ठीक अगली सीटें देखिए।", "ਦੋਵੇਂ ਪਾਸੇ ਨਾਲ ਲੱਗਦੀਆਂ ਸੀਟਾਂ ਦੇਖੋ।");
      default: return "";
    }
  })();
  const evidence = positions.length ? L(l, "Seats", "सीटें", "ਸੀਟਾਂ") + " → " + positions.join(" · ") : "";
  return [tip, evidence, q.answer[l]].filter(Boolean).join("\n");
}

// Use only the preceding diagrams to justify a direction or a rejected seat.
// An undefined result means this clue needs more than one local deduction.
function relativeLesson(p: Puzzle, s: Step, l: Lang): string | undefined {
  const c = s.clue;
  if (c?.t !== "REL" && c?.t !== "AREL") return;
  const g = p.ctx.g;
  const mixed = freeFacing(p.ctx.mode);
  const u = p.universe;
  const x = c.t === "REL" ? c.x : c.a;
  const y = c.y;
  const X = name(p, x, l), Y = name(p, y, l);
  const before = s.before.map(a => u.env(a));
  const f = u.env(s.after[0]!).facing(y);
  if (f < 0 || !s.after.every(a => u.env(a).seat(y) >= 0 && u.env(a).facing(y) === f)) return;
  const other = 1 - f;
  const total = p.rules.facingZeroCount;
  const quota = total == null ? undefined : other === 0 ? total : p.persons.length - total;
  const known = mixed ? p.persons.filter(id => before.every(e => e.facing(id) === other)) : [];
  const reasons: string[] = [];
  const stepsPa = c.k === 1 ? "ਇੱਕ ਥਾਂ" : `${c.k} ਥਾਂਵਾਂ`;
  const rule = facesSentence(p, Y, f, l);
  const direction = facingWord(p, other, l);
  if (mixed && before.every(e => e.facing(y) < 0)) {
    if (quota === known.length && quota > 0) {
      const people = known.map(id => name(p, id, l)).join(", ");
      reasons.push(L(l, `The clue allows exactly ${numWord(quota, "en")} facing ${direction}. We have already identified them (${people}). So ${rule}`,
        `${direction} की ओर मुख वाले ${numWord(quota, "hi")} व्यक्तियों की पहचान हो चुकी है (${people})। इसलिए ${rule}`,
        `${direction} ਵੱਲ ਮੂੰਹ ਵਾਲੇ ${numWord(quota, "pa")} ਵਿਅਕਤੀਆਂ ਦੀ ਪਛਾਣ ਹੋ ਚੁੱਕੀ ਹੈ (${people})। ਇਸ ਲਈ ${rule}`));
    } else if (before.every(e => e.seat(y) >= 0)) {
      const alternatives = before.map(e => relSeat(g, e.seat(y), other, c.k, c.dir));
      if (alternatives.every(a => a === null)) {
        reasons.push(L(l, `If ${Y} faced ${direction}, counting ${c.k} places would take us outside the row. So ${rule}`,
          `यदि ${Y} का मुख ${direction} की ओर होता, तो ${c.k} स्थान गिनने पर हम पंक्ति से बाहर पहुँच जाते। इसलिए ${rule}`,
          `ਜੇ ${Y} ਦਾ ਮੂੰਹ ${direction} ਵੱਲ ਹੁੰਦਾ ਤਾਂ ${stepsPa} ਗਿਣਨ ਨਾਲ ਅਸੀਂ ਕਤਾਰ ਤੋਂ ਬਾਹਰ ਪਹੁੰਚ ਜਾਂਦੇ। ਇਸ ਲਈ ${rule}`));
      } else if (c.t === "REL" && alternatives.every((a, i) => a != null && p.persons.some(id => id !== x && before[i]!.seat(id) === a))) {
        reasons.push(L(l, `If ${Y} faced ${direction}, ${X} would need an occupied seat. So ${rule}`,
          `यदि ${Y} का मुख ${direction} की ओर होता, तो ${X} को ऐसी सीट चाहिए होती जिस पर कोई पहले से बैठा है। इसलिए ${rule}`,
          `ਜੇ ${Y} ਦਾ ਮੂੰਹ ${direction} ਵੱਲ ਹੁੰਦਾ ਤਾਂ ${X} ਨੂੰ ਉਹ ਸੀਟ ਚਾਹੀਦੀ ਸੀ ਜਿੱਥੇ ਕੋਈ ਪਹਿਲਾਂ ਹੀ ਬੈਠਾ ਹੈ। ਇਸ ਲਈ ${rule}`));
      }
    }
    if (!reasons.length) return;
  } else if (mixed && !before.every(e => e.facing(y) === f)) return;
  if (g.kind !== "ROW") return reasons.length ? reasons.join(" ") : undefined;
  if (c.t === "AREL") return;
  const delta = rightSign(g, f) * (c.dir === "R" ? 1 : -1) * c.k;
  const reverse = before.every(e => e.seat(x) >= 0 && e.seat(y) < 0);
  if (!reverse && !before.every(e => e.seat(y) >= 0)) return;
  const offset = reverse ? -delta : delta;
  const target = reverse ? y : x;
  const source = reverse ? x : y;
  const who = name(p, target, l);
  const from = name(p, source, l);
  if (before.some(e => e.seat(target) >= 0)) return;
  const way = offset > 0 ? L(l, "east", "पूर्व", "ਪੂਰਬ") : L(l, "west", "पश्चिम", "ਪੱਛਮ");
  reasons.push(reverse
    ? L(l, `We know ${from}’s seat. Work backwards and count ${c.k} ${c.k === 1 ? "place" : "places"} ${way} to find ${who}.`,
      `${from} की सीट पता है। ${who} की सीट खोजने के लिए उलटी दिशा में यानी ${way} की ओर ${c.k} स्थान गिनिए।`,
      `${from} ਦੀ ਸੀਟ ਪਤਾ ਹੈ। ${who} ਦੀ ਸੀਟ ਲੱਭਣ ਲਈ ਉਲਟੀ ਦਿਸ਼ਾ ਵਿੱਚ ਯਾਨੀ ${way} ਵੱਲ ${stepsPa} ਗਿਣੋ।`)
    : L(l, `From ${from}’s seat, count ${c.k} ${c.k === 1 ? "place" : "places"} ${way}.`,
      `${from} की सीट से ${way} की ओर ${c.k} स्थान गिनिए।`, `${from} ਦੀ ਸੀਟ ਤੋਂ ${way} ਵੱਲ ${stepsPa} ਗਿਣੋ।`));
  for (const [i, e] of before.entries()) {
    const start = e.seat(source) + 1;
    const seat = start + offset;
    const sum = `${start} ${offset > 0 ? "+" : "−"} ${c.k} = ${seat}`;
    const prefix = before.length > 1 ? `\n${caseWord(l)} ${i + 1} → ` : "";
    const occupant = p.persons.find(id => e.seat(id) === seat - 1);
    if (seat < 1 || seat > g.lineLen) {
      reasons.push(prefix + L(l, `${sum}. Only seats 1 to ${g.lineLen} exist, so this case is impossible.`,
        `${sum}। सीटें 1 से ${g.lineLen} तक ही हैं, इसलिए यह स्थिति संभव नहीं है।`,
        `${sum}। ਸੀਟਾਂ 1 ਤੋਂ ${g.lineLen} ਤੱਕ ਹੀ ਹਨ, ਇਸ ਲਈ ਇਹ ਸਥਿਤੀ ਸੰਭਵ ਨਹੀਂ ਹੈ।`));
    } else if (occupant) {
      const taken = name(p, occupant, l);
      reasons.push(prefix + L(l, `${sum}. ${taken} already occupies that seat, so this case fails.`,
        `${sum}। यहाँ ${taken} पहले से बैठे हैं, इसलिए यह स्थिति संभव नहीं है।`,
        `${sum}। ਇੱਥੇ ${taken} ਪਹਿਲਾਂ ਹੀ ਬੈਠੇ ਹਨ, ਇਸ ਲਈ ਇਹ ਸਥਿਤੀ ਸੰਭਵ ਨਹੀਂ ਹੈ।`));
    } else if (s.after.some(a => extendsCase(a, s.before[i]!) && u.env(a).seat(target) === seat - 1)) {
      reasons.push(prefix + L(l, `${who} goes in seat ${sum}.`, `${who} की सीट का क्रमांक ${sum} है।`, `${who} ਦੀ ਸੀਟ ਦਾ ਨੰਬਰ ${sum} ਹੈ।`));
    } else return;
  }
  return reasons.join(" ").replace(/ \n/g, "\n");
}

// Replay just this step against the preceding diagram. No later clue or final seat is used.
function placementEvidence(p: Puzzle, step: Step, n: number, l: Lang): string {
  const before = step.before[n - 1]!;
  const u = p.universe;
  const g = p.ctx.g;
  const c = step.clue;
  const order = displayOrder(p, before);
  const label = (seat: number) => seatLabel(p, order.indexOf(seat), seat, l);
  const nm = (id: ItemId) => name(p, id, l);
  const prefix = caseWord(l) + " " + n + " → ";
  const end = l === "en" ? "." : "।";
  const remaining = step.items.filter(id => id.startsWith("P"));
  if (!c && remaining.length === 1) {
    const id = remaining[0]!;
    const seats = u.domain(before, u.index.get(id)!);
    const k = p.persons.indexOf(id);
    if (seats.length === 1) {
      const seat = seats[0]!;
      const a = nm(id), b = label(seat);
      const adjacent = (other: number) => other >= 0 && (move(g, seat, 1) === other || move(g, seat, -1) === other);
      const partner = p.rules.couples?.find(pair => pair.includes(k))?.find(i => i !== k);
      if (partner != null) {
        const other = p.persons[partner]!;
        const place = u.env(before).seat(other);
        if (!adjacent(place)) return prefix + L(l,
          `${a} would have to sit in seat ${b}. That seat is not next to ${nm(other)} (${label(place)}), so the couple would be separated.`,
          `${a} के लिए केवल सीट ${b} बची है। यह ${nm(other)} की सीट ${label(place)} के बगल में नहीं है, इसलिए यह जोड़ा साथ नहीं बैठ पाएगा।`,
          `${a} ਲਈ ਸਿਰਫ਼ ਸੀਟ ${b} ਬਚੀ ਹੈ। ਇਹ ${nm(other)} ਦੀ ਸੀਟ ${label(place)} ਦੇ ਨਾਲ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਇਹ ਜੋੜਾ ਇਕੱਠਾ ਨਹੀਂ ਬੈਠ ਸਕਦਾ।`);
      }
      const neighbour = p.persons.find((other, i) => adjacent(u.env(before).seat(other)) && p.gender[i] === p.gender[k]);
      if (neighbour && (p.rules.alternate || (p.rules.noTwoWomen && p.gender[k] === "F"))) {
        const both = p.gender[k] === "F" ? L(l, "two women", "दो महिलाएँ", "ਦੋ ਔਰਤਾਂ") : L(l, "two men", "दो पुरुष", "ਦੋ ਮਰਦ");
        return prefix + L(l, `Putting ${a} in the last seat (${b}) next to ${nm(neighbour)} would put ${both} together, which the rules forbid.`,
          `आखिरी बची सीट ${b} पर ${a} को बैठाने से ${nm(neighbour)} और ${a} साथ बैठेंगे। शर्त के अनुसार ${both} साथ नहीं बैठ सकते।`,
          `ਆਖ਼ਰੀ ਬਚੀ ਸੀਟ ${b} ਉੱਤੇ ${a} ਨੂੰ ਬਿਠਾਉਣ ਨਾਲ ${nm(neighbour)} ਅਤੇ ${a} ਇਕੱਠੇ ਬੈਠਣਗੇ। ਸ਼ਰਤ ਮੁਤਾਬਕ ${both} ਇਕੱਠੇ ਨਹੀਂ ਬੈਠ ਸਕਦੇ।`);
      }
    }
  }
  // All earlier clues concern items that have already been placed. Extend only
  // the new items under the setup rules, then compare their actual values.
  const choices = expand(u, [before], step.items, [], Infinity);
  const ids = c ? clueItems(p.ctx, c) : step.items;
  const list = (xs: string[]) => [...new Set(xs)].join(", ");
  const values = (id: ItemId) => {
    const i = u.index.get(id)!;
    const raw = choices.length ? choices.map(a => a[i]!) : before[i]! >= 0 ? [before[i]!] : u.domain(before, i);
    return [...new Set(raw)].sort((a,b) => order.indexOf(a) - order.indexOf(b));
  };
  const show = (id: ItemId) => {
    const face = id.startsWith("F");
    const title = face ? nm("P" + id.slice(1)) : id.startsWith("V") ? vacantWord(l) : nm(id);
    const options = values(id).map(v => face ? facingWord(p, v, l) : label(v));
    if (face) return title + " " + L(l, "faces", "का मुख", "ਦਾ ਮੂੰਹ") + " (" + options.join(" / ") + ")";
    return title + " (" + (options.join(g.lines > 1 ? " / " : ", ") || L(l, "no seat", "कोई सीट नहीं", "ਕੋਈ ਸੀਟ ਨਹੀਂ")) + ")";
  };
  const facts = [...new Set(ids)].map(show).join(" · ");
  if (!choices.length) {
    const constraint = p.rules.alternate ? L(l, "men and women must alternate", "पुरुष और महिलाएँ बारी-बारी से बैठेंगे", "ਮਰਦ ਤੇ ਔਰਤਾਂ ਵਾਰੀ-ਵਾਰੀ ਬੈਠਣਗੇ")
      : p.rules.noTwoWomen ? L(l, "two women cannot sit together", "दो महिलाएँ साथ नहीं बैठ सकतीं", "ਦੋ ਔਰਤਾਂ ਇਕੱਠੀਆਂ ਨਹੀਂ ਬੈਠ ਸਕਦੀਆਂ")
      : p.rules.couples ? L(l, "each couple must sit together", "हर जोड़े को साथ बैठना है", "ਹਰ ਜੋੜੇ ਨੇ ਇਕੱਠੇ ਬੈਠਣਾ ਹੈ")
      : L(l, "each person needs a distinct seat in the permitted row or circle", "हर व्यक्ति को अपनी पंक्ति या वृत्त में अलग सीट चाहिए", "ਹਰ ਵਿਅਕਤੀ ਨੂੰ ਆਪਣੀ ਕਤਾਰ ਜਾਂ ਚੱਕਰ ਵਿੱਚ ਵੱਖਰੀ ਸੀਟ ਚਾਹੀਦੀ ਹੈ");
    return prefix + facts + end + " " + L(l, "Remember that ", "याद रखिए कि ", "ਯਾਦ ਰੱਖੋ ਕਿ ") + constraint + end;
  }
  const positions = prefix + facts + end;
  if (!c) return positions;
  const envs = choices.map(a => u.env(a));
  if (c.t === "REL" || c.t === "AREL" || c.t === "BETWEEN_DIR" || c.t === "OPP" || c.t === "AOPP") {
    const target = c.t === "BETWEEN_DIR" ? c.y : "a" in c ? c.a : c.x;
    const required = envs.map(e => {
      if (c.t === "BETWEEN_DIR") return relSeat(g, e.seat(c.x), e.facing(c.x), c.m + 1, c.dir);
      if (c.t === "OPP" || c.t === "AOPP") return g.oppositeOf[e.seat(c.y)]!;
      return relSeat(g, e.seat(c.y), e.facing(c.y), c.k, c.dir);
    });
    if (required.every(v => v == null || v < 0)) return positions + " " + L(l,
      "Every move goes past the end of the row.", "हर बार गिनती पंक्ति के बाहर पहुँचती है।", "ਹਰ ਵਾਰ ਗਿਣਤੀ ਕਤਾਰ ਤੋਂ ਬਾਹਰ ਜਾਂਦੀ ਹੈ।");
    const need = [...new Set(required.flatMap(v => v != null && v >= 0 ? [label(v)] : []))].join(" / ");
    const who = nm(target);
    if (required.some(v => v != null && values(target).includes(v))) {
      const distances = list(envs.flatMap(e => {
        const source = c.t === "BETWEEN_DIR" ? c.x : c.y;
        const a = e.seat(source), b = e.seat(target);
        if (lineOf(g,a) !== lineOf(g,b) || !("dir" in c)) return [];
        const sign = rightSign(g, e.facing(source)) * (c.dir === "R" ? 1 : -1);
        return [String(g.cyclic ? stepsTo(g,a,b,sign) : (b - a) * sign)];
      }));
      if (distances) return positions + " " + L(l, `Counting in the stated direction gives these signed distances (${distances}). A negative value means the opposite direction.`,
        `बताई गई दिशा में दूरियाँ (${distances}) हैं। ऋण चिह्न उलटी दिशा दिखाता है।`,
        `ਦੱਸੀ ਦਿਸ਼ਾ ਵਿੱਚ ਦੂਰੀਆਂ (${distances}) ਹਨ। ਘਟਾਓ ਦਾ ਨਿਸ਼ਾਨ ਉਲਟੀ ਦਿਸ਼ਾ ਦਿਖਾਉਂਦਾ ਹੈ।`);
    }
    if (values(target).length === 1 && !required.includes(values(target)[0]!)) {
      const actual = label(values(target)[0]!);
      return positions + " " + L(l, `The clue would put ${who} at ${need}, but the only available position is ${actual}.`,
        `संकेत के अनुसार ${who} के लिए स्थान ${need} चाहिए, लेकिन केवल स्थान ${actual} संभव है।`,
        `ਸੰਕੇਤ ਮੁਤਾਬਕ ${who} ਲਈ ਸਥਾਨ ${need} ਚਾਹੀਦਾ ਹੈ, ਪਰ ਸਿਰਫ਼ ਸਥਾਨ ${actual} ਸੰਭਵ ਹੈ।`);
    }
    return positions + " " + L(l, `The clue requires ${who} at ${need}. None of the possible placements works.`,
      `संकेत के अनुसार ${who} के लिए आवश्यक स्थान है ${need}। कोई भी विकल्प मेल नहीं खाता।`,
      `ਸੰਕੇਤ ਮੁਤਾਬਕ ${who} ਲਈ ਲੋੜੀਂਦਾ ਸਥਾਨ ਹੈ ${need}। ਕੋਈ ਵੀ ਚੋਣ ਮੇਲ ਨਹੀਂ ਖਾਂਦੀ।`);
  }
  if (c.t === "BETWEEN" || c.t === "NBR" || c.t === "ANBR") {
    const x = c.t === "ANBR" ? c.a : c.x;
    const gaps = envs.flatMap(e => {
      const a = e.seat(x), b = e.seat(c.y);
      if (lineOf(g,a) !== lineOf(g,b) || a === b) return [];
      const d = Math.abs(idxOf(g,a) - idxOf(g,b));
      return [String((g.cyclic ? Math.min(d, g.lineLen - d) : d) - 1)];
    });
    const gap = c.t === "BETWEEN" ? c.m : 0;
    if (gaps.length) return positions + " " + L(l,
      `Possible gaps between the seats are ${list(gaps)}. We need ${gap}.`,
      `बीच में सीटों की संभावित संख्या ${list(gaps)} है। हमें ${gap} चाहिए।`,
      `ਵਿਚਕਾਰ ਸੀਟਾਂ ਦੀ ਸੰਭਵ ਗਿਣਤੀ ${list(gaps)} ਹੈ। ਸਾਨੂੰ ${gap} ਚਾਹੀਦੀ ਹੈ।`);
  }
  if (c.t === "NOT_OPP") return positions + " " + L(l, "Every choice puts them opposite each other, which the clue forbids.", "हर विकल्प में दोनों आमने-सामने हैं, जबकि संकेत के अनुसार ऐसा नहीं हो सकता।", "ਹਰ ਚੋਣ ਵਿੱਚ ਦੋਵੇਂ ਆਹਮੋ-ਸਾਹਮਣੇ ਹਨ ਜਦਕਿ ਸੰਕੇਤ ਮੁਤਾਬਕ ਅਜਿਹਾ ਨਹੀਂ ਹੋ ਸਕਦਾ।");
  if (c.t === "ATTR") return positions + " " + (c.neg
    ? L(l, "This forces the very match the clue excludes.", "यही मेल बनता है जिसे संकेत ने मना किया है।", "ਉਹੀ ਮੇਲ ਬਣਦਾ ਹੈ ਜਿਸ ਨੂੰ ਸੰਕੇਤ ਨੇ ਮਨ੍ਹਾ ਕੀਤਾ ਹੈ।")
    : L(l, "The name and the attribute need the same seat, but they have no seat in common.", "नाम और गुण के लिए एक ही सीट चाहिए। कोई भी सीट दोनों के लिए संभव नहीं है।", "ਨਾਂ ਤੇ ਵਿਸ਼ੇਸ਼ਤਾ ਲਈ ਇੱਕੋ ਸੀਟ ਚਾਹੀਦੀ ਹੈ। ਕੋਈ ਵੀ ਸੀਟ ਦੋਵਾਂ ਲਈ ਸੰਭਵ ਨਹੀਂ ਹੈ।"));
  if (c.t === "SAME_FACE" || c.t === "DIFF_FACE") {
    const pairs = list(envs.map(e => facingWord(p,e.facing(c.x),l) + " / " + facingWord(p,e.facing(c.y),l)));
    return prefix + L(l, "The facing counts allow only ", "दिशाओं की तय संख्या के अनुसार केवल ये जोड़े संभव हैं ", "ਦਿਸ਼ਾਵਾਂ ਦੀ ਤੈਅ ਗਿਣਤੀ ਮੁਤਾਬਕ ਸਿਰਫ਼ ਇਹ ਜੋੜੇ ਸੰਭਵ ਹਨ ") + pairs + end;
  }
  return positions;
}
