// DIR-CP-006 (direction codes) and DIR-CP-007 (sun and shadow) — QL-023..035.
//
// Coded statements in the generator carry no distances, so a chain such as "A % B & C # D" could
// leave the answer open (A's East–West position depends on two unknown gaps). Exams avoid this by
// giving every coded relation the same distance ("P @ Q means P is 5 metres west of Q"), which is
// exactly what the generator's unit-step coordinates assume. The learner stems below say so.
import {
  P0, add, angleOf, dir8, dirFromAngle, dirName, g, joinList, metres, name, offset, offsetFrom, opposite, same, scale, sub, t, unit,
  type Lang, type Pt, type R,
} from "./core";
import { answerLine } from "./answer-line";
import type { LearnerBuilder, LearnerInput, LearnerOutput } from "./types";

const stop = (lang: Lang): string => t(lang, ".", "।", "।");
const tick = " ✓";

// ---------- CP-006: direction codes ----------

/** Same gap for every coded relation, chosen from the seed (2–6 metres). */
function codeGap(english: R): number {
  return 2 + (Math.abs(Number(english.seed ?? 0)) % 5);
}

function meaning(lang: Lang, direction: string, gap: number): string {
  return t(lang,
    `is ${metres(lang, gap)} ${dirName(lang, direction).toLowerCase()} of`,
    `${metres(lang, gap)} ${dirName(lang, direction)} में है`,
    `${metres(lang, gap)} ${dirName(lang, direction)} ਵੱਲ ਹੈ`);
}

/** ‘P @ Q’ means ‘P is 5 metres west of Q’, ... */
function legend(lang: Lang, codeMap: R, gap: number): string {
  const parts = Object.entries(codeMap).map(([sym, dir]) => {
    const d = String(dir);
    return t(lang,
      `"P ${sym} Q" means "P is ${metres(lang, gap)} ${dirName(lang, d).toLowerCase()} of Q"`,
      `‘P ${sym} Q’ का अर्थ है ‘P, Q से ${metres(lang, gap)} ${dirName(lang, d)} में है’`,
      `‘P ${sym} Q’ ਦਾ ਅਰਥ ਹੈ ‘P, Q ਤੋਂ ${metres(lang, gap)} ${dirName(lang, d)} ਵੱਲ ਹੈ’`);
  });
  return t(lang,
    `In a certain code, ${joinList(lang, parts)}.`,
    `एक कूट भाषा में ${joinList(lang, parts)}।`,
    `ਇੱਕ ਕੋਡ ਭਾਸ਼ਾ ਵਿੱਚ ${joinList(lang, parts)}।`);
}

function quote(lang: Lang, text: string): string {
  return lang === "en" ? `"${text}"` : `‘${text}’`;
}

/** Chain text "Aman # Charan @ Beena" when the relations link up, else null. */
function chainText(lang: Lang, relations: readonly R[], hidden?: number): string | null {
  for (let i = 1; i < relations.length; i += 1) {
    if (String(relations[i].subject) !== String(relations[i - 1].reference)) return null;
  }
  const parts = [name(lang, relations[0].subject)];
  relations.forEach((r, i) => parts.push(i === hidden ? "?" : String(r.symbol), name(lang, r.reference)));
  return parts.join(" ");
}

function decodeLine(lang: Lang, r: R, codeMap: R, gap: number): string {
  const s = name(lang, r.subject), ref = name(lang, r.reference), d = String(codeMap[String(r.symbol)]);
  return t(lang,
    `${s} ${r.symbol} ${ref} → ${s} is ${metres(lang, gap)} ${dirName(lang, d)} of ${ref}`,
    `${s} ${r.symbol} ${ref} → ${s}, ${ref} से ${metres(lang, gap)} ${dirName(lang, d)} में है`,
    `${s} ${r.symbol} ${ref} → ${s}, ${ref} ਤੋਂ ${metres(lang, gap)} ${dirName(lang, d)} ਵੱਲ ਹੈ`);
}

/** Positions of every person measured from `anchor`, following the decoded links. */
function placeCoded(relations: readonly R[], codeMap: R, gap: number, anchor: string): Map<string, Pt> {
  const pos = new Map<string, Pt>([[anchor, P0]]);
  const left = [...relations];
  while (left.length) {
    const i = left.findIndex((r) => pos.has(String(r.subject)) || pos.has(String(r.reference)));
    if (i < 0) throw new Error("DIR learner: coded relations are not connected");
    const r = left.splice(i, 1)[0];
    const v = scale(unit(codeMap[String(r.symbol)]), gap);
    const s = String(r.subject), ref = String(r.reference);
    if (pos.has(ref) && !pos.has(s)) pos.set(s, add(pos.get(ref)!, v));
    else if (pos.has(s) && !pos.has(ref)) pos.set(ref, sub(pos.get(s)!, v));
    else if (!same(add(pos.get(ref)!, v), pos.get(s)!)) throw new Error("DIR learner: coded relations disagree");
  }
  return pos;
}

function codedWorking(lang: Lang, relations: readonly R[], codeMap: R, gap: number): string {
  return t(lang,
    "Decode each link (every link is the same distance):",
    "हर कड़ी को खोलें (हर कड़ी में दूरी समान है):",
    "ਹਰ ਕੜੀ ਨੂੰ ਖੋਲ੍ਹੋ (ਹਰ ਕੜੀ ਵਿੱਚ ਦੂਰੀ ਬਰਾਬਰ ਹੈ):") + "\n" + relations.map((r, i) => `${i + 1}) ${decodeLine(lang, r, codeMap, gap)}${stop(lang)}`).join("\n");
}

function sumLine(lang: Lang, pos: Map<string, Pt>, subject: string, reference: string): { line: string; dir: string | null } {
  const v = sub(pos.get(subject)!, pos.get(reference)!);
  const d = dir8(v);
  const s = name(lang, subject), r = name(lang, reference);
  if (!d) return { line: t(lang, `${s} and ${r} are at the same spot.`, `${s} और ${r} एक ही स्थान पर हैं।`, `${s} ਅਤੇ ${r} ਇੱਕੋ ਥਾਂ ਉੱਤੇ ਹਨ।`), dir: null };
  return {
    line: t(lang,
      `Putting the links together, ${s} is ${offset(lang, v)} of ${r}, so ${s} is ${dirName(lang, d)} of ${r}.`,
      `कड़ियों को जोड़ने पर ${s}, ${r} से ${offset(lang, v)} में है, यानी ${s}, ${r} के ${dirName(lang, d)} में है।`,
      `ਕੜੀਆਂ ਨੂੰ ਜੋੜਨ ਉੱਤੇ ${s}, ${r} ਤੋਂ ${offset(lang, v)} ਵੱਲ ਹੈ, ਯਾਨੀ ${s}, ${r} ਤੋਂ ${dirName(lang, d)} ਵੱਲ ਹੈ।`),
    dir: d,
  };
}

const EN_DIR_KEY: Readonly<Record<string, string>> = {
  north: "NORTH", south: "SOUTH", east: "EAST", west: "WEST",
  "north-east": "NORTH_EAST", "north-west": "NORTH_WEST", "south-east": "SOUTH_EAST", "south-west": "SOUTH_WEST",
};

function parseConclusion(text: string): { subject: string; direction: string; reference: string } | null {
  const m = /^(.+?) is ([a-z-]+) of (.+?)\.?$/i.exec(text.trim());
  if (!m || !EN_DIR_KEY[m[2].toLowerCase()]) return null;
  return { subject: m[1], direction: EN_DIR_KEY[m[2].toLowerCase()], reference: m[3] };
}

const PERMS: readonly string[][] = (() => {
  const dirs = ["NORTH", "EAST", "SOUTH", "WEST"];
  const out: string[][] = [];
  const go = (rest: string[], acc: string[]): void => {
    if (!rest.length) { out.push(acc); return; }
    rest.forEach((d, i) => go([...rest.slice(0, i), ...rest.slice(i + 1)], [...acc, d]));
  };
  go(dirs, []);
  return out;
})();

function cp006(qlId: string): LearnerBuilder {
  return ({ lang, english, localized, answerLabel }: LearnerInput): LearnerOutput => {
    const s = english.structuredPrompt as R;
    const ans = english.correctAnswer as R;
    const gap = codeGap(english);
    const codeMap = (s.codeMap ?? {}) as R;
    const relations: R[] = s.relations ?? [];
    const steps: string[] = [];
    let stem = "";
    let verified = false;
    switch (qlId) {
      case "DIR-QL-023": {
        const q = s.query as R;
        const chain = chainText(lang, relations);
        const statements = chain ? quote(lang, chain) : relations.map((r) => quote(lang, `${name(lang, r.subject)} ${r.symbol} ${name(lang, r.reference)}`)).join(", ");
        stem = `${legend(lang, codeMap, gap)} ${t(lang,
          `If ${statements}, in which direction is ${name(lang, q.subject)} from ${name(lang, q.reference)}?`,
          `यदि ${statements} है, तो ${name(lang, q.subject)}, ${name(lang, q.reference)} से किस दिशा में है?`,
          `ਜੇ ${statements} ਹੈ, ਤਾਂ ${name(lang, q.subject)}, ${name(lang, q.reference)} ਤੋਂ ਕਿਹੜੀ ਦਿਸ਼ਾ ਵੱਲ ਹੈ?`)}`;
        const pos = placeCoded(relations, codeMap, gap, String(q.reference));
        steps.push(codedWorking(lang, relations, codeMap, gap));
        const res = sumLine(lang, pos, String(q.subject), String(q.reference));
        steps.push(res.line);
        verified = res.dir === ans.direction;
        break;
      }
      case "DIR-QL-024": {
        const q = s.query as R;
        const statements = relations.map((r) => quote(lang, `${name(lang, r.subject)} ${r.symbol} ${name(lang, r.reference)}`));
        stem = `${legend(lang, codeMap, gap)} ${t(lang,
          `Given ${joinList(lang, statements)}, who is ${dirName(lang, q.direction).toLowerCase()} of ${name(lang, q.reference)}?`,
          `${joinList(lang, statements)} दिए गए हैं। ${name(lang, q.reference)} के ${dirName(lang, q.direction)} में कौन है?`,
          `${joinList(lang, statements)} ਦਿੱਤੇ ਹਨ। ${name(lang, q.reference)} ਤੋਂ ${dirName(lang, q.direction)} ਵੱਲ ਕੌਣ ਹੈ?`)}`;
        const hits: string[] = [];
        const lines = relations.map((r, i) => {
          const v = scale(unit(codeMap[String(r.symbol)]), gap);
          const pos = String(r.reference) === String(q.reference) ? v : null;
          const ok = pos !== null && dir8(pos) === q.direction;
          if (ok) hits.push(String(r.subject));
          return `${i + 1}) ${decodeLine(lang, r, codeMap, gap)}${ok ? tick : ""}`;
        });
        steps.push(t(lang, "Decode each statement:", "हर कथन को खोलें:", "ਹਰ ਕਥਨ ਨੂੰ ਖੋਲ੍ਹੋ:") + "\n" + lines.join("\n"));
        if (hits.length === 1) {
          steps.push(t(lang,
            `Only ${name(lang, hits[0])} is ${dirName(lang, q.direction)} of ${name(lang, q.reference)}.`,
            `केवल ${name(lang, hits[0])}, ${name(lang, q.reference)} के ${dirName(lang, q.direction)} में है।`,
            `ਸਿਰਫ਼ ${name(lang, hits[0])}, ${name(lang, q.reference)} ਤੋਂ ${dirName(lang, q.direction)} ਵੱਲ ਹੈ।`));
        }
        verified = hits.length === 1 && hits[0] === String(ans.entity);
        break;
      }
      case "DIR-QL-025": {
        const evidence: R[] = s.evidence ?? [];
        const symbols = ["@", "#", "%", "&"];
        const clue = (e: R): string => {
          const ents: string[] = (e.displayEntities ?? []).map(String);
          const syms: string[] = (e.symbols ?? []).map(String);
          const parts = [name(lang, ents[0])];
          syms.forEach((sym, i) => parts.push(sym, name(lang, ents[i + 1])));
          return parts.join(" ");
        };
        const clueSentences = evidence.map((e) => {
          const ents: string[] = (e.displayEntities ?? []).map(String);
          const first = name(lang, ents[0]), last = name(lang, ents[ents.length - 1]);
          return t(lang,
            `${quote(lang, clue(e))} puts ${first} ${dirName(lang, e.resultDirection).toLowerCase()} of ${last}`,
            `${quote(lang, clue(e))} से ${first}, ${last} के ${dirName(lang, e.resultDirection)} में है`,
            `${quote(lang, clue(e))} ਤੋਂ ${first}, ${last} ਤੋਂ ${dirName(lang, e.resultDirection)} ਵੱਲ ਹੈ`);
        });
        stem = t(lang,
          `Each of the symbols @, #, % and & stands for a different one of the directions North, East, South and West. "P @ Q" means "P is ${metres(lang, gap)} from Q in the direction that @ stands for", and the other symbols work the same way. ${clueSentences.join("; ")}. Which symbol stands for ${dirName(lang, s.targetDirection)}?`,
          `चिह्न @, #, % और & में से हर एक उत्तर, पूर्व, दक्षिण और पश्चिम में से एक अलग दिशा दर्शाता है। ‘P @ Q’ का अर्थ है ‘P, Q से ${metres(lang, gap)} उस दिशा में है जिसे @ दर्शाता है’; बाकी चिह्नों के लिए भी ऐसा ही है। ${clueSentences.join("; ")}। कौन-सा चिह्न ${dirName(lang, s.targetDirection)} दर्शाता है?`,
          `ਚਿੰਨ੍ਹ @, #, % ਅਤੇ & ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਉੱਤਰ, ਪੂਰਬ, ਦੱਖਣ ਅਤੇ ਪੱਛਮ ਵਿੱਚੋਂ ਇੱਕ ਵੱਖਰੀ ਦਿਸ਼ਾ ਦੱਸਦਾ ਹੈ। ‘P @ Q’ ਦਾ ਅਰਥ ਹੈ ‘P, Q ਤੋਂ ${metres(lang, gap)} ਉਸ ਦਿਸ਼ਾ ਵੱਲ ਹੈ ਜੋ @ ਦੱਸਦਾ ਹੈ’; ਬਾਕੀ ਚਿੰਨ੍ਹਾਂ ਲਈ ਵੀ ਇਹੀ ਨਿਯਮ ਹੈ। ${clueSentences.join("; ")}। ਕਿਹੜਾ ਚਿੰਨ੍ਹ ${dirName(lang, s.targetDirection)} ਦੱਸਦਾ ਹੈ?`);
        const fits = PERMS.map((perm) => Object.fromEntries(symbols.map((sym, i) => [sym, perm[i]])) as Record<string, string>)
          .filter((map) => evidence.every((e) => {
            const v = (e.symbols ?? []).reduce((acc: Pt, sym: string) => add(acc, unit(map[sym])), P0);
            return dir8(v) === e.resultDirection;
          }));
        const targetSymbols = new Set(fits.map((map) => Object.keys(map).find((k) => map[k] === s.targetDirection)));
        if (fits.length && targetSymbols.size === 1) {
          const map = fits[0];
          const symFor = [...targetSymbols][0]!;
          steps.push(t(lang,
            "Each symbol is one step of the same length, so a clue's result is simply where its steps add up to. Try matching symbols to directions and keep the match that fits both clues.",
            "हर चिह्न एक ही लंबाई का एक कदम है, इसलिए किसी संकेत का परिणाम उसके कदमों का योग है। चिह्नों को दिशाओं से मिलाकर देखें और वही मेल रखें जो दोनों संकेतों पर ठीक बैठे।",
            "ਹਰ ਚਿੰਨ੍ਹ ਇੱਕੋ ਲੰਬਾਈ ਦਾ ਇੱਕ ਕਦਮ ਹੈ, ਇਸ ਲਈ ਕਿਸੇ ਸੰਕੇਤ ਦਾ ਨਤੀਜਾ ਉਸ ਦੇ ਕਦਮਾਂ ਦਾ ਜੋੜ ਹੈ। ਚਿੰਨ੍ਹਾਂ ਨੂੰ ਦਿਸ਼ਾਵਾਂ ਨਾਲ ਮਿਲਾ ਕੇ ਵੇਖੋ ਅਤੇ ਉਹੀ ਮੇਲ ਰੱਖੋ ਜੋ ਦੋਵਾਂ ਸੰਕੇਤਾਂ ਉੱਤੇ ਠੀਕ ਬੈਠੇ।"));
          const used = [...new Set(evidence.flatMap((e) => (e.symbols ?? []).map(String)))].sort();
          steps.push(t(lang, "This match works:", "यह मेल ठीक बैठता है:", "ਇਹ ਮੇਲ ਠੀਕ ਬੈਠਦਾ ਹੈ:") + " " + used.map((sym) => `${sym} = ${dirName(lang, map[sym])}`).join(", ") + stop(lang) + "\n" +
            evidence.map((e, i) => `${t(lang, "Clue", "संकेत", "ਸੰਕੇਤ")} ${i + 1}: ${(e.symbols ?? []).map((sym: string) => dirName(lang, map[sym])).join(" + ")} → ${dirName(lang, e.resultDirection)}${tick}`).join("\n"));
          steps.push(t(lang,
            `${fits.length === 1 ? "No other match fits both clues" : "Every match that fits both clues agrees here"}, so ${symFor} stands for ${dirName(lang, s.targetDirection)}.`,
            `${fits.length === 1 ? "कोई दूसरा मेल दोनों संकेतों पर ठीक नहीं बैठता" : "दोनों संकेतों पर ठीक बैठने वाले हर मेल में यही आता है"}, इसलिए ${symFor} चिह्न ${dirName(lang, s.targetDirection)} दर्शाता है।`,
            `${fits.length === 1 ? "ਕੋਈ ਹੋਰ ਮੇਲ ਦੋਵਾਂ ਸੰਕੇਤਾਂ ਉੱਤੇ ਠੀਕ ਨਹੀਂ ਬੈਠਦਾ" : "ਦੋਵਾਂ ਸੰਕੇਤਾਂ ਉੱਤੇ ਠੀਕ ਬੈਠਣ ਵਾਲੇ ਹਰ ਮੇਲ ਵਿੱਚ ਇਹੀ ਆਉਂਦਾ ਹੈ"}, ਇਸ ਲਈ ${symFor} ਚਿੰਨ੍ਹ ${dirName(lang, s.targetDirection)} ਦੱਸਦਾ ਹੈ।`));
          verified = symFor === String(ans.symbol);
        }
        break;
      }
      case "DIR-QL-026": {
        const tr = s.targetRelation as R;
        const sym = Object.keys(codeMap).find((k) => codeMap[k] === tr.direction);
        const sub_ = name(lang, tr.subject), ref = name(lang, tr.reference);
        stem = `${legend(lang, codeMap, gap)} ${t(lang,
          `Which coded statement means "${sub_} is ${metres(lang, gap)} ${dirName(lang, tr.direction).toLowerCase()} of ${ref}"?`,
          `कौन-सा कूट कथन बताता है कि ${sub_}, ${ref} से ${metres(lang, gap)} ${dirName(lang, tr.direction)} में है?`,
          `ਕਿਹੜਾ ਕੋਡ ਕਥਨ ਦੱਸਦਾ ਹੈ ਕਿ ${sub_}, ${ref} ਤੋਂ ${metres(lang, gap)} ${dirName(lang, tr.direction)} ਵੱਲ ਹੈ?`)}`;
        if (sym) {
          steps.push(t(lang,
            `The relation "${dirName(lang, tr.direction).toLowerCase()} of" is written with ${sym}.`,
            `‘${dirName(lang, tr.direction)} में है’ वाला संबंध ${sym} से लिखा जाता है।`,
            `‘${dirName(lang, tr.direction)} ਵੱਲ ਹੈ’ ਵਾਲਾ ਸੰਬੰਧ ${sym} ਨਾਲ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ।`));
          steps.push(t(lang,
            `In "P ${sym} Q" the first name is the one being placed and the second is the reference, so ${sub_} comes first: ${sub_} ${sym} ${ref}. Writing ${ref} ${sym} ${sub_} would say the opposite.`,
            `‘P ${sym} Q’ में पहला नाम वह है जिसकी स्थिति बताई जा रही है और दूसरा संदर्भ है, इसलिए ${sub_} का नाम पहले आएगा: ${sub_} ${sym} ${ref}। ‘${ref} ${sym} ${sub_}’ लिखने का अर्थ उलटा हो जाएगा।`,
            `‘P ${sym} Q’ ਵਿੱਚ ਪਹਿਲਾ ਨਾਮ ਉਹ ਹੈ ਜਿਸ ਦੀ ਥਾਂ ਦੱਸੀ ਜਾ ਰਹੀ ਹੈ ਅਤੇ ਦੂਜਾ ਸੰਦਰਭ ਹੈ, ਇਸ ਲਈ ${sub_} ਦਾ ਨਾਮ ਪਹਿਲਾਂ ਆਵੇਗਾ: ${sub_} ${sym} ${ref}। ‘${ref} ${sym} ${sub_}’ ਲਿਖਣ ਦਾ ਅਰਥ ਉਲਟ ਹੋ ਜਾਵੇਗਾ।`));
        }
        verified = Boolean(sym) && `${tr.subject} ${sym} ${tr.reference}` === String(ans.statement);
        break;
      }
      case "DIR-QL-027": {
        const chain = chainText(lang, relations);
        if (!chain) throw new Error("DIR learner: 027 needs a chain");
        stem = `${legend(lang, codeMap, gap)} ${t(lang,
          `If ${quote(lang, chain)}, which of the following conclusions is correct?`,
          `यदि ${quote(lang, chain)} है, तो निम्नलिखित में से कौन-सा निष्कर्ष सही है?`,
          `ਜੇ ${quote(lang, chain)} ਹੈ, ਤਾਂ ਹੇਠਾਂ ਦਿੱਤਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਨਤੀਜਾ ਸਹੀ ਹੈ?`)}`;
        const anchor = String(relations[relations.length - 1].reference);
        const pos = placeCoded(relations, codeMap, gap, anchor);
        steps.push(codedWorking(lang, relations, codeMap, gap));
        const placed = [...pos.entries()].filter(([e]) => e !== anchor)
          .map(([e, p]) => `${name(lang, e)}: ${offsetFrom(lang, p, name(lang, anchor))}`);
        steps.push(t(lang, `Positions measured from ${name(lang, anchor)}:`, `${name(lang, anchor)} से मापी गई स्थितियाँ:`, `${name(lang, anchor)} ਤੋਂ ਮਾਪੀਆਂ ਥਾਂਵਾਂ:`) + "\n" + placed.join("\n"));
        const hits: number[] = [];
        const opts: R[] = english.options ?? [];
        const locOpts: R[] = localized.options ?? [];
        const checks = opts.map((o, i) => {
          const c = parseConclusion(String(o.value?.statement ?? o.label));
          if (!c || !pos.has(c.subject) || !pos.has(c.reference)) throw new Error("DIR learner: cannot read conclusion");
          const actual = dir8(sub(pos.get(c.subject)!, pos.get(c.reference)!));
          const ok = actual === c.direction;
          if (ok) hits.push(i);
          const label = String(locOpts[i]?.label ?? o.label).replace(/[.।]\s*$/, "");
          return ok ? `${label}${tick}` : t(lang,
            `${label} ✗ (actually ${name(lang, c.subject)} is ${dirName(lang, actual ?? "")} of ${name(lang, c.reference)})`,
            `${label} ✗ (वास्तव में ${name(lang, c.subject)}, ${name(lang, c.reference)} के ${dirName(lang, actual ?? "")} में है)`,
            `${label} ✗ (ਅਸਲ ਵਿੱਚ ${name(lang, c.subject)}, ${name(lang, c.reference)} ਤੋਂ ${dirName(lang, actual ?? "")} ਵੱਲ ਹੈ)`);
        });
        steps.push(t(lang, "Now test each conclusion:", "अब हर निष्कर्ष जाँचें:", "ਹੁਣ ਹਰ ਨਤੀਜਾ ਜਾਂਚੋ:") + "\n" + checks.join("\n"));
        verified = hits.length === 1 && hits[0] === Number(english.correctIndex);
        break;
      }
      case "DIR-QL-028": {
        const hidden = Number(s.hiddenIndex);
        const tr = s.targetRelation as R;
        const chain = chainText(lang, relations, hidden);
        if (!chain) throw new Error("DIR learner: 028 needs a chain");
        stem = `${legend(lang, codeMap, gap)} ${t(lang,
          `In ${quote(lang, chain)}, which symbol should replace ? so that ${name(lang, tr.subject)} is ${dirName(lang, tr.direction).toLowerCase()} of ${name(lang, tr.reference)}?`,
          `${quote(lang, chain)} में ? के स्थान पर कौन-सा चिह्न आए, ताकि ${name(lang, tr.subject)}, ${name(lang, tr.reference)} के ${dirName(lang, tr.direction)} में हो?`,
          `${quote(lang, chain)} ਵਿੱਚ ? ਦੀ ਥਾਂ ਕਿਹੜਾ ਚਿੰਨ੍ਹ ਆਵੇ, ਤਾਂ ਜੋ ${name(lang, tr.subject)}, ${name(lang, tr.reference)} ਤੋਂ ${dirName(lang, tr.direction)} ਵੱਲ ਹੋਵੇ?`)}`;
        const known = relations.filter((_, i) => i !== hidden);
        steps.push(t(lang, "Decode the known links:", "ज्ञात कड़ियाँ खोलें:", "ਜਾਣੀਆਂ ਕੜੀਆਂ ਖੋਲ੍ਹੋ:") + "\n" + known.map((r, i) => `${i + 1}) ${decodeLine(lang, r, codeMap, gap)}${stop(lang)}`).join("\n"));
        const hits: string[] = [];
        const tries = Object.keys(codeMap).map((sym) => {
          const trial = relations.map((r, i) => (i === hidden ? { ...r, symbol: sym } : r));
          const pos = placeCoded(trial, codeMap, gap, String(tr.reference));
          const v = sub(pos.get(String(tr.subject))!, pos.get(String(tr.reference))!);
          const d = dir8(v);
          if (d === tr.direction) hits.push(sym);
          const where = `${offsetFrom(lang, v, name(lang, tr.reference))}${d ? ` → ${dirName(lang, d)}` : ""}`;
          return `? = ${sym} (${dirName(lang, codeMap[sym])}): ${name(lang, tr.subject)} ${t(lang, "is then", "तब", "ਤਦ")} ${where}${d === tr.direction ? tick : ""}`;
        });
        steps.push(t(lang,
          `Try each symbol in place of ? and see where ${name(lang, tr.subject)} lands from ${name(lang, tr.reference)}:`,
          `? की जगह हर चिह्न रखकर देखें कि ${name(lang, tr.subject)}, ${name(lang, tr.reference)} से कहाँ आता है:`,
          `? ਦੀ ਥਾਂ ਹਰ ਚਿੰਨ੍ਹ ਰੱਖ ਕੇ ਵੇਖੋ ਕਿ ${name(lang, tr.subject)}, ${name(lang, tr.reference)} ਤੋਂ ਕਿੱਥੇ ਆਉਂਦਾ ਹੈ:`) + "\n" + tries.join("\n"));
        verified = hits.length === 1 && hits[0] === String(ans.symbol);
        break;
      }
      case "DIR-QL-029": {
        const moves: R[] = s.steps ?? [];
        let p: Pt = P0;
        const lines = moves.map((m, i) => {
          const d = String(codeMap[String(m.symbol)]);
          p = add(p, scale(unit(d), Number(m.distance)));
          return `${i + 1}) ${m.symbol} ${metres(lang, Number(m.distance))} → ${t(lang, `walk ${metres(lang, Number(m.distance))} ${dirName(lang, d)}`, `${metres(lang, Number(m.distance))} ${dirName(lang, d)} की ओर चलें`, `${metres(lang, Number(m.distance))} ${dirName(lang, d)} ਵੱਲ ਚੱਲੋ`)} → ${t(lang, `now ${offsetFrom(lang, p, "O")}`, `अब ${offsetFrom(lang, p, "O")}`, `ਹੁਣ ${offsetFrom(lang, p, "O")}`)}`;
        });
        steps.push(t(lang, "Decode each move and keep track of the position:", "हर चाल को खोलें और स्थिति लिखते चलें:", "ਹਰ ਚਾਲ ਨੂੰ ਖੋਲ੍ਹੋ ਅਤੇ ਥਾਂ ਲਿਖਦੇ ਚੱਲੋ:") + "\n" + lines.join("\n"));
        const d = dir8(p);
        if (d) steps.push(t(lang, `The final position is ${offset(lang, p)} of O, so it is ${dirName(lang, d)} of O.`, `अंतिम स्थान O से ${offset(lang, p)} में है, यानी O के ${dirName(lang, d)} में।`, `ਅੰਤਿਮ ਥਾਂ O ਤੋਂ ${offset(lang, p)} ਵੱਲ ਹੈ, ਯਾਨੀ O ਤੋਂ ${dirName(lang, d)} ਵੱਲ।`));
        verified = d === ans.direction && same(p, { x: Number(s.endpoint?.x), y: Number(s.endpoint?.y) });
        if (lang === "hi") {
          const legendHi = Object.entries(codeMap).map(([sym, dir]) => `${sym} का अर्थ है ‘${dirName("hi", dir)} की ओर चलो’`);
          const seq = moves.map((m) => `‘${m.symbol} ${metres("hi", Number(m.distance))}’`);
          stem = `एक कूट भाषा में ${joinList("hi", legendHi)}। एक व्यक्ति बिंदु O से चलना शुरू करता है और क्रम से ${joinList("hi", seq)} चलता है। अब वह बिंदु O से किस दिशा में है?`;
        }
        break;
      }
      default: break;
    }
    steps.push(answerLine(lang, answerLabel));
    return { stem: stem || undefined, steps, verified };
  };
}

// ---------- CP-007: sun and shadow ----------

const SIDE_TURN: Readonly<Record<string, number>> = { FRONT: 0, RIGHT: 90, BEHIND: 180, LEFT: 270 };

function shadowDir(period: string): string {
  return period === "MORNING" ? "WEST" : "EAST";
}

function sunRule(lang: Lang, period: string): string {
  return period === "MORNING"
    ? t(lang, "In the morning the sun is in the East, so shadows fall towards the West.", "सुबह सूर्य पूर्व में होता है, इसलिए छाया पश्चिम की ओर पड़ती है।", "ਸਵੇਰੇ ਸੂਰਜ ਪੂਰਬ ਵਿੱਚ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਪਰਛਾਂਵਾਂ ਪੱਛਮ ਵੱਲ ਪੈਂਦਾ ਹੈ।")
    : t(lang, "In the evening the sun is in the West, so shadows fall towards the East.", "शाम को सूर्य पश्चिम में होता है, इसलिए छाया पूर्व की ओर पड़ती है।", "ਸ਼ਾਮ ਨੂੰ ਸੂਰਜ ਪੱਛਮ ਵਿੱਚ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਪਰਛਾਂਵਾਂ ਪੂਰਬ ਵੱਲ ਪੈਂਦਾ ਹੈ।");
}

function sideName(lang: Lang, side: string): string {
  switch (side) {
    case "RIGHT": return t(lang, "to the right", "दाईं ओर", "ਸੱਜੇ ਪਾਸੇ");
    case "LEFT": return t(lang, "to the left", "बाईं ओर", "ਖੱਬੇ ਪਾਸੇ");
    case "BEHIND": return t(lang, "behind", "पीछे", "ਪਿੱਛੇ");
    default: return t(lang, "in front", "सामने", "ਸਾਹਮਣੇ");
  }
}

/** "Facing North: right hand → East, left → West, back → South." */
function bodyMap(lang: Lang, facing: string): string {
  const at = (k: number): string => dirName(lang, dirFromAngle(angleOf(facing) + k));
  return t(lang,
    `When you face ${dirName(lang, facing)}: your right side points ${at(90)}, your left side ${at(270)} and your back ${at(180)}.`,
    `${dirName(lang, facing)} की ओर मुँह करने पर दायाँ हाथ ${at(90)} की ओर, बायाँ हाथ ${at(270)} की ओर और पीठ ${at(180)} की ओर होती है।`,
    `${dirName(lang, facing)} ਵੱਲ ਮੂੰਹ ਕਰਨ ਉੱਤੇ ਸੱਜਾ ਹੱਥ ${at(90)} ਵੱਲ, ਖੱਬਾ ਹੱਥ ${at(270)} ਵੱਲ ਅਤੇ ਪਿੱਠ ${at(180)} ਵੱਲ ਹੁੰਦੀ ਹੈ।`);
}

function facingFromShadow(period: string, side: string): string {
  const k = SIDE_TURN[side];
  if (k == null) throw new Error(`DIR learner: unknown side ${side}`);
  return dirFromAngle(angleOf(shadowDir(period)) - k);
}

function facingFromShadowLine(lang: Lang, who: string, period: string, side: string, facing: string): string {
  const sh = dirName(lang, shadowDir(period)), f = dirName(lang, facing);
  switch (side) {
    case "FRONT":
      return t(lang,
        `The shadow falls in front of ${who}, so ${who} faces the same way the shadow points: ${f}.`,
        `छाया ${who} के सामने पड़ रही है, इसलिए ${who} का मुख उसी ओर है जिधर छाया है: ${f}।`,
        `ਪਰਛਾਂਵਾਂ ${who} ਦੇ ਸਾਹਮਣੇ ਪੈ ਰਿਹਾ ਹੈ, ਇਸ ਲਈ ${who} ਦਾ ਮੂੰਹ ਉਸੇ ਪਾਸੇ ਹੈ ਜਿੱਧਰ ਪਰਛਾਂਵਾਂ ਹੈ: ${f}।`);
    case "BEHIND":
      return t(lang,
        `The shadow falls behind ${who}, so ${who}'s back is towards ${sh} and ${who} faces the opposite way: ${f}.`,
        `छाया ${who} के पीछे पड़ रही है, यानी पीठ ${sh} की ओर है, इसलिए मुख उलटी दिशा में है: ${f}।`,
        `ਪਰਛਾਂਵਾਂ ${who} ਦੇ ਪਿੱਛੇ ਪੈ ਰਿਹਾ ਹੈ, ਯਾਨੀ ਪਿੱਠ ${sh} ਵੱਲ ਹੈ, ਇਸ ਲਈ ਮੂੰਹ ਉਲਟ ਦਿਸ਼ਾ ਵੱਲ ਹੈ: ${f}।`);
    default: {
      const right = side === "RIGHT";
      return t(lang,
        `The shadow falls to ${who}'s ${right ? "right" : "left"}, so ${who}'s ${right ? "right" : "left"} side points ${sh}. A person whose ${right ? "right" : "left"} side points ${sh} is facing ${f}.`,
        `छाया ${who} की ${right ? "दाईं" : "बाईं"} ओर पड़ रही है, यानी ${right ? "दायाँ" : "बायाँ"} हाथ ${sh} की ओर है। जिसका ${right ? "दायाँ" : "बायाँ"} हाथ ${sh} की ओर हो, उसका मुख ${f} की ओर होता है।`,
        `ਪਰਛਾਂਵਾਂ ${who} ਦੇ ${right ? "ਸੱਜੇ" : "ਖੱਬੇ"} ਪਾਸੇ ਪੈ ਰਿਹਾ ਹੈ, ਯਾਨੀ ${right ? "ਸੱਜਾ" : "ਖੱਬਾ"} ਹੱਥ ${sh} ਵੱਲ ਹੈ। ਜਿਸ ਦਾ ${right ? "ਸੱਜਾ" : "ਖੱਬਾ"} ਹੱਥ ${sh} ਵੱਲ ਹੋਵੇ, ਉਸ ਦਾ ਮੂੰਹ ${f} ਵੱਲ ਹੁੰਦਾ ਹੈ।`);
    }
  }
}

/** ਪਰਛਾਂਵਾਂ is masculine: "ਅਮਨ ਦਾ ਪਰਛਾਂਵਾਂ ਸਾਹਮਣੇ ਪਿਆ", "ਪਰਛਾਂਵਾਂ ਕਿਸ ਪਾਸੇ ਪਵੇਗਾ". */
function paShadowGender(stem: string): string {
  return stem.split("।").map((sentence) => (sentence.includes("ਪਰਛਾਂਵਾਂ")
    ? sentence.replace(/ਦੀ ਪਰਛਾਂਵਾਂ/g, "ਦਾ ਪਰਛਾਂਵਾਂ").replace(/ਪਈ$/, "ਪਿਆ").replace(/ਪਈ /g, "ਪਿਆ ").replace(/ਪਵੇਗੀ/g, "ਪਵੇਗਾ").replace(/ਪੈਂਦੀ /g, "ਪੈਂਦਾ ")
    : sentence)).join("।");
}

function hiSide(side: string): string {
  return sideName("hi", side);
}

function firstSentenceHi(stem: string): string {
  const i = stem.indexOf("।");
  return i < 0 ? stem : stem.slice(0, i + 1);
}

function cp007(qlId: string): LearnerBuilder {
  return ({ lang, english, localized, answerLabel }: LearnerInput): LearnerOutput => {
    const s = english.structuredPrompt as R;
    const ans = english.correctAnswer as R;
    const period = String(s.period);
    const steps: string[] = [];
    let verified = false;
    let stem: string | undefined;
    switch (qlId) {
      case "DIR-QL-030": {
        steps.push(sunRule(lang, period));
        const got = s.target === "SUN" ? opposite(shadowDir(period)) : shadowDir(period);
        steps.push(s.target === "SUN"
          ? t(lang, `So the sun is seen in the ${dirName(lang, got)}.`, `इसलिए सूर्य ${dirName(lang, got)} में दिखाई देगा।`, `ਇਸ ਲਈ ਸੂਰਜ ${dirName(lang, got)} ਵਿੱਚ ਦਿੱਸੇਗਾ।`)
          : t(lang, `So the shadow falls towards the ${dirName(lang, got)}.`, `इसलिए छाया ${dirName(lang, got)} की ओर पड़ेगी।`, `ਇਸ ਲਈ ਪਰਛਾਂਵਾਂ ${dirName(lang, got)} ਵੱਲ ਪਵੇਗਾ।`));
        verified = got === ans.direction && got === s.answer;
        break;
      }
      case "DIR-QL-031": {
        const who = name(lang, s.name);
        steps.push(sunRule(lang, period));
        const facing = facingFromShadow(period, String(s.side));
        steps.push(facingFromShadowLine(lang, who, period, String(s.side), facing));
        if (s.activity === "walking") steps.push(t(lang, "A person walks in the direction they face.", "व्यक्ति उसी दिशा में चलता है जिधर उसका मुख होता है।", "ਵਿਅਕਤੀ ਉਸੇ ਦਿਸ਼ਾ ਵੱਲ ਚੱਲਦਾ ਹੈ ਜਿੱਧਰ ਉਸ ਦਾ ਮੂੰਹ ਹੁੰਦਾ ਹੈ।"));
        verified = facing === ans.direction;
        break;
      }
      case "DIR-QL-032": {
        const who = name(lang, s.name);
        const facing = String(s.facing);
        steps.push(sunRule(lang, period));
        steps.push(bodyMap(lang, facing));
        const k = ((angleOf(shadowDir(period)) - angleOf(facing)) % 360 + 360) % 360;
        const side = Object.keys(SIDE_TURN).find((key) => SIDE_TURN[key] === k)!;
        steps.push(t(lang,
          `The shadow points ${dirName(lang, shadowDir(period))}, which is ${sideName(lang, side)} for ${who}.`,
          `छाया ${dirName(lang, shadowDir(period))} की ओर है, जो ${who} के लिए ${sideName(lang, side)} है।`,
          `ਪਰਛਾਂਵਾਂ ${dirName(lang, shadowDir(period))} ਵੱਲ ਹੈ, ਜੋ ${who} ਲਈ ${sideName(lang, side)} ਹੈ।`));
        verified = side === ans.side;
        break;
      }
      case "DIR-QL-033": {
        const who = name(lang, s.name);
        const facing = String(s.facing);
        const sh = dirFromAngle(angleOf(facing) + SIDE_TURN[String(s.side)]);
        steps.push(bodyMap(lang, facing));
        steps.push(t(lang,
          `The shadow is ${sideName(lang, String(s.side))} of ${who}, so it points ${dirName(lang, sh)}.`,
          `छाया ${who} के ${sideName(lang, String(s.side))} है, इसलिए वह ${dirName(lang, sh)} की ओर है।`,
          `ਪਰਛਾਂਵਾਂ ${who} ਦੇ ${sideName(lang, String(s.side))} ਹੈ, ਇਸ ਲਈ ਉਹ ${dirName(lang, sh)} ਵੱਲ ਹੈ।`));
        const got = sh === "WEST" ? "MORNING" : sh === "EAST" ? "EVENING" : null;
        if (got) steps.push(t(lang,
          `A shadow points ${dirName(lang, sh)} only when the sun is in the ${dirName(lang, opposite(sh))}, which happens in the ${got === "MORNING" ? "morning" : "evening"}.`,
          `छाया ${dirName(lang, sh)} की ओर तभी पड़ती है जब सूर्य ${dirName(lang, opposite(sh))} में हो, और ऐसा ${got === "MORNING" ? "सुबह" : "शाम को"} होता है।`,
          `ਪਰਛਾਂਵਾਂ ${dirName(lang, sh)} ਵੱਲ ਤਦ ਹੀ ਪੈਂਦਾ ਹੈ ਜਦੋਂ ਸੂਰਜ ${dirName(lang, opposite(sh))} ਵਿੱਚ ਹੋਵੇ, ਅਤੇ ਅਜਿਹਾ ${got === "MORNING" ? "ਸਵੇਰੇ" : "ਸ਼ਾਮ ਨੂੰ"} ਹੁੰਦਾ ਹੈ।`));
        verified = got === ans.period;
        break;
      }
      case "DIR-QL-034": {
        const who = name(lang, s.name);
        steps.push(sunRule(lang, period));
        const start = facingFromShadow(period, String(s.side));
        steps.push(facingFromShadowLine(lang, who, period, String(s.side), start));
        const turns: string[] = (s.turns ?? []).map(String);
        let f = start;
        const lines = turns.map((turn, i) => {
          const k = turn === "LEFT" ? -90 : turn === "RIGHT" ? 90 : 180;
          f = dirFromAngle(angleOf(f) + k);
          const word = turn === "LEFT" ? t(lang, "Turn left", "बाएँ मुड़ने पर", "ਖੱਬੇ ਮੁੜਨ ਉੱਤੇ") : turn === "RIGHT" ? t(lang, "Turn right", "दाएँ मुड़ने पर", "ਸੱਜੇ ਮੁੜਨ ਉੱਤੇ") : t(lang, "Turn around", "पीछे मुड़ने पर", "ਪਿੱਛੇ ਮੁੜਨ ਉੱਤੇ");
          return `${i + 1}) ${word} → ${t(lang, `now facing ${dirName(lang, f)}`, `मुख ${dirName(lang, f)} की ओर`, `ਮੂੰਹ ${dirName(lang, f)} ਵੱਲ`)}`;
        });
        steps.push(t(lang, "Now follow the turns:", "अब मोड़ों के अनुसार चलें:", "ਹੁਣ ਮੋੜਾਂ ਅਨੁਸਾਰ ਚੱਲੋ:") + "\n" + lines.join("\n"));
        verified = start === s.initialFacing && f === ans.direction && f === s.finalFacing;
        if (lang === "hi") {
          const verb = (turn: string): string => turn === "LEFT" ? `बाएँ ${g(s.name, "मुड़ता", "मुड़ती")} है` : turn === "RIGHT" ? `दाएँ ${g(s.name, "मुड़ता", "मुड़ती")} है` : `पीछे ${g(s.name, "मुड़ता", "मुड़ती")} है`;
          const parts = turns.map(verb);
          const seq = parts.length === 1 ? parts[0] : parts.length === 2 ? `पहले ${parts[0]} और फिर ${parts[1]}` : `पहले ${parts.slice(0, -1).join(", फिर ")} और अंत में ${parts[parts.length - 1]}`;
          stem = `${firstSentenceHi(String(localized.stem)).replace(/पड़ी।$/, "पड़ रही थी।")} इसके बाद ${name("hi", s.name)} ${seq}। अब ${name("hi", s.name)} का मुख किस दिशा में है?`;
        }
        break;
      }
      case "DIR-QL-035": {
        const a = name(lang, s.firstName), b = name(lang, s.secondName);
        steps.push(sunRule(lang, period));
        const fa = facingFromShadow(period, String(s.side));
        steps.push(facingFromShadowLine(lang, a, period, String(s.side), fa));
        const fb = s.relation === "SAME_DIRECTION" ? fa : opposite(fa);
        steps.push(s.relation === "SAME_DIRECTION"
          ? t(lang, `${b} faces the same way as ${a}, so ${b} is facing ${dirName(lang, fb)}.`, `${b} का मुख भी ${a} की तरह उसी दिशा में है, इसलिए ${b} का मुख ${dirName(lang, fb)} की ओर है।`, `${b} ਦਾ ਮੂੰਹ ਵੀ ${a} ਵਾਂਗ ਉਸੇ ਦਿਸ਼ਾ ਵੱਲ ਹੈ, ਇਸ ਲਈ ${b} ਦਾ ਮੂੰਹ ${dirName(lang, fb)} ਵੱਲ ਹੈ।`)
          : t(lang, `${b} faces the opposite way to ${a}, so ${b} is facing ${dirName(lang, fb)}.`, `${b} का मुख ${a} से उलटी दिशा में है, इसलिए ${b} का मुख ${dirName(lang, fb)} की ओर है।`, `${b} ਦਾ ਮੂੰਹ ${a} ਤੋਂ ਉਲਟ ਦਿਸ਼ਾ ਵੱਲ ਹੈ, ਇਸ ਲਈ ${b} ਦਾ ਮੂੰਹ ${dirName(lang, fb)} ਵੱਲ ਹੈ।`));
        verified = fa === s.firstFacing && fb === s.secondFacing && fb === ans.direction;
        if (lang === "hi") {
          const rel = s.relation === "SAME_DIRECTION" ? "दोनों का मुख एक ही दिशा में था।" : "दोनों एक-दूसरे की ओर पीठ करके खड़े थे।";
          stem = `${firstSentenceHi(String(localized.stem))} ${name("hi", s.firstName)} की छाया ठीक ${hiSide(String(s.side))} पड़ रही थी। ${rel} ${b} का मुख किस दिशा में था?`;
        }
        break;
      }
      default: break;
    }
    steps.push(answerLine(lang, answerLabel));
    if (lang === "pa" && !stem) stem = paShadowGender(String(localized.stem));
    return { stem, steps, verified };
  };
}

export const CP006_007_BUILDERS: Readonly<Record<string, LearnerBuilder>> = Object.fromEntries([
  ...["023", "024", "025", "026", "027", "028", "029"].map((n) => [`DIR-QL-${n}`, cp006(`DIR-QL-${n}`)]),
  ...["030", "031", "032", "033", "034", "035"].map((n) => [`DIR-QL-${n}`, cp007(`DIR-QL-${n}`)]),
]);
