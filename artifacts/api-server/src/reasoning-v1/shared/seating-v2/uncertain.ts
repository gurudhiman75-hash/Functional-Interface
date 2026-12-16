/**
 * Rows with an unknown number of persons (SEA-QL-049, SEA-QL-050).
 *
 * "Some persons sit in a row facing north." A few named persons are fixed by end positions, gaps and
 * (for QL-050) "X sits exactly in the middle"; the student works out the positions and the total.
 * Everyone faces north, so a person's left is the west end of the row: position 1 is the left end.
 */
import { L, NAMES, Rng, type Difficulty, type L3, type Lang } from "./model";

export type UDir = "L" | "R";

export type UClue =
  | { t: "FROM_LEFT"; x: number; k: number }
  | { t: "FROM_RIGHT"; x: number; k: number }
  | { t: "REL"; x: number; y: number; k: number; dir: UDir } // x sits k-th to the dir of y
  | { t: "GAP"; x: number; y: number; m: number } // only m persons sit between x and y
  | { t: "SIDE"; x: number; y: number; dir: UDir } // x sits somewhere to the dir of y
  | { t: "MIDDLE"; x: number }
  | { t: "COUNT_SIDE"; x: number; dir: UDir; m: number }; // exactly m persons sit to the dir of x

export type UFocus = "TOTAL" | "MIDDLE";

export interface UPuzzle {
  readonly focus: UFocus;
  readonly names: readonly { en: string; hi: string; pa: string }[];
  /** 1-based positions from the left end */
  readonly pos: readonly number[];
  readonly total: number;
  readonly clues: readonly UClue[];
  /** explanation lines per language */
  readonly steps: readonly L3[];
}

interface UCase {
  pos: number[]; // 0 = unknown
  total: number; // 0 = unknown
}

const each = (f: (lang: Lang) => string): L3 => ({ en: f("en"), hi: f("hi"), pa: f("pa") });

function ordNum(k: number, lang: Lang): string {
  if (lang === "en") {
    const t = k % 100;
    const suf = t >= 11 && t <= 13 ? "th" : k % 10 === 1 ? "st" : k % 10 === 2 ? "nd" : k % 10 === 3 ? "rd" : "th";
    return `${k}${suf}`;
  }
  if (lang === "hi") return ["", "पहले", "दूसरे", "तीसरे", "चौथे", "पाँचवें", "छठे", "सातवें", "आठवें", "नौवें", "दसवें"][k] ?? `${k}वें`;
  return ["", "ਪਹਿਲੇ", "ਦੂਜੇ", "ਤੀਜੇ", "ਚੌਥੇ", "ਪੰਜਵੇਂ", "ਛੇਵੇਂ", "ਸੱਤਵੇਂ", "ਅੱਠਵੇਂ", "ਨੌਵੇਂ", "ਦਸਵੇਂ"][k] ?? `${k}ਵੇਂ`;
}

function ordNom(k: number, lang: Lang): string {
  if (lang === "en") return ordNum(k, "en");
  if (lang === "hi") return ["", "पहला", "दूसरा", "तीसरा", "चौथा", "पाँचवाँ", "छठा", "सातवाँ", "आठवाँ", "नौवाँ", "दसवाँ"][k] ?? `${k}वाँ`;
  return ["", "ਪਹਿਲਾ", "ਦੂਜਾ", "ਤੀਜਾ", "ਚੌਥਾ", "ਪੰਜਵਾਂ", "ਛੇਵਾਂ", "ਸੱਤਵਾਂ", "ਅੱਠਵਾਂ", "ਨੌਵਾਂ", "ਦਸਵਾਂ"][k] ?? `${k}ਵਾਂ`;
}

function personsWord(m: number, lang: Lang): string {
  return L(lang, m === 1 ? "1 person" : `${m} persons`, `${m} व्यक्ति`, `${m} ਵਿਅਕਤੀ`);
}

/** "sit(s)" in each language, singular for one person. */
function sitVerb(m: number, lang: Lang): string {
  return L(lang, m === 1 ? "sits" : "sit", m === 1 ? "बैठा है" : "बैठे हैं", m === 1 ? "ਬੈਠਾ ਹੈ" : "ਬੈਠੇ ਹਨ");
}

const side = (d: UDir, lang: Lang) => (d === "L" ? L(lang, "left", "बाईं", "ਖੱਬੇ") : L(lang, "right", "दाईं", "ਸੱਜੇ"));

// ---------------------------------------------------------------------------------------------- truth

function clueHolds(c: UClue, pos: readonly number[], total: number): boolean {
  switch (c.t) {
    case "FROM_LEFT":
      return pos[c.x] === c.k;
    case "FROM_RIGHT":
      return total - pos[c.x]! + 1 === c.k;
    case "REL":
      return pos[c.x]! - pos[c.y]! === (c.dir === "R" ? c.k : -c.k);
    case "GAP":
      return Math.abs(pos[c.x]! - pos[c.y]!) === c.m + 1;
    case "SIDE":
      return c.dir === "R" ? pos[c.x]! > pos[c.y]! : pos[c.x]! < pos[c.y]!;
    case "MIDDLE":
      return total % 2 === 1 && pos[c.x] === (total + 1) / 2;
    case "COUNT_SIDE":
      return c.dir === "R" ? total - pos[c.x]! === c.m : pos[c.x]! - 1 === c.m;
  }
}

/** Every (positions, total) that fits, up to `limit`. Persons are placed through their links, so this stays fast. */
export function solveUncertain(n: number, clues: readonly UClue[], maxTotal: number, limit = 3): { pos: number[]; total: number }[] {
  const out: { pos: number[]; total: number }[] = [];
  for (let total = n; total <= maxTotal && out.length < limit; total += 1) {
    const pos = Array<number>(n).fill(0);
    const placed = Array<boolean>(n).fill(false);
    const candidates = (i: number): number[] => {
      let best: number[] | null = null;
      for (const c of clues) {
        let opts: number[] | null = null;
        if (c.t === "FROM_LEFT" && c.x === i) opts = [c.k];
        else if (c.t === "FROM_RIGHT" && c.x === i) opts = [total - c.k + 1];
        else if (c.t === "COUNT_SIDE" && c.x === i) opts = [c.dir === "L" ? c.m + 1 : total - c.m];
        else if (c.t === "MIDDLE" && c.x === i) opts = total % 2 ? [(total + 1) / 2] : [];
        else if (c.t === "REL" && c.x === i && placed[c.y]) opts = [pos[c.y]! + (c.dir === "R" ? c.k : -c.k)];
        else if (c.t === "REL" && c.y === i && placed[c.x]) opts = [pos[c.x]! - (c.dir === "R" ? c.k : -c.k)];
        else if (c.t === "GAP" && (c.x === i || c.y === i) && placed[c.x === i ? c.y : c.x]) {
          const o = pos[c.x === i ? c.y : c.x]!;
          opts = [o - c.m - 1, o + c.m + 1];
        }
        if (opts && (!best || opts.length < best.length)) best = opts;
      }
      return best ?? Array.from({ length: total }, (_, k) => k + 1);
    };
    const rec = (count: number) => {
      if (out.length >= limit) return;
      if (count === n) {
        if (clues.every((c) => clueHolds(c, pos, total))) out.push({ pos: [...pos], total });
        return;
      }
      let pick = -1;
      let pickOpts: number[] = [];
      for (let i = 0; i < n; i += 1) {
        if (placed[i]) continue;
        const o = candidates(i);
        if (pick < 0 || o.length < pickOpts.length) {
          pick = i;
          pickOpts = o;
        }
      }
      for (const p of pickOpts) {
        if (p < 1 || p > total || pos.some((q, j) => placed[j] && q === p)) continue;
        pos[pick] = p;
        placed[pick] = true;
        const ok = clues.every((c) => !clueAbout(c).includes(pick) || clueAbout(c).some((x) => !placed[x]) || clueHolds(c, pos, total));
        if (ok) rec(count + 1);
        placed[pick] = false;
        pos[pick] = 0;
      }
    };
    rec(0);
  }
  return out;
}

function clueAbout(c: UClue): number[] {
  return c.t === "REL" || c.t === "GAP" || c.t === "SIDE" ? [c.x, c.y] : [c.x];
}

// --------------------------------------------------------------------------------------------- text

export function uClueSentence(p: { names: UPuzzle["names"] }, c: UClue, lang: Lang): string {
  const n = (i: number) => p.names[i]![lang];
  switch (c.t) {
    case "FROM_LEFT":
    case "FROM_RIGHT": {
      const d: UDir = c.t === "FROM_LEFT" ? "L" : "R";
      if (c.k === 1)
        return L(lang, `${n(c.x)} sits at the extreme ${side(d, "en")} end of the row.`, `${n(c.x)} पंक्ति के ${d === "L" ? "बाएँ" : "दाएँ"} छोर पर बैठे हैं।`, `${n(c.x)} ਕਤਾਰ ਦੇ ${d === "L" ? "ਖੱਬੇ" : "ਸੱਜੇ"} ਸਿਰੇ 'ਤੇ ਬੈਠੇ ਹਨ।`);
      return L(
        lang,
        `${n(c.x)} sits ${ordNum(c.k, "en")} from the ${side(d, "en")} end of the row.`,
        `${n(c.x)} पंक्ति के ${d === "L" ? "बाएँ" : "दाएँ"} छोर से ${ordNum(c.k, "hi")} स्थान पर बैठे हैं।`,
        `${n(c.x)} ਕਤਾਰ ਦੇ ${d === "L" ? "ਖੱਬੇ" : "ਸੱਜੇ"} ਸਿਰੇ ਤੋਂ ${ordNum(c.k, "pa")} ਸਥਾਨ 'ਤੇ ਬੈਠੇ ਹਨ।`,
      );
    }
    case "REL":
      if (c.k === 1) return L(lang, `${n(c.x)} sits immediately to the ${side(c.dir, "en")} of ${n(c.y)}.`, `${n(c.x)}, ${n(c.y)} के ठीक ${side(c.dir, "hi")} ओर बैठे हैं।`, `${n(c.x)}, ${n(c.y)} ਦੇ ਬਿਲਕੁਲ ${side(c.dir, "pa")} ਪਾਸੇ ਬੈਠੇ ਹਨ।`);
      return L(
        lang,
        `${n(c.x)} sits ${ordNum(c.k, "en")} to the ${side(c.dir, "en")} of ${n(c.y)}.`,
        `${n(c.x)}, ${n(c.y)} के ${side(c.dir, "hi")} ओर ${ordNum(c.k, "hi")} स्थान पर बैठे हैं।`,
        `${n(c.x)}, ${n(c.y)} ਦੇ ${side(c.dir, "pa")} ਪਾਸੇ ${ordNum(c.k, "pa")} ਸਥਾਨ 'ਤੇ ਬੈਠੇ ਹਨ।`,
      );
    case "GAP":
      if (c.m === 0) return L(lang, `${n(c.x)} sits next to ${n(c.y)}.`, `${n(c.x)}, ${n(c.y)} के ठीक बगल में बैठे हैं।`, `${n(c.x)}, ${n(c.y)} ਦੇ ਬਿਲਕੁਲ ਨਾਲ ਬੈਠੇ ਹਨ।`);
      return L(
        lang,
        `Only ${personsWord(c.m, "en")} ${sitVerb(c.m, "en")} between ${n(c.x)} and ${n(c.y)}.`,
        `${n(c.x)} और ${n(c.y)} के बीच केवल ${personsWord(c.m, "hi")} ${sitVerb(c.m, "hi")}।`,
        `${n(c.x)} ਅਤੇ ${n(c.y)} ਦੇ ਵਿਚਕਾਰ ਸਿਰਫ਼ ${personsWord(c.m, "pa")} ${sitVerb(c.m, "pa")}।`,
      );
    case "SIDE":
      return L(lang, `${n(c.x)} sits somewhere to the ${side(c.dir, "en")} of ${n(c.y)}.`, `${n(c.x)}, ${n(c.y)} के ${side(c.dir, "hi")} ओर कहीं बैठे हैं।`, `${n(c.x)}, ${n(c.y)} ਦੇ ${side(c.dir, "pa")} ਪਾਸੇ ਕਿਤੇ ਬੈਠੇ ਹਨ।`);
    case "MIDDLE":
      return L(lang, `${n(c.x)} sits exactly in the middle of the row.`, `${n(c.x)} पंक्ति के ठीक बीच में बैठे हैं।`, `${n(c.x)} ਕਤਾਰ ਦੇ ਬਿਲਕੁਲ ਵਿਚਕਾਰ ਬੈਠੇ ਹਨ।`);
    case "COUNT_SIDE":
      return L(
        lang,
        `Only ${personsWord(c.m, "en")} ${sitVerb(c.m, "en")} to the ${side(c.dir, "en")} of ${n(c.x)}.`,
        `${n(c.x)} के ${side(c.dir, "hi")} ओर केवल ${personsWord(c.m, "hi")} ${sitVerb(c.m, "hi")}।`,
        `${n(c.x)} ਦੇ ${side(c.dir, "pa")} ਪਾਸੇ ਸਿਰਫ਼ ${personsWord(c.m, "pa")} ${sitVerb(c.m, "pa")}।`,
      );
  }
}

export function uSetup(p: UPuzzle, lang: Lang): string {
  return L(
    lang,
    "A group of people sit in a row facing north. The clues name only some of them.",
    "कुछ व्यक्ति एक पंक्ति में उत्तर की ओर मुख करके बैठे हैं। उनमें से केवल कुछ के नाम दिए गए हैं।",
    "ਕੁਝ ਵਿਅਕਤੀ ਇੱਕ ਕਤਾਰ ਵਿੱਚ ਉੱਤਰ ਵੱਲ ਮੂੰਹ ਕਰਕੇ ਬੈਠੇ ਹਨ। ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਕੁਝ ਦੇ ਨਾਂ ਦਿੱਤੇ ਗਏ ਹਨ।",
  );
}

/** "(Left) 1 2 3:Aman 4 ... (Right)" with dots for unnamed persons. */
function rowView(p: { names: UPuzzle["names"] }, c: UCase, lang: Lang): string {
  const known = c.pos.map((q, i) => [q, i] as const).filter(([q]) => q > 0).sort((a, b) => a[0] - b[0]);
  if (known.length === 0) return "";
  const parts: string[] = [];
  for (const [q, i] of known) parts.push(`${q}: ${p.names[i]![lang]}`);
  const end = c.total ? L(lang, `the row has ${c.total} persons`, `पंक्ति में ${c.total} व्यक्ति`, `ਕਤਾਰ ਵਿੱਚ ${c.total} ਵਿਅਕਤੀ`) : L(lang, "length of the row not known yet", "पंक्ति की लंबाई अभी ज्ञात नहीं", "ਕਤਾਰ ਦੀ ਲੰਬਾਈ ਅਜੇ ਪਤਾ ਨਹੀਂ");
  return `${L(lang, "Positions from the left end", "बाएँ छोर से स्थान", "ਖੱਬੇ ਸਿਰੇ ਤੋਂ ਸਥਾਨ")} → ${parts.join(", ")} (${end})`;
}

// ----------------------------------------------------------------------------------- step planning

/** What applying clue c to case k gives: new cases, or null when c tells nothing new yet. */
function applyClue(c: UClue, k: UCase, maxTotal: number, blockedSeat?: (person: number, rank: number) => void, blockedLength?: (total: number) => void): UCase[] | null {
  const P = k.pos;
  const T = k.total;
  const set = (i: number, v: number): UCase | null => {
    if (v < 1 || (T && v > T) || P.some((q, j) => j !== i && q === v)) {
      blockedSeat?.(i, v);
      return null;
    }
    const pos = [...P];
    pos[i] = v;
    return { pos, total: T };
  };
  const setT = (t: number): UCase | null => {
    if (t < P.filter((q) => q > 0).length || P.some((q) => q > t) || t > maxTotal) {
      blockedLength?.(t);
      return null;
    }
    return { pos: [...P], total: t };
  };
  const keep = (xs: (UCase | null)[]) => xs.filter((x): x is UCase => x !== null);
  switch (c.t) {
    case "FROM_LEFT":
      if (P[c.x]) return null;
      return keep([set(c.x, c.k)]);
    case "FROM_RIGHT":
      if (P[c.x] && !T) return keep([setT(P[c.x]! + c.k - 1)]);
      if (!P[c.x] && T) return keep([set(c.x, T - c.k + 1)]);
      return null;
    case "COUNT_SIDE":
      if (c.dir === "L") return P[c.x] ? null : keep([set(c.x, c.m + 1)]);
      if (P[c.x] && !T) return keep([setT(P[c.x]! + c.m)]);
      if (!P[c.x] && T) return keep([set(c.x, T - c.m)]);
      return null;
    case "MIDDLE":
      if (P[c.x] && !T) return keep([setT(2 * P[c.x]! - 1)]);
      if (!P[c.x] && T) return T % 2 === 1 ? keep([set(c.x, (T + 1) / 2)]) : [];
      return null;
    case "REL": {
      const d = c.dir === "R" ? c.k : -c.k;
      if (P[c.y] && !P[c.x]) return keep([set(c.x, P[c.y]! + d)]);
      if (P[c.x] && !P[c.y]) return keep([set(c.y, P[c.x]! - d)]);
      return null;
    }
    case "GAP": {
      const d = c.m + 1;
      if (P[c.x] && !P[c.y]) return keep([set(c.y, P[c.x]! - d), set(c.y, P[c.x]! + d)]);
      if (P[c.y] && !P[c.x]) return keep([set(c.x, P[c.y]! - d), set(c.x, P[c.y]! + d)]);
      return null;
    }
    case "SIDE":
      return null;
  }
}

function caseOk(c: UClue, k: UCase): boolean {
  const items = clueAbout(c);
  if (items.some((i) => !k.pos[i])) return true;
  if ((c.t === "FROM_RIGHT" || c.t === "MIDDLE" || (c.t === "COUNT_SIDE" && c.dir === "R")) && !k.total) return true;
  return clueHolds(c, k.pos, k.total);
}

interface UStep {
  clue: UClue;
  before: UCase[];
  after: UCase[];
  /** places the clue allowed that an earlier clue rules out */
  dropped: number;
}

/** Greedy student order: each step fixes something in every open case, with at most two cases open. */
function planU(n: number, clues: readonly UClue[], maxTotal: number): UStep[] | null {
  let cases: UCase[] = [{ pos: Array<number>(n).fill(0), total: 0 }];
  const used = new Set<number>();
  const steps: UStep[] = [];
  for (let guard = 0; guard < clues.length + 2; guard += 1) {
    if (cases.length === 1 && cases[0]!.total && cases[0]!.pos.every((q) => q > 0) && used.size === clues.length) break;
    let best: { i: number; after: UCase[]; dropped: number } | null = null;
    for (let i = 0; i < clues.length; i += 1) {
      if (used.has(i)) continue;
      const c = clues[i]!;
      const stated = [...used].map((u) => clues[u]!).concat(c);
      // a clue that only checks (all its persons placed) prunes cases
      const after: UCase[] = [];
      let progressed = false;
      let dropped = 0;
      for (const k of cases) {
        const r = applyClue(c, k, maxTotal);
        if (r === null) {
          if (caseOk(c, k)) after.push(k);
          else progressed = true;
          continue;
        }
        progressed = true;
        for (const x of r) {
          if (stated.every((cc) => caseOk(cc, x))) after.push(x);
          else dropped += 1;
        }
      }
      if (!progressed || after.length === 0 || after.length > 2) continue;
      if (!best || after.length < best.after.length) best = { i, after, dropped };
      if (best.after.length === 1) break;
    }
    if (!best) break;
    steps.push({ clue: clues[best.i]!, before: cases, after: best.after, dropped: best.dropped });
    used.add(best.i);
    cases = best.after;
  }
  const done = cases.length === 1 && cases[0]!.total > 0 && cases[0]!.pos.every((q) => q > 0);
  return done ? steps : null;
}

// Replay a proposed rank against the earlier clues, preserving the old case numbers.
function rankReasons(p: Pick<UPuzzle, "names">, steps: readonly UStep[], index: number, l: Lang): string[] {
  const s = steps[index]!;
  const previous = steps.slice(0,index).map(t => t.clue);
  const bound = uncertainBound(p.names.length, steps.map(t => t.clue));
  const reasons: string[] = [];
  const nm = (id: number) => p.names[id]![l];
  for (const [i, k] of s.before.entries()) {
    const prefix = s.before.length > 1 ? L(l, "Case", "स्थिति", "ਸਥਿਤੀ") + " " + (i + 1) + " → " : "";
    const offer = (person: number, rank: number) => {
      const other = k.pos.findIndex((v,j) => v === rank && j !== person && v > 0);
      const who = nm(person);
      if (other >= 0) reasons.push(prefix + L(l,
        `${who} cannot take position ${rank} because ${nm(other)} already sits there.`,
        `${who} स्थान ${rank} पर नहीं बैठ सकते क्योंकि वहाँ ${nm(other)} पहले से बैठे हैं।`,
        `${who} ਸਥਾਨ ${rank} ਉੱਤੇ ਨਹੀਂ ਬੈਠ ਸਕਦੇ ਕਿਉਂਕਿ ਉੱਥੇ ${nm(other)} ਪਹਿਲਾਂ ਹੀ ਬੈਠੇ ਹਨ।`));
      else if (rank < 1 || (k.total && rank > k.total)) reasons.push(prefix + L(l,
        `Position ${rank} for ${who} falls outside the row.`, `${who} का स्थान ${rank} पंक्ति के बाहर है।`, `${who} ਦਾ ਸਥਾਨ ${rank} ਕਤਾਰ ਤੋਂ ਬਾਹਰ ਹੈ।`));
    };
    const length = (total: number) => {
      const far = Math.max(...k.pos);
      const required = Math.max(far, p.names.length);
      reasons.push(prefix + L(l, `This would give only ${total} seats. We need at least ${required}.`,
        `इससे केवल ${total} सीटें मिलती हैं। कम से कम ${required} सीटें चाहिए।`,
        `ਇਸ ਨਾਲ ਸਿਰਫ਼ ${total} ਸੀਟਾਂ ਮਿਲਦੀਆਂ ਹਨ। ਘੱਟੋ-ਘੱਟ ${required} ਸੀਟਾਂ ਚਾਹੀਦੀਆਂ ਹਨ।`));
    };
    const candidates = applyClue(s.clue, k, bound, offer, length);
    if (s.clue.t === "MIDDLE" && !k.pos[s.clue.x] && k.total && k.total % 2 === 0) {
      reasons.push(prefix + L(l, `${k.total} seats have no single middle seat.`, `${k.total} सीटों में ठीक बीच की कोई एक सीट नहीं है।`, `${k.total} ਸੀਟਾਂ ਵਿੱਚ ਐਨ ਵਿਚਕਾਰ ਕੋਈ ਇੱਕ ਸੀਟ ਨਹੀਂ ਹੈ।`));
    }
    for (const trial of candidates ?? [k]) {
      const broken = [...previous, s.clue].find(c => !caseOk(c, trial));
      if (!broken) continue;
      if (broken.t === "SIDE") {
        const x = nm(broken.x), y = nm(broken.y);
        const a = trial.pos[broken.x]!, b = trial.pos[broken.y]!;
        const actual = side(a < b ? "L" : "R", l);
        reasons.push(prefix + L(l,
          `${x} is at ${a}, to the ${actual} of ${y} at ${b}. The clue requires the opposite side.`,
          `${x} स्थान ${a} पर हैं, यानी स्थान ${b} पर बैठे ${y} के ${actual} ओर। संकेत के अनुसार उन्हें दूसरी ओर होना चाहिए।`,
          `${x} ਸਥਾਨ ${a} ਉੱਤੇ ਹਨ, ਯਾਨੀ ਸਥਾਨ ${b} ਉੱਤੇ ਬੈਠੇ ${y} ਦੇ ${actual} ਪਾਸੇ। ਸੰਕੇਤ ਮੁਤਾਬਕ ਉਹ ਦੂਜੇ ਪਾਸੇ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ।`));
        continue;
      }
      const facts = clueAbout(broken).map(j => nm(j) + " (" + trial.pos[j] + ")").join(", ");
      const ref = previous.indexOf(broken);
      const which = ref < 0 ? index + 1 : ref + 1;
      reasons.push(prefix + L(l, `Counting from the left gives ${facts}. This contradicts Step ${which}.`,
        `बाएँ से गिनने पर ${facts} मिलते हैं। यह चरण ${which} से मेल नहीं खाता।`,
        `ਖੱਬੇ ਤੋਂ ਗਿਣਨ ਉੱਤੇ ${facts} ਮਿਲਦੇ ਹਨ। ਇਹ ਕਦਮ ${which} ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ।`));
    }
  }
  return [...new Set(reasons)];
}

function stepLines(p: { names: UPuzzle["names"] }, steps: readonly UStep[], lang: Lang): string[] {
  const out: string[] = [];
  for (const [index, s] of steps.entries()) {
    let line = uClueSentence(p, s.clue, lang);
    if (s.after.length === 2 && s.before.length === 1)
      line += ` ${L(lang, "This can happen in two ways, so we keep two cases.", "ऐसा दो तरह से हो सकता है, इसलिए दो स्थितियाँ बनती हैं।", "ਇਹ ਦੋ ਤਰ੍ਹਾਂ ਹੋ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਦੋ ਸਥਿਤੀਆਂ ਬਣਦੀਆਂ ਹਨ।")}`;
    if (s.clue.t === "GAP") {
      const m = s.clue.m;
      line += " " + L(lang, `The positions differ by ${m} + 1 = ${m + 1}.`, `दोनों स्थानों का अंतर ${m} + 1 = ${m + 1} है।`, `ਦੋਵਾਂ ਸਥਾਨਾਂ ਦਾ ਫ਼ਰਕ ${m} + 1 = ${m + 1} ਹੈ।`);
    }
    out.push(`\n${L(lang, "Step", "चरण", "ਕਦਮ")} ${index + 1}. ${line}`);
    out.push(...rankReasons(p, steps, index, lang));
    if (s.before.length === 2 && s.after.length === 1) {
      const kept = s.before.findIndex(k => (!k.total || k.total === s.after[0]!.total) &&
        k.pos.every((v, j) => !v || v === s.after[0]!.pos[j])) + 1;
      if (kept) out.push(L(lang, `Keep Case ${kept}.`, `स्थिति ${kept} को रखिए।`, `ਸਥਿਤੀ ${kept} ਰੱਖੋ।`));
    }
    s.after.forEach((k, i) => {
      const head = s.after.length > 1 ? `${L(lang, "Case", "स्थिति", "ਸਥਿਤੀ")} ${i + 1}: ` : "";
      const c = s.clue;
      const prior = s.before.find(a => (!a.total || a.total === k.total) && a.pos.every((v, j) => !v || v === k.pos[j]));
      if (prior && (c.t === "GAP" || c.t === "REL") && !!prior.pos[c.x] !== !!prior.pos[c.y]) {
        const [from, to] = prior.pos[c.x] ? [c.x, c.y] : [c.y, c.x];
        const start = k.pos[from]!, finish = k.pos[to]!;
        const offset = c.t === "GAP" ? c.m + 1 : c.k;
        out.push(`${head}${p.names[to]![lang]} → ${start} ${finish > start ? "+" : "−"} ${offset} = ${finish}`);
      } else out.push(`${head}${rowView(p, k, lang)}`);
    });
  }
  return out;
}

// ------------------------------------------------------------------------------------- generation

/** No row that fits the clues is longer than this. */
export function uncertainBound(n: number, clues: readonly UClue[]): number {
  let sum = n;
  for (const c of clues) {
    if (c.t === "FROM_LEFT" || c.t === "FROM_RIGHT" || c.t === "REL") sum += c.k;
    else if (c.t === "GAP" || c.t === "COUNT_SIDE") sum += c.m + 1;
  }
  return 2 * sum + 1;
}

const RANGES: Record<Difficulty, { named: number; min: number; max: number }> = {
  Easy: { named: 4, min: 8, max: 12 },
  Medium: { named: 5, min: 11, max: 16 },
  Hard: { named: 6, min: 14, max: 20 },
};

export function generateUncertain(focus: UFocus, difficulty: Difficulty, seed: string): UPuzzle {
  const R = RANGES[difficulty];
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const rng = new Rng(`${seed}|u|${attempt}`);
    const n = R.named;
    let total = R.min + Math.floor(rng.next() * (R.max - R.min + 1));
    if (focus === "MIDDLE" && total % 2 === 0) total += total + 1 <= R.max ? 1 : -1;
    const seats = rng.shuffle(Array.from({ length: total }, (_, i) => i + 1));
    const pos = seats.slice(0, n);
    const mid = (total + 1) / 2;
    if (focus === "MIDDLE" && !pos.includes(mid)) pos[0] = mid;
    const names = rng.shuffle(NAMES).slice(0, n).map((x) => ({ en: x.en, hi: x.hi, pa: x.pa }));
    const order = rng.shuffle(Array.from({ length: n }, (_, i) => i));
    const clues: UClue[] = [];
    // anchors: one at the left, and the right end or the middle
    const first = order[0]!;
    clues.push(rng.chance(0.3) && pos[first]! > 1 ? { t: "COUNT_SIDE", x: first, dir: "L", m: pos[first]! - 1 } : { t: "FROM_LEFT", x: first, k: pos[first]! });
    if (focus === "MIDDLE") clues.push({ t: "MIDDLE", x: pos.indexOf(mid) });
    else {
      const last = order[n - 1]!;
      clues.push(rng.chance(0.4) && pos[last]! < total ? { t: "COUNT_SIDE", x: last, dir: "R", m: total - pos[last]! } : { t: "FROM_RIGHT", x: last, k: total - pos[last]! + 1 });
    }
    // link the rest to someone already linked
    for (let j = 1; j < n; j += 1) {
      const x = order[j]!;
      const y = order[Math.floor(rng.next() * j)]!;
      const gap = Math.abs(pos[x]! - pos[y]!);
      const useGap = difficulty !== "Easy" && rng.chance(difficulty === "Hard" ? 0.7 : 0.5);
      if (useGap) clues.push({ t: "GAP", x, y, m: gap - 1 });
      else clues.push({ t: "REL", x, y, k: gap, dir: pos[x]! > pos[y]! ? "R" : "L" });
    }
    // settle any two-way gap with a "somewhere to the left / right" clue when needed
    // every named seat is within the sum of the printed numbers of the left anchor, so a middle
    // or right-end clue cannot fit a row longer than twice that: search all of it
    const maxTotal = uncertainBound(n, clues);
    let sols = solveUncertain(n, clues, maxTotal, 3);
    for (let fix = 0; fix < 3 && sols.length > 1; fix += 1) {
      const diffPerson = sols[0]!.pos.findIndex((q, i) => sols.some((s) => s.pos[i] !== q));
      if (diffPerson < 0) break;
      const other = order.find((o) => o !== diffPerson && pos[o] !== undefined)!;
      clues.push({ t: "SIDE", x: diffPerson, y: other, dir: pos[diffPerson]! > pos[other]! ? "R" : "L" });
      sols = solveUncertain(n, clues, uncertainBound(n, clues), 3);
    }
    if (sols.length !== 1 || sols[0]!.total !== total) continue;
    const steps = planU(n, clues, uncertainBound(n, clues));
    if (!steps) continue;
    const opened = steps.some((s) => s.after.length === 2);
    if (difficulty === "Hard" && !opened && attempt < 150) continue;
    if (difficulty === "Easy" && opened) continue;
    const printed = rng.shuffle(clues);
    const puz = { names };
    const anchor = clues.find(c => c.t === "MIDDLE" || c.t === "FROM_RIGHT" || (c.t === "COUNT_SIDE" && c.dir === "R"))!;
    const left = pos[anchor.x]!;
    const right = total - left + 1;
    const equation = `${left} + ${right} − 1 = ${total}`;
    const lines = each((lang) =>
      [
        L(lang, "Number the seats from the left, starting at 1. Leave space for people whose names are missing.", "बाएँ सिरे से सीटें गिनिए। पहली सीट को 1 लिखिए और जिनके नाम नहीं दिए हैं उनके लिए जगह छोड़िए।", "ਖੱਬੇ ਸਿਰੇ ਤੋਂ ਸੀਟਾਂ ਗਿਣੋ। ਪਹਿਲੀ ਸੀਟ ਨੂੰ 1 ਲਿਖੋ ਤੇ ਜਿਨ੍ਹਾਂ ਦੇ ਨਾਂ ਨਹੀਂ ਦਿੱਤੇ ਉਨ੍ਹਾਂ ਲਈ ਥਾਂ ਛੱਡੋ।"),
        ...stepLines(puz, steps, lang),
        ...(["GAP", "REL"].includes(steps[steps.length - 1]!.clue.t) ? [rowView(puz, { pos, total }, lang)] : []),
        anchor.t === "MIDDLE" ? L(lang, "The middle seat has the same rank from both ends.", "बीच की सीट का स्थान दोनों सिरों से समान होता है।", "ਵਿਚਕਾਰਲੀ ਸੀਟ ਦਾ ਸਥਾਨ ਦੋਵਾਂ ਸਿਰਿਆਂ ਤੋਂ ਇੱਕੋ ਹੁੰਦਾ ਹੈ।") :
          anchor.t === "COUNT_SIDE" ? L(lang, `Include the person too. The rank from the right is ${anchor.m} + 1 = ${right}.`, `व्यक्ति को भी गिनिए। दाएँ से स्थान ${anchor.m} + 1 = ${right} है।`, `ਵਿਅਕਤੀ ਨੂੰ ਵੀ ਗਿਣੋ। ਸੱਜੇ ਤੋਂ ਸਥਾਨ ${anchor.m} + 1 = ${right} ਹੈ।`) : "",
        L(lang, `${names[anchor.x]!.en} is at position ${left} from the left and ${right} from the right. Adding the ranks counts the same person twice, so subtract 1. Total = ${equation}.`,
          `${names[anchor.x]!.hi} का स्थान बाएँ से ${left} और दाएँ से ${right} है। जोड़ने पर एक ही व्यक्ति दो बार गिना जाता है, इसलिए 1 घटाइए। कुल = ${equation}।`,
          `${names[anchor.x]!.pa} ਦਾ ਸਥਾਨ ਖੱਬੇ ਤੋਂ ${left} ਤੇ ਸੱਜੇ ਤੋਂ ${right} ਹੈ। ਜੋੜਨ ਵੇਲੇ ਇੱਕੋ ਵਿਅਕਤੀ ਦੋ ਵਾਰ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ 1 ਘਟਾਓ। ਕੁੱਲ = ${equation}।`),
      ].join("\n"),
    );
    return { focus, names, pos, total, clues: printed, steps: [lines] };
  }
  throw new Error(`seating-v2 uncertain: no puzzle for ${focus} ${difficulty} ${seed}`);
}

// --------------------------------------------------------------------------------------- questions

export interface UQuery {
  readonly kind: "U_TOTAL" | "U_BETWEEN" | "U_FROM_END" | "U_COUNT_SIDE";
  readonly stem: L3;
  readonly options: readonly L3[];
  readonly correctIndex: number;
  readonly answer: L3;
}

function numberOptions(rng: Rng, n: number, m: number, min: number, word: (v: number, lang: Lang) => string): { options: L3[]; correctIndex: number } {
  const lo = Math.max(min, n - rng.int(m));
  const values = Array.from({ length: m }, (_, i) => lo + i);
  if (!values.includes(n)) values[values.length - 1] = n;
  values.sort((a, b) => a - b);
  return { options: values.map((v) => each((lang) => word(v, lang))), correctIndex: values.indexOf(n) };
}

export function uncertainQueries(p: UPuzzle, seed: string, count: number, m: number): UQuery[] {
  const rng = new Rng(`uq|${seed}|${p.total}|${p.pos.join(",")}`);
  rng.next();
  const n = (i: number, lang: Lang) => p.names[i]![lang];
  const out: UQuery[] = [];
  const total = p.total;
  out.push({
    kind: "U_TOTAL",
    stem: each((lang) => L(lang, "How many people are seated in the entire row?", "पंक्ति में कुल कितने व्यक्ति बैठे हैं?", "ਕਤਾਰ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਵਿਅਕਤੀ ਬੈਠੇ ਹਨ?")),
    ...numberOptions(rng, total, m, p.names.length, (v) => String(v)),
    answer: each((lang) => L(lang, `The row has ${total} persons.`, `पंक्ति में ${total} व्यक्ति हैं।`, `ਕਤਾਰ ਵਿੱਚ ${total} ਵਿਅਕਤੀ ਹਨ।`)),
  });
  const given = (x: number, y: number) => p.clues.some((c) => (c.t === "REL" || c.t === "GAP") && ((c.x === x && c.y === y) || (c.x === y && c.y === x)));
  const pairs = rng.shuffle(p.names.flatMap((_, x) => p.names.map((__, y) => [x, y] as const).filter(([a, b]) => a < b && !given(a, b) && Math.abs(p.pos[a]! - p.pos[b]!) > 2)));
  function addBetween([x, y]: readonly [number, number]) {
    const between = Math.abs(p.pos[x]! - p.pos[y]!) - 1;
    const gap = `${Math.max(p.pos[x]!, p.pos[y]!)} − ${Math.min(p.pos[x]!, p.pos[y]!)} − 1 = ${between}`;
    out.push({
      kind: "U_BETWEEN",
      stem: each((lang) => L(lang, `How many persons sit between ${n(x, "en")} and ${n(y, "en")}?`, `${n(x, "hi")} और ${n(y, "hi")} के बीच कितने व्यक्ति बैठे हैं?`, `${n(x, "pa")} ਅਤੇ ${n(y, "pa")} ਦੇ ਵਿਚਕਾਰ ਕਿੰਨੇ ਵਿਅਕਤੀ ਬੈਠੇ ਹਨ?`)),
      ...numberOptions(rng, between, m, 0, (v) => String(v)),
      answer: each((lang) =>
        L(
          lang,
          `From the left, ${n(x, "en")} is at position ${p.pos[x]} and ${n(y, "en")} at position ${p.pos[y]}. Subtract the smaller rank from the larger, then subtract 1 to exclude both endpoints. People between them = ${gap}.`,
          `बाएँ से ${n(x, "hi")} का स्थान ${p.pos[x]} और ${n(y, "hi")} का स्थान ${p.pos[y]} है। बड़े अंक से छोटा अंक घटाइए। दोनों सिरों को गिनती से बाहर रखने के लिए 1 और घटाइए। बीच में बैठे व्यक्ति = ${gap}।`,
          `ਖੱਬੇ ਤੋਂ ${n(x, "pa")} ਦਾ ਸਥਾਨ ${p.pos[x]} ਤੇ ${n(y, "pa")} ਦਾ ਸਥਾਨ ${p.pos[y]} ਹੈ। ਵੱਡੇ ਅੰਕ ਵਿੱਚੋਂ ਛੋਟਾ ਅੰਕ ਘਟਾਓ। ਦੋਵਾਂ ਸਿਰਿਆਂ ਨੂੰ ਗਿਣਤੀ ਤੋਂ ਬਾਹਰ ਰੱਖਣ ਲਈ 1 ਹੋਰ ਘਟਾਓ। ਵਿਚਕਾਰ ਬੈਠੇ ਵਿਅਕਤੀ = ${gap}।`,
        ),
      ),
    });
  }
  if (pairs.length) addBetween(pairs[0]!);
  // position from the end that no clue names
  const fromRightGiven = (x: number) => p.clues.some((c) => (c.t === "FROM_RIGHT" || (c.t === "COUNT_SIDE" && c.dir === "R")) && c.x === x);
  const cands = rng.shuffle(p.names.map((_, i) => i).filter((i) => !fromRightGiven(i) && total - p.pos[i]! + 1 > 1));
  if (cands.length) {
    const x = cands[0]!;
    const k = total - p.pos[x]! + 1;
    out.push({
      kind: "U_FROM_END",
      stem: each((lang) => L(lang, `What is the position of ${n(x, "en")} from the right end of the row?`, `पंक्ति के दाएँ छोर से ${n(x, "hi")} का स्थान कौन-सा है?`, `ਕਤਾਰ ਦੇ ਸੱਜੇ ਸਿਰੇ ਤੋਂ ${n(x, "pa")} ਦਾ ਸਥਾਨ ਕਿਹੜਾ ਹੈ?`)),
      ...numberOptions(rng, k, m, 1, (v, lang) => ordNom(v, lang)),
      answer: each((lang) =>
        L(
          lang,
          `${n(x, "en")} is ${ordNum(p.pos[x]!, "en")} from the left end of a row of ${total}, so ${n(x, "en")} is ${ordNum(k, "en")} from the right end (${total} − ${p.pos[x]} + 1 = ${k}).`,
          `${total} व्यक्तियों की पंक्ति में ${n(x, "hi")} बाएँ छोर से ${ordNum(p.pos[x]!, "hi")} स्थान पर हैं, इसलिए दाएँ छोर से ${ordNum(k, "hi")} स्थान पर हैं (${total} − ${p.pos[x]} + 1 = ${k})।`,
          `${total} ਵਿਅਕਤੀਆਂ ਦੀ ਕਤਾਰ ਵਿੱਚ ${n(x, "pa")} ਖੱਬੇ ਸਿਰੇ ਤੋਂ ${ordNum(p.pos[x]!, "pa")} ਸਥਾਨ 'ਤੇ ਹਨ, ਇਸ ਲਈ ਸੱਜੇ ਸਿਰੇ ਤੋਂ ${ordNum(k, "pa")} ਸਥਾਨ 'ਤੇ ਹਨ (${total} − ${p.pos[x]} + 1 = ${k})।`,
        ),
      ),
    });
  }
  const countGiven = (x: number) => p.clues.some((c) => c.t === "COUNT_SIDE" && c.x === x);
  const c2 = rng.shuffle(p.names.map((_, i) => i).filter((i) => !countGiven(i) && i !== cands[0] && p.pos[i]! < total));
  if (c2.length) {
    const x = c2[0]!;
    const right = total - p.pos[x]!;
    out.push({
      kind: "U_COUNT_SIDE",
      stem: each((lang) => L(lang, `How many persons sit to the right of ${n(x, "en")}?`, `${n(x, "hi")} के दाईं ओर कितने व्यक्ति बैठे हैं?`, `${n(x, "pa")} ਦੇ ਸੱਜੇ ਪਾਸੇ ਕਿੰਨੇ ਵਿਅਕਤੀ ਬੈਠੇ ਹਨ?`)),
      ...numberOptions(rng, right, m, 0, (v) => String(v)),
      answer: each((lang) =>
        L(
          lang,
          `${n(x, "en")} is ${ordNum(p.pos[x]!, "en")} from the left end of a row of ${total}, so ${right} persons sit to the right (${total} − ${p.pos[x]} = ${right}).`,
          `${total} व्यक्तियों की पंक्ति में ${n(x, "hi")} बाएँ छोर से ${ordNum(p.pos[x]!, "hi")} स्थान पर हैं, इसलिए उनके दाईं ओर ${right} व्यक्ति बैठे हैं (${total} − ${p.pos[x]} = ${right})।`,
          `${total} ਵਿਅਕਤੀਆਂ ਦੀ ਕਤਾਰ ਵਿੱਚ ${n(x, "pa")} ਖੱਬੇ ਸਿਰੇ ਤੋਂ ${ordNum(p.pos[x]!, "pa")} ਸਥਾਨ 'ਤੇ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦੇ ਸੱਜੇ ਪਾਸੇ ${right} ਵਿਅਕਤੀ ਬੈਠੇ ਹਨ (${total} − ${p.pos[x]} = ${right})।`,
        ),
      ),
    });
  }
  // Fill a fifth slot with a different pair whose gap is not given in the clues.
  for (let i = 1; i < pairs.length && out.length < count; i++) addBetween(pairs[i]!);
  return out.slice(0, count);
}
