import { idxOf, lineOf, L, cap, freeFacing, type ItemId, type Lang } from "./model";
import type { Puzzle, Step } from "./puzzle";
import type { Case } from "./solver";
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

function ruledOutSentence(nums: readonly number[], lang: Lang, remaining: number): string {
  const list = caseList(nums, lang);
  const one = nums.length === 1;
  const base = L(
    lang,
    `This does not fit ${list}, so ${one ? "it is" : "they are"} ruled out.`,
    `यह ${list} में संभव नहीं है, इसलिए ${one ? "वह स्थिति रद्द हो जाती है" : "वे स्थितियाँ रद्द हो जाती हैं"}।`,
    `ਇਹ ${list} ਵਿੱਚ ਸੰਭਵ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ${one ? "ਉਹ ਸਥਿਤੀ ਰੱਦ ਹੋ ਜਾਂਦੀ ਹੈ" : "ਉਹ ਸਥਿਤੀਆਂ ਰੱਦ ਹੋ ਜਾਂਦੀਆਂ ਹਨ"}।`,
  );
  if (remaining === 1) return `${base} ${L(lang, "Only one case remains.", "अब केवल एक स्थिति बचती है।", "ਹੁਣ ਸਿਰਫ਼ ਇੱਕ ਸਥਿਤੀ ਬਚਦੀ ਹੈ।")}`;
  return base;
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
  for (const p of step.items.filter((id) => id[0] === "P"))
    out.push(L(lang, `Only one seat is left, so ${name(puz, p, "en")} sits there.`, `अब केवल एक सीट बची है, इसलिए ${name(puz, p, "hi")} वहीं बैठे हैं।`, `ਹੁਣ ਸਿਰਫ਼ ਇੱਕ ਸੀਟ ਬਚੀ ਹੈ, ਇਸ ਲਈ ${name(puz, p, "pa")} ਉੱਥੇ ਬੈਠੇ ਹਨ।`));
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
  const lines: string[] = [];
  const lg = legend(puz, lang);
  if (lg) lines.push(lg);
  const steps = puz.steps;
  steps.forEach((s, i) => {
    const parts: string[] = [];
    const out = ruledOut(s);
    if (s.kind === "REST") {
      if (s.before.length > 1)
        parts.push(
          L(
            lang,
            `The remaining persons fit only one case; ${caseList(out, "en")} cannot be completed, so it is ruled out.`,
            `बचे हुए व्यक्ति केवल एक ही स्थिति में ठीक बैठते हैं; ${caseList(out, "hi")} पूरी नहीं हो सकती, इसलिए वह रद्द हो जाती है।`,
            `ਬਾਕੀ ਵਿਅਕਤੀ ਸਿਰਫ਼ ਇੱਕ ਹੀ ਸਥਿਤੀ ਵਿੱਚ ਠੀਕ ਬੈਠਦੇ ਹਨ; ${caseList(out, "pa")} ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕਦੀ, ਇਸ ਲਈ ਉਹ ਰੱਦ ਹੋ ਜਾਂਦੀ ਹੈ।`,
          ),
        );
      parts.push(...restSentences(puz, s, lang));
      if (parts.length) lines.push(parts.join(" "));
      return;
    }
    const keep = survivors(s);
    parts.push(clueSentence(puz, s.clue!, lang));
    if (s.before.length > 1 && out.length > 0) parts.push(ruledOutSentence(out, lang, keep.length === 1 && s.after.length > 1 ? 2 : s.after.length));
    if (s.after.length > 1) {
      if (s.after.length > keep.length) parts.push(casesSentence(s.after.length, lang));
      else if (out.length === 0) parts.push(fillSentence(s.after.length, lang));
    }
    lines.push(parts.join(" "));
    if (s.after.length === 1) {
      // show the arrangement after a step that fixed something new
      const seatPlaced = s.after[0]!.some((v, k) => v >= 0 && puz.universe.isSeatItem(k));
      const changed = seatPlaced && (s.kind === "PLACE" || s.before.length > 1);
      if (changed) lines.push(`→ ${lineView(puz, s.after[0]!, lang)}`);
    } else {
      const next = steps[i + 1];
      const changes = s.after.length !== s.before.length || out.length > 0 || s.kind === "PLACE";
      if (changes || next?.kind === "REST") lines.push(casesTable(puz, s.after, lang));
    }
  });
  lines.push(L(lang, "Final arrangement:", "अंतिम व्यवस्था:", "ਅੰਤਿਮ ਤਰਤੀਬ:"));
  lines.push(finalTable(puz, lang));
  return lines;
}
