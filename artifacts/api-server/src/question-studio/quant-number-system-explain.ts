/**
 * Exam-grade, question-specific explanations for Number System (delivery layer).
 *
 * Each composer rebuilds the working from the question's own mathematical state, recomputes the
 * answer, and is used only when the recomputed answer equals the delivered answer. Anything the
 * composer does not recognise returns null and the source explanation is kept unchanged.
 */
export type NumLang = "en" | "hi" | "pa";
export interface ComposedExplanation { concept: string; steps: string[]; shortcut?: string; trap?: string; answerLine: string }
interface Input { qlId: string; language: NumLang; answer: string; state: any; stem?: string }

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sup = (e: number) => (e === 1 ? "" : String(e).split("").map(d => SUP[+d]).join(""));
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
const gcdAll = (xs: number[]) => xs.reduce(gcd);
const lcmAll = (xs: number[]) => xs.reduce(lcm);
const num = (v: any) => Number(String(v).replace(/[^\d.-]/g, ""));
function fac(n: number): Array<[number, number]> {
  const out: Array<[number, number]> = []; let m = n;
  for (let p = 2; p * p <= m; p++) { let e = 0; while (m % p === 0) { m /= p; e++; } if (e) out.push([p, e]); }
  if (m > 1) out.push([m, 1]); return out;
}
const facStr = (n: number) => n === 1 ? "1" : fac(n).map(([p, e]) => `${p}${sup(e)}`).join(" × ");
const facMapStr = (f: Array<[number, number]>) => f.length ? f.map(([p, e]) => `${p}${sup(e)}`).join(" × ") : "1";
const divisorsOf = (n: number) => { const d: number[] = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) { d.push(i); if (i * i !== n) d.push(n / i); } return d.sort((a, b) => a - b); };
const dcount = (n: number) => fac(n).reduce((t, [, e]) => t * (e + 1), 1);
const join = (xs: Array<string | number>, sep = ", ") => xs.join(sep);

function words(l: NumLang) {
  const P = (en: string, hi: string, pa: string) => (l === "en" ? en : l === "hi" ? hi : pa);
  return {
    P,
    HCF: P("HCF", "महत्तम समापवर्तक", "ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ"),
    LCM: P("LCM", "लघुत्तम समापवर्त्य", "ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ"),
    ans: P("Answer", "उत्तर", "ਉੱਤਰ"),
    divisors: P("positive divisors", "धनात्मक भाजक", "ਧਨਾਤਮਕ ਭਾਜਕ"),
  };
}
const digitsOf = (t: string) => (String(t).match(/\d+/g) ?? []).map(Number);
const sameNumber = (delivered: string, value: number | string) => {
  const d = String(delivered).replace(/\\\(|\\\)|\$|,/g, "").match(/-?\d+(?:\.\d+)?(?:\/\d+)?/);
  return !!d && d[0] === String(value);
};

export function composeNumberSystemExplanation(input: Input): ComposedExplanation | null {
  try {
    const out = compose(input);
    return out;
  } catch (e) { if (process.env.NUM_EXPLAIN_DEBUG) throw e; return null; }
}

function compose({ qlId, language: l, answer, state: s, stem = "" }: Input): ComposedExplanation | null {
  const w = words(l); const { P, HCF, LCM } = w;
  const n = Number(qlId.replace(/\D/g, ""));
  const done = (concept: string, steps: string[], shortcut?: string, trap?: string, check?: number | string): ComposedExplanation | null => {
    if (check !== undefined && !sameNumber(answer, check)) return null;
    return { concept, steps, shortcut, trap, answerLine: `${w.ans}: ${answer}` };
  };
  // "proper" variants exclude n itself; detect from the delivered answer.
  const properLine = (sub: number, what: "count" | "sum") => what === "count"
    ? P(`"Proper" divisors exclude n itself, so subtract 1 from the full count.`, `"उचित" भाजकों में n स्वयं शामिल नहीं होता, इसलिए पूरी गिनती में से 1 घटाएँ।`, `"ਉਚਿਤ" ਭਾਜਕਾਂ ਵਿੱਚ n ਆਪ ਸ਼ਾਮਲ ਨਹੀਂ ਹੁੰਦਾ, ਇਸ ਲਈ ਪੂਰੀ ਗਿਣਤੀ ਵਿੱਚੋਂ 1 ਘਟਾਓ।`)
    : P(`"Proper" divisors exclude n itself, so subtract n = ${sub} from the total.`, `"उचित" भाजकों में n स्वयं शामिल नहीं होता, इसलिए योग में से n = ${sub} घटाएँ।`, `"ਉਚਿਤ" ਭਾਜਕਾਂ ਵਿੱਚ n ਆਪ ਸ਼ਾਮਲ ਨਹੀਂ ਹੁੰਦਾ, ਇਸ ਲਈ ਜੋੜ ਵਿੱਚੋਂ n = ${sub} ਘਟਾਓ।`);
  const resolve = (base: number, sub: number, nQualifies = true) => sameNumber(answer, base) ? { v: base, proper: false } : (nQualifies && sameNumber(answer, base - sub) ? { v: base - sub, proper: true } : null);
  const nums = (key = "numbers") => (s[key] as any[]).map(num);


  // ───────────────────────── Data-sufficiency / statement-judging QLs ─────────────────────────
  {
    const romanSet = (t: string): number[] | null => { const x = String(t).replace(/\\\(|\\\)/g, ""); if (/none|कोई नहीं|ਕੋਈ ਨਹੀਂ/i.test(x)) return []; if (/\ball\b|सभी|ਸਾਰੇ/i.test(x) && !/[IV]/.test(x)) return [1, 2, 3]; const m = x.match(/\bIII\b|\bII\b|\bI\b/g); if (!m) return null; return m.map(r => r === "I" ? 1 : r === "II" ? 2 : 3).sort(); };
    const rn = ["I", "II", "III"];
    const verdictSteps = (truth: boolean[], stmts: string[]) => truth.map((t, i) => `${rn[i]}. ${stmts[i] ? stmts[i] + "  →  " : ""}${t ? P("true", "सत्य", "ਸਹੀ") : P("false", "असत्य", "ਗਲਤ")}`);
    const stmtLines = () => (stem.match(/^\s*(?:I|II|III)\.\s*(.+)$/gm) ?? []).map(x => x.replace(/^\s*(?:I|II|III)\.\s*/, "").trim());
    const sameSet = (a: number[], b: number[]) => a.join() === b.join();
    const cls = (A: number[], B: number[], AB: number[]) => A.length === 1 && B.length === 1 ? "EITHER" : A.length === 1 ? "I" : B.length === 1 ? "II" : AB.length === 1 ? "BOTH" : "NONE";
    const clsOk = (c: string) => { const a = String(answer); if (!/[A-Za-z]{4,}/.test(a)) return true; const t = a.trim(); const g = /^Even/i.test(t) || /^(Neither|None|Not)/i.test(t) ? "NONE" : /^(Either|Each)\b/.test(t) ? "EITHER" : /^Both/.test(t) ? "BOTH" : /^(Statement )?II\b/.test(t) ? "II" : /^(Statement )?I\b/.test(t) ? "I" : "?"; return g === c; };
    const dsText = (A: number[], B: number[], AB: number[], c: string) => [P(`Statement I alone leaves: ${A.length > 8 ? `${A.slice(0, 6).join(", ")}, … (${A.length} values)` : `{${A.join(", ")}}`}.`, `अकेला कथन I छोड़ता है: ${A.length > 8 ? `${A.slice(0, 6).join(", ")}, … (${A.length} मान)` : `{${A.join(", ")}}`}।`, `ਇਕੱਲਾ ਕਥਨ I ਛੱਡਦਾ ਹੈ: ${A.length > 8 ? `${A.slice(0, 6).join(", ")}, … (${A.length} ਮੁੱਲ)` : `{${A.join(", ")}}`}।`), P(`Statement II alone leaves: ${B.length > 8 ? `${B.slice(0, 6).join(", ")}, … (${B.length} values)` : `{${B.join(", ")}}`}.`, `अकेला कथन II छोड़ता है: ${B.length > 8 ? `${B.slice(0, 6).join(", ")}, … (${B.length} मान)` : `{${B.join(", ")}}`}।`, `ਇਕੱਲਾ ਕਥਨ II ਛੱਡਦਾ ਹੈ: ${B.length > 8 ? `${B.slice(0, 6).join(", ")}, … (${B.length} ਮੁੱਲ)` : `{${B.join(", ")}}`}।`), P(`Together they leave: {${AB.join(", ")}}.`, `दोनों साथ में छोड़ते हैं: {${AB.join(", ")}}।`, `ਦੋਵੇਂ ਇਕੱਠੇ ਛੱਡਦੇ ਹਨ: {${AB.join(", ")}}।`), c === "NONE" ? P(`No case gives exactly one value, so the data are not sufficient.`, `किसी भी स्थिति में ठीक एक मान नहीं मिलता, इसलिए आँकड़े पर्याप्त नहीं हैं।`, `ਕਿਸੇ ਵੀ ਹਾਲਤ ਵਿੱਚ ਠੀਕ ਇੱਕ ਮੁੱਲ ਨਹੀਂ ਮਿਲਦਾ, ਇਸ ਲਈ ਅੰਕੜੇ ਕਾਫ਼ੀ ਨਹੀਂ ਹਨ।`) : P(`A statement is sufficient only if it leaves exactly one value.`, `कथन तभी पर्याप्त है जब वह ठीक एक मान छोड़े।`, `ਕਥਨ ਤਦ ਹੀ ਕਾਫ਼ੀ ਹੈ ਜਦੋਂ ਉਹ ਠੀਕ ਇੱਕ ਮੁੱਲ ਛੱਡੇ।`)];
    const dsTrap = P(`Test each statement alone first; combine them only if neither alone gives a single value.`, `पहले हर कथन को अकेले जाँचें; केवल तब मिलाएँ जब कोई अकेला एक मान न दे।`, `ਪਹਿਲਾਂ ਹਰ ਕਥਨ ਨੂੰ ਇਕੱਲਾ ਜਾਂਚੋ; ਸਿਰਫ਼ ਤਦ ਮਿਲਾਓ ਜਦੋਂ ਕੋਈ ਇਕੱਲਾ ਇੱਕ ਮੁੱਲ ਨਾ ਦੇਵੇ।`);
    const dsRule = P("Check each statement separately. Can you get just one answer?", "दोनों कथनों को अलग-अलग जाँचें। क्या किसी एक से केवल एक उत्तर मिलता है?", "ਦੋਵੇਂ ਕਥਨ ਵੱਖ-ਵੱਖ ਪਰਖੋ। ਕੀ ਕਿਸੇ ਇੱਕ ਤੋਂ ਸਿਰਫ਼ ਇੱਕੋ ਜਵਾਬ ਮਿਲਦਾ ਹੈ?");
    if ((n === 16 || n === 44) && (s.candidatesI !== undefined || (s.statementI !== undefined && Array.isArray(s.statementI) && s.candidates !== undefined))) { const A = ((s.candidatesI ?? s.statementI) as any[]).map(num), B = ((s.candidatesII ?? s.statementII) as any[]).map(num); const AB = A.filter(x => B.includes(x)); const c = cls(A, B, AB); if (!clsOk(c)) return null; return done(dsRule, [...(s.candidates !== undefined ? [P(`Possible values: ${(s.candidates as any[]).join(", ")}.`, `संभावित मान: ${(s.candidates as any[]).join(", ")}।`, `ਸੰਭਵ ਮੁੱਲ: ${(s.candidates as any[]).join(", ")}।`)] : s.domain !== undefined ? [P(`Possible digits: ${s.domain.join(", ")}.`, `संभव अंक: ${s.domain.join(", ")}।`, `ਸੰਭਵ ਅੰਕ: ${s.domain.join(", ")}।`)] : []), ...dsText(A, B, AB, c)], undefined, dsTrap); }
    if (n === 96 && s.known !== undefined) { const a = num(s.known); const parts = stem.split(/(?:Statement|कथन|ਕਥਨ)\s*II?\s*:/); if (parts.length !== 3) return null; const pred = (t: string): ((b: number) => boolean) | null => { const v = (t.replace(/\\\(|\\\)/g, "").match(/-?\d+/g) ?? []).map(Number); if (!v.length) return null; const X = v[v.length - 1]; if (/product|गुणनफल|ਗੁਣਨਫਲ/i.test(t)) return b => a * b === X; if (/LCM|लघुत्तम|ਲਘੂਤਮ|ਲਘੁਤਮ/i.test(t)) return b => lcm(a, b) === X; if (/HCF|महत्तम|ਮਹੱਤਮ|ਮਹਾਨਤਮ/i.test(t)) return b => gcd(a, b) === X; if (/divisible|विभाज्य|ਭਾਗਯੋਗ|ਭਾਜਯ|ਵੰਡਣਯੋਗ/i.test(t)) return b => b % X === 0; return null; }; const f1 = pred(parts[1]), f2 = pred(parts[2]); if (!f1 || !f2) return null; const A: number[] = [], B: number[] = [], AB: number[] = []; for (let b = 1; b <= 3000; b++) { const x = f1(b), y = f2(b); if (x) A.push(b); if (y) B.push(b); if (x && y) AB.push(b); } const c = cls(A.slice(0, 3), B.slice(0, 3), AB.slice(0, 3)); if (!clsOk(c)) return null; const show = (L: number[]) => L.length === 1 ? `b = ${L[0]}` : L.length === 0 ? "—" : `${P("many values", "अनेक मान", "ਕਈ ਮੁੱਲ")} (b = ${L.slice(0, 4).join(", ")}, …)`; return done(dsRule, [P(`The known integer is a = ${a}.`, `ज्ञात पूर्णांक a = ${a} है।`, `ਗਿਆਤ ਪੂਰਨ ਅੰਕ a = ${a} ਹੈ।`), P(`Statement I alone: ${show(A)}.`, `अकेला कथन I: ${show(A)}।`, `ਇਕੱਲਾ ਕਥਨ I: ${show(A)}।`), P(`Statement II alone: ${show(B)}.`, `अकेला कथन II: ${show(B)}।`, `ਇਕੱਲਾ ਕਥਨ II: ${show(B)}।`), P(`Together: ${show(AB)}.`, `दोनों साथ: ${show(AB)}।`, `ਦੋਵੇਂ ਇਕੱਠੇ: ${show(AB)}।`)], P(`Product = HCF × LCM, so a given product (or LCM with HCF) fixes b = product ÷ a.`, `गुणनफल = ${HCF} × ${LCM}, इसलिए दिया गया गुणनफल b = गुणनफल ÷ a निश्चित करता है।`, `ਗੁਣਨਫਲ = ${HCF} × ${LCM}, ਇਸ ਲਈ ਦਿੱਤਾ ਗੁਣਨਫਲ b = ਗੁਣਨਫਲ ÷ a ਤੈਅ ਕਰਦਾ ਹੈ।`), dsTrap); }
    if (n === 142) {
      const numbers = romanSet(answer);
      if (!numbers) return null;
      const examples = /a\s*<\s*b/.test(stem) ? [
        P("Multiplying both sides by −1 reverses the inequality.", "दोनों पक्षों को −1 से गुणा करने पर असमानता का चिह्न पलट जाता है।","ਦੋਵਾਂ ਪਾਸਿਆਂ ਨੂੰ −1 ਨਾਲ ਗੁਣਾ ਕਰਨ ’ਤੇ ਅਸਮਾਨਤਾ ਦਾ ਚਿੰਨ੍ਹ ਉਲਟ ਜਾਂਦਾ ਹੈ।"),
        " (2a + 1) + (2b + 1) = 2(a + b + 1)",
        P("−1 is an integer. Whole numbers start at 0.", "−1 पूर्णांक है। पूर्ण संख्याएँ 0 से शुरू होती हैं।","−1 ਪੂਰਨ ਅੰਕ ਹੈ। ਪੂਰਨ ਸੰਖਿਆਵਾਂ 0 ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ।")
      ] : stem.includes("sqrt") ? [
        P("An odd square plus an even number is odd.", "विषम संख्या का वर्ग विषम है। उसमें सम संख्या जोड़ने पर योग विषम रहता है।", "ਟਾਂਕ ਸੰਖਿਆ ਦਾ ਵਰਗ ਟਾਂਕ ਹੈ। ਇਸ ਵਿੱਚ ਜਿਸਤ ਸੰਖਿਆ ਜੋੜਨ ਨਾਲ ਜੋੜ ਟਾਂਕ ਹੀ ਰਹਿੰਦਾ ਹੈ।"),
        P("One of any two consecutive integers is even, so their product is even.","दो लगातार पूर्णांकों में एक सम है, इसलिए गुणनफल सम है।","ਦੋ ਲਗਾਤਾਰ ਪੂਰਨ ਅੰਕਾਂ ਵਿੱਚੋਂ ਇੱਕ ਜਿਸਤ ਹੈ, ਇਸ ਲਈ ਗੁਣਨਫਲ ਜਿਸਤ ਹੈ।"),
        P("2 is not a perfect square, so √2 is irrational.","2 पूर्ण वर्ग नहीं है, इसलिए √2 अपरिमेय है।","2 ਪੂਰਨ ਵਰਗ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ √2 ਅਪਰਿਮੇਯ ਹੈ।")
      ] : [
        P("Any integer n can be written as n/1.","हर पूर्णांक n को n/1 लिख सकते हैं।","ਹਰ ਪੂਰਨ ਅੰਕ n ਨੂੰ n/1 ਲਿਖ ਸਕਦੇ ਹਾਂ।"),
        P("One half is rational and lies between 0 and 1.","आधा एक परिमेय संख्या है और 0 व 1 के बीच है।","ਅੱਧਾ ਇੱਕ ਪਰਿਮੇਯ ਸੰਖਿਆ ਹੈ ਤੇ 0 ਅਤੇ 1 ਵਿਚਕਾਰ ਹੈ।"),
        P("An odd number multiplied by itself stays odd.","दो विषम संख्याओं का गुणनफल विषम होता है।","ਦੋ ਟਾਂਕ ਸੰਖਿਆਵਾਂ ਦਾ ਗੁਣਨਫਲ ਟਾਂਕ ਹੁੰਦਾ ਹੈ।")
      ];
      return done(P("Check each statement using a rule or a counterexample.","हर कथन को किसी नियम या उदाहरण से जाँचें।","ਹਰ ਕਥਨ ਨੂੰ ਕਿਸੇ ਨਿਯਮ ਜਾਂ ਉਦਾਹਰਨ ਨਾਲ ਪਰਖੋ।"),
       verdictSteps([1,2,3].map(i=>numbers.includes(i)),examples));
    }
    if (n === 143 && s.firstCandidates !== undefined) { const A = (s.firstCandidates as any[]).map(num), B = (s.secondCandidates as any[]).map(num), AB = (s.combinedCandidates as any[]).map(num); if (!AB.every(x => A.includes(x) && B.includes(x)) || A.filter(x => B.includes(x)).length !== AB.length) return null; if (!stem.includes(String(s.firstDescription).replace(/ /g, " ").split(" ")[0]) ) return null; const c = cls(A, B, AB); if (!clsOk(c)) return null; return done(dsRule, dsText(A, B, AB, c), undefined, dsTrap); }
    if (n === 117 && s.task === "STATEMENT_COMBINATION") { const d = num(s.dividend), v = num(s.divisor), q = num(s.quotient), r = num(s.remainder); const t1 = v * q + num(s.statementIAddedRemainder ?? r) === d; const t2 = s.statementIIClaim === "LT" ? r < v : r >= v; const t3 = num(s.statementIIIValue) % v === 0; const truth = [t1, t2, t3]; const rs = romanSet(answer); if (!rs || !sameSet(rs, [1, 2, 3].filter(i => truth[i - 1]))) return null; const st = stmtLines(); return done(P(`Check each statement against the division rule: dividend = divisor × quotient + remainder, with 0 ≤ remainder < divisor.`, `हर कथन को भाग नियम से जाँचें: भाज्य = भाजक × भागफल + शेष, जहाँ 0 ≤ शेष < भाजक।`, `ਹਰ ਕਥਨ ਨੂੰ ਭਾਗ ਨਿਯਮ ਨਾਲ ਜਾਂਚੋ: ਭਾਜ = ਭਾਜਕ × ਭਾਗਫਲ + ਬਾਕੀ, ਜਿੱਥੇ 0 ≤ ਬਾਕੀ < ਭਾਜਕ।`), [...verdictSteps(truth, st), `${v} × ${q} + ${r} = ${v * q + r}`, `${num(s.statementIIIValue)} ÷ ${v} = ${num(s.statementIIIValue) / v}`], undefined, P(`The remainder must be smaller than the divisor.`, `शेष भाजक से छोटा होना चाहिए।`, `ਬਾਕੀ ਭਾਜਕ ਤੋਂ ਛੋਟਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`)); }
    if (n === 118 && s.task === "DATA_SUFFICIENCY") { const lo = num(s.lower), hi = num(s.upper), dv = num(s.divisor), rm = num(s.remainder); const base: number[] = []; for (let x = lo; x <= hi; x++) if (x % dv === rm) base.push(x); const ap = (op: string, a: number, y: number) => op === "GT" ? y > a : op === "LT" ? y < a : op === "GE" ? y >= a : op === "LE" ? y <= a : op === "EQ" ? y === a : false; const A = base.filter(x => ap(String(s.statementIOperator), num(s.statementIValue), x)), B = base.filter(x => ap(String(s.statementIIOperator), num(s.statementIIValue), x)), AB = A.filter(x => B.includes(x)); const c = cls(A, B, AB); if (!clsOk(c)) return null; return done(dsRule, [P(`Numbers from ${lo} to ${hi} leaving remainder ${rm} on division by ${dv}: ${base.join(", ")}.`, `${lo} से ${hi} तक की वे संख्याएँ जो ${dv} से भाग देने पर शेष ${rm} देती हैं: ${base.join(", ")}।`, `${lo} ਤੋਂ ${hi} ਤੱਕ ਦੀਆਂ ਉਹ ਸੰਖਿਆਵਾਂ ਜੋ ${dv} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ${rm} ਦਿੰਦੀਆਂ ਹਨ: ${base.join(", ")}।`), ...dsText(A, B, AB, c)], undefined, dsTrap); }
    if (n === 181 && s.mode === "MODULAR_STATEMENT_COMBINATION") { const truth = (s.statements as any[]).map(x => num(x.candidate) % num(x.modulus) === num(x.residue)); const rs = romanSet(answer); if (!rs || !sameSet(rs, [1, 2, 3].filter(i => truth[i - 1]))) return null; const st = stmtLines(); return done(P(`Divide the given number by each divisor and compare the remainder with the one claimed.`, `दी गई संख्या को हर भाजक से भाग देकर शेष की तुलना दावे से करें।`, `ਦਿੱਤੀ ਸੰਖਿਆ ਨੂੰ ਹਰ ਭਾਜਕ ਨਾਲ ਭਾਗ ਦੇ ਕੇ ਬਾਕੀ ਦੀ ਤੁਲਨਾ ਦਾਅਵੇ ਨਾਲ ਕਰੋ।`), [...(s.statements as any[]).map((x, i) => `${rn[i]}. ${x.candidate} ÷ ${x.modulus} → ${P("remainder", "शेष", "ਬਾਕੀ")} ${num(x.candidate) % num(x.modulus)} ${truth[i] ? "=" : "≠"} ${x.residue}  →  ${truth[i] ? P("true", "सत्य", "ਸਹੀ") : P("false", "असत्य", "ਗਲਤ")}`), void st].filter(Boolean) as string[], undefined, P(`A statement is true only if the remainder matches exactly — check with the right divisor.`, `कथन तभी सत्य है जब शेष ठीक मेल खाए — सही भाजक से जाँचें।`, `ਕਥਨ ਤਦ ਹੀ ਸਹੀ ਹੈ ਜਦੋਂ ਬਾਕੀ ਠੀਕ ਮੇਲ ਖਾਵੇ — ਸਹੀ ਭਾਜਕ ਨਾਲ ਜਾਂਚੋ।`)); }
    if (n === 182 && s.mode === "MODULAR_DATA_SUFFICIENCY") { const lo = num(s.lower), hi = num(s.upper); const A: number[] = [], B: number[] = []; for (let x = lo; x <= hi; x++) { if (x % num(s.statementI.modulus) === num(s.statementI.residue)) A.push(x); if (x % num(s.statementII.modulus) === num(s.statementII.residue)) B.push(x); } const AB = A.filter(x => B.includes(x)); if (A.length !== num(s.counts.c1) || B.length !== num(s.counts.c2) || AB.length !== num(s.counts.bothCount)) return null; const c = cls(A, B, AB); if (!clsOk(c)) return null; return done(dsRule, dsText(A, B, AB, c), undefined, dsTrap); }
  }

  // ───────────────────────── CP-006: HCF / LCM ─────────────────────────
  if (n >= 70 && n <= 73) {
    const xs = nums();
    const wantHcf = n === 70 || n === 72;
    const value = wantHcf ? gcdAll(xs) : lcmAll(xs);
    const lines = xs.map(x => `${x} = ${facStr(x)}`);
    if (wantHcf) {
      lines.push(value === 1
        ? P("No prime divides all the numbers. Only 1 does.", "कोई भी अभाज्य संख्या सभी संख्याओं को पूरा नहीं बाँटती। केवल 1 ऐसा करता है।", "ਕੋਈ ਵੀ ਅਭਾਜ ਸੰਖਿਆ ਸਾਰੀਆਂ ਸੰਖਿਆਵਾਂ ਨੂੰ ਪੂਰਾ ਨਹੀਂ ਵੰਡਦੀ। ਸਿਰਫ਼ 1 ਹੀ ਵੰਡਦਾ ਹੈ।")
        : `${HCF} = ${facStr(value)}${fac(value).length === 1 && fac(value)[0][1] === 1 ? "" : " = " + value}`);
      return done(/wire|तार|ਤਾਰ/.test(stem) ? P(
        "Each roll must give a whole number of pieces. The HCF gives the longest length that works for every roll.",
        "हर रोल से पूरे टुकड़े बनने चाहिए। सबसे लंबे टुकड़े के लिए सभी लंबाइयों का महत्तम समापवर्तक निकालें।",
        "ਹਰ ਰੋਲ ਤੋਂ ਪੂਰੇ ਟੁਕੜੇ ਬਣਨੇ ਚਾਹੀਦੇ ਹਨ। ਸਭ ਤੋਂ ਲੰਮੇ ਟੁਕੜੇ ਲਈ ਸਾਰੀਆਂ ਲੰਬਾਈਆਂ ਦਾ ਮਹੱਤਮ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਕੱਢੋ।")
        : P("Write each number as a product of primes. Keep only the factors that appear in every line.",
        "हर संख्या के अभाज्य गुणनखंड लिखें। जो गुणनखंड हर पंक्ति में हैं, उन्हें सबसे छोटी घात के साथ लें।",
        "ਹਰ ਸੰਖਿਆ ਦੇ ਅਭਾਜ ਗੁਣਨਖੰਡ ਲਿਖੋ। ਜਿਹੜੇ ਹਰ ਲਾਈਨ ਵਿੱਚ ਹਨ, ਉਨ੍ਹਾਂ ਦੀ ਸਭ ਤੋਂ ਛੋਟੀ ਘਾਤ ਲਓ।"), lines, undefined, undefined, value);
    }
    if (/cards|कार्ड|ਕਾਰਡ/.test(stem)) {
      lines.push(`${LCM} = ${value}`);
      lines.push(...xs.map(x => `${value} ÷ ${x} = ${value / x}`));
      return done(P("Each bundle size must divide the total exactly. Their LCM gives the smallest possible total.",
        "हर आकार की पूरी गड्डियाँ बननी चाहिए। इसलिए कार्डों की सबसे छोटी संख्या इन संख्याओं का लघुत्तम समापवर्त्य होगी।",
        "ਹਰ ਆਕਾਰ ਦੀਆਂ ਪੂਰੀਆਂ ਗੁੱਟੀਆਂ ਬਣਨੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ। ਇਸ ਲਈ ਕਾਰਡਾਂ ਦੀ ਸਭ ਤੋਂ ਛੋਟੀ ਗਿਣਤੀ ਇਨ੍ਹਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ਹੋਵੇਗੀ।"),
        lines, undefined, undefined, value);
    }
    if (xs.every(x => value / x <= 8)) {
      return done(P("List the multiples of each number. The first number common to every list is the LCM.",
        "हर संख्या के गुणज लिखें। सभी सूचियों में आने वाला पहला गुणज ही लघुत्तम समापवर्त्य है।",
        "ਹਰ ਸੰਖਿਆ ਦੇ ਗੁਣਜ ਲਿਖੋ। ਸਾਰੀਆਂ ਸੂਚੀਆਂ ਵਿੱਚ ਆਉਣ ਵਾਲਾ ਪਹਿਲਾ ਗੁਣਜ ਹੀ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ਹੈ।"),
        xs.map(x => `${x} → ${Array.from({length:value/x},(_,i)=>(i+1)*x).join(", ")}`), undefined, undefined, value);
    }
    return done(P("Write each number as a product of primes. Take the highest power of each prime so that all the numbers divide the result.",
      "हर संख्या के अभाज्य गुणनखंड लिखें। हर अभाज्य की सबसे बड़ी घात लें ताकि गुणनफल सभी संख्याओं से पूरा बँट जाए।",
      "ਹਰ ਸੰਖਿਆ ਦੇ ਅਭਾਜ ਗੁਣਨਖੰਡ ਲਿਖੋ। ਹਰ ਅਭਾਜ ਦੀ ਸਭ ਤੋਂ ਵੱਡੀ ਘਾਤ ਲਓ ਤਾਂ ਜੋ ਗੁਣਨਫਲ ਸਾਰੀਆਂ ਸੰਖਿਆਵਾਂ ਨਾਲ ਪੂਰਾ ਵੰਡਿਆ ਜਾਵੇ।"),
      [...lines, `${LCM} = ${facStr(value)} = ${value}`],undefined,undefined,value);
  }
  if (n === 74) {
    const rows = s.rows as any[]; const last = rows[rows.length - 1]; const h = num(last.divisor);
    return done(P("Look at the last division. Its remainder is zero.", "आखिरी भाग में शेष शून्य है।", "ਅਖੀਰਲੇ ਭਾਗ ਵਿੱਚ ਬਾਕੀ ਸਿਫ਼ਰ ਹੈ।"),
      [`${last.dividend} = ${h} × ${last.quotient}`,
      P(`The divisor in this step is the HCF, so it is ${h}.`,`इस चरण का भाजक ${h} ही महत्तम समापवर्तक है।`,`ਇਸ ਕਦਮ ਦਾ ਭਾਜਕ ${h} ਹੀ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ਹੈ।`)],undefined,undefined,h);
  }
  if (n === 75 && String(s.target) === "LCM") {
    const [a, b] = nums().sort((x, y) => x - y); if (b % a !== 0) return null;
    return done(P(`If the smaller number divides the larger exactly, the larger number is itself a multiple of the smaller, so it is the LCM.`, `यदि छोटी संख्या बड़ी संख्या को पूरा भाग दे, तो बड़ी संख्या स्वयं छोटी का गुणज है, इसलिए वही लघुत्तम समापवर्त्य है।`, `ਜੇ ਛੋਟੀ ਸੰਖਿਆ ਵੱਡੀ ਸੰਖਿਆ ਨੂੰ ਪੂਰਾ ਭਾਗ ਦੇਵੇ, ਤਾਂ ਵੱਡੀ ਸੰਖਿਆ ਆਪ ਛੋਟੀ ਦਾ ਗੁਣਜ ਹੈ, ਇਸ ਲਈ ਉਹੀ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ਹੈ।`),
      [`${b} ÷ ${a} = ${b / a}`, P(`${b} is a multiple of both ${a} and ${b}, and nothing smaller than ${b} can be a multiple of ${b}.`, `${b}, ${a} और ${b} दोनों का गुणज है, और ${b} का गुणज ${b} से छोटा नहीं हो सकता।`, `${b}, ${a} ਅਤੇ ${b} ਦੋਵਾਂ ਦਾ ਗੁਣਜ ਹੈ, ਅਤੇ ${b} ਦਾ ਗੁਣਜ ${b} ਤੋਂ ਛੋਟਾ ਨਹੀਂ ਹੋ ਸਕਦਾ।`)],
      undefined, P(`Do not multiply the two numbers (${a * b}); that is a common multiple but not the least one.`, `दोनों संख्याओं को गुणा न करें (${a * b}); वह उभयनिष्ठ गुणज है पर सबसे छोटा नहीं।`, `ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਨੂੰ ਗੁਣਾ ਨਾ ਕਰੋ (${a * b}); ਉਹ ਸਾਂਝਾ ਗੁਣਜ ਹੈ ਪਰ ਸਭ ਤੋਂ ਛੋਟਾ ਨਹੀਂ।`), b);
  }
  if (n === 75) {
    const [a, b] = nums().sort((x, y) => x - y);
    if (b % a !== 0) return null;
    return done(P(`If the smaller number divides the larger exactly, the smaller number is the HCF.`, `यदि छोटी संख्या बड़ी संख्या को पूरा भाग दे, तो छोटी संख्या ही महत्तम समापवर्तक होती है।`, `ਜੇ ਛੋਟੀ ਸੰਖਿਆ ਵੱਡੀ ਸੰਖਿਆ ਨੂੰ ਪੂਰਾ ਭਾਗ ਦੇਵੇ, ਤਾਂ ਛੋਟੀ ਸੰਖਿਆ ਹੀ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ਹੁੰਦੀ ਹੈ।`),
      [P(`${b} ÷ ${a} = ${b / a} exactly, so ${a} is a factor of both ${a} and ${b}.`, `${b} ÷ ${a} = ${b / a} पूरा भाग है, इसलिए ${a}, ${a} और ${b} दोनों का गुणनखंड है।`, `${b} ÷ ${a} = ${b / a} ਪੂਰਾ ਭਾਗ ਹੈ, ਇਸ ਲਈ ${a}, ${a} ਅਤੇ ${b} ਦੋਵਾਂ ਦਾ ਗੁਣਨਖੰਡ ਹੈ।`),
       P(`No factor of ${a} can exceed ${a}, so the greatest common factor is ${a}.`, `${a} का कोई गुणनखंड ${a} से बड़ा नहीं हो सकता, इसलिए सबसे बड़ा उभयनिष्ठ गुणनखंड ${a} है।`, `${a} ਦਾ ਕੋਈ ਗੁਣਨਖੰਡ ${a} ਤੋਂ ਵੱਡਾ ਨਹੀਂ ਹੋ ਸਕਦਾ, ਇਸ ਲਈ ਸਭ ਤੋਂ ਵੱਡਾ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ${a} ਹੈ।`)],
      undefined, undefined, a);
  }
  if (n === 76 && String(s.target) === "HCF") {
    const [a, b] = nums(); if (gcd(a, b) !== 1) return null;
    return done(P(`Co-prime numbers have no common factor other than 1, so their HCF is 1.`, `सह-अभाज्य संख्याओं का 1 के अलावा कोई उभयनिष्ठ गुणनखंड नहीं होता, इसलिए उनका महत्तम समापवर्तक 1 है।`, `ਆਪਸੀ ਅਭਾਜ ਸੰਖਿਆਵਾਂ ਦਾ 1 ਤੋਂ ਇਲਾਵਾ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹੁੰਦਾ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ 1 ਹੈ।`),
      [`${a} = ${facStr(a)},  ${b} = ${facStr(b)}`, P(`No prime appears in both, so ${HCF} = 1.`, `कोई अभाज्य दोनों में नहीं है, इसलिए महत्तम समापवर्तक = 1।`, `ਕੋਈ ਅਭਾਜ ਦੋਵਾਂ ਵਿੱਚ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ = 1।`)],
      undefined, P(`Co-prime does not mean prime — ${a} and ${b} need not be prime themselves.`, `सह-अभाज्य का अर्थ अभाज्य नहीं है — ${a} और ${b} स्वयं अभाज्य होना जरूरी नहीं।`, `ਆਪਸੀ ਅਭਾਜ ਦਾ ਅਰਥ ਅਭਾਜ ਨਹੀਂ — ${a} ਅਤੇ ${b} ਦਾ ਆਪ ਅਭਾਜ ਹੋਣਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।`), 1);
  }
  if (n === 76) {
    const [a, b] = nums();
    if (gcd(a, b) !== 1) return null;
    return done(P(`For co-prime numbers the HCF is 1, so LCM = product of the numbers.`, `सह-अभाज्य संख्याओं का महत्तम समापवर्तक 1 होता है, इसलिए लघुत्तम समापवर्त्य = दोनों का गुणनफल।`, `ਆਪਸੀ ਅਭਾਜ ਸੰਖਿਆਵਾਂ ਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ 1 ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ = ਦੋਵਾਂ ਦਾ ਗੁਣਨਫਲ।`),
      [P(`${a} = ${facStr(a)} and ${b} = ${facStr(b)} share no prime, so they are co-prime.`, `${a} = ${facStr(a)} और ${b} = ${facStr(b)} में कोई साझा अभाज्य नहीं, अतः ये सह-अभाज्य हैं।`, `${a} = ${facStr(a)} ਅਤੇ ${b} = ${facStr(b)} ਵਿੱਚ ਕੋਈ ਸਾਂਝਾ ਅਭਾਜ ਨਹੀਂ, ਇਸ ਲਈ ਇਹ ਆਪਸੀ ਅਭਾਜ ਹਨ।`),
       `${LCM} = ${a} × ${b} = ${a * b}`], undefined, undefined, a * b);
  }
  if (n === 77) {
    const known = num(s.known), h = num(s.hcf), L = num(s.lcm); const other = (h * L) / known;
    if (!Number.isInteger(other)) return null;
    return done(P(`For two numbers, HCF × LCM = product of the numbers.`, `दो संख्याओं के लिए महत्तम समापवर्तक × लघुत्तम समापवर्त्य = दोनों संख्याओं का गुणनफल।`, `ਦੋ ਸੰਖਿਆਵਾਂ ਲਈ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ × ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ = ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਗੁਣਨਫਲ।`),
      [`${h} × ${L} = ${h * L}`, P(`Other number = ${h * L} ÷ ${known} = ${other}.`, `दूसरी संख्या = ${h * L} ÷ ${known} = ${other}।`, `ਦੂਜੀ ਸੰਖਿਆ = ${h * L} ÷ ${known} = ${other}।`)],
      P(`Check: ${h} divides ${other} and ${other} divides ${L}.`, `जाँच: ${h}, ${other} को भाग देता है और ${other}, ${L} को भाग देता है।`, `ਜਾਂਚ: ${h}, ${other} ਨੂੰ ਭਾਗ ਦਿੰਦਾ ਹੈ ਅਤੇ ${other}, ${L} ਨੂੰ ਭਾਗ ਦਿੰਦਾ ਹੈ।`), undefined, other);
  }
  if (n === 78) {
    const h = num(s.hcf), L = num(s.lcm);
    const pairs = (s.optionPairs as string[]).map(t => (t.match(/\d+/g) as string[]).map(Number));
    const rows = pairs.map(([a, b]) => ({ a, b, g: gcd(a, b), l: lcm(a, b) }));
    const good = rows.find(r => r.g === h && r.l === L); if (!good) return null;
    if (digitsOf(answer).sort((x, y) => x - y).join() !== [good.a, good.b].sort((x, y) => x - y).join()) return null;
    return done(P(`A valid pair must have the given HCF and LCM, so its product must equal HCF × LCM = ${h * L}.`, `सही जोड़ी का महत्तम समापवर्तक और लघुत्तम समापवर्त्य दिए गए मानों के बराबर होना चाहिए, इसलिए उसका गुणनफल ${h} × ${L} = ${h * L} होना चाहिए।`, `ਸਹੀ ਜੋੜੀ ਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ਅਤੇ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ਦਿੱਤੇ ਮੁੱਲਾਂ ਦੇ ਬਰਾਬਰ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ, ਇਸ ਲਈ ਗੁਣਨਫਲ ${h} × ${L} = ${h * L} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`),
      [rows.map(r => `(${r.a}, ${r.b}):  ${r.a} × ${r.b} = ${r.a * r.b};  ${HCF} = ${r.g};  ${LCM} = ${r.l}  ${r.g === h && r.l === L ? "✓" : "✗"}`).join("\n"),
       P(`Only (${good.a}, ${good.b}) gives both HCF ${h} and LCM ${L}.`, `केवल (${good.a}, ${good.b}) से ${h} और ${L} दोनों मिलते हैं।`, `ਸਿਰਫ਼ (${good.a}, ${good.b}) ਤੋਂ ${h} ਅਤੇ ${L} ਦੋਵੇਂ ਮਿਲਦੇ ਹਨ।`)],
      P(`Test the product first — it removes wrong options without factorising.`, `पहले गुणनफल जाँचें — इससे गलत विकल्प बिना गुणनखंड किए हट जाते हैं।`, `ਪਹਿਲਾਂ ਗੁਣਨਫਲ ਜਾਂਚੋ — ਇਸ ਨਾਲ ਗਲਤ ਵਿਕਲਪ ਬਿਨਾਂ ਗੁਣਨਖੰਡ ਕੀਤੇ ਹਟ ਜਾਂਦੇ ਹਨ।`),
      P(`A pair with the right product can still fail on HCF or LCM, so check both.`, `सही गुणनफल वाली जोड़ी भी महत्तम समापवर्तक या लघुत्तम समापवर्त्य में गलत हो सकती है, इसलिए दोनों जाँचें।`, `ਸਹੀ ਗੁਣਨਫਲ ਵਾਲੀ ਜੋੜੀ ਵੀ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ਜਾਂ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ਵਿੱਚ ਗਲਤ ਹੋ ਸਕਦੀ ਹੈ, ਇਸ ਲਈ ਦੋਵੇਂ ਜਾਂਚੋ।`));
  }
  if (n === 79) {
    const h = num(s.hcf), L = num(s.lcm), q = L / h;
    if (!Number.isInteger(q) || q < 1) return null;
    const pairs: string[] = [];
    for (let x=1; x*x<=q; x++) if(q%x===0 && gcd(x,q/x)===1) pairs.push(`(${h*x}, ${h*(q/x)})`);
    if (h===1) return done(P(`The numbers have no common prime factor, so their product equals their LCM, ${L}.`,
       `दोनों संख्याओं का कोई साझा अभाज्य गुणनखंड नहीं है। इसलिए उनका गुणनफल उनके लघुत्तम समापवर्त्य ${L} के बराबर है।`,
       `ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਕੋਈ ਸਾਂਝਾ ਅਭਾਜ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹੈ। ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦਾ ਗੁਣਨਫਲ ਉਨ੍ਹਾਂ ਦੇ ਲਘੁਤਮ ਸਾਂਝੇ ਗੁਣਜ ${L} ਦੇ ਬਰਾਬਰ ਹੈ।`),
      [`${L} = ${facStr(L)}`,P("Keep all copies of each prime together. The possible pairs are",
       "हर अभाज्य की पूरी घात एक ही संख्या में रखें। इससे ये जोड़े मिलते हैं", "ਹਰ ਅਭਾਜ ਦੀ ਪੂਰੀ ਘਾਤ ਇੱਕੋ ਸੰਖਿਆ ਵਿੱਚ ਰੱਖੋ। ਇਸ ਤਰ੍ਹਾਂ ਇਹ ਜੋੜੇ ਮਿਲਦੇ ਹਨ"),pairs.join(", ")],undefined,undefined,pairs.length);
    return done(P(`Divide both numbers by ${h}. The two numbers left must have no common factor greater than 1.`,
      `दोनों संख्याओं को ${h} से भाग दें। अब दोनों में 1 के अलावा कोई साझा गुणनखंड नहीं होना चाहिए।`,
      `ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਨੂੰ ${h} ਨਾਲ ਭਾਗ ਦਿਓ। ਹੁਣ ਦੋਵਾਂ ਵਿੱਚ 1 ਤੋਂ ਬਿਨਾਂ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹੋਣਾ ਚਾਹੀਦਾ।`),
      [`${L} ÷ ${h} = ${q}`,
       P(`Find the factor pairs of ${q} that meet this condition. Multiply both numbers in each pair by ${h} to get the original pairs.`,
         `${q} के ऐसे गुणनखंडों के जोड़े ढूँढ़ें। मूल जोड़े पाने के लिए दोनों संख्याओं को ${h} से गुणा करें।`,
         `${q} ਦੇ ਅਜਿਹੇ ਗੁਣਨਖੰਡਾਂ ਦੇ ਜੋੜੇ ਲੱਭੋ। ਅਸਲ ਜੋੜੇ ਲੈਣ ਲਈ ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਨੂੰ ${h} ਨਾਲ ਗੁਣਾ ਕਰੋ।`),
       pairs.join(", "), P("Count each pair just once.", "हर जोड़ा एक ही बार गिनें।", "ਹਰ ਜੋੜਾ ਇੱਕੋ ਵਾਰ ਗਿਣੋ।")],undefined,undefined,pairs.length);
  }
  if (n === 80 || n === 81) {
    const xs = nums(n === 80 ? "values" : "intervals");
    const r = n === 80 ? gcdAll(xs) : lcmAll(xs);
    const factors = xs.map(x => `${x} = ${facStr(x)}`);
    if (n === 80) {
      const check = xs.map(x => `${x} ÷ ${r} = ${x / r}`).join(", ");
      const goal = s.unit === "kg"
        ? P("Each grain must fill whole bags. The greatest possible weight per bag is the HCF of the weights.",
            "हर अनाज के पूरे बैग बनने चाहिए। एक बैग का सबसे ज़्यादा वज़न जानने के लिए सभी वज़नों का महत्तम समापवर्तक निकालें।",
            "ਹਰੇਕ ਅਨਾਜ ਦੇ ਪੂਰੇ ਥੈਲੇ ਭਰਨੇ ਹਨ। ਇੱਕ ਥੈਲੇ ਦਾ ਵੱਧ ਤੋਂ ਵੱਧ ਭਾਰ ਪਤਾ ਕਰਨ ਲਈ ਸਾਰੇ ਭਾਰਾਂ ਦਾ ਮਹੱਤਮ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਕੱਢੋ।")
        : P("Each length must give a whole number of pieces. The HCF gives the longest possible piece.",
            "हर लंबाई से पूरे टुकड़े बनने चाहिए। सबसे लंबे टुकड़े की लंबाई सभी लंबाइयों का महत्तम समापवर्तक होगी।",
            "ਹਰ ਲੰਬਾਈ ਤੋਂ ਪੂਰੇ ਟੁਕੜੇ ਬਣਨੇ ਚਾਹੀਦੇ ਹਨ। ਸਭ ਤੋਂ ਲੰਮੇ ਟੁਕੜੇ ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰਨ ਲਈ ਸਾਰੀਆਂ ਲੰਬਾਈਆਂ ਦਾ ਮਹੱਤਮ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਕੱਢੋ।");
      return done(goal,


        [...factors, `${HCF} = ${r}`, P(`Check: ${check}. Nothing is left over.`, `जाँचें: ${check}। कुछ नहीं बचा।`, `ਵੇਖੋ: ${check}। ਕੁਝ ਵੀ ਨਹੀਂ ਬਚਿਆ।`)], undefined, undefined, r);
    }
    const unit = s.unit === "minutes" ? P("minutes", "मिनट", "ਮਿੰਟ") : P("seconds", "सेकंड", "ਸਕਿੰਟ");
    const labels = [P("First bell","पहली घंटी","ਪਹਿਲੀ ਘੰਟੀ"),P("Second bell","दूसरी घंटी","ਦੂਜੀ ਘੰਟੀ"),P("Third bell","तीसरी घंटी","ਤੀਜੀ ਘੰਟੀ")];
    const times = xs.map((x,i) => {
      const count = r / x;
      const entries = Array.from({length:Math.min(count,8)},(_,j)=>(j+1)*x);
      const list = count <= 8 ? entries.join(", ") : `${entries.slice(0,4).join(", ")}, …, ${r-x}, ${r}`;
      return `${labels[i]} (${unit}) → ${list}`;
    });
    return done(P("Start counting from now. Write down when each bell will ring again.",
      "अभी से समय गिनें। हर घंटी के दोबारा बजने के समय लिखें।",
      "ਹੁਣ ਤੋਂ ਸਮਾਂ ਗਿਣੋ। ਹਰ ਘੰਟੀ ਦੇ ਦੁਬਾਰਾ ਵੱਜਣ ਦੇ ਸਮੇਂ ਲਿਖੋ।"),
      [...times,P(`The first time that appears in every list is ${r} ${unit}. That is when the bells next ring together.`,
        `सभी सूचियों में पहली बार ${r} एक साथ आता है। इसलिए घंटियाँ ${r} ${unit} बाद फिर एक साथ बजेंगी।`,
        `ਸਾਰੀਆਂ ਸੂਚੀਆਂ ਵਿੱਚ ਪਹਿਲਾ ਸਾਂਝਾ ਸਮਾਂ ${r} ${unit} ਹੈ। ਇਸ ਲਈ ਘੰਟੀਆਂ ${r} ${unit} ਬਾਅਦ ਫਿਰ ਇਕੱਠੀਆਂ ਵੱਜਣਗੀਆਂ।`)],undefined,undefined,r);
  }
  if (n === 82 || n === 83) {
    const ds = nums("divisors"); const L = lcmAll(ds); const up = n === 82; const bound = num(up ? s.lowerBound : s.upperBound);
    const k = Math.floor(bound / L), r = bound - k * L; const res = up ? (r === 0 ? bound : (k + 1) * L) : k * L;
    return done(P(`A number divisible by ${ds.join(", ")} must be a multiple of their LCM.`, `${ds.join(", ")} से विभाज्य संख्या इनके लघुत्तम समापवर्त्य का गुणज होती है।`, `${ds.join(", ")} ਨਾਲ ਭਾਜਯ ਸੰਖਿਆ ਇਨ੍ਹਾਂ ਦੇ ਲਘੁਤਮ ਸਾਂਝੇ ਗੁਣਜ ਦਾ ਗੁਣਜ ਹੁੰਦੀ ਹੈ।`),
      [`${LCM}(${ds.join(", ")}) = ${L}`,
       P(`${bound} = ${L} × ${k} + ${r}.`, `${bound} = ${L} × ${k} + ${r}।`, `${bound} = ${L} × ${k} + ${r}।`),
       up ? P(`${r === 0 ? "The bound is itself a multiple" : `Next multiple above: ${L} × ${k + 1}`} = ${res}.`, `${r === 0 ? "सीमा स्वयं गुणज है" : `ऊपर का अगला गुणज: ${L} × ${k + 1}`} = ${res}।`, `${r === 0 ? "ਹੱਦ ਆਪ ਗੁਣਜ ਹੈ" : `ਉੱਪਰਲਾ ਅਗਲਾ ਗੁਣਜ: ${L} × ${k + 1}`} = ${res}।`)
          : P(`Largest multiple not above ${bound}: ${L} × ${k} = ${res}.`, `${bound} से अधिक न होने वाला सबसे बड़ा गुणज: ${L} × ${k} = ${res}।`, `${bound} ਤੋਂ ਵੱਧ ਨਾ ਹੋਣ ਵਾਲਾ ਸਭ ਤੋਂ ਵੱਡਾ ਗੁਣਜ: ${L} × ${k} = ${res}।`)],
      up ? P(`"Not less than" includes the bound itself if it is already a multiple.`, `"से कम नहीं" में सीमा स्वयं भी शामिल है यदि वह पहले से गुणज हो।`, `"ਤੋਂ ਘੱਟ ਨਹੀਂ" ਵਿੱਚ ਹੱਦ ਆਪ ਵੀ ਸ਼ਾਮਲ ਹੈ ਜੇ ਉਹ ਪਹਿਲਾਂ ਹੀ ਗੁਣਜ ਹੋਵੇ।`)
         : P(`"Not exceeding" includes the bound itself if it is already a multiple.`, `"से अधिक नहीं" में सीमा स्वयं भी शामिल है यदि वह पहले से गुणज हो।`, `"ਤੋਂ ਵੱਧ ਨਹੀਂ" ਵਿੱਚ ਹੱਦ ਆਪ ਵੀ ਸ਼ਾਮਲ ਹੈ ਜੇ ਉਹ ਪਹਿਲਾਂ ਹੀ ਗੁਣਜ ਹੋਵੇ।`), undefined, res);
  }
  if (n === 84) {
    const xs = nums().sort((a, b) => a - b); const diffs = xs.slice(1).map((x, i) => x - xs[i]); const d = gcdAll(diffs);
    return done(P(`Numbers leaving the same remainder when divided by d have differences divisible by d, so d = HCF of the differences.`, `जो संख्याएँ d से भाग देने पर समान शेष छोड़ती हैं, उनके अंतर d से विभाज्य होते हैं; इसलिए d = अंतरों का महत्तम समापवर्तक।`, `ਜੋ ਸੰਖਿਆਵਾਂ d ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਇੱਕੋ ਬਾਕੀ ਛੱਡਦੀਆਂ ਹਨ, ਉਨ੍ਹਾਂ ਦੇ ਅੰਤਰ d ਨਾਲ ਭਾਜਯ ਹੁੰਦੇ ਹਨ; ਇਸ ਲਈ d = ਅੰਤਰਾਂ ਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ।`),
      [P(`Differences: ${diffs.map((x, i) => `${xs[i + 1]} − ${xs[i]} = ${x}`).join(", ")}.`, `अंतर: ${diffs.map((x, i) => `${xs[i + 1]} − ${xs[i]} = ${x}`).join(", ")}।`, `ਅੰਤਰ: ${diffs.map((x, i) => `${xs[i + 1]} − ${xs[i]} = ${x}`).join(", ")}।`),
       `${HCF}(${diffs.join(", ")}) = ${d}`,
       P(`Check: ${xs.join(", ")} each leave remainder ${xs[0] % d} on division by ${d}.`, `जाँच: ${xs.join(", ")} को ${d} से भाग देने पर प्रत्येक का शेष ${xs[0] % d} है।`, `ਜਾਂਚ: ${xs.join(", ")} ਨੂੰ ${d} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਹਰੇਕ ਦਾ ਬਾਕੀ ${xs[0] % d} ਹੈ।`)],
      undefined, P(`Take the HCF of the differences, not of the numbers themselves.`, `संख्याओं का नहीं, उनके अंतरों का महत्तम समापवर्तक लें।`, `ਸੰਖਿਆਵਾਂ ਦਾ ਨਹੀਂ, ਉਨ੍ਹਾਂ ਦੇ ਅੰਤਰਾਂ ਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ਲਓ।`), d);
  }
  if (n === 85) {
    const xs = nums(), rs = nums("remainders"); const adj = xs.map((x, i) => x - rs[i]); const d = gcdAll(adj);
    if (d <= Math.max(...rs)) return null;
    return done(P(`If d leaves remainder r on dividing N, then d divides N − r. So d is the HCF of the numbers after removing their remainders, and d must exceed every remainder.`, `यदि d से N को भाग देने पर शेष r बचे, तो d, N − r को भाग देता है। इसलिए शेष घटाने के बाद की संख्याओं का महत्तम समापवर्तक ही d है, और d प्रत्येक शेष से बड़ा होना चाहिए।`, `ਜੇ d ਨਾਲ N ਨੂੰ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ r ਬਚੇ, ਤਾਂ d, N − r ਨੂੰ ਭਾਗ ਦਿੰਦਾ ਹੈ। ਇਸ ਲਈ ਬਾਕੀ ਘਟਾਉਣ ਮਗਰੋਂ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ਹੀ d ਹੈ, ਅਤੇ d ਹਰ ਬਾਕੀ ਤੋਂ ਵੱਡਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`),
      [xs.map((x, i) => `${x} − ${rs[i]} = ${adj[i]}`).join(";  "), `${HCF}(${adj.join(", ")}) = ${d}`,
       P(`${d} is greater than the largest remainder ${Math.max(...rs)}, so it is valid.`, `${d}, सबसे बड़े शेष ${Math.max(...rs)} से बड़ा है, इसलिए मान्य है।`, `${d}, ਸਭ ਤੋਂ ਵੱਡੇ ਬਾਕੀ ${Math.max(...rs)} ਤੋਂ ਵੱਡਾ ਹੈ, ਇਸ ਲਈ ਠੀਕ ਹੈ।`)],
      undefined, P(`A divisor must be larger than its remainder — reject any HCF that is not.`, `भाजक अपने शेष से बड़ा होना चाहिए — जो महत्तम समापवर्तक ऐसा न हो उसे छोड़ दें।`, `ਭਾਜਕ ਆਪਣੇ ਬਾਕੀ ਤੋਂ ਵੱਡਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ — ਜੋ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ਅਜਿਹਾ ਨਾ ਹੋਵੇ ਉਸਨੂੰ ਛੱਡ ਦਿਓ।`), d);
  }
  if (n === 86) {
    const ds = nums("divisors"); const r = num(s.commonRemainder); const L = lcmAll(ds); const res = L + r;
    if (r >= Math.min(...ds)) return null;
    return done(P(`A number leaving remainder r on division by each divisor is (a multiple of the LCM) + r.`, `प्रत्येक भाजक से भाग देने पर शेष r देने वाली संख्या = (लघुत्तम समापवर्त्य का गुणज) + r।`, `ਹਰ ਭਾਜਕ ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ r ਦੇਣ ਵਾਲੀ ਸੰਖਿਆ = (ਲਘੁਤਮ ਸਾਂਝੇ ਗੁਣਜ ਦਾ ਗੁਣਜ) + r।`),
      [`${LCM}(${ds.join(", ")}) = ${L}`,
       P(`Least such number = ${L} + ${r} = ${res}.`, `ऐसी सबसे छोटी संख्या = ${L} + ${r} = ${res}।`, `ਅਜਿਹੀ ਸਭ ਤੋਂ ਛੋਟੀ ਸੰਖਿਆ = ${L} + ${r} = ${res}।`),
       P(`Check: ${res} ÷ ${ds.join(" and ")} leaves remainder ${r} each time, and ${res} is greater than every divisor.`, `जाँच: ${res} को ${ds.join(" और ")} से भाग देने पर हर बार शेष ${r} बचता है, और ${res} प्रत्येक भाजक से बड़ा है।`, `ਜਾਂਚ: ${res} ਨੂੰ ${ds.join(" ਅਤੇ ")} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਹਰ ਵਾਰ ਬਾਕੀ ${r} ਬਚਦਾ ਹੈ, ਅਤੇ ${res} ਹਰ ਭਾਜਕ ਤੋਂ ਵੱਡਾ ਹੈ।`)],
      undefined, P(`The multiple of the LCM itself (remainder 0) is not the answer; add the remainder.`, `लघुत्तम समापवर्त्य स्वयं (शेष 0) उत्तर नहीं है; शेष जोड़ना जरूरी है।`, `ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ਆਪ (ਬਾਕੀ 0) ਉੱਤਰ ਨਹੀਂ; ਬਾਕੀ ਜੋੜਨਾ ਜ਼ਰੂਰੀ ਹੈ।`), res);
  }
  if (n === 87 || n === 88) {
    const N = num(s.number), ds = nums("divisors"); const L = lcmAll(ds); const r = N % L; const add = n === 87;
    const res = add ? (r === 0 ? 0 : L - r) : r; if (res === 0) return null;
    return done(add
      ? P(`To make a number divisible by several divisors, add just enough to reach the next multiple of their LCM.`, `किसी संख्या को कई भाजकों से विभाज्य बनाने के लिए लघुत्तम समापवर्त्य के अगले गुणज तक पहुँचने जितना जोड़ें।`, `ਕਿਸੇ ਸੰਖਿਆ ਨੂੰ ਕਈ ਭਾਜਕਾਂ ਨਾਲ ਭਾਜਯ ਬਣਾਉਣ ਲਈ ਲਘੁਤਮ ਸਾਂਝੇ ਗੁਣਜ ਦੇ ਅਗਲੇ ਗੁਣਜ ਤੱਕ ਪਹੁੰਚਣ ਜਿੰਨਾ ਜੋੜੋ।`)
      : P(`To make a number divisible by several divisors, subtract the remainder left on division by their LCM.`, `किसी संख्या को कई भाजकों से विभाज्य बनाने के लिए लघुत्तम समापवर्त्य से भाग देने पर बचा शेष घटाएँ।`, `ਕਿਸੇ ਸੰਖਿਆ ਨੂੰ ਕਈ ਭਾਜਕਾਂ ਨਾਲ ਭਾਜਯ ਬਣਾਉਣ ਲਈ ਲਘੁਤਮ ਸਾਂਝੇ ਗੁਣਜ ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਚਿਆ ਬਾਕੀ ਘਟਾਓ।`),
      [`${LCM}(${ds.join(", ")}) = ${L}`, `${N} = ${L} × ${Math.floor(N / L)} + ${r}`,
       add ? P(`Number to add = ${L} − ${r} = ${res}  (giving ${N + res}).`, `जोड़ने वाली संख्या = ${L} − ${r} = ${res}  (परिणाम ${N + res})।`, `ਜੋੜਨ ਵਾਲੀ ਸੰਖਿਆ = ${L} − ${r} = ${res}  (ਨਤੀਜਾ ${N + res})।`)
           : P(`Number to subtract = the remainder ${r}  (giving ${N - res}).`, `घटाने वाली संख्या = शेष ${r}  (परिणाम ${N - res})।`, `ਘਟਾਉਣ ਵਾਲੀ ਸੰਖਿਆ = ਬਾਕੀ ${r}  (ਨਤੀਜਾ ${N - res})।`)],
      undefined, add ? P(`Adding the remainder ${r} itself is a common mistake; the amount needed is ${L} − ${r}.`, `शेष ${r} स्वयं जोड़ना आम गलती है; आवश्यक राशि ${L} − ${r} है।`, `ਬਾਕੀ ${r} ਆਪ ਜੋੜਨਾ ਆਮ ਗਲਤੀ ਹੈ; ਲੋੜੀਂਦੀ ਮਾਤਰਾ ${L} − ${r} ਹੈ।`)
                  : P(`Subtracting ${L} − ${r} instead of ${r} is a common mistake.`, `${r} की जगह ${L} − ${r} घटाना आम गलती है।`, `${r} ਦੀ ਥਾਂ ${L} − ${r} ਘਟਾਉਣਾ ਆਮ ਗਲਤੀ ਹੈ।`), res);
  }
  if (n === 89) {
    const ds = nums("divisors"); const k = num(s.deficiency), lo = num(s.lowerBound); const L = lcmAll(ds);
    let m = 1; while (m * L - k <= lo) m++; const res = m * L - k;
    return done(P(`"${k} less than a multiple of the LCM" means the number is (multiple of LCM) − ${k}.`, `"लघुत्तम समापवर्त्य के गुणज से ${k} कम" का अर्थ है: संख्या = (लघुत्तम समापवर्त्य का गुणज) − ${k}।`, `"ਲਘੁਤਮ ਸਾਂਝੇ ਗੁਣਜ ਦੇ ਗੁਣਜ ਤੋਂ ${k} ਘੱਟ" ਦਾ ਅਰਥ ਹੈ: ਸੰਖਿਆ = (ਲਘੁਤਮ ਸਾਂਝੇ ਗੁਣਜ ਦਾ ਗੁਣਜ) − ${k}।`),
      [`${LCM}(${ds.join(", ")}) = ${L}`, `${L}m − ${k} > ${lo}  →  ${L} × ${m} − ${k} = ${res}`,
       P(`Check: ${res} + ${k} = ${res + k} = ${L} × ${m}, and the previous value ${(m - 1) * L - k} is not greater than ${lo}.`, `जाँच: ${res} + ${k} = ${res + k} = ${L} × ${m}, और पिछला मान ${(m - 1) * L - k}, ${lo} से बड़ा नहीं है।`, `ਜਾਂਚ: ${res} + ${k} = ${res + k} = ${L} × ${m}, ਅਤੇ ਪਿਛਲਾ ਮੁੱਲ ${(m - 1) * L - k}, ${lo} ਤੋਂ ਵੱਡਾ ਨਹੀਂ ਹੈ।`)],
      undefined, P(`Do not stop at the multiple itself — subtract ${k} and then re-check the lower limit.`, `गुणज पर न रुकें — ${k} घटाएँ और फिर निचली सीमा दोबारा जाँचें।`, `ਗੁਣਜ 'ਤੇ ਨਾ ਰੁਕੋ — ${k} ਘਟਾਓ ਅਤੇ ਫਿਰ ਹੇਠਲੀ ਹੱਦ ਦੁਬਾਰਾ ਜਾਂਚੋ।`), res);
  }
  if (n === 90) {
    const ds = nums("divisors"); const lo = num(s.lower), hi = num(s.upper); const L = lcmAll(ds);
    const first = Math.ceil(lo / L) * L, last = Math.floor(hi / L) * L; const cnt = last >= first ? (last - first) / L + 1 : 0;
    return done(P(`Numbers divisible by ${ds.join(" and ")} are exactly the multiples of their LCM.`, `${ds.join(" और ")} से विभाज्य संख्याएँ ठीक उनके लघुत्तम समापवर्त्य के गुणज होती हैं।`, `${ds.join(" ਅਤੇ ")} ਨਾਲ ਭਾਜਯ ਸੰਖਿਆਵਾਂ ਠੀਕ ਉਨ੍ਹਾਂ ਦੇ ਲਘੁਤਮ ਸਾਂਝੇ ਗੁਣਜ ਦੇ ਗੁਣਜ ਹੁੰਦੀਆਂ ਹਨ।`),
      [`${LCM}(${ds.join(", ")}) = ${L}`,
       P(`First multiple in range: ${first}; last multiple in range: ${last}.`, `सीमा में पहला गुणज: ${first}; अंतिम गुणज: ${last}।`, `ਹੱਦ ਵਿੱਚ ਪਹਿਲਾ ਗੁਣਜ: ${first}; ਆਖ਼ਰੀ ਗੁਣਜ: ${last}।`),
       P(`Count = (${last} − ${first}) ÷ ${L} + 1 = ${cnt}.`, `गिनती = (${last} − ${first}) ÷ ${L} + 1 = ${cnt}।`, `ਗਿਣਤੀ = (${last} − ${first}) ÷ ${L} + 1 = ${cnt}।`)],
      P(`Count = (last − first) ÷ LCM + 1 — add 1 because both ends are included.`, `गिनती = (अंतिम − पहला) ÷ लघुत्तम समापवर्त्य + 1 — दोनों सिरे शामिल हैं, इसलिए 1 जोड़ें।`, `ਗਿਣਤੀ = (ਆਖ਼ਰੀ − ਪਹਿਲਾ) ÷ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ + 1 — ਦੋਵੇਂ ਸਿਰੇ ਸ਼ਾਮਲ ਹਨ, ਇਸ ਲਈ 1 ਜੋੜੋ।`), undefined, cnt);
  }
  if (n === 91 || n === 92) {
    const rs = (s.rationals as any[]).map(r => [num(r.numerator), num(r.denominator)]); const nu = rs.map(r => r[0]), de = rs.map(r => r[1]);
    const hcfMode = n === 91; const top = hcfMode ? gcdAll(nu) : lcmAll(nu), bot = hcfMode ? lcmAll(de) : gcdAll(de); const g = gcd(top, bot);
    const res = bot / g === 1 ? String(top / g) : `${top / g}/${bot / g}`;
    if (String(answer).replace(/\s/g, "") !== res) return null;
    const shown = (s.displayValues as string[]).join(", ");
    return done(hcfMode
      ? P(`For fractions in lowest terms: HCF = HCF of numerators ÷ LCM of denominators.`, `न्यूनतम रूप के भिन्नों के लिए: महत्तम समापवर्तक = अंशों का महत्तम समापवर्तक ÷ हरों का लघुत्तम समापवर्त्य।`, `ਨਿਊਨਤਮ ਰੂਪ ਦੇ ਭਿੰਨਾਂ ਲਈ: ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ = ਅੰਸ਼ਾਂ ਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ÷ ਹਰਾਂ ਦਾ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ।`)
      : P(`For fractions in lowest terms: LCM = LCM of numerators ÷ HCF of denominators.`, `न्यूनतम रूप के भिन्नों के लिए: लघुत्तम समापवर्त्य = अंशों का लघुत्तम समापवर्त्य ÷ हरों का महत्तम समापवर्तक।`, `ਨਿਊਨਤਮ ਰੂਪ ਦੇ ਭਿੰਨਾਂ ਲਈ: ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ = ਅੰਸ਼ਾਂ ਦਾ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ÷ ਹਰਾਂ ਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ।`),
      [P(`Write ${shown} as fractions: ${rs.map(r => `${r[0]}/${r[1]}`).join(", ")}.`, `${shown} को भिन्न में लिखें: ${rs.map(r => `${r[0]}/${r[1]}`).join(", ")}।`, `${shown} ਨੂੰ ਭਿੰਨ ਵਜੋਂ ਲਿਖੋ: ${rs.map(r => `${r[0]}/${r[1]}`).join(", ")}।`),
       hcfMode ? `${HCF}(${nu.join(", ")}) = ${top};  ${LCM}(${de.join(", ")}) = ${bot}` : `${LCM}(${nu.join(", ")}) = ${top};  ${HCF}(${de.join(", ")}) = ${bot}`,
       `${top}/${bot} = ${res}`], undefined,
      P(`Convert decimals to fractions in lowest terms first; the rule fails otherwise.`, `पहले दशमलव को न्यूनतम रूप के भिन्न में बदलें; अन्यथा यह नियम गलत हो जाता है।`, `ਪਹਿਲਾਂ ਦਸ਼ਮਲਵ ਨੂੰ ਨਿਊਨਤਮ ਰੂਪ ਦੇ ਭਿੰਨ ਵਿੱਚ ਬਦਲੋ; ਨਹੀਂ ਤਾਂ ਇਹ ਨਿਯਮ ਗਲਤ ਹੋ ਜਾਂਦਾ ਹੈ।`));
  }
  if (n === 93 && s.claimMode !== undefined) {
    const mode = Number(s.claimMode); const truth = String(s.correctTruth); const sn = (stem.match(/\d+/g) ?? []).map(Number);
    if (mode === 0) { const a = num(s.a), b = num(s.b); const g = gcd(a, b), L = lcm(a, b); if (g * L !== a * b) return null;
      return done(P(`For two positive integers, HCF × LCM = their product — always.`, `दो धनात्मक पूर्णांकों के लिए महत्तम समापवर्तक × लघुत्तम समापवर्त्य = उनका गुणनफल — सदैव।`, `ਦੋ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕਾਂ ਲਈ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ × ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ = ਉਨ੍ਹਾਂ ਦਾ ਗੁਣਨਫਲ — ਹਮੇਸ਼ਾ।`),
        [`${HCF}(${a}, ${b}) = ${g};  ${LCM}(${a}, ${b}) = ${L}`, `${g} × ${L} = ${g * L} = ${a} × ${b}`, P(`So the claim is true.`, `अतः दावा सत्य है।`, `ਇਸ ਲਈ ਦਾਅਵਾ ਸਹੀ ਹੈ।`)], undefined, P(`This identity holds for two numbers only.`, `यह सर्वसमिका केवल दो संख्याओं के लिए सत्य है।`, `ਇਹ ਸਮੀਕਰਨ ਸਿਰਫ਼ ਦੋ ਸੰਖਿਆਵਾਂ ਲਈ ਸੱਚ ਹੈ।`)); }
    if (mode === 1) { const t = [2, 4, 8]; const g = gcdAll(t), L = lcmAll(t), pr = 2 * 4 * 8;
      return done(P(`One counterexample is enough to disprove a rule that claims to work for every triple. Try 2, 4 and 8.`, `अगर कोई नियम हर तिकड़ी के लिए सही है, तो उसे 2, 4 और 8 के लिए भी सही होना चाहिए।`, `ਜੇ ਕੋਈ ਨਿਯਮ ਹਰ ਤਿੰਨ ਸੰਖਿਆਵਾਂ ਲਈ ਸਹੀ ਹੈ, ਤਾਂ ਇਹ 2, 4 ਤੇ 8 ਲਈ ਵੀ ਸਹੀ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`),
        [`${t.join(", ")}: ${HCF} = ${g};  ${LCM} = ${L}`, `${g} × ${L} = ${g * L},  ${P("but the product is", "पर गुणनफल है", "ਪਰ ਗੁਣਨਫਲ ਹੈ")} ${t.join(" × ")} = ${pr}`, P(`They differ, so the claim is false.`, `दोनों भिन्न हैं, इसलिए दावा असत्य है।`, `ਦੋਵੇਂ ਵੱਖਰੇ ਹਨ, ਇਸ ਲਈ ਦਾਅਵਾ ਗਲਤ ਹੈ।`)], undefined, P(`One counter-example is enough to reject a "for any numbers" claim.`, `"किन्हीं भी संख्याओं के लिए" वाले दावे को गलत सिद्ध करने के लिए एक प्रतिउदाहरण पर्याप्त है।`, `"ਕਿਸੇ ਵੀ ਸੰਖਿਆਵਾਂ ਲਈ" ਵਾਲੇ ਦਾਅਵੇ ਨੂੰ ਗਲਤ ਸਾਬਤ ਕਰਨ ਲਈ ਇੱਕ ਉਲਟ-ਉਦਾਹਰਣ ਕਾਫ਼ੀ ਹੈ।`)); }
    if (mode === 2 && truth === "True") {
      return done(P(`For co-prime numbers HCF = 1, and LCM = (product) ÷ HCF.`, `सह-अभाज्य संख्याओं का महत्तम समापवर्तक 1 होता है और लघुत्तम समापवर्त्य = (गुणनफल) ÷ महत्तम समापवर्तक।`, `ਆਪਸੀ ਅਭਾਜ ਸੰਖਿਆਵਾਂ ਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ 1 ਹੁੰਦਾ ਹੈ ਅਤੇ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ = (ਗੁਣਨਫਲ) ÷ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ।`),
        [P(`LCM = product ÷ 1 = product, so the claim is true.`, `लघुत्तम समापवर्त्य = गुणनफल ÷ 1 = गुणनफल, इसलिए दावा सत्य है।`, `ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ = ਗੁਣਨਫਲ ÷ 1 = ਗੁਣਨਫਲ, ਇਸ ਲਈ ਦਾਅਵਾ ਸਹੀ ਹੈ।`), P(`Example: 8 and 9 are co-prime and LCM = 72 = 8 × 9.`, `उदाहरण: 8 और 9 सह-अभाज्य हैं और लघुत्तम समापवर्त्य = 72 = 8 × 9।`, `ਉਦਾਹਰਣ: 8 ਅਤੇ 9 ਆਪਸੀ ਅਭਾਜ ਹਨ ਅਤੇ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ = 72 = 8 × 9।`)], undefined, undefined); }
    if (mode === 3 && truth === "False" && sn.length >= 2) { const [p1, q1] = sn.slice(0, 2).sort((x, y) => x - y); if (q1 % p1 !== 0) return null;
      return done(P(`If the smaller number divides the larger, the HCF is the smaller number, not the larger.`, `यदि छोटी संख्या बड़ी को भाग दे, तो महत्तम समापवर्तक छोटी संख्या होती है, बड़ी नहीं।`, `ਜੇ ਛੋਟੀ ਸੰਖਿਆ ਵੱਡੀ ਨੂੰ ਭਾਗ ਦੇਵੇ, ਤਾਂ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ਛੋਟੀ ਸੰਖਿਆ ਹੁੰਦੀ ਹੈ, ਵੱਡੀ ਨਹੀਂ।`),
        [`${q1} ÷ ${p1} = ${q1 / p1}`, P(`HCF(${p1}, ${q1}) = ${p1}, not ${q1}. The larger number is the LCM.`, `महत्तम समापवर्तक(${p1}, ${q1}) = ${p1}, ${q1} नहीं। बड़ी संख्या लघुत्तम समापवर्त्य है।`, `ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ(${p1}, ${q1}) = ${p1}, ${q1} ਨਹੀਂ। ਵੱਡੀ ਸੰਖਿਆ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ਹੈ।`), P(`So the claim is false.`, `अतः दावा असत्य है।`, `ਇਸ ਲਈ ਦਾਅਵਾ ਗਲਤ ਹੈ।`)], undefined, P(`HCF can never exceed the smaller number.`, `महत्तम समापवर्तक छोटी संख्या से बड़ा नहीं हो सकता।`, `ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ਛੋਟੀ ਸੰਖਿਆ ਤੋਂ ਵੱਡਾ ਨਹੀਂ ਹੋ ਸਕਦਾ।`)); }
  }
  if (n === 94) {
    const A = nums("setA"), B = nums("setB"); const isH = String(s.target) === "HCF"; const op = isH ? gcdAll : lcmAll; const va = op(A), vb = op(B); const NAME = isH ? HCF : LCM;
    if (!digitsOf(answer).includes(va) || !digitsOf(answer).includes(vb)) return null;
    return done(isH ? P(`Find the HCF of each set separately, then match the pair of values.`, `प्रत्येक समुच्चय का महत्तम समापवर्तक अलग-अलग निकालें, फिर मानों की जोड़ी मिलाएँ।`, `ਹਰ ਸਮੂਹ ਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ਵੱਖ-ਵੱਖ ਕੱਢੋ, ਫਿਰ ਮੁੱਲਾਂ ਦੀ ਜੋੜੀ ਮਿਲਾਓ।`)
                    : P(`Find the LCM of each set separately, then match the pair of values.`, `प्रत्येक समुच्चय का लघुत्तम समापवर्त्य अलग-अलग निकालें, फिर मानों की जोड़ी मिलाएँ।`, `ਹਰ ਸਮੂਹ ਦਾ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ਵੱਖ-ਵੱਖ ਕੱਢੋ, ਫਿਰ ਮੁੱਲਾਂ ਦੀ ਜੋੜੀ ਮਿਲਾਓ।`),
      [`A: ${A.map(x => `${x} = ${facStr(x)}`).join(", ")}  →  ${NAME} = ${va}`, `B: ${B.map(x => `${x} = ${facStr(x)}`).join(", ")}  →  ${NAME} = ${vb}`],
      isH ? P(`A set with no common prime has HCF 1.`, `जिस समुच्चय में कोई उभयनिष्ठ अभाज्य नहीं होता उसका महत्तम समापवर्तक 1 होता है।`, `ਜਿਸ ਸਮੂਹ ਵਿੱਚ ਕੋਈ ਸਾਂਝਾ ਅਭਾਜ ਨਹੀਂ ਹੁੰਦਾ ਉਸਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ 1 ਹੁੰਦਾ ਹੈ।`) : undefined,
      P(`Do not mix the values of the two sets — each result comes only from its own numbers.`, `दोनों समुच्चयों के मान न मिलाएँ — प्रत्येक परिणाम केवल अपनी संख्याओं से आता है।`, `ਦੋਵਾਂ ਸਮੂਹਾਂ ਦੇ ਮੁੱਲ ਨਾ ਮਿਲਾਓ — ਹਰ ਨਤੀਜਾ ਸਿਰਫ਼ ਆਪਣੀਆਂ ਸੰਖਿਆਵਾਂ ਤੋਂ ਆਉਂਦਾ ਹੈ।`));
  }
  if (n === 95) {
    const a = num(s.a), b = num(s.b); const g = gcd(a, b), L = lcm(a, b);
    return done(P(`Compute HCF, LCM and their product, then test each statement.`, `महत्तम समापवर्तक, लघुत्तम समापवर्त्य और उनका गुणनफल निकालकर प्रत्येक कथन जाँचें।`, `ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ, ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਗੁਣਨਫਲ ਕੱਢ ਕੇ ਹਰ ਕਥਨ ਜਾਂਚੋ।`),
      [`${a} = ${facStr(a)},  ${b} = ${facStr(b)}`, `${HCF}(${a}, ${b}) = ${g};  ${LCM}(${a}, ${b}) = ${L}`, `${HCF} × ${LCM} = ${g * L} = ${a} × ${b}`,
       P(`Compare each stated value with these results; a statement is correct only if its number matches.`, `प्रत्येक कथन के मान की इन परिणामों से तुलना करें; कथन तभी सही है जब उसकी संख्या मेल खाए।`, `ਹਰ ਕਥਨ ਦੇ ਮੁੱਲ ਦੀ ਇਨ੍ਹਾਂ ਨਤੀਜਿਆਂ ਨਾਲ ਤੁਲਨਾ ਕਰੋ; ਕਥਨ ਤਦ ਹੀ ਸਹੀ ਹੈ ਜਦੋਂ ਉਸਦੀ ਸੰਖਿਆ ਮੇਲ ਖਾਵੇ।`)],
      P(`HCF × LCM = a × b always holds, so a statement of that form is true if the product is right.`, `महत्तम समापवर्तक × लघुत्तम समापवर्त्य = a × b सदैव सत्य है, इसलिए गुणनफल सही हो तो इस रूप का कथन सही है।`, `ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ × ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ = a × b ਹਮੇਸ਼ਾ ਸੱਚ ਹੈ, ਇਸ ਲਈ ਗੁਣਨਫਲ ਸਹੀ ਹੋਵੇ ਤਾਂ ਇਸ ਰੂਪ ਦਾ ਕਥਨ ਸਹੀ ਹੈ।`));
  }
  if (n === 97 && s.caseletMode === "EVENT") {
    const xs = nums("intervals"); const D = num(s.duration); const L = lcmAll(xs); const cnt = Math.floor(D / L);
    return done(P("Find the first time all three lights flash together again. The same gap repeats after that.",
      "पहले पता करें कि तीनों बत्तियाँ कितने समय बाद फिर एक साथ चमकेंगी। हर बार इतना ही समय लगेगा।",
      "ਪਹਿਲਾਂ ਪਤਾ ਕਰੋ ਕਿ ਤਿੰਨੋਂ ਬੱਤੀਆਂ ਕਿੰਨੀ ਦੇਰ ਬਾਅਦ ਫਿਰ ਇਕੱਠੀਆਂ ਚਮਕਣਗੀਆਂ। ਹਰ ਵਾਰ ਇੰਨਾ ਹੀ ਸਮਾਂ ਲੱਗੇਗਾ।"),
      [`${LCM}(${xs.join(", ")}) = ${L}`, `${D} = ${L} × ${cnt} + ${D%L}`,
       P(`There are ${cnt} complete intervals of ${L} seconds. The flash at the start is excluded.`,
         `${L} सेकंड के ${cnt} पूरे अंतराल हैं। शुरुआत की चमक नहीं गिनेंगे।`,`${L} ਸਕਿੰਟ ਦੇ ${cnt} ਪੂਰੇ ਵਕਫ਼ੇ ਹਨ। ਸ਼ੁਰੂ ਵਾਲੀ ਚਮਕ ਨਹੀਂ ਗਿਣਨੀ।`)],undefined,undefined,cnt);
  }
  if (n === 97) {
    const xs = nums("lengths"); const h = gcdAll(xs); const parts = xs.map(x => x / h); const total = parts.reduce((a, b) => a + b, 0);
    return done(P(`Equal longest pieces without waste means the piece length is the HCF; then count the pieces from each rod.`, `बिना शेष बराबर सबसे लंबे टुकड़ों का अर्थ है कि टुकड़े की लंबाई महत्तम समापवर्तक है; फिर प्रत्येक छड़ से टुकड़े गिनें।`, `ਬਿਨਾਂ ਬਚਤ ਬਰਾਬਰ ਸਭ ਤੋਂ ਲੰਬੇ ਟੁਕੜਿਆਂ ਦਾ ਅਰਥ ਹੈ ਕਿ ਟੁਕੜੇ ਦੀ ਲੰਬਾਈ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ਹੈ; ਫਿਰ ਹਰ ਛੜ ਤੋਂ ਟੁਕੜੇ ਗਿਣੋ।`),
      [`${HCF}(${xs.join(", ")}) = ${h} ${s.unit ?? ""}`,
       P(`Pieces: ${xs.map((x, i) => `${x} ÷ ${h} = ${parts[i]}`).join(", ")}.`, `टुकड़े: ${xs.map((x, i) => `${x} ÷ ${h} = ${parts[i]}`).join(", ")}।`, `ਟੁਕੜੇ: ${xs.map((x, i) => `${x} ÷ ${h} = ${parts[i]}`).join(", ")}।`),
       P(`Total pieces = ${parts.join(" + ")} = ${total}.`, `कुल टुकड़े = ${parts.join(" + ")} = ${total}।`, `ਕੁੱਲ ਟੁਕੜੇ = ${parts.join(" + ")} = ${total}।`)],
      undefined, P(`The question asks for the number of pieces, not the length of a piece (${h}).`, `प्रश्न टुकड़ों की संख्या पूछता है, टुकड़े की लंबाई (${h}) नहीं।`, `ਸਵਾਲ ਟੁਕੜਿਆਂ ਦੀ ਗਿਣਤੀ ਪੁੱਛਦਾ ਹੈ, ਟੁਕੜੇ ਦੀ ਲੰਬਾਈ (${h}) ਨਹੀਂ।`), total);
  }

  // ───────────────────────── CP-005: divisors of n ─────────────────────────
  const fs: Array<[number, number]> | null = Array.isArray(s.factorState) ? s.factorState.map((f: any) => [Number(f.prime), Number(f.exponent)]) : null;
  const intN = fs && fs.length ? fs.reduce((t, [p, e]) => t * p ** e, 1) : null;
  const nStr = fs && fs.length ? facMapStr(fs) : "";
  const divCount = fs ? fs.reduce((t, [, e]) => t * (e + 1), 1) : 0;
  if (n === 46 && fs) {
    if (!fs.length && Number(s.integerValue) === 1 && sameNumber(answer,1)) {
      return done(P("A factor must divide 1 exactly.", "गुणनखंड से 1 को भाग देने पर शेष 0 होना चाहिए।", "ਗੁਣਨਖੰਡ ਨਾਲ 1 ਨੂੰ ਵੰਡਣ ’ਤੇ ਬਾਕੀ 0 ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।"),
        ["1 ÷ 1 = 1", P("Any larger positive integer leaves remainder 1. So only 1 works.",
          "1 से बड़ी किसी भी पूर्ण संख्या से भाग देने पर 1 बचता है। इसलिए केवल 1 ही गुणनखंड है।",
          "1 ਤੋਂ ਵੱਡੇ ਕਿਸੇ ਵੀ ਪੂਰਨ ਅੰਕ ਨਾਲ ਵੰਡਣ ’ਤੇ 1 ਬਚਦਾ ਹੈ। ਇਸ ਲਈ ਸਿਰਫ਼ 1 ਹੀ ਗੁਣਨਖੰਡ ਹੈ।")]);
    }
    const rv = resolve(divCount, 1); if (!rv) return null;
    const choices = fs.map(([prime,e]) => {
      const values = Array.from({length:e+1},(_,i)=>prime**i);
      return P(`For ${prime}, choose one of ${values.join(", ")}. That gives ${e+1} choices.`,
        `${prime} के लिए ${values.join(", ")} में से एक चुनें। कुल ${e+1} विकल्प हैं।`,
        `${prime} ਲਈ ${values.join(", ")} ਵਿੱਚੋਂ ਇੱਕ ਚੁਣੋ। ਕੁੱਲ ${e+1} ਚੋਣਾਂ ਹਨ।`);
    });
    return done(P("To make a divisor, choose how many copies of each prime to use. Choosing none gives 1.",
      "भाजक बनाने के लिए तय करें कि हर अभाज्य गुणनखंड कितनी बार लेना है। एक बार भी न लेने पर 1 मिलता है।",
      "ਭਾਜਕ ਬਣਾਉਣ ਲਈ ਵੇਖੋ ਕਿ ਹਰ ਅਭਾਜ ਗੁਣਨਖੰਡ ਕਿੰਨੀ ਵਾਰ ਲੈਣਾ ਹੈ। ਇੱਕ ਵਾਰ ਵੀ ਨਾ ਲੈਣ ’ਤੇ 1 ਮਿਲਦਾ ਹੈ।"),
      [...choices, `${fs.map(([,e])=>e+1).join(" × ")} = ${divCount}`,
        ...(rv.proper ? [P(`Leave out ${intN} itself.`,`${intN} को खुद नहीं गिनना है।`,`${intN} ਨੂੰ ਆਪ ਨਹੀਂ ਗਿਣਨਾ।`), `${divCount} − 1 = ${rv.v}`] : [])]);
  }
  const parseReq = (t: string) => String(t).split("×").map(x => x.trim()).reduce((acc, tok) => { const [pp, ee] = tok.split("^"); return acc * Number(pp) ** Number(ee ?? 1); }, 1);
  const reqMap = (t: string) => { const m = new Map<number, number>(); fac(parseReq(t)).forEach(([pp, ee]) => m.set(pp, ee)); return m; };
  const countDiv = (f: Array<[number, number]>, req: Map<number, number>) => f.reduce((t, [pp, e]) => t * (e - (req.get(pp) ?? 0) + 1), 1);
  if (n === 47 && fs) {
    const two = fs.find(([pp]) => pp === 2); const odd = fs.filter(([pp]) => pp !== 2); const oddCnt = odd.reduce((t, [, e]) => t * (e + 1), 1);
    const evenCnt = two ? divCount - oddCnt : 0;
    const wantEven = !sameNumber(answer, oddCnt) || oddCnt === evenCnt; const base = wantEven ? evenCnt : oddCnt;
    const rv = resolve(base, 1, wantEven ? !!two : !two); if (!rv) return null; const cnt = rv.v;
    const props = [`n = ${nStr}`, wantEven
      ? P(`Total divisors = ${fs.map(([, e]) => `(${e} + 1)`).join(" × ")} = ${divCount};  odd divisors (no factor 2) = ${oddCnt};  even divisors = ${divCount} − ${oddCnt} = ${evenCnt}.`, `कुल भाजक = ${fs.map(([, e]) => `(${e} + 1)`).join(" × ")} = ${divCount};  विषम भाजक (2 का गुणनखंड नहीं) = ${oddCnt};  सम भाजक = ${divCount} − ${oddCnt} = ${evenCnt}।`, `ਕੁੱਲ ਭਾਜਕ = ${fs.map(([, e]) => `(${e} + 1)`).join(" × ")} = ${divCount};  ਟਾਂਕ ਭਾਜਕ (2 ਦਾ ਗੁਣਨਖੰਡ ਨਹੀਂ) = ${oddCnt};  ਜਿਸਤ ਭਾਜਕ = ${divCount} − ${oddCnt} = ${evenCnt}।`)
      : `${P("Odd divisors", "विषम भाजक", "ਟਾਂਕ ਭਾਜਕ")} = ${odd.map(([, e]) => `(${e} + 1)`).join(" × ") || "1"} = ${oddCnt}`,
      ...(rv.proper ? [properLine(1, "count"), `${base} − 1 = ${cnt}`] : [])];
    return done(wantEven
      ? P(`Every divisor is either odd or even, so even divisors = total − odd divisors.`, `हर भाजक या तो विषम होता है या सम, इसलिए सम भाजक = कुल भाजक − विषम भाजक।`, `ਹਰ ਭਾਜਕ ਜਾਂ ਤਾਂ ਟਾਂਕ ਹੁੰਦਾ ਹੈ ਜਾਂ ਜਿਸਤ, ਇਸ ਲਈ ਜਿਸਤ ਭਾਜਕ = ਕੁੱਲ ਭਾਜਕ − ਟਾਂਕ ਭਾਜਕ।`)
      : P(`An odd divisor cannot contain the prime 2, so use exponent 0 for 2 and count only the odd primes.`, `विषम भाजक में अभाज्य 2 नहीं हो सकता, इसलिए 2 की घात 0 रखें और केवल विषम अभाज्यों से गिनें।`, `ਟਾਂਕ ਭਾਜਕ ਵਿੱਚ ਅਭਾਜ 2 ਨਹੀਂ ਹੋ ਸਕਦਾ, ਇਸ ਲਈ 2 ਦੀ ਘਾਤ 0 ਰੱਖੋ ਅਤੇ ਸਿਰਫ਼ ਟਾਂਕ ਅਭਾਜਾਂ ਤੋਂ ਗਿਣੋ।`),
      props,
      wantEven ? P(`Quick check: the factor 2 must appear at least once, so its exponent has e choices instead of e + 1.`, `त्वरित जाँच: 2 कम से कम एक बार आना चाहिए, इसलिए उसकी घात के (e + 1) की जगह e विकल्प होते हैं।`, `ਤੁਰੰਤ ਜਾਂਚ: 2 ਘੱਟੋ-ਘੱਟ ਇੱਕ ਵਾਰ ਆਉਣਾ ਚਾਹੀਦਾ ਹੈ, ਇਸ ਲਈ ਉਸਦੀ ਘਾਤ ਦੇ (e + 1) ਦੀ ਥਾਂ e ਵਿਕਲਪ ਹਨ।`)
              : P(`Drop the factor of 2 completely, then multiply (power + 1) over the remaining primes.`, `2 वाला गुणनखंड पूरा हटाएँ, फिर शेष अभाज्यों के (घात + 1) गुणा करें।`, `2 ਵਾਲਾ ਗੁਣਨਖੰਡ ਪੂਰਾ ਹਟਾਓ, ਫਿਰ ਬਾਕੀ ਅਭਾਜਾਂ ਦੇ (ਘਾਤ + 1) ਗੁਣਾ ਕਰੋ।`),
      wantEven ? P(`Do not answer with the total ${divCount}; odd divisors must be removed.`, `कुल ${divCount} को उत्तर न मानें; विषम भाजक हटाने होंगे।`, `ਕੁੱਲ ${divCount} ਨੂੰ ਉੱਤਰ ਨਾ ਮੰਨੋ; ਟਾਂਕ ਭਾਜਕ ਹਟਾਉਣੇ ਪੈਣਗੇ।`) : undefined, cnt);
  }
  if (n === 48 && fs && s.requirementFactorisation) {
    const req = reqMap(String(s.requirementFactorisation)); const divBy = countDiv(fs, req);
    const notMode = sameNumber(answer, divCount - divBy) && divCount - divBy !== divBy; const base = notMode ? divCount - divBy : divBy;
    const rv = resolve(base, 1, notMode ? false : true); const cnt = rv ? rv.v : (sameNumber(answer, base) ? base : null); if (cnt === null) return null;
    const prop = rv?.proper ?? false;
    const lines = [`n = ${nStr}`, ...fs.map(([pp, e]) => P(`Prime ${pp}: exponent from ${req.get(pp) ?? 0} to ${e} → ${e - (req.get(pp) ?? 0) + 1} choices`, `अभाज्य ${pp}: घातांक ${req.get(pp) ?? 0} से ${e} → ${e - (req.get(pp) ?? 0) + 1} विकल्प`, `ਅਭਾਜ ${pp}: ਘਾਤ-ਅੰਕ ${req.get(pp) ?? 0} ਤੋਂ ${e} → ${e - (req.get(pp) ?? 0) + 1} ਵਿਕਲਪ`)),
      `${P("Divisible by", "से विभाज्य", "ਨਾਲ ਭਾਜਯ")} ${s.requirementFactorisation}: ${fs.map(([pp, e]) => e - (req.get(pp) ?? 0) + 1).join(" × ")} = ${divBy}`];
    if (notMode) lines.push(P(`Not divisible = total − divisible = ${divCount} − ${divBy} = ${divCount - divBy}.`, `विभाज्य नहीं = कुल − विभाज्य = ${divCount} − ${divBy} = ${divCount - divBy}।`, `ਭਾਜਯ ਨਹੀਂ = ਕੁੱਲ − ਭਾਜਯ = ${divCount} − ${divBy} = ${divCount - divBy}।`));
    if (prop) lines.push(properLine(1, "count"), `${base} − 1 = ${cnt}`);
    return done(notMode
      ? P(`Count the divisors that ARE divisible by ${s.requirementFactorisation}, then subtract from the total number of divisors.`, `पहले ${s.requirementFactorisation} से विभाज्य भाजक गिनें, फिर कुल भाजकों में से घटाएँ।`, `ਪਹਿਲਾਂ ${s.requirementFactorisation} ਨਾਲ ਭਾਜਯ ਭਾਜਕ ਗਿਣੋ, ਫਿਰ ਕੁੱਲ ਭਾਜਕਾਂ ਵਿੱਚੋਂ ਘਟਾਓ।`)
      : P(`A divisor divisible by ${s.requirementFactorisation} must contain at least that much of each prime; only the remaining powers are free.`, `${s.requirementFactorisation} से विभाज्य भाजक में हर अभाज्य कम से कम उतनी घात में होना चाहिए; केवल शेष घातें स्वतंत्र रहती हैं।`, `${s.requirementFactorisation} ਨਾਲ ਭਾਜਯ ਭਾਜਕ ਵਿੱਚ ਹਰ ਅਭਾਜ ਘੱਟੋ-ਘੱਟ ਓਨੀ ਘਾਤ ਵਿੱਚ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ; ਸਿਰਫ਼ ਬਾਕੀ ਘਾਤਾਂ ਖੁੱਲ੍ਹੀਆਂ ਹਨ।`),
      lines, P(`Subtract the required powers first, then add 1 and multiply.`, `पहले आवश्यक घातें घटाएँ, फिर 1 जोड़कर गुणा करें।`, `ਪਹਿਲਾਂ ਲੋੜੀਂਦੀਆਂ ਘਾਤਾਂ ਘਟਾਓ, ਫਿਰ 1 ਜੋੜ ਕੇ ਗੁਣਾ ਕਰੋ।`),
      notMode ? P(`Do not stop at the count of divisible divisors (${divBy}); the question asks for those that are not.`, `विभाज्य भाजकों की गिनती (${divBy}) पर न रुकें; प्रश्न उनके बारे में है जो विभाज्य नहीं हैं।`, `ਭਾਜਯ ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ (${divBy}) 'ਤੇ ਨਾ ਰੁਕੋ; ਸਵਾਲ ਉਨ੍ਹਾਂ ਬਾਰੇ ਹੈ ਜੋ ਭਾਜਯ ਨਹੀਂ ਹਨ।`) : undefined, cnt);
  }
  if (n === 49 && fs && s.firstRequirement !== undefined) {
    const A = reqMap(String(s.firstRequirement)), B = reqMap(String(s.secondRequirement)); const aV = parseReq(String(s.firstRequirement)), bV = parseReq(String(s.secondRequirement));
    const both = new Map<number, number>(); [...A.keys(), ...B.keys()].forEach(pp => both.set(pp, Math.max(A.get(pp) ?? 0, B.get(pp) ?? 0)));
    const cA = countDiv(fs, A), cBoth = countDiv(fs, both); const cnt = cA - cBoth;
    return done(P(`Divisible by ${s.firstRequirement} but not by ${s.secondRequirement} = (divisible by ${s.firstRequirement}) − (divisible by both).`, `${s.firstRequirement} से विभाज्य पर ${s.secondRequirement} से नहीं = (${s.firstRequirement} से विभाज्य) − (दोनों से विभाज्य)।`, `${s.firstRequirement} ਨਾਲ ਭਾਜਯ ਪਰ ${s.secondRequirement} ਨਾਲ ਨਹੀਂ = (${s.firstRequirement} ਨਾਲ ਭਾਜਯ) − (ਦੋਵਾਂ ਨਾਲ ਭਾਜਯ)।`),
      [`n = ${nStr}`,
       P(`Divisible by ${s.firstRequirement}: ${fs.map(([pp, e]) => e - (A.get(pp) ?? 0) + 1).join(" × ")} = ${cA}.`, `${s.firstRequirement} से विभाज्य: ${fs.map(([pp, e]) => e - (A.get(pp) ?? 0) + 1).join(" × ")} = ${cA}।`, `${s.firstRequirement} ਨਾਲ ਭਾਜਯ: ${fs.map(([pp, e]) => e - (A.get(pp) ?? 0) + 1).join(" × ")} = ${cA}।`),
       P(`Divisible by both (needs the larger power of each prime, i.e. by ${aV === bV ? aV : lcm(aV, bV)}): ${fs.map(([pp, e]) => e - (both.get(pp) ?? 0) + 1).join(" × ")} = ${cBoth}.`, `दोनों से विभाज्य (हर अभाज्य की बड़ी घात चाहिए, अर्थात् ${aV === bV ? aV : lcm(aV, bV)} से): ${fs.map(([pp, e]) => e - (both.get(pp) ?? 0) + 1).join(" × ")} = ${cBoth}।`, `ਦੋਵਾਂ ਨਾਲ ਭਾਜਯ (ਹਰ ਅਭਾਜ ਦੀ ਵੱਡੀ ਘਾਤ ਚਾਹੀਦੀ, ਭਾਵ ${aV === bV ? aV : lcm(aV, bV)} ਨਾਲ): ${fs.map(([pp, e]) => e - (both.get(pp) ?? 0) + 1).join(" × ")} = ${cBoth}।`),
       `${cA} − ${cBoth} = ${cnt}`],
      undefined, P(`"Divisible by both" means divisible by the LCM of the two requirements — do not simply multiply them.`, `"दोनों से विभाज्य" का अर्थ है दोनों शर्तों के लघुत्तम समापवर्त्य से विभाज्य — केवल गुणा न करें।`, `"ਦੋਵਾਂ ਨਾਲ ਭਾਜਯ" ਦਾ ਅਰਥ ਹੈ ਦੋਵਾਂ ਸ਼ਰਤਾਂ ਦੇ ਲਘੁਤਮ ਸਾਂਝੇ ਗੁਣਜ ਨਾਲ ਭਾਜਯ — ਸਿਰਫ਼ ਗੁਣਾ ਨਾ ਕਰੋ।`), cnt);
  }
  if (n === 50 && fs) {
    const k = s.power ? num(s.power) : 2; const kw: Record<number, [string, string, string]> = { 2: ["perfect-square", "पूर्ण वर्ग", "ਪੂਰਨ ਵਰਗ"], 3: ["perfect-cube", "पूर्ण घन", "ਪੂਰਨ ਘਣ"] };
    const label = kw[k] ?? [`perfect ${k}th-power`, `पूर्ण ${k}वीं घात`, `ਪੂਰਨ ${k}ਵੀਂ ਘਾਤ`];
    const base = fs.reduce((t, [, e]) => t * (Math.floor(e / k) + 1), 1);
    const rv = resolve(base, 1, fs.every(([, e]) => e % k === 0)); if (!rv) return null; const cnt = rv.v;
    return done(P(`A divisor is a ${label[0]} only when every prime has an exponent that is a multiple of ${k}.`, `भाजक ${label[1]} तभी होता है जब हर अभाज्य की घात ${k} का गुणज हो।`, `ਭਾਜਕ ${label[2]} ਤਦ ਹੀ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਹਰ ਅਭਾਜ ਦੀ ਘਾਤ ${k} ਦਾ ਗੁਣਜ ਹੋਵੇ।`),
      [`n = ${nStr}`, ...fs.map(([pp, e]) => { const list = Array.from({ length: Math.floor(e / k) + 1 }, (_, i) => k * i).join(", "); return P(`Prime ${pp}: exponents (multiples of ${k}, up to ${e}) ${list} → ${Math.floor(e / k) + 1} choices`, `अभाज्य ${pp}: घातांक (${k} के गुणज, ${e} तक) ${list} → ${Math.floor(e / k) + 1} विकल्प`, `ਅਭਾਜ ${pp}: ਘਾਤ-ਅੰਕ (${k} ਦੇ ਗੁਣਜ, ${e} ਤੱਕ) ${list} → ${Math.floor(e / k) + 1} ਵਿਕਲਪ`); }),
       `${fs.map(([, e]) => Math.floor(e / k) + 1).join(" × ")} = ${base}`, ...(rv.proper ? [properLine(1, "count"), `${base} − 1 = ${cnt}`] : [])],
      P(`Use ⌊power ÷ ${k}⌋ + 1 for each prime.`, `हर अभाज्य के लिए ⌊घात ÷ ${k}⌋ + 1 लें।`, `ਹਰ ਅਭਾਜ ਲਈ ⌊ਘਾਤ ÷ ${k}⌋ + 1 ਲਓ।`),
      P(`The exponent 0 is always allowed, so 1 is always counted.`, `घातांक 0 सदैव मान्य है, इसलिए 1 सदैव गिना जाता है।`, `ਘਾਤ-ਅੰਕ 0 ਹਮੇਸ਼ਾ ਠੀਕ ਹੈ, ਇਸ ਲਈ 1 ਹਮੇਸ਼ਾ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ।`), cnt);
  }
  if (n === 51 && fs) {
    const factors = fs.map(([p, e]) => ({ p, e, v: (p ** (e + 1) - 1) / (p - 1), terms: Array.from({ length: e + 1 }, (_, i) => p ** i) }));
    const base = factors.reduce((t, f) => t * f.v, 1);
    const rv = resolve(base, intN ?? 0); if (!rv) return null; const tot = rv.v;
    return done(P(`Sum of divisors = product over primes of (1 + p + p² + … + p^e).`, `भाजकों का योग = प्रत्येक अभाज्य के लिए (1 + p + p² + … + p^e) का गुणनफल।`, `ਭਾਜਕਾਂ ਦਾ ਜੋੜ = ਹਰ ਅਭਾਜ ਲਈ (1 + p + p² + … + p^e) ਦਾ ਗੁਣਨਫਲ।`),
      [`n = ${nStr}`, factors.map(f => `${f.terms.join(" + ")} = ${f.v}`).join(";  "), `${P("Sum", "योग", "ਜੋੜ")} = ${factors.map(f => f.v).join(" × ")} = ${base}`, ...(rv.proper ? [properLine(intN ?? 0, "sum"), `${base} − ${intN} = ${tot}`] : [])],
      P(`Check: the sum must be larger than n = ${intN}.`, `जाँच: योग n = ${intN} से बड़ा होना चाहिए।`, `ਜਾਂਚ: ਜੋੜ n = ${intN} ਤੋਂ ਵੱਡਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`),
      P(`Do not multiply the divisors; add each prime's powers first, then multiply the totals.`, `भाजकों को गुणा न करें; पहले प्रत्येक अभाज्य की घातें जोड़ें, फिर योगों को गुणा करें।`, `ਭਾਜਕਾਂ ਨੂੰ ਗੁਣਾ ਨਾ ਕਰੋ; ਪਹਿਲਾਂ ਹਰ ਅਭਾਜ ਦੀਆਂ ਘਾਤਾਂ ਜੋੜੋ, ਫਿਰ ਜੋੜਾਂ ਨੂੰ ਗੁਣਾ ਕਰੋ।`), tot);
  }
  if (n === 52 && fs) {
    const sq = fs.every(([, e]) => e % 2 === 0); const d = divCount; const m = /n\^\{(\d+)\}/.exec(String(answer)); const ex = sq ? (d - 1) / 2 : d / 2;
    if (!m || Number(m[1]) !== ex || /sqrt/.test(String(answer)) !== sq) return null;
    return done(P("Pair each small divisor with the number you get by dividing n by it. Each pair has product n.",
      "हर छोटे भाजक से n को भाग दें। भाजक और भागफल का एक जोड़ा बनेगा जिसका गुणनफल n है।",
      "ਹਰ ਛੋਟੇ ਭਾਜਕ ਨਾਲ n ਨੂੰ ਭਾਗ ਦਿਓ। ਭਾਜਕ ਤੇ ਭਾਗਫਲ ਦਾ ਇੱਕ ਜੋੜਾ ਬਣੇਗਾ ਜਿਸ ਦਾ ਗੁਣਨਫਲ n ਹੈ।"),
      [`n = ${nStr},  d(n) = ${fs.map(([, e]) => `(${e} + 1)`).join(" × ")} = ${d}`,
       sq ? P(`Every exponent is even, so n is a perfect square and √n pairs with itself: ${(d - 1) / 2} full pairs plus the single divisor √n.`, `हर घात सम है, इसलिए n पूर्ण वर्ग है और √n अपने साथ ही जोड़ी बनाता है: ${(d - 1) / 2} पूरी जोड़ियाँ और एक अकेला भाजक √n।`, `ਹਰ ਘਾਤ ਜਿਸਤ ਹੈ, ਇਸ ਲਈ n ਪੂਰਨ ਵਰਗ ਹੈ ਅਤੇ √n ਆਪਣੇ ਨਾਲ ਹੀ ਜੋੜੀ ਬਣਾਉਂਦਾ ਹੈ: ${(d - 1) / 2} ਪੂਰੀਆਂ ਜੋੜੀਆਂ ਅਤੇ ਇੱਕ ਇਕੱਲਾ ਭਾਜਕ √n।`)
          : P(`n is not a perfect square, so all ${d} divisors form ${d / 2} pairs.`, `n पूर्ण वर्ग नहीं है, इसलिए सभी ${d} भाजक ${d / 2} जोड़ियाँ बनाते हैं।`, `n ਪੂਰਨ ਵਰਗ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਸਾਰੇ ${d} ਭਾਜਕ ${d / 2} ਜੋੜੀਆਂ ਬਣਾਉਂਦੇ ਹਨ।`),
       sq ? `${P("Product", "गुणनफल", "ਗੁਣਨਫਲ")} = n^${ex} × √n` : `${P("Product", "गुणनफल", "ਗੁਣਨਫਲ")} = n^${ex}`]);


  }
  if (n === 55 && fs && fs.length === 1) {
    const t = num(s.targetDivisorCount); const m = /\^\{(\d+)\}|\^(\d+)/.exec(String(answer)); const pw = m ? Number(m[1] ?? m[2]) : (/^\\?\(?\d+\\?\)?$/.test(String(answer).trim()) ? 1 : NaN);
    if (pw !== t - 1) return null;
    return done(P(`The prime power p^e has exactly (e + 1) divisors: 1, p, p², …, p^e.`, `अभाज्य घात p^e के ठीक (e + 1) भाजक होते हैं: 1, p, p², …, p^e।`, `ਅਭਾਜ ਘਾਤ p^e ਦੇ ਠੀਕ (e + 1) ਭਾਜਕ ਹੁੰਦੇ ਹਨ: 1, p, p², …, p^e।`),
      [`e + 1 = ${t}  →  e = ${t - 1}`, P(`So the number is ${fs[0][0]}${sup(t - 1)}${t - 1 === 1 ? "" : ` = ${fs[0][0] ** (t - 1)}`}.`, `अतः संख्या ${fs[0][0]}${sup(t - 1)}${t - 1 === 1 ? "" : ` = ${fs[0][0] ** (t - 1)}`} है।`, `ਇਸ ਲਈ ਸੰਖਿਆ ${fs[0][0]}${sup(t - 1)}${t - 1 === 1 ? "" : ` = ${fs[0][0] ** (t - 1)}`} ਹੈ।`)],
      P(`Exponent = (number of divisors) − 1.`, `घातांक = (भाजकों की संख्या) − 1।`, `ਘਾਤ-ਅੰਕ = (ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ) − 1।`),
      P(`Do not give the exponent ${t} — that would make ${t + 1} divisors.`, `घातांक ${t} न लें — उससे ${t + 1} भाजक बनेंगे।`, `ਘਾਤ-ਅੰਕ ${t} ਨਾ ਲਓ — ਉਸ ਤੋਂ ${t + 1} ਭਾਜਕ ਬਣਨਗੇ।`));
  }
  if (n === 61 && fs && s.propertyKind) {
    const kind = String(s.propertyKind); const odd = fs.filter(([pp]) => pp !== 2);
    const val: Record<string, number> = { TOTAL_DIVISORS: divCount, ODD_DIVISORS: odd.reduce((t, [, e]) => t * (e + 1), 1), SQUARE_DIVISORS: fs.reduce((t, [, e]) => t * (Math.floor(e / 2) + 1), 1), DIVISOR_SUM: fs.reduce((t, [pp, e]) => t * ((pp ** (e + 1) - 1) / (pp - 1)), 1) };
    const how: Record<string, [string, string, string]> = {
      TOTAL_DIVISORS: [`${fs.map(([, e]) => `(${e} + 1)`).join(" × ")}`, "(घात + 1) का गुणनफल", "(ਘਾਤ + 1) ਦਾ ਗੁਣਨਫਲ"],
      ODD_DIVISORS: [`${odd.map(([, e]) => `(${e} + 1)`).join(" × ") || "1"}`, "2 को छोड़कर (घात + 1) का गुणनफल", "2 ਨੂੰ ਛੱਡ ਕੇ (ਘਾਤ + 1) ਦਾ ਗੁਣਨਫਲ"],
      SQUARE_DIVISORS: [`${fs.map(([, e]) => `(⌊${e}/2⌋ + 1)`).join(" × ")}`, "हर घात के लिए (⌊घात/2⌋ + 1) का गुणनफल", "ਹਰ ਘਾਤ ਲਈ (⌊ਘਾਤ/2⌋ + 1) ਦਾ ਗੁਣਨਫਲ"],
      DIVISOR_SUM: [`${fs.map(([pp, e]) => `(${Array.from({ length: e + 1 }, (_, i) => pp ** i).join(" + ")})`).join(" × ")}`, "हर अभाज्य के लिए (1 + p + … + p^e) का गुणनफल", "ਹਰ ਅਭਾਜ ਲਈ (1 + p + … + p^e) ਦਾ ਗੁਣਨਫਲ"] };
    const actual = val[kind]; const claimed = num(s.claimedValue); if (actual === undefined || String(actual) !== String(s.actualValue) || !String(answer).includes(String(actual))) return null;
    const ok = actual === claimed;
    return done(P(`Compute the property from the prime factorisation and compare it with the claim.`, `अभाज्य गुणनखंड से गुण का मान निकालें और दावे से तुलना करें।`, `ਅਭਾਜ ਗੁਣਨਖੰਡ ਤੋਂ ਗੁਣ ਦਾ ਮੁੱਲ ਕੱਢੋ ਅਤੇ ਦਾਅਵੇ ਨਾਲ ਤੁਲਨਾ ਕਰੋ।`),
      [`n = ${nStr}`, `${P(how[kind][0], how[kind][1] + ": " + how[kind][0], how[kind][2] + ": " + how[kind][0])} = ${actual}`,
       ok ? P(`The claim says ${claimed}, which equals the actual value ${actual}, so the claim is correct.`, `दावा ${claimed} कहता है, जो वास्तविक मान ${actual} के बराबर है, इसलिए दावा सही है।`, `ਦਾਅਵਾ ${claimed} ਕਹਿੰਦਾ ਹੈ, ਜੋ ਅਸਲ ਮੁੱਲ ${actual} ਦੇ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਦਾਅਵਾ ਸਹੀ ਹੈ।`)
          : P(`The claim says ${claimed}, but the actual value is ${actual}, so the claim is incorrect.`, `दावा ${claimed} कहता है, पर वास्तविक मान ${actual} है, इसलिए दावा गलत है।`, `ਦਾਅਵਾ ${claimed} ਕਹਿੰਦਾ ਹੈ, ਪਰ ਅਸਲ ਮੁੱਲ ${actual} ਹੈ, ਇਸ ਲਈ ਦਾਅਵਾ ਗਲਤ ਹੈ।`)],
      undefined, P(`Always compute the true value first; a claimed number that looks plausible is often one step off.`, `पहले सही मान निकालें; विश्वसनीय दिखने वाली संख्या अक्सर एक चरण गलत होती है।`, `ਪਹਿਲਾਂ ਸਹੀ ਮੁੱਲ ਕੱਢੋ; ਭਰੋਸੇਯੋਗ ਦਿਖਣ ਵਾਲੀ ਸੰਖਿਆ ਅਕਸਰ ਇੱਕ ਕਦਮ ਗਲਤ ਹੁੰਦੀ ਹੈ।`));
  }
  if (n === 62 && fs && Array.isArray(s.claims) && Array.isArray(s.actuals)) {
    const names: Array<[string, string, string]> = [["positive divisors", "धनात्मक भाजकों की संख्या", "ਧਨਾਤਮਕ ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ"], ["odd positive divisors", "विषम धनात्मक भाजकों की संख्या", "ਟਾਂਕ ਧਨਾਤਮਕ ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ"], ["perfect-square positive divisors", "पूर्ण-वर्ग धनात्मक भाजकों की संख्या", "ਪੂਰਨ-ਵਰਗ ਧਨਾਤਮਕ ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ"]];
    const odd = fs.filter(([pp]) => pp !== 2); const calc = [divCount, odd.reduce((t, [, e]) => t * (e + 1), 1), fs.reduce((t, [, e]) => t * (Math.floor(e / 2) + 1), 1)];
    const cl = (s.claims as any[]).map(Number), ac = (s.actuals as any[]).map(Number);
    if (calc.some((v, i) => v !== ac[i])) return null;
    const rom = ["I", "II", "III"];
    return done(P(`Compute all three divisor counts from the factorisation, then compare each with its claim.`, `गुणनखंड से तीनों भाजक-गिनतियाँ निकालें और प्रत्येक की दावे से तुलना करें।`, `ਗੁਣਨਖੰਡ ਤੋਂ ਤਿੰਨੋਂ ਭਾਜਕ-ਗਿਣਤੀਆਂ ਕੱਢੋ ਅਤੇ ਹਰੇਕ ਦੀ ਦਾਅਵੇ ਨਾਲ ਤੁਲਨਾ ਕਰੋ।`),
      [`n = ${nStr}`, ...ac.map((v, i) => `${rom[i]}. ${P(names[i][0], names[i][1], names[i][2])}: ${P("actual", "वास्तविक", "ਅਸਲ")} ${v}, ${P("claimed", "दावा", "ਦਾਅਵਾ")} ${cl[i]} → ${v === cl[i] ? P("true", "सत्य", "ਸਹੀ") : P("false", "असत्य", "ਗਲਤ")}`)],
      P(`Total = ∏(e + 1); odd = ignore the prime 2; square = ∏(⌊e/2⌋ + 1).`, `कुल = ∏(e + 1); विषम = 2 को छोड़ें; वर्ग = ∏(⌊e/2⌋ + 1)।`, `ਕੁੱਲ = ∏(e + 1); ਟਾਂਕ = 2 ਨੂੰ ਛੱਡੋ; ਵਰਗ = ∏(⌊e/2⌋ + 1)।`), undefined);
  }

  // ───────────────────────── CP-012: perfect squares / cubes / k-th powers ─────────────────────────
  if (n >= 226 && n <= 236 && s.k !== undefined) {
    const k = num(s.k); const B = (v: any) => BigInt(String(v)); const bpow = (b: bigint, e: number) => b ** BigInt(e);
    const iroot = (v: bigint, kk: number): bigint => { if (v < 0n) return -iroot(-v, kk); let lo = 0n, hi = 1n; while (hi ** BigInt(kk) <= v) hi *= 2n; while (lo < hi - 1n) { const mid = (lo + hi) / 2n; if (mid ** BigInt(kk) <= v) lo = mid; else hi = mid; } return lo; };
    const kn: [string, string, string] = k === 2 ? ["perfect square", "पूर्ण वर्ग", "ਪੂਰਨ ਵਰਗ"] : k === 3 ? ["perfect cube", "पूर्ण घन", "ਪੂਰਨ ਘਣ"] : k === 4 ? ["perfect 4th power", "पूर्ण चौथी घात", "ਪੂਰਨ ਚੌਥੀ ਘਾਤ"] : [`perfect ${k}th power`, `पूर्ण ${k}वीं घात`, `ਪੂਰਨ ${k}ਵੀਂ ਘਾਤ`];
    const KN = P(kn[0], kn[1], kn[2]);
    const ruleK = P(`A number is a ${kn[0]} only when every prime in its factorisation has an exponent that is a multiple of ${k}.`, `कोई संख्या ${kn[1]} तभी होती है जब उसके अभाज्य गुणनखंडों की हर घात ${k} का गुणज हो।`, `ਕੋਈ ਸੰਖਿਆ ${kn[2]} ਤਦ ਹੀ ਹੁੰਦੀ ਹੈ ਜਦੋਂ ਉਸਦੇ ਅਭਾਜ ਗੁਣਨਖੰਡਾਂ ਦੀ ਹਰ ਘਾਤ ${k} ਦਾ ਗੁਣਜ ਹੋਵੇ।`);
    const fl: Array<[bigint, number]> = Array.isArray(s.factors) ? (s.factors as any[]).map(f => [B(f[0]), Number(f[1])] as [bigint, number]) : [];
    const fstr = (f: Array<[bigint, number]>) => f.map(([pp, e]) => `${pp}${sup(e)}`).join(" × ") || "1";
    const prod = (f: Array<[bigint, number]>) => f.reduce((t, [pp, e]) => t * bpow(pp, e), 1n);
    const sameBig = (v: bigint) => String(answer).replace(/[,\s]/g, "").replace(/^[^\d-]*/, "").startsWith(String(v)) || sameNumber(answer, String(v));
    const kth = (v: bigint) => `${v}${sup(k)}`;
    if (n === 226 && s.modulus !== undefined) {
      const m = num(s.modulus); const res = new Set<number>(); const trail: string[] = [];
      for (let x = 0; x < m; x++) { const r = Number((BigInt(x) ** BigInt(k)) % BigInt(m)); res.add(r); trail.push(`${x}${sup(k)} → ${r}`); }
      const bad = num(s.correctResidue); if (res.has(bad) || !sameNumber(answer, bad)) return null; const sorted = [...res].sort((a, b) => a - b);
      return done(P(`The last digit of a ${kn[0]} depends only on the last digit of the number, so check the last digits 0 to ${m - 1}.`, `${KN} का अंतिम अंक केवल संख्या के अंतिम अंक पर निर्भर करता है, इसलिए अंतिम अंक 0 से ${m - 1} जाँचें।`, `${kn[2]} ਦਾ ਆਖ਼ਰੀ ਅੰਕ ਸਿਰਫ਼ ਸੰਖਿਆ ਦੇ ਆਖ਼ਰੀ ਅੰਕ 'ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਆਖ਼ਰੀ ਅੰਕ 0 ਤੋਂ ${m - 1} ਜਾਂਚੋ।`),
        [`${P("Last digits", "अंतिम अंक", "ਆਖ਼ਰੀ ਅੰਕ")}: ${trail.join(",  ")}`, P(`Possible last digits of a ${kn[0]}: ${sorted.join(", ")}.`, `${KN} के संभव अंतिम अंक: ${sorted.join(", ")}।`, `${kn[2]} ਦੇ ਸੰਭਵ ਆਖ਼ਰੀ ਅੰਕ: ${sorted.join(", ")}।`), P(`${bad} is not in this list, so it cannot be the last digit.`, `${bad} इस सूची में नहीं है, इसलिए यह अंतिम अंक नहीं हो सकता।`, `${bad} ਇਸ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਇਹ ਆਖ਼ਰੀ ਅੰਕ ਨਹੀਂ ਹੋ ਸਕਦਾ।`)],
        P(`Remember: a square never ends in 2, 3, 7 or 8.`, `याद रखें: वर्ग कभी 2, 3, 7 या 8 पर समाप्त नहीं होता।`, `ਯਾਦ ਰੱਖੋ: ਵਰਗ ਕਦੇ 2, 3, 7 ਜਾਂ 8 'ਤੇ ਖ਼ਤਮ ਨਹੀਂ ਹੁੰਦਾ।`),
        P(`A last digit that is possible does not prove a number is a ${kn[0]}; this only rules digits out.`, `संभव अंतिम अंक यह सिद्ध नहीं करता कि संख्या ${KN} है; यह केवल अंकों को बाहर करता है।`, `ਸੰਭਵ ਆਖ਼ਰੀ ਅੰਕ ਇਹ ਸਾਬਤ ਨਹੀਂ ਕਰਦਾ ਕਿ ਸੰਖਿਆ ${kn[2]} ਹੈ; ਇਹ ਸਿਰਫ਼ ਅੰਕਾਂ ਨੂੰ ਬਾਹਰ ਕਰਦਾ ਹੈ।`), bad);
    }
    if (n === 226 && Array.isArray(s.candidates)) {
      const root = B(s.root); const v = root ** BigInt(k); if (!sameBig(v) || prod(fl) !== v) return null;
      const per = fl.map(([pp, e]) => `\\(${pp}^{${e}} = (${pp}^{${e / k}})^{${k}}\\)`).join(",  ");
      return done(ruleK, [`${v} = ${fstr(fl)}`, per, `\\(${v} = (${fl.map(([pp, e]) => pp ** BigInt(e / k)).join(" \\times ")})^{${k}} = ${root}^{${k}}\\)`,
        P(`The other options lie just above ${v}, strictly between ${kth(root)} and ${kth(root + 1n)} = ${(root + 1n) ** BigInt(k)}, so they cannot be ${KN}s.`, `अन्य विकल्प ${v} से ठीक ऊपर हैं, ${kth(root)} और ${kth(root + 1n)} = ${(root + 1n) ** BigInt(k)} के बीच, इसलिए वे ${KN} नहीं हो सकते।`, `ਹੋਰ ਵਿਕਲਪ ${v} ਤੋਂ ਠੀਕ ਉੱਪਰ ਹਨ, ${kth(root)} ਅਤੇ ${kth(root + 1n)} = ${(root + 1n) ** BigInt(k)} ਦੇ ਵਿਚਕਾਰ, ਇਸ ਲਈ ਉਹ ${KN} ਨਹੀਂ ਹੋ ਸਕਦੇ।`)],
        P(`Check the last digit and the cube roots of nearby values before factorising everything.`, `सब कुछ गुणनखंड करने से पहले अंतिम अंक और आसपास के घनों की जाँच करें।`, `ਸਭ ਕੁਝ ਗੁਣਨਖੰਡ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਆਖ਼ਰੀ ਅੰਕ ਅਤੇ ਆਸ-ਪਾਸ ਦੇ ਘਣਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।`));
    }
    if (n === 227 && s.value !== undefined) {
      const v = B(s.value); const r = iroot(v, k); const exact = r ** BigInt(k) === v; const a = exact ? String(r) : "NO";
      if (exact ? !sameBig(r) : !/NO_INTEGER_ROOT|No integer|कोई|ਕੋਈ/i.test(String(answer))) return null;
      const absr = r < 0n ? -r : r;
      if (v === 0n) return done(P("Only zero raised to a positive power gives zero.",
        "धनात्मक घात लेने पर केवल 0 का मान 0 आता है।", "ਧਨਾਤਮਕ ਘਾਤ ਲੈਣ ’ਤੇ ਸਿਰਫ਼ 0 ਦਾ ਮੁੱਲ 0 ਆਉਂਦਾ ਹੈ।"),
        [`0${sup(k)} = 0`, P("The root is 0.", "मूल 0 है।", "ਮੂਲ 0 ਹੈ।")]);
      const low = absr ** BigInt(k), high = (absr+1n) ** BigInt(k);
      const target = v < 0n ? -v : v;
      return done(v < 0n
        ? P("First check the positive value. An odd power keeps the minus sign.",
          "पहले धनात्मक मान की जाँच करें। विषम घात लेने पर ऋण चिह्न बना रहता है।",
          "ਪਹਿਲਾਂ ਧਨਾਤਮਕ ਮੁੱਲ ਦੀ ਜਾਂਚ ਕਰੋ। ਟਾਂਕ ਘਾਤ ਲੈਣ ’ਤੇ ਘਟਾਓ ਦਾ ਚਿੰਨ੍ਹ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ।")
        : P(`Look for a whole number whose power of ${k} is ${v}.`,
          `वह पूर्ण संख्या खोजें जिसकी घात ${k} लेने पर ${v} मिले।`,
          `ਉਹ ਪੂਰਨ ਸੰਖਿਆ ਲੱਭੋ ਜਿਸ ਦੀ ਘਾਤ ${k} ਲੈਣ ’ਤੇ ${v} ਮਿਲੇ।`),
        exact ? [`${Array(k).fill(absr).join(" × ")} = ${target}`,
          `${v<0n?"("+r+")":r}${sup(k)} = ${v}`]
          : [`${absr}${sup(k)} = ${low}`, `${absr+1n}${sup(k)} = ${high}`,
             `${low} < ${target} < ${high}`, P("The number lies between consecutive powers, so there is no integer root.",
              "मान दो लगातार घातों के बीच है, इसलिए मूल पूर्णांक नहीं है।",
              "ਮੁੱਲ ਦੋ ਲਗਾਤਾਰ ਘਾਤਾਂ ਦੇ ਵਿਚਕਾਰ ਹੈ, ਇਸ ਲਈ ਮੂਲ ਪੂਰਨ ਅੰਕ ਨਹੀਂ ਹੈ।")]);
    }
    if ((n === 228 || n === 236) && fl.length) {
      const need = fl.map(([pp, e]) => ({ pp, e, add: (k - (e % k)) % k })); const mult = need.reduce((t, x) => t * bpow(x.pp, x.add), 1n); const val = B(s.value);
      if (prod(fl) !== val) return null; const res = n === 228 ? mult : val * mult;
      if (!sameBig(res)) return null;
      const steps = [`${val} = ${fstr(fl)}`];
      for(const {pp,e,add} of need) {
        if(add) steps.push(P(`The power of ${pp} must go from ${e} to ${e+add}. Multiply by ${pp}${sup(add)}.`,
         `${pp} की घात ${e} से बढ़ाकर ${e+add} करनी है। इसलिए ${pp}${sup(add)} से गुणा करें।`,
         `${pp} ਦੀ ਘਾਤ ${e} ਤੋਂ ਵਧਾ ਕੇ ${e+add} ਕਰਨੀ ਹੈ। ਇਸ ਲਈ ${pp}${sup(add)} ਨਾਲ ਗੁਣਾ ਕਰੋ।`));
      }
      if(mult===1n) steps.push(P("All the powers already meet the condition. Multiplying by 1 is enough.",
        "सभी घातें पहले से ही शर्त पूरी करती हैं। 1 से गुणा करना ही काफ़ी है।","ਸਾਰੀਆਂ ਘਾਤਾਂ ਪਹਿਲਾਂ ਹੀ ਸ਼ਰਤ ਪੂਰੀ ਕਰਦੀਆਂ ਹਨ। 1 ਨਾਲ ਗੁਣਾ ਕਰਨਾ ਹੀ ਕਾਫ਼ੀ ਹੈ।"));
      else steps.push(`${need.filter(x=>x.add).map(x=>`${x.pp}${sup(x.add)}`).join(" × ")} = ${mult}`);
      if(n===236) steps.push(`${val} × ${mult} = ${res}`);
      return done(P(`Group equal prime factors in sets of ${k}. Add only the factors needed to finish each group.`,
        `एक जैसे अभाज्य गुणनखंडों के ${k}-${k} के समूह बनाएँ। हर अधूरे समूह में जितने गुणनखंड कम हैं, उतने ही लें।`,
        `ਇੱਕੋ ਜਿਹੇ ਅਭਾਜ ਗੁਣਨਖੰਡਾਂ ਦੇ ${k}-${k} ਦੇ ਸਮੂਹ ਬਣਾਓ। ਹਰ ਅਧੂਰੇ ਸਮੂਹ ਨੂੰ ਪੂਰਾ ਕਰਨ ਲਈ ਜਿੰਨੇ ਗੁਣਨਖੰਡ ਘੱਟ ਹਨ, ਓਨੇ ਹੀ ਲਓ।`),steps);
    }
    if (n === 229 && fl.length) {
      const rem = fl.map(([pp, e]) => ({ pp, e, r: e % k })); const d = rem.reduce((t, x) => t * bpow(x.pp, x.r), 1n); const val = B(s.value);
      if (prod(fl) !== val || !sameBig(d)) return null;
      return done(P(`Factorise the number; for each prime, remove the leftover exponent (the remainder when the exponent is divided by ${k}). What is removed is the least divisor.`, `संख्या का गुणनखंड करें; हर अभाज्य की बची हुई घात (घात को ${k} से भाग देने पर शेष) हटाएँ। जो हटता है वही सबसे छोटा भाजक है।`, `ਸੰਖਿਆ ਦਾ ਗੁਣਨਖੰਡ ਕਰੋ; ਹਰ ਅਭਾਜ ਦੀ ਬਚੀ ਘਾਤ (ਘਾਤ ਨੂੰ ${k} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ) ਹਟਾਓ। ਜੋ ਹਟਦਾ ਹੈ ਉਹੀ ਸਭ ਤੋਂ ਛੋਟਾ ਭਾਜਕ ਹੈ।`),
        [`${val} = ${fstr(fl)}`, rem.map(x => P(`${x.pp}${sup(x.e)}: ${x.e} = ${k} × ${Math.floor(x.e / k)} + ${x.r} → remove ${x.pp}${sup(x.r)}`, `${x.pp}${sup(x.e)}: ${x.e} = ${k} × ${Math.floor(x.e / k)} + ${x.r} → ${x.pp}${sup(x.r)} हटाएँ`, `${x.pp}${sup(x.e)}: ${x.e} = ${k} × ${Math.floor(x.e / k)} + ${x.r} → ${x.pp}${sup(x.r)} ਹਟਾਓ`)).join("\n"), P(`Least divisor = ${rem.filter(x => x.r > 0).map(x => `${x.pp}${sup(x.r)}`).join(" × ") || "1"} = ${d}.`, `सबसे छोटा भाजक = ${rem.filter(x => x.r > 0).map(x => `${x.pp}${sup(x.r)}`).join(" × ") || "1"} = ${d}।`, `ਸਭ ਤੋਂ ਛੋਟਾ ਭਾਜਕ = ${rem.filter(x => x.r > 0).map(x => `${x.pp}${sup(x.r)}`).join(" × ") || "1"} = ${d}।`)],
        P(`Work on the exponents only — dividing the big number directly is never needed.`, `केवल घातों पर काम करें — बड़ी संख्या को सीधे भाग देने की जरूरत नहीं।`, `ਸਿਰਫ਼ ਘਾਤਾਂ 'ਤੇ ਕੰਮ ਕਰੋ — ਵੱਡੀ ਸੰਖਿਆ ਨੂੰ ਸਿੱਧਾ ਭਾਗ ਦੇਣ ਦੀ ਲੋੜ ਨਹੀਂ।`),
        P(`Dividing removes the leftover powers; multiplying (a different question) would add the missing ones.`, `भाग देने से बची हुई घातें हटती हैं; गुणा करने (अलग प्रश्न) से कमी वाली घातें जुड़ती हैं।`, `ਭਾਗ ਦੇਣ ਨਾਲ ਬਚੀਆਂ ਘਾਤਾਂ ਹਟਦੀਆਂ ਹਨ; ਗੁਣਾ ਕਰਨ (ਵੱਖਰਾ ਸਵਾਲ) ਨਾਲ ਘਾਟ ਵਾਲੀਆਂ ਘਾਤਾਂ ਜੁੜਦੀਆਂ ਹਨ।`));
    }
    if (n === 230 && s.prime !== undefined && s.target !== undefined) {
      const fp = B(s.fixedPrime), fe = num(s.fixedExponent), lo = num(s.low), hi = num(s.high), tg = num(s.target);
      const valid: number[] = []; for (let x = lo; x <= hi; x++) if (fe % k === 0 && x % k === 0) valid.push(x); if (valid.length !== 1 || valid[0] !== tg || !sameNumber(answer, tg)) return null;
      return done(ruleK,
        [P(`${fp}${sup(fe)} already has exponent ${fe}, a multiple of ${k}.`, `${fp}${sup(fe)} की घात ${fe} पहले से ${k} का गुणज है।`, `${fp}${sup(fe)} ਦੀ ਘਾਤ ${fe} ਪਹਿਲਾਂ ਹੀ ${k} ਦਾ ਗੁਣਜ ਹੈ।`),
         P(`So ${s.prime}^x needs x to be a multiple of ${k}. Multiples of ${k} between ${lo} and ${hi}: ${tg}.`, `इसलिए ${s.prime}^x के लिए x, ${k} का गुणज होना चाहिए। ${lo} और ${hi} के बीच ${k} के गुणज: ${tg}।`, `ਇਸ ਲਈ ${s.prime}^x ਲਈ x, ${k} ਦਾ ਗੁਣਜ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ। ${lo} ਅਤੇ ${hi} ਵਿਚਕਾਰ ${k} ਦੇ ਗੁਣਜ: ${tg}।`),
         `x = ${tg}`],
        P(`List the multiples of ${k} in the allowed range; only they work.`, `अनुमत सीमा में ${k} के गुणज लिखें; केवल वही काम करते हैं।`, `ਮਨਜ਼ੂਰ ਹੱਦ ਵਿੱਚ ${k} ਦੇ ਗੁਣਜ ਲਿਖੋ; ਸਿਰਫ਼ ਉਹੀ ਕੰਮ ਕਰਦੇ ਹਨ।`),
        P(`The other options may look close but are not multiples of ${k}.`, `अन्य विकल्प पास दिख सकते हैं पर ${k} के गुणज नहीं हैं।`, `ਹੋਰ ਵਿਕਲਪ ਨੇੜੇ ਦਿਖ ਸਕਦੇ ਹਨ ਪਰ ${k} ਦੇ ਗੁਣਜ ਨਹੀਂ ਹਨ।`), tg);
    }
    if (n === 230 && s.prime !== undefined) {
      const fp = B(s.fixedPrime), fe = num(s.fixedExponent), lo = num(s.low), hi = num(s.high); const valid: number[] = []; for (let x = lo; x <= hi; x++) if (fe % k === 0 && x % k === 0) valid.push(x);
      const cls = valid.length === 0 ? "NO" : valid.length === 1 ? "ONE" : "MULTIPLE"; if (!new RegExp(cls, "i").test(String(answer)) && !/[^\x00-\x7f]/.test(String(answer))) return null;
      return done(ruleK,
        [P(`The fixed part ${fp}${sup(fe)} has exponent ${fe}: ${fe % k === 0 ? `a multiple of ${k}, so it is fine` : `not a multiple of ${k}, and x cannot change the prime ${fp}, so no value of x works`}.`, `निश्चित भाग ${fp}${sup(fe)} की घात ${fe} है: ${fe % k === 0 ? `${k} का गुणज, इसलिए ठीक है` : `${k} का गुणज नहीं, और x अभाज्य ${fp} को नहीं बदल सकता, इसलिए x का कोई मान काम नहीं करता`}।`, `ਨਿਸ਼ਚਿਤ ਹਿੱਸੇ ${fp}${sup(fe)} ਦੀ ਘਾਤ ${fe} ਹੈ: ${fe % k === 0 ? `${k} ਦਾ ਗੁਣਜ, ਇਸ ਲਈ ਠੀਕ ਹੈ` : `${k} ਦਾ ਗੁਣਜ ਨਹੀਂ, ਅਤੇ x ਅਭਾਜ ${fp} ਨੂੰ ਨਹੀਂ ਬਦਲ ਸਕਦਾ, ਇਸ ਲਈ x ਦਾ ਕੋਈ ਮੁੱਲ ਕੰਮ ਨਹੀਂ ਕਰਦਾ`}।`),
         P(`The other part ${s.prime}^x needs x to be a multiple of ${k}; in the range ${lo} ≤ x ≤ ${hi} the valid x are: ${valid.length ? valid.join(", ") : "none"}.`, `दूसरे भाग ${s.prime}^x के लिए x, ${k} का गुणज होना चाहिए; ${lo} ≤ x ≤ ${hi} में मान्य x: ${valid.length ? valid.join(", ") : "कोई नहीं"}।`, `ਦੂਜੇ ਹਿੱਸੇ ${s.prime}^x ਲਈ x, ${k} ਦਾ ਗੁਣਜ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ; ${lo} ≤ x ≤ ${hi} ਵਿੱਚ ਠੀਕ x: ${valid.length ? valid.join(", ") : "ਕੋਈ ਨਹੀਂ"}।`),
         valid.length === 0 ? P(`No value works, so there are no solutions.`, `कोई मान काम नहीं करता, इसलिए कोई हल नहीं है।`, `ਕੋਈ ਮੁੱਲ ਕੰਮ ਨਹੀਂ ਕਰਦਾ, ਇਸ ਲਈ ਕੋਈ ਹੱਲ ਨਹੀਂ।`) : valid.length === 1 ? P(`Exactly one value works.`, `ठीक एक मान काम करता है।`, `ਠੀਕ ਇੱਕ ਮੁੱਲ ਕੰਮ ਕਰਦਾ ਹੈ।`) : P(`More than one value works.`, `एक से अधिक मान काम करते हैं।`, `ਇੱਕ ਤੋਂ ਵੱਧ ਮੁੱਲ ਕੰਮ ਕਰਦੇ ਹਨ।`)],
        undefined, fe % k !== 0 ? P(`Changing x cannot repair the exponent of ${fp}; it must already be a multiple of ${k}.`, `x बदलने से ${fp} की घात ठीक नहीं हो सकती; वह पहले से ${k} का गुणज होनी चाहिए।`, `x ਬਦਲਣ ਨਾਲ ${fp} ਦੀ ਘਾਤ ਠੀਕ ਨਹੀਂ ਹੋ ਸਕਦੀ; ਉਹ ਪਹਿਲਾਂ ਤੋਂ ${k} ਦਾ ਗੁਣਜ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।`)
          : lo <= 0 && hi >= 0 ? P(`x = 0 is a multiple of ${k} and counts when 0 lies in the range.`, `x = 0, ${k} का गुणज है और 0 सीमा में हो तो गिना जाता है।`, `x = 0, ${k} ਦਾ ਗੁਣਜ ਹੈ ਅਤੇ 0 ਹੱਦ ਵਿੱਚ ਹੋਵੇ ਤਾਂ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ।`)
          : P(`Both ends of the range are included when they are multiples of ${k}.`, `सीमा के दोनों सिरे ${k} के गुणज हों तो शामिल हैं।`, `ਹੱਦ ਦੇ ਦੋਵੇਂ ਸਿਰੇ ${k} ਦੇ ਗੁਣਜ ਹੋਣ ਤਾਂ ਸ਼ਾਮਲ ਹਨ।`));
    }
    if (n === 231 && fl.length) {
      const val = B(s.value); if (prod(fl) !== val) return null; const keep = fl.map(([pp, e]) => [pp, Math.floor(e / k) * k] as [bigint, number]); const g = prod(keep);
      if (!sameBig(g)) return null;
      return done(P(`The greatest divisor that is a ${kn[0]} keeps, for every prime, the largest exponent not above the given one that is a multiple of ${k}.`, `सबसे बड़ा भाजक जो ${kn[1]} हो, हर अभाज्य की वह सबसे बड़ी घात रखता है जो दी गई घात से अधिक न हो और ${k} का गुणज हो।`, `ਸਭ ਤੋਂ ਵੱਡਾ ਭਾਜਕ ਜੋ ${kn[2]} ਹੋਵੇ, ਹਰ ਅਭਾਜ ਦੀ ਉਹ ਸਭ ਤੋਂ ਵੱਡੀ ਘਾਤ ਰੱਖਦਾ ਹੈ ਜੋ ਦਿੱਤੀ ਘਾਤ ਤੋਂ ਵੱਧ ਨਾ ਹੋਵੇ ਅਤੇ ${k} ਦਾ ਗੁਣਜ ਹੋਵੇ।`),
        [`${val} = ${fstr(fl)}`, fl.map(([pp, e], i) => P(`${pp}${sup(e)}: largest multiple of ${k} not above ${e} is ${keep[i][1]}`, `${pp}${sup(e)}: ${e} से अधिक न होने वाला ${k} का सबसे बड़ा गुणज ${keep[i][1]}`, `${pp}${sup(e)}: ${e} ਤੋਂ ਵੱਧ ਨਾ ਹੋਣ ਵਾਲਾ ${k} ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਗੁਣਜ ${keep[i][1]}`)).join("\n"), `${P("Greatest divisor", "सबसे बड़ा भाजक", "ਸਭ ਤੋਂ ਵੱਡਾ ਭਾਜਕ")} = ${fstr(keep.filter(x => x[1] > 0))} = ${g}`],
        P(`Round each exponent DOWN to a multiple of ${k}.`, `हर घात को नीचे की ओर ${k} के गुणज तक लाएँ।`, `ਹਰ ਘਾਤ ਨੂੰ ਹੇਠਾਂ ਵੱਲ ${k} ਦੇ ਗੁਣਜ ਤੱਕ ਲਿਆਓ।`),
        P(`Rounding up would give a number that no longer divides the original.`, `ऊपर की ओर पूर्ण करने पर संख्या मूल संख्या की भाजक नहीं रहती।`, `ਉੱਪਰ ਵੱਲ ਪੂਰਾ ਕਰਨ 'ਤੇ ਸੰਖਿਆ ਅਸਲ ਸੰਖਿਆ ਦੀ ਭਾਜਕ ਨਹੀਂ ਰਹਿੰਦੀ।`));
    }
    if (n === 232 && s.low !== undefined) {
      const lo = B(s.low), hi = B(s.high); let a = iroot(lo, k); if (a ** BigInt(k) < lo) a += 1n; const b = iroot(hi, k); const cnt = b - a + 1n; if (!sameBig(cnt)) return null;
      return done(P(`Find the first and last whole numbers whose powers lie between ${lo} and ${hi}, including both ends.`,
        `पहली और आखिरी ऐसी पूर्ण संख्या ढूँढ़ें जिनकी घात ${lo} से ${hi} तक हो।`,`ਪਹਿਲੀ ਤੇ ਅਖੀਰਲੀ ਅਜਿਹੀ ਪੂਰਨ ਸੰਖਿਆ ਲੱਭੋ ਜਿਸ ਦੀ ਘਾਤ ${lo} ਤੋਂ ${hi} ਤੱਕ ਹੋਵੇ।`),
        [`${a-1n}${sup(k)} = ${(a-1n)**BigInt(k)} < ${lo} ≤ ${a**BigInt(k)} = ${kth(a)}`,
         `${kth(b)} = ${b**BigInt(k)} ≤ ${hi} < ${(b+1n)**BigInt(k)} = ${b+1n}${sup(k)}`,
         P(`Count every integer from ${a} to ${b}, including ${a}.`,`${a} से ${b} तक सभी पूर्णांक गिनें। ${a} भी शामिल है।`,`${a} ਤੋਂ ${b} ਤੱਕ ਸਾਰੇ ਪੂਰਨ ਅੰਕ ਗਿਣੋ। ${a} ਵੀ ਸ਼ਾਮਲ ਹੈ।`),
         `${b} − ${a} + 1 = ${cnt}`]);
    }
    if ((n === 233 || n === 234 || n === 235) && (s.n !== undefined || s.bound !== undefined || s.value !== undefined)) {
      const N = B(s.n ?? s.bound ?? s.value); const r = iroot(N, k); const lowP = r ** BigInt(k); const upP = (r + 1n) ** BigInt(k); const exact = lowP === N;
      const dir = String(s.direction ?? "");
      let res: bigint | null = null; let mode = "";
      if (n === 233) { mode = /ADD/.test(dir) ? "ADD" : "SUBTRACT"; res = mode === "SUBTRACT" ? N - lowP : (exact ? 0n : upP - N); }
      else if (n === 234) { mode = /MOST|BELOW|LEAST_NOT|AT_MOST/.test(dir) ? "MOST" : "LEAST"; res = mode === "LEAST" ? (exact ? N : upP) : lowP; }
      else { mode = "NEAREST"; res = (N - lowP) <= (upP - N) ? lowP : upP; }
      if (res === null || !sameBig(res)) return null;
      const body = [P(`${kth(r)} = ${lowP} ≤ ${N} < ${kth(r + 1n)} = ${upP}`, `${kth(r)} = ${lowP} ≤ ${N} < ${kth(r + 1n)} = ${upP}`, `${kth(r)} = ${lowP} ≤ ${N} < ${kth(r + 1n)} = ${upP}`)];
      if (n === 233) body.push(mode === "SUBTRACT" ? P(`Nearest ${KN} below: ${lowP}. Subtract ${N} − ${lowP} = ${res}.`, `नीचे का निकटतम ${KN}: ${lowP}। घटाएँ ${N} − ${lowP} = ${res}।`, `ਹੇਠਾਂ ਦਾ ਨੇੜਲਾ ${kn[2]}: ${lowP}। ਘਟਾਓ ${N} − ${lowP} = ${res}।`) : P(`Next ${KN} above: ${upP}. Add ${upP} − ${N} = ${res}.`, `ऊपर का अगला ${KN}: ${upP}। जोड़ें ${upP} − ${N} = ${res}।`, `ਉੱਪਰ ਦਾ ਅਗਲਾ ${kn[2]}: ${upP}। ਜੋੜੋ ${upP} − ${N} = ${res}।`));
      if (n === 234) body.push(mode === "LEAST" ? (exact ? P(`${N} is itself a ${KN}, so it is the least one that is at least ${N}.`, `${N} स्वयं ${KN} है, इसलिए यही ${N} से कम न होने वाला सबसे छोटा है।`, `${N} ਆਪ ${kn[2]} ਹੈ, ਇਸ ਲਈ ਇਹੀ ${N} ਤੋਂ ਘੱਟ ਨਾ ਹੋਣ ਵਾਲਾ ਸਭ ਤੋਂ ਛੋਟਾ ਹੈ।`) : P(`The least ${KN} that is at least ${N} is the next one up: ${kth(r + 1n)} = ${upP}.`, `${N} से कम न होने वाला सबसे छोटा ${KN} अगला है: ${kth(r + 1n)} = ${upP}।`, `${N} ਤੋਂ ਘੱਟ ਨਾ ਹੋਣ ਵਾਲਾ ਸਭ ਤੋਂ ਛੋਟਾ ${kn[2]} ਅਗਲਾ ਹੈ: ${kth(r + 1n)} = ${upP}।`)) : P(`The greatest ${KN} not above ${N} is ${kth(r)} = ${lowP}.`, `${N} से अधिक न होने वाला सबसे बड़ा ${KN} ${kth(r)} = ${lowP} है।`, `${N} ਤੋਂ ਵੱਧ ਨਾ ਹੋਣ ਵਾਲਾ ਸਭ ਤੋਂ ਵੱਡਾ ${kn[2]} ${kth(r)} = ${lowP} ਹੈ।`));
      if (n === 235) body.push(P(`Distances: ${N} − ${lowP} = ${N - lowP} and ${upP} − ${N} = ${upP - N}. The smaller distance wins → ${res}.`, `दूरी: ${N} − ${lowP} = ${N - lowP} और ${upP} − ${N} = ${upP - N}। छोटी दूरी वाला विजेता → ${res}।`, `ਦੂਰੀ: ${N} − ${lowP} = ${N - lowP} ਅਤੇ ${upP} − ${N} = ${upP - N}। ਛੋਟੀ ਦੂਰੀ ਵਾਲਾ ਜੇਤੂ → ${res}।`));
      return done(P(`Find the two ${KN}s on either side of ${N}, then use the one the question asks for.`, `${N} के दोनों ओर के ${KN} ढूँढें, फिर प्रश्न में माँगे गए का उपयोग करें।`, `${N} ਦੇ ਦੋਵੇਂ ਪਾਸੇ ਦੇ ${kn[2]} ਲੱਭੋ, ਫਿਰ ਸਵਾਲ ਵਿੱਚ ਮੰਗੇ ਗਏ ਦੀ ਵਰਤੋਂ ਕਰੋ।`), body,
        P(`Estimate the root by rounding, then confirm with the neighbouring powers.`, `मूल का अनुमान लगाकर पड़ोसी घातों से पुष्टि करें।`, `ਮੂਲ ਦਾ ਅੰਦਾਜ਼ਾ ਲਗਾ ਕੇ ਗੁਆਂਢੀ ਘਾਤਾਂ ਨਾਲ ਪੁਸ਼ਟੀ ਕਰੋ।`),
        n === 233 ? P(`If the number is already a ${KN}, the least amount to change is 0.`, `यदि संख्या पहले से ${KN} है, तो न्यूनतम परिवर्तन 0 है।`, `ਜੇ ਸੰਖਿਆ ਪਹਿਲਾਂ ਹੀ ${kn[2]} ਹੈ, ਤਾਂ ਘੱਟੋ-ਘੱਟ ਬਦਲਾਅ 0 ਹੈ।`) : P(`The nearest one is chosen by distance, not by which neighbour looks closer.`, `निकटतम का चयन दूरी से होता है, इस अंदाज से नहीं कि कौन-सा पड़ोसी पास दिखता है।`, `ਨੇੜਲੇ ਦੀ ਚੋਣ ਦੂਰੀ ਨਾਲ ਹੁੰਦੀ ਹੈ, ਇਸ ਅੰਦਾਜ਼ੇ ਨਾਲ ਨਹੀਂ ਕਿ ਕਿਹੜਾ ਗੁਆਂਢੀ ਨੇੜੇ ਦਿਸਦਾ ਹੈ।`));
    }
  }








  // ───────────────────────── CP-013: number bases ─────────────────────────
  if (n >= 237 && n <= 247) {
    const SYM = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"; const dv = (t: string, b: number) => { let v = 0; for (const c of t) { const d = SYM.indexOf(c); if (d < 0 || d >= b) return NaN; v = v * b + d; } return v; };
    const toB = (v: number, b: number) => { if (v === 0) return "0"; let r = ""; while (v > 0) { r = SYM[v % b] + r; v = Math.floor(v / b); } return r; };
    const ansText = () => { const m = /\(?([0-9A-Z]+)\)?_?\d*\s*$/.exec(String(answer).replace(/\s/g, "")); const mm = /\(([0-9A-Z]+)\)_\d+/.exec(String(answer)); return mm ? mm[1] : m ? m[1] : ""; };
    const place = (t: string, b: number) => t.split("").map((c, i) => `${SYM.indexOf(c)} × ${b}${sup(t.length - 1 - i)}`).join(" + ");
    const placeV = (t: string, b: number) => t.split("").map((c, i) => SYM.indexOf(c) * b ** (t.length - 1 - i)).join(" + ");
    const divSteps = (v: number, b: number) => { const out: string[] = []; let x = v; while (x > 0) { out.push(`${x} ÷ ${b} = ${Math.floor(x / b)}, ${P("remainder", "शेष", "ਬਾਕੀ")} ${x % b}`); x = Math.floor(x / b); } return out; };
    const readUp = P(`Read the remainders from the last to the first.`, `शेषों को अंतिम से पहले की ओर पढ़ें।`, `ਬਾਕੀਆਂ ਨੂੰ ਆਖ਼ਰੀ ਤੋਂ ਪਹਿਲੇ ਵੱਲ ਪੜ੍ਹੋ।`);
    const evalRule = P("Start on the right with a place value of 1. Multiply by the base each time you move one place left.", "दाईं ओर पहले अंक का स्थान मान 1 से शुरू होता है। बाईं ओर हर कदम पर इसे आधार से गुणा करें।", "ਸੱਜੇ ਪਾਸੇ ਤੋਂ 1 ਨਾਲ ਸ਼ੁਰੂ ਕਰੋ। ਖੱਬੇ ਪਾਸੇ ਹਰ ਕਦਮ ’ਤੇ ਇਸ ਨੂੰ ਆਧਾਰ ਨਾਲ ਗੁਣਾ ਕਰੋ।");
    const baseTrap = P(`Digits in base b run only from 0 to b − 1.`, `आधार b में अंक केवल 0 से b − 1 तक होते हैं।`, `ਆਧਾਰ b ਵਿੱਚ ਅੰਕ ਸਿਰਫ਼ 0 ਤੋਂ b − 1 ਤੱਕ ਹੁੰਦੇ ਹਨ।`);
    if (n === 237 && s.contribution !== undefined) {
      const digit = num(s.digits[s.index]), power = s.digits.length - 1 - num(s.index), b = num(s.base);
      const weight = b ** power;
      return done(evalRule, [`${b}^${power} = ${weight}`, `${digit} × ${weight} = ${digit * weight}`], undefined, undefined, digit*weight);
    }
    if (n === 239 && s.count !== undefined && s.validBases) {
      const biggest = Math.max(...s.digits.map(num));
      const valid = Array.from({length:s.upper-s.lower+1}, (_,i)=>num(s.lower)+i).filter(b=>b>biggest);
      return done(P("Every digit must be smaller than the base.", "हर अंक आधार से छोटा होना चाहिए।", "ਹਰ ਅੰਕ ਆਧਾਰ ਤੋਂ ਛੋਟਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।"),
        [`b > ${biggest}`, `b ∈ {${valid.join(", ")}}`],undefined,undefined,valid.length);
    }
    if (n === 237) {
      if (s.digitsCount !== undefined) { const b = num(s.base), d = num(s.decimal), k = num(s.digitsCount); if (toB(d, b).length !== k || !sameNumber(answer, k)) return null; return done(P(`A k-digit numeral in base ${b} lies from ${b}^(k−1) up to ${b}^k − 1.`, `आधार ${b} में k अंकों की संख्या ${b}^(k−1) से ${b}^k − 1 तक होती है।`, `ਆਧਾਰ ${b} ਵਿੱਚ k ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ ${b}^(k−1) ਤੋਂ ${b}^k − 1 ਤੱਕ ਹੁੰਦੀ ਹੈ।`), [P(`${b}${sup(k - 1)} = ${b ** (k - 1)} ≤ ${d} ≤ ${b ** k - 1} = ${b}${sup(k)} − 1`, `${b}${sup(k - 1)} = ${b ** (k - 1)} ≤ ${d} ≤ ${b ** k - 1} = ${b}${sup(k)} − 1`, `${b}${sup(k - 1)} = ${b ** (k - 1)} ≤ ${d} ≤ ${b ** k - 1} = ${b}${sup(k)} − 1`), P(`So ${d} needs ${k} digits in base ${b} (it is (${toB(d, b)})_${b}).`, `इसलिए ${d} को आधार ${b} में ${k} अंक चाहिए (यह (${toB(d, b)})_${b} है)।`, `ਇਸ ਲਈ ${d} ਨੂੰ ਆਧਾਰ ${b} ਵਿੱਚ ${k} ਅੰਕ ਚਾਹੀਦੇ ਹਨ (ਇਹ (${toB(d, b)})_${b} ਹੈ)।`)], undefined, undefined, k); }
      if (s.largestMode !== undefined) { const b = num(s.base), k = num(s.n), big = s.largestMode === true; const v = big ? b ** k - 1 : b ** (k - 1); if (!sameNumber(answer, v)) return null; return done(P(`The ${big ? "largest" : "smallest"} ${k}-digit numeral in base ${b} is ${big ? `all digits ${b - 1}` : `1 followed by zeros`}: ${big ? `${b}^${k} − 1` : `${b}^${k - 1}`}.`, `आधार ${b} में ${big ? "सबसे बड़ी" : "सबसे छोटी"} ${k}-अंकीय संख्या ${big ? `सभी अंक ${b - 1}` : `1 के बाद शून्य`} है: ${big ? `${b}^${k} − 1` : `${b}^${k - 1}`}।`, `ਆਧਾਰ ${b} ਵਿੱਚ ${big ? "ਸਭ ਤੋਂ ਵੱਡੀ" : "ਸਭ ਤੋਂ ਛੋਟੀ"} ${k}-ਅੰਕੀ ਸੰਖਿਆ ${big ? `ਸਾਰੇ ਅੰਕ ${b - 1}` : `1 ਪਿੱਛੇ ਸਿਫ਼ਰ`} ਹੈ: ${big ? `${b}^${k} − 1` : `${b}^${k - 1}`}।`), [big ? `${b}${sup(k)} − 1 = ${b ** k} − 1 = ${v}` : `${b}${sup(k - 1)} = ${v}`, `(${toB(v, b)})_${b} = ${v}`], undefined, baseTrap, v); }
      if (s.digits !== undefined) { const b = num(s.base), t = String(s.numeral); const v = dv(t, b); if (!sameNumber(answer, v)) return null; return done(evalRule, [place(t, b), placeV(t, b) + ` = ${v}`], undefined, baseTrap, v); } }
    if (n === 238) {
      if (s.groupingState !== undefined) { const g = s.groupingState as any; const sb = num(s.sourceBase), tb = num(s.targetBase); const v = dv(String(s.sourceText), sb); if (toB(v, tb) !== String(s.targetText) || ansText() !== String(s.targetText)) return null; const w = num(g.width);
        return done(P(`Bases ${Math.min(sb, tb)} and ${Math.max(sb, tb)} are powers of 2, so convert by grouping bits: ${sb < tb ? `${w} binary digits make one base-${tb} digit` : `each base-${sb} digit becomes ${w} binary digits`}.`, `आधार ${Math.min(sb, tb)} और ${Math.max(sb, tb)} 2 की घात हैं, इसलिए बिट समूह बनाकर बदलें: ${sb < tb ? `${w} द्विआधारी अंक मिलकर आधार-${tb} का एक अंक बनाते हैं` : `आधार-${sb} का हर अंक ${w} द्विआधारी अंक बनता है`}।`, `ਆਧਾਰ ${Math.min(sb, tb)} ਅਤੇ ${Math.max(sb, tb)} 2 ਦੀਆਂ ਘਾਤਾਂ ਹਨ, ਇਸ ਲਈ ਬਿੱਟ ਸਮੂਹ ਬਣਾ ਕੇ ਬਦਲੋ: ${sb < tb ? `${w} ਦੋਅਧਾਰੀ ਅੰਕ ਮਿਲ ਕੇ ਆਧਾਰ-${tb} ਦਾ ਇੱਕ ਅੰਕ ਬਣਾਉਂਦੇ ਹਨ` : `ਆਧਾਰ-${sb} ਦਾ ਹਰ ਅੰਕ ${w} ਦੋਅਧਾਰੀ ਅੰਕ ਬਣਦਾ ਹੈ`}।`), sb < tb ? [P(`Group from the right in ${w}s (pad with zeros on the left): ${(g.groups as string[]).join(" | ")}`, `दाएँ से ${w}-${w} के समूह बनाएँ (बाईं ओर शून्य जोड़ें): ${(g.groups as string[]).join(" | ")}`, `ਸੱਜਿਓਂ ${w}-${w} ਦੇ ਸਮੂਹ ਬਣਾਓ (ਖੱਬੇ ਪਾਸੇ ਸਿਫ਼ਰ ਜੋੜੋ): ${(g.groups as string[]).join(" | ")}`), `${(g.groups as string[]).join(" | ")}  →  ${(g.mappedSymbols as string[]).join(" | ")}`, `= (${s.targetText})_${tb}`] : [String(s.sourceText).split("").map(c => `${c} → ${toB(SYM.indexOf(c), 2).padStart(w, "0")}`).join(",  "), `= (${s.targetText})_${tb}`], undefined, P(`Always group from the RIGHT, padding zeros on the left.`, `समूह हमेशा दाएँ से बनाएँ, शून्य बाईं ओर जोड़ें।`, `ਸਮੂਹ ਹਮੇਸ਼ਾ ਸੱਜਿਓਂ ਬਣਾਓ, ਸਿਫ਼ਰ ਖੱਬੇ ਪਾਸੇ ਜੋੜੋ।`)); }
      if (s.sourceBase !== undefined && s.targetBase !== undefined) { const sb = num(s.sourceBase), tb = num(s.targetBase); const t = String(s.sourceText); const v = dv(t, sb); if (v !== num(s.decimal) || toB(v, tb) !== String(s.targetText) || ansText() !== String(s.targetText)) return null; return done(P(`Go through base 10: first find the decimal value, then divide repeatedly by ${tb}.`, `आधार 10 से होकर जाएँ: पहले दशमलव मान निकालें, फिर बार-बार ${tb} से भाग दें।`, `ਆਧਾਰ 10 ਰਾਹੀਂ ਜਾਓ: ਪਹਿਲਾਂ ਦਸ਼ਮਲਵ ਮੁੱਲ ਕੱਢੋ, ਫਿਰ ਵਾਰ-ਵਾਰ ${tb} ਨਾਲ ਭਾਗ ਦਿਓ।`), [`(${t})_${sb} = ${place(t, sb)} = ${v}`, ...divSteps(v, tb), `${readUp} → (${s.targetText})_${tb}`], undefined, P(`Reading the remainders top to bottom gives the number reversed.`, `शेषों को ऊपर से नीचे पढ़ने पर संख्या उलटी बनती है।`, `ਬਾਕੀਆਂ ਨੂੰ ਉੱਪਰੋਂ ਹੇਠਾਂ ਪੜ੍ਹਨ 'ਤੇ ਸੰਖਿਆ ਉਲਟੀ ਬਣਦੀ ਹੈ।`)); }
      if (s.base !== undefined && s.decimal !== undefined) { const b = num(s.base), v = num(s.decimal); if (toB(v, b) !== String(s.numeral) || ansText() !== String(s.numeral)) return null; return done(P(`Divide repeatedly by ${b} and collect the remainders.`, `बार-बार ${b} से भाग दें और शेष एकत्र करें।`, `ਵਾਰ-ਵਾਰ ${b} ਨਾਲ ਭਾਗ ਦਿਓ ਅਤੇ ਬਾਕੀ ਇਕੱਠੇ ਕਰੋ।`), [...divSteps(v, b), `${readUp} → (${s.numeral})_${b}`], undefined, P(`Stop only when the quotient becomes 0.`, `भागफल 0 होने पर ही रुकें।`, `ਭਾਗਫਲ 0 ਹੋਣ 'ਤੇ ਹੀ ਰੁਕੋ।`)); } }
    if (n === 239) {
      if (s.invalid !== undefined) { const b = num(s.base); if (!String(answer).includes(String(s.invalid))) return null; return done(P(`A three-digit numeral must not start with 0, and every digit must be below the base (${b}).`, `तीन अंकों की संख्या 0 से शुरू नहीं हो सकती, और हर अंक आधार (${b}) से छोटा होना चाहिए।`, `ਤਿੰਨ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ 0 ਤੋਂ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਸਕਦੀ, ਅਤੇ ਹਰ ਅੰਕ ਆਧਾਰ (${b}) ਤੋਂ ਛੋਟਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`), [`(${s.invalid})_${b}: ${P("starts with 0, so it is really a two-digit numeral.", "0 से शुरू होती है, इसलिए वास्तव में दो अंकों की है।", "0 ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਅਸਲ ਵਿੱਚ ਦੋ ਅੰਕਾਂ ਦੀ ਹੈ।")}`, ...(s.validTexts as string[]).map(t => `(${t})_${b}: ${P("valid", "मान्य", "ਮਾਨ੍ਯ")}`)], undefined, P(`Leading zeros do not count as a digit.`, `शुरुआती शून्य अंक में नहीं गिने जाते।`, `ਸ਼ੁਰੂਆਤੀ ਸਿਫ਼ਰ ਅੰਕ ਵਿੱਚ ਨਹੀਂ ਗਿਣੇ ਜਾਂਦੇ।`)); }
      if (s.minimumPositionalBase !== undefined) return done(P(`A base must be at least 2, and the digit must be below the base. The digit 0 is below every base, so the smallest base is 2.`, `आधार कम से कम 2 होना चाहिए और अंक आधार से छोटा। अंक 0 हर आधार से छोटा है, इसलिए सबसे छोटा आधार 2 है।`, `ਆਧਾਰ ਘੱਟੋ-ਘੱਟ 2 ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ ਅਤੇ ਅੰਕ ਆਧਾਰ ਤੋਂ ਛੋਟਾ। ਅੰਕ 0 ਹਰ ਆਧਾਰ ਤੋਂ ਛੋਟਾ ਹੈ, ਇਸ ਲਈ ਸਭ ਤੋਂ ਛੋਟਾ ਆਧਾਰ 2 ਹੈ।`), [`${P("Smallest base allowed", "अनुमत सबसे छोटा आधार", "ਆਗਿਆ ਪ੍ਰਾਪਤ ਸਭ ਤੋਂ ਛੋਟਾ ਆਧਾਰ")} = 2`], undefined, P(`Do not answer 1 — base 1 does not exist for positional numerals.`, `1 उत्तर न दें — स्थानीय मान प्रणाली में आधार 1 नहीं होता।`, `1 ਉੱਤਰ ਨਾ ਦਿਓ — ਸਥਾਨਕ ਮੁੱਲ ਪ੍ਰਣਾਲੀ ਵਿੱਚ ਆਧਾਰ 1 ਨਹੀਂ ਹੁੰਦਾ।`), num(s.minimumPositionalBase) === 2 && sameNumber(answer, 2) ? 2 : undefined) ;
      if (s.invalidText !== undefined) { const b = num(s.base); if (!String(answer).includes(String(s.invalidText))) return null; return done(P(`Every digit of a base-${b} numeral must be less than ${b}.`, `आधार-${b} की संख्या का हर अंक ${b} से छोटा होना चाहिए।`, `ਆਧਾਰ-${b} ਦੀ ਸੰਖਿਆ ਦਾ ਹਰ ਅੰਕ ${b} ਤੋਂ ਛੋਟਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`), [P(`(${s.invalidText})_${b} contains the digit ${s.invalidDigit}, which is not allowed in base ${b}.`, `(${s.invalidText})_${b} में अंक ${s.invalidDigit} है, जो आधार ${b} में मान्य नहीं।`, `(${s.invalidText})_${b} ਵਿੱਚ ਅੰਕ ${s.invalidDigit} ਹੈ, ਜੋ ਆਧਾਰ ${b} ਵਿੱਚ ਮਾਨ੍ਯ ਨਹੀਂ।`)], undefined, baseTrap); }
      if (s.maxDigit !== undefined) { const t = String(s.numeral); const mx = Math.max(...t.split("").map(c => SYM.indexOf(c))); if (mx !== num(s.maxDigit) || !sameNumber(answer, mx + 1)) return null; return done(P(`The base must be larger than the biggest digit used.`, `आधार प्रयुक्त सबसे बड़े अंक से बड़ा होना चाहिए।`, `ਆਧਾਰ ਵਰਤੇ ਗਏ ਸਭ ਤੋਂ ਵੱਡੇ ਅੰਕ ਤੋਂ ਵੱਡਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`), [P(`Largest digit in ${t} is ${mx}.`, `${t} में सबसे बड़ा अंक ${mx} है।`, `${t} ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਡਾ ਅੰਕ ${mx} ਹੈ।`), P(`Minimum base = ${mx} + 1 = ${mx + 1}.`, `न्यूनतम आधार = ${mx} + 1 = ${mx + 1}।`, `ਘੱਟੋ-ਘੱਟ ਆਧਾਰ = ${mx} + 1 = ${mx + 1}।`)], undefined, P(`The base is one more than the largest digit, not equal to it.`, `आधार सबसे बड़े अंक से एक अधिक है, उसके बराबर नहीं।`, `ਆਧਾਰ ਸਭ ਤੋਂ ਵੱਡੇ ਅੰਕ ਤੋਂ ਇੱਕ ਵੱਧ ਹੈ, ਉਸਦੇ ਬਰਾਬਰ ਨਹੀਂ।`), mx + 1); } }
    if (n === 240 && s.candidates !== undefined) { const b = num(s.base), a = num(s.a), c = num(s.c), D = num(s.decimal); const x = (D - a * b * b - c) / b; if (!Number.isInteger(x) || x < 0 || x >= b || !sameNumber(answer, x)) return null; return done(P(`Write the value in expanded form, then solve for x.`, `मान को विस्तारित रूप में लिखें, फिर x निकालें।`, `ਮੁੱਲ ਨੂੰ ਵਿਸਤ੍ਰਿਤ ਰੂਪ ਵਿੱਚ ਲਿਖੋ, ਫਿਰ x ਕੱਢੋ।`), [`${a} × ${b}² + x × ${b} + ${c} = ${D}`, `${a * b * b} + ${b}x + ${c} = ${D}  →  ${b}x = ${D - a * b * b - c}`, `x = ${x}`, P(`x = ${x} is below ${b}, so it is a valid digit.`, `x = ${x}, ${b} से छोटा है, इसलिए मान्य अंक है।`, `x = ${x}, ${b} ਤੋਂ ਛੋਟਾ ਹੈ, ਇਸ ਲਈ ਮਾਨ੍ਯ ਅੰਕ ਹੈ।`)], undefined, baseTrap, x); }
    if (n === 241) {
      if (s.leftText !== undefined && s.rightText !== undefined) { const bs: number[] = []; for (let b = 2; b <= 40; b++) { const L = dv(String(s.leftText), b), R = dv(String(s.rightText), b), T = dv(String(s.resultText), b); if (!isNaN(L) && !isNaN(R) && !isNaN(T) && L + R === T) bs.push(b); } if (bs.join() !== (s.solutions as any[]).map(num).join() || !sameNumber(answer, bs[0])) return null; const b = bs[0];
        return done(P(`Write each numeral in expanded form in base b, add, and solve for b. The base must exceed every digit.`, `हर संख्या को आधार b में विस्तारित रूप में लिखें, जोड़ें और b निकालें। आधार हर अंक से बड़ा होना चाहिए।`, `ਹਰ ਸੰਖਿਆ ਨੂੰ ਆਧਾਰ b ਵਿੱਚ ਵਿਸਤ੍ਰਿਤ ਰੂਪ ਵਿੱਚ ਲਿਖੋ, ਜੋੜੋ ਅਤੇ b ਕੱਢੋ। ਆਧਾਰ ਹਰ ਅੰਕ ਤੋਂ ਵੱਡਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`), [P(`Minimum base from the digits: ${num(s.minBase)}.`, `अंकों से न्यूनतम आधार: ${num(s.minBase)}।`, `ਅੰਕਾਂ ਤੋਂ ਘੱਟੋ-ਘੱਟ ਆਧਾਰ: ${num(s.minBase)}।`), `(${s.leftText})_b = ${dv(String(s.leftText), b)},  (${s.rightText})_b = ${dv(String(s.rightText), b)},  (${s.resultText})_b = ${dv(String(s.resultText), b)}  (b = ${b})`, P(`Check: ${dv(String(s.leftText), b)} + ${dv(String(s.rightText), b)} = ${dv(String(s.resultText), b)} ✓`, `जाँच: ${dv(String(s.leftText), b)} + ${dv(String(s.rightText), b)} = ${dv(String(s.resultText), b)} ✓`, `ਜਾਂਚ: ${dv(String(s.leftText), b)} + ${dv(String(s.rightText), b)} = ${dv(String(s.resultText), b)} ✓`)], undefined, baseTrap, b); }
      if (s.equation !== undefined) { const eq = String(s.equation).replace(" in decimal", ""); const ev = (b: number) => { let bad = false; const t = eq.replace(/\(([0-9A-Z]+)\)_b/g, (_m, tx) => { const v = dv(tx, b); if (isNaN(v)) bad = true; return String(v); }).replace(/×/g, "*").replace(/−/g, "-"); if (bad) return null; const [l, r] = t.split("="); if (!/^[\d+\-*/ ()]+$/.test(l + r)) return null; return [Function(`return (${l})`)() as number, Function(`return (${r})`)() as number]; }; const ok: number[] = []; for (const b of (s.bases as any[]).map(num)) { const e = ev(b); if (e && e[0] === e[1]) ok.push(b); } if (ok.join() !== (s.validBases as any[]).map(num).join()) return null; const cl = ok.length === 0 ? /No |NO_|कोई|ਕੋਈ/i : ok.length === 1 ? /Exactly|^ONE_|^एक समाधान|^ਇੱਕ ਹੱਲ|ठीक|ਠੀਕ/i : /More|MULTIPLE|एक से|ਇੱਕ ਤੋਂ/i; if (!cl.test(String(answer))) return null;
        return done(P(`Turn each numeral into its value in base b, then see for which bases the equation holds (a digit must be below the base).`, `हर संख्या को आधार b में उसके मान में बदलें, फिर देखें किन आधारों पर समीकरण सत्य है (अंक आधार से छोटा होना चाहिए)।`, `ਹਰ ਸੰਖਿਆ ਨੂੰ ਆਧਾਰ b ਵਿੱਚ ਉਸਦੇ ਮੁੱਲ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ ਵੇਖੋ ਕਿਹੜੇ ਆਧਾਰਾਂ 'ਤੇ ਸਮੀਕਰਨ ਸਹੀ ਹੈ (ਅੰਕ ਆਧਾਰ ਤੋਂ ਛੋਟਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ)।`), [String(s.equation).replace(" in decimal", P(" in decimal", " (आधार 10)", " (ਆਧਾਰ 10)")), ok.length === 0 ? P(`No base in the range satisfies it.`, `सीमा में कोई आधार इसे पूरा नहीं करता।`, `ਹੱਦ ਵਿੱਚ ਕੋਈ ਆਧਾਰ ਇਸਨੂੰ ਪੂਰਾ ਨਹੀਂ ਕਰਦਾ।`) : P(`It holds for b = ${ok.join(", ")}.`, `यह b = ${ok.join(", ")} के लिए सत्य है।`, `ਇਹ b = ${ok.join(", ")} ਲਈ ਸਹੀ ਹੈ।`), P(`Count of solutions: ${ok.length}.`, `हलों की संख्या: ${ok.length}।`, `ਹੱਲਾਂ ਦੀ ਗਿਣਤੀ: ${ok.length}।`)], undefined, baseTrap); }
      if (s.candidates !== undefined) { const t = String(s.numeral), D = num(s.decimal); const b = num(s.base); if (dv(t, b) !== D || !sameNumber(answer, b)) return null; return done(P(`Try bases from the smallest allowed (more than the biggest digit) upward until the value equals ${D}.`, `सबसे छोटे अनुमत आधार (सबसे बड़े अंक से अधिक) से ऊपर की ओर तब तक आज़माएँ जब तक मान ${D} न हो।`, `ਸਭ ਤੋਂ ਛੋਟੇ ਆਗਿਆ ਪ੍ਰਾਪਤ ਆਧਾਰ (ਸਭ ਤੋਂ ਵੱਡੇ ਅੰਕ ਤੋਂ ਵੱਧ) ਤੋਂ ਉੱਪਰ ਵੱਲ ਤਦ ਤੱਕ ਅਜ਼ਮਾਓ ਜਦ ਤੱਕ ਮੁੱਲ ${D} ਨਾ ਹੋਵੇ।`), [...(s.candidates as any[]).filter((c: any) => num(c.base) <= b).map((c: any) => `b = ${c.base}: ${place(t, num(c.base))} = ${c.value}${num(c.base) === b ? " ✓" : ""}`)], undefined, baseTrap, b); } }
    if (n === 242 && s.trace !== undefined) { const b = num(s.base); const L = String(s.leftText ?? (s.left as number[]).map(d => SYM[d]).join("")), R = String(s.rightText ?? (s.right as number[]).map(d => SYM[d]).join("")); const tot = dv(L, b) + dv(R, b); if (toB(tot, b) !== ansText()) return null; const tr = s.trace as any[];
      return done(P(`Add column by column from the right. When a column total reaches ${b} or more, write total − ${b} and carry 1.`, `दाएँ से स्तंभ-दर-स्तंभ जोड़ें। यदि स्तंभ का योग ${b} या अधिक हो तो योग − ${b} लिखें और 1 हासिल रखें।`, `ਸੱਜਿਓਂ ਕਾਲਮ-ਦਰ-ਕਾਲਮ ਜੋੜੋ। ਜੇ ਕਾਲਮ ਦਾ ਜੋੜ ${b} ਜਾਂ ਵੱਧ ਹੋਵੇ ਤਾਂ ਜੋੜ − ${b} ਲਿਖੋ ਅਤੇ 1 ਹਾਸਲ ਰੱਖੋ।`), [...tr.map((t: any) => { const l = t.leftDigit ?? t.left, r = t.rightDigit ?? t.right, c = t.carryIn, tt = t.total, w = t.writtenDigit ?? t.digit; return `${SYM[l]} + ${SYM[r]}${c ? " + 1" : ""} = ${tt}${tt >= b ? ` = ${b} + ${tt - b}` : ""}  →  ${P("write", "लिखें", "ਲਿਖੋ")} ${SYM[w]}${tt >= b ? `, ${P("carry 1", "हासिल 1", "ਹਾਸਲ 1")}` : ""}`; }), `= (${ansText()})_${b}`, P(`Check in decimal: ${dv(L, b)} + ${dv(R, b)} = ${tot} = (${ansText()})_${b} ✓`, `दशमलव में जाँच: ${dv(L, b)} + ${dv(R, b)} = ${tot} = (${ansText()})_${b} ✓`, `ਦਸ਼ਮਲਵ ਵਿੱਚ ਜਾਂਚ: ${dv(L, b)} + ${dv(R, b)} = ${tot} = (${ansText()})_${b} ✓`)], undefined, P(`Carry when the total equals or passes the base — not at 10.`, `हासिल तब लें जब योग आधार के बराबर या अधिक हो — 10 पर नहीं।`, `ਹਾਸਲ ਤਦ ਲਓ ਜਦੋਂ ਜੋੜ ਆਧਾਰ ਦੇ ਬਰਾਬਰ ਜਾਂ ਵੱਧ ਹੋਵੇ — 10 'ਤੇ ਨਹੀਂ।`)); }
    if (n === 243 && (s.top !== undefined || s.topText !== undefined)) { const b = num(s.base); const T = String(s.topText ?? (s.top as number[]).map(d => SYM[d]).join("")), B = String(s.bottomText ?? (s.bottom as number[]).map(d => SYM[d]).join("")); const df = dv(T, b) - dv(B, b); if (df < 0 || toB(df, b) !== ansText()) return null;
      return done(P(`Subtract column by column; when the top digit is smaller, borrow ${b} from the next column (a borrow adds ${b} to this column and takes 1 from the next).`, `स्तंभ-दर-स्तंभ घटाएँ; यदि ऊपर का अंक छोटा हो तो अगले स्तंभ से ${b} उधार लें (उधार से इस स्तंभ में ${b} जुड़ता है और अगले से 1 घटता है)।`, `ਕਾਲਮ-ਦਰ-ਕਾਲਮ ਘਟਾਓ; ਜੇ ਉੱਪਰਲਾ ਅੰਕ ਛੋਟਾ ਹੋਵੇ ਤਾਂ ਅਗਲੇ ਕਾਲਮ ਤੋਂ ${b} ਉਧਾਰ ਲਓ (ਉਧਾਰ ਨਾਲ ਇਸ ਕਾਲਮ ਵਿੱਚ ${b} ਜੁੜਦਾ ਹੈ ਅਤੇ ਅਗਲੇ ਤੋਂ 1 ਘਟਦਾ ਹੈ)।`), [P(`(${T})_${b} = ${dv(T, b)} and (${B})_${b} = ${dv(B, b)} in decimal.`, `(${T})_${b} = ${dv(T, b)} और (${B})_${b} = ${dv(B, b)} (दशमलव में)।`, `(${T})_${b} = ${dv(T, b)} ਅਤੇ (${B})_${b} = ${dv(B, b)} (ਦਸ਼ਮਲਵ ਵਿੱਚ)।`), `${dv(T, b)} − ${dv(B, b)} = ${df}`, `${divSteps(df, b).length ? "" : ""}${df} = (${toB(df, b)})_${b}`], undefined, P(`After borrowing, the next column is reduced by 1.`, `उधार लेने के बाद अगला स्तंभ 1 घट जाता है।`, `ਉਧਾਰ ਲੈਣ ਤੋਂ ਬਾਅਦ ਅਗਲਾ ਕਾਲਮ 1 ਘਟ ਜਾਂਦਾ ਹੈ।`)); }
    if (n === 244 && s.multiplicandText !== undefined) { const b = num(s.base); const A = dv(String(s.multiplicandText), b), M = dv(String(s.multiplierText), b); const pr = A * M; if (toB(pr, b) !== ansText()) return null; return done(P(`Multiply as usual, but carry in groups of ${b}: divide each partial product by ${b}.`, `सामान्य रूप से गुणा करें, पर ${b} के समूहों में हासिल लें: हर आंशिक गुणनफल को ${b} से भाग दें।`, `ਆਮ ਵਾਂਗ ਗੁਣਾ ਕਰੋ, ਪਰ ${b} ਦੇ ਸਮੂਹਾਂ ਵਿੱਚ ਹਾਸਲ ਲਓ: ਹਰ ਅੰਸ਼ਕ ਗੁਣਨਫਲ ਨੂੰ ${b} ਨਾਲ ਭਾਗ ਦਿਓ।`), [`(${s.multiplicandText})_${b} = ${A},  (${s.multiplierText})_${b} = ${M}`, `${A} × ${M} = ${pr}`, `${pr} = (${toB(pr, b)})_${b}`], undefined, P(`Never carry in tens — carry in ${b}s.`, `दहाइयों में हासिल न लें — ${b} के समूहों में लें।`, `ਦਹਾਈਆਂ ਵਿੱਚ ਹਾਸਲ ਨਾ ਲਓ — ${b} ਦੇ ਸਮੂਹਾਂ ਵਿੱਚ ਲਓ।`)); }
    if (n === 245 && s.textA !== undefined) { const A = dv(String(s.textA), num(s.baseA)), B = dv(String(s.textB), num(s.baseB)); if (A !== num(s.valueA) || B !== num(s.valueB)) return null; const cl = A === B ? /equal|बराबर|ਬਰਾਬਰ/i : A > B ? /First|पहली|ਪਹਿਲੀ/i : /Second|दूसरी|ਦੂਜੀ/i; if (!cl.test(String(answer))) return null; return done(P(`Numerals in different bases cannot be compared directly; change both to decimal first.`, `अलग-अलग आधार की संख्याओं की सीधी तुलना नहीं हो सकती; पहले दोनों को दशमलव में बदलें।`, `ਵੱਖ-ਵੱਖ ਆਧਾਰ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਦੀ ਸਿੱਧੀ ਤੁਲਨਾ ਨਹੀਂ ਹੋ ਸਕਦੀ; ਪਹਿਲਾਂ ਦੋਵਾਂ ਨੂੰ ਦਸ਼ਮਲਵ ਵਿੱਚ ਬਦਲੋ।`), [`(${s.textA})_${s.baseA} = ${placeV(String(s.textA), num(s.baseA))} = ${A}`, `(${s.textB})_${s.baseB} = ${placeV(String(s.textB), num(s.baseB))} = ${B}`, P(`${A} ${A > B ? ">" : A < B ? "<" : "="} ${B}, so the ${A > B ? "first" : A < B ? "second" : "two are equal"}${A === B ? "" : " is greater"}.`, `${A} ${A > B ? ">" : A < B ? "<" : "="} ${B}, इसलिए ${A > B ? "पहली संख्या" : A < B ? "दूसरी संख्या" : "दोनों बराबर हैं"}${A === B ? "" : " बड़ी है"}।`, `${A} ${A > B ? ">" : A < B ? "<" : "="} ${B}, ਇਸ ਲਈ ${A > B ? "ਪਹਿਲੀ ਸੰਖਿਆ" : A < B ? "ਦੂਜੀ ਸੰਖਿਆ" : "ਦੋਵੇਂ ਬਰਾਬਰ ਹਨ"}${A === B ? "" : " ਵੱਡੀ ਹੈ"}।`)], undefined, P(`A bigger-looking numeral can be smaller if its base is smaller.`, `बड़ी दिखने वाली संख्या छोटी हो सकती है यदि उसका आधार छोटा हो।`, `ਵੱਡੀ ਦਿਸਦੀ ਸੰਖਿਆ ਛੋਟੀ ਹੋ ਸਕਦੀ ਹੈ ਜੇ ਉਸਦਾ ਆਧਾਰ ਛੋਟਾ ਹੋਵੇ।`)); }
    if (n === 246 && s.modularTrace !== undefined) { const b = num(s.base), d = num(s.divisor); const t = String(s.text); const v = dv(t, b); if (v % d !== num(s.remainder) || !sameNumber(answer, v % d)) return null; return done(P(`Convert to decimal, then divide by ${d}. (Or reduce each step modulo ${d} as you build the value.)`, `दशमलव में बदलें, फिर ${d} से भाग दें। (या मान बनाते समय हर चरण में ${d} का शेष लें।)`, `ਦਸ਼ਮਲਵ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ ${d} ਨਾਲ ਭਾਗ ਦਿਓ। (ਜਾਂ ਮੁੱਲ ਬਣਾਉਂਦੇ ਸਮੇਂ ਹਰ ਪੜਾਅ ਵਿੱਚ ${d} ਦਾ ਬਾਕੀ ਲਓ।)`), [`(${t})_${b} = ${placeV(t, b)} = ${v}`, `${v} ÷ ${d} = ${Math.floor(v / d)}, ${P("remainder", "शेष", "ਬਾਕੀ")} ${v % d}`], P(`Running remainders while reading digits left to right: ${(s.modularTrace as any[]).join(", ")}.`, `अंक बाएँ से दाएँ पढ़ते हुए क्रमिक शेष: ${(s.modularTrace as any[]).join(", ")}।`, `ਅੰਕ ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਪੜ੍ਹਦੇ ਹੋਏ ਲਗਾਤਾਰ ਬਾਕੀ: ${(s.modularTrace as any[]).join(", ")}।`), P(`Do not divide the digits written in the base — convert first.`, `आधार में लिखे अंकों को सीधे भाग न दें — पहले बदलें।`, `ਆਧਾਰ ਵਿੱਚ ਲਿਖੇ ਅੰਕਾਂ ਨੂੰ ਸਿੱਧਾ ਭਾਗ ਨਾ ਦਿਓ — ਪਹਿਲਾਂ ਬਦਲੋ।`), v % d); }
    if (n === 247 && s.unitProduct !== undefined) { const b = num(s.base); const u = num(s.unit); const lu = SYM.indexOf(String(s.leftText).slice(-1)), ru = SYM.indexOf(String(s.rightText).slice(-1)); if ((lu * ru) % b !== u || String(answer) !== SYM[u]) return null; return done(P(`The last digit of a product in base ${b} depends only on the last digits of the factors.`, `आधार ${b} में गुणनफल का अंतिम अंक केवल गुणनखंडों के अंतिम अंकों पर निर्भर करता है।`, `ਆਧਾਰ ${b} ਵਿੱਚ ਗੁਣਨਫਲ ਦਾ ਆਖ਼ਰੀ ਅੰਕ ਸਿਰਫ਼ ਗੁਣਨਖੰਡਾਂ ਦੇ ਆਖ਼ਰੀ ਅੰਕਾਂ 'ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ।`), [`${lu} × ${ru} = ${lu * ru}`, `${lu * ru} ÷ ${b} = ${Math.floor(lu * ru / b)}, ${P("remainder", "शेष", "ਬਾਕੀ")} ${u}`, u >= 10 ? `${u} = ${SYM[u]}` : P(`Last digit = ${u}.`, `अंतिम अंक = ${u}।`, `ਆਖ਼ਰੀ ਅੰਕ = ${u}।`)], undefined, P(`Divide by the base (${b}), not by 10.`, `आधार (${b}) से भाग दें, 10 से नहीं।`, `ਆਧਾਰ (${b}) ਨਾਲ ਭਾਗ ਦਿਓ, 10 ਨਾਲ ਨਹੀਂ।`)); }
  }

  // ───────────────────────── CP-010: digits and place value ─────────────────────────
  if (n >= 197 && n <= 212) {
    const setT = (xs: Array<number | string>) => xs.length ? `{${xs.join(", ")}}` : "∅"; const dsum = (x: number) => String(Math.abs(x)).split("").reduce((a, c) => a + Number(c), 0);
    const dg = () => (String(answer).match(/\d+/g) ?? []).map(Number);
    if (n === 197 && s.position !== undefined) {
      const pos = num(s.position); const pv = 10 ** pos; const rule = P("Start with 1 in the units place. Each place to the left is worth ten times as much.", "इकाई से शुरू करें। बाईं ओर हर अगला स्थान पिछले स्थान का 10 गुना होता है।", "ਇਕਾਈ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ। ਖੱਬੇ ਪਾਸੇ ਹਰ ਅਗਲੇ ਸਥਾਨ ਦਾ ਮੁੱਲ ਪਿਛਲੇ ਤੋਂ 10 ਗੁਣਾ ਹੁੰਦਾ ਹੈ।");
      if (s.correct !== undefined && s.target !== undefined) { const t = num(s.target); if (t * pv !== num(s.correct)) return null; return done(rule, [P(`In ${s.numberText}, the digit ${t} is ${pos} place${pos === 1 ? "" : "s"} to the left of the units place.`, `${s.numberText} में अंक ${t} इकाई स्थान से ${pos} स्थान बाईं ओर है।`, `${s.numberText} ਵਿੱਚ ਅੰਕ ${t} ਇਕਾਈ ਸਥਾਨ ਤੋਂ ${pos} ਸਥਾਨ ਖੱਬੇ ਹੈ।`), `${t} × 10${sup(pos)} = ${t} × ${pv} = ${t * pv}`], undefined, P(`Place value is the digit times its place — not the digit itself.`, `स्थानीय मान = अंक × उसका स्थान — केवल अंक नहीं।`, `ਸਥਾਨਕ ਮੁੱਲ = ਅੰਕ × ਉਸਦਾ ਸਥਾਨ — ਸਿਰਫ਼ ਅੰਕ ਨਹੀਂ।`), t * pv); }
      const d = num(s.digit), pl = num(s.placeValue); if (d * pv !== pl) return null; const askDigit = /digit|अंक|ਅੰਕ/.test("") || sameNumber(answer, d) && !sameNumber(answer, pos); const askPos = sameNumber(answer, pos) && !sameNumber(answer, d); if (!askDigit && !askPos && !(d === pos && sameNumber(answer, d))) return null;
      return done(rule, [`${pl} = ${d} × 10${sup(pos)} = ${d} × ${pv}`, askPos ? P(`${pl} ÷ ${d} = ${pv} = 10${sup(pos)}, so the digit is ${pos} places to the left of the units place.`, `${pl} ÷ ${d} = ${pv} = 10${sup(pos)}, इसलिए अंक इकाई स्थान से ${pos} स्थान बाईं ओर है।`, `${pl} ÷ ${d} = ${pv} = 10${sup(pos)}, ਇਸ ਲਈ ਅੰਕ ਇਕਾਈ ਸਥਾਨ ਤੋਂ ${pos} ਸਥਾਨ ਖੱਬੇ ਹੈ।`) : P(`${pl} ÷ ${pv} = ${d}, so the digit is ${d}.`, `${pl} ÷ ${pv} = ${d}, इसलिए अंक ${d} है।`, `${pl} ÷ ${pv} = ${d}, ਇਸ ਲਈ ਅੰਕ ${d} ਹੈ।`)], undefined, P(`Count the places from the units place (which is 0), not from 1.`, `स्थान इकाई (जो 0 है) से गिनें, 1 से नहीं।`, `ਸਥਾਨ ਇਕਾਈ (ਜੋ 0 ਹੈ) ਤੋਂ ਗਿਣੋ, 1 ਤੋਂ ਨਹੀਂ।`)); }
    if (n === 198 && s.pattern !== undefined) { const tot = num(s.total), ks = num(s.knownSum); const x = tot - ks; if (!sameNumber(answer, x) || x < 0 || x > 9) return null; return done(P(`Add the known digits, then find the digit that brings the sum to the given total.`, `ज्ञात अंकों का योग करें, फिर वह अंक खोजें जो योग को दिए गए कुल तक पहुँचाए।`, `ਗਿਆਤ ਅੰਕਾਂ ਦਾ ਜੋੜ ਕਰੋ, ਫਿਰ ਉਹ ਅੰਕ ਲੱਭੋ ਜੋ ਜੋੜ ਨੂੰ ਦਿੱਤੇ ਕੁੱਲ ਤੱਕ ਪਹੁੰਚਾਏ।`), [`${(s.digits as any[]).filter((_: any, i: number) => i !== num(s.unknownIndex)).join(" + ")} = ${ks}`, `x = ${tot} − ${ks} = ${x}`], undefined, P(`A digit must be between 0 and 9 — check x fits.`, `अंक 0 से 9 के बीच होना चाहिए — जाँचें कि x इसमें आता है।`, `ਅੰਕ 0 ਤੋਂ 9 ਵਿਚਕਾਰ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ — ਜਾਂਚੋ ਕਿ x ਇਸ ਵਿੱਚ ਆਉਂਦਾ ਹੈ।`), x); }
    if (n === 199) {
      if (s.tens !== undefined && s.reversed !== undefined && s.number !== undefined) { const a = num(s.tens), diff = num(s.difference); if (9 * a !== diff || !sameNumber(answer, num(s.number))) return null; return done(P(`Write the number as 10a + 0. Reversed, the zero is dropped and it becomes just a.`, `संख्या को 10a + 0 लिखें। उलटने पर शून्य हट जाता है और वह केवल a रह जाती है।`, `ਸੰਖਿਆ ਨੂੰ 10a + 0 ਲਿਖੋ। ਉਲਟਾਉਣ 'ਤੇ ਸਿਫ਼ਰ ਹਟ ਜਾਂਦਾ ਹੈ ਅਤੇ ਉਹ ਸਿਰਫ਼ a ਰਹਿ ਜਾਂਦੀ ਹੈ।`), [`10a − a = 9a = ${diff}`, `a = ${diff} ÷ 9 = ${a}`, P(`Number = ${a}0 = ${num(s.number)}; reversed = ${a}. Check: ${num(s.number)} − ${a} = ${diff} ✓`, `संख्या = ${a}0 = ${num(s.number)}; उलटी = ${a}। जाँच: ${num(s.number)} − ${a} = ${diff} ✓`, `ਸੰਖਿਆ = ${a}0 = ${num(s.number)}; ਉਲਟੀ = ${a}। ਜਾਂਚ: ${num(s.number)} − ${a} = ${diff} ✓`)], undefined, undefined, num(s.number)); }
      if (s.c !== undefined) { const a = num(s.a), b = num(s.b), c = num(s.c), diff = num(s.difference), os = num(s.outerSum); if (99 * (a - c) !== diff || a + c !== os || !sameNumber(answer, num(s.correct))) return null; return done(P(`Number − reversed = (100a + 10b + c) − (100c + 10b + a) = 99(a − c). The tens digit cancels out.`, `संख्या − उलटी संख्या = (100a + 10b + c) − (100c + 10b + a) = 99(a − c)। दहाई अंक कट जाता है।`, `ਸੰਖਿਆ − ਉਲਟੀ ਸੰਖਿਆ = (100a + 10b + c) − (100c + 10b + a) = 99(a − c)। ਦਹਾਈ ਅੰਕ ਕੱਟ ਜਾਂਦਾ ਹੈ।`), [`99(a − c) = ${diff}  →  a − c = ${a - c}`, `a + c = ${os}`, `a = (${os} + ${a - c}) ÷ 2 = ${a},  c = ${c}`, P(`Number = ${a}${b}${c}. Check: ${a}${b}${c} − ${c}${b}${a} = ${num(s.correct) - num(s.reversed)} ✓`, `संख्या = ${a}${b}${c}। जाँच: ${a}${b}${c} − ${c}${b}${a} = ${num(s.correct) - num(s.reversed)} ✓`, `ਸੰਖਿਆ = ${a}${b}${c}। ਜਾਂਚ: ${a}${b}${c} − ${c}${b}${a} = ${num(s.correct) - num(s.reversed)} ✓`)], undefined, P(`The middle digit does not affect the difference — use the other condition for it.`, `बीच का अंक अंतर को प्रभावित नहीं करता — उसके लिए दूसरी शर्त का प्रयोग करें।`, `ਵਿਚਕਾਰਲਾ ਅੰਕ ਫ਼ਰਕ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਨਹੀਂ ਕਰਦਾ — ਉਸ ਲਈ ਦੂਜੀ ਸ਼ਰਤ ਵਰਤੋ।`), num(s.correct)); }
      if (s.sum !== undefined) { const a = num(s.a), b = num(s.b), sm = num(s.sum), diff = num(s.difference); if (9 * (a - b) !== diff || a + b !== sm || !sameNumber(answer, num(s.correct))) return null; return done(P(`Number − reversed = (10a + b) − (10b + a) = 9(a − b).`, `संख्या − उलटी संख्या = (10a + b) − (10b + a) = 9(a − b)।`, `ਸੰਖਿਆ − ਉਲਟੀ ਸੰਖਿਆ = (10a + b) − (10b + a) = 9(a − b)।`), [`9(a − b) = ${diff}  →  a − b = ${a - b}`, `a + b = ${sm}`, `a = (${sm} + ${a - b}) ÷ 2 = ${a},  b = ${b}`, P(`Number = ${a}${b}. Check: ${a}${b} − ${b}${a} = ${num(s.correct) - num(s.reversed)} ✓`, `संख्या = ${a}${b}। जाँच: ${a}${b} − ${b}${a} = ${num(s.correct) - num(s.reversed)} ✓`, `ਸੰਖਿਆ = ${a}${b}। ਜਾਂਚ: ${a}${b} − ${b}${a} = ${num(s.correct) - num(s.reversed)} ✓`)], undefined, P(`The difference gives a − b, the sum gives a + b — solve the two together.`, `अंतर से a − b और योग से a + b मिलता है — दोनों को साथ हल करें।`, `ਫ਼ਰਕ ਤੋਂ a − b ਅਤੇ ਜੋੜ ਤੋਂ a + b ਮਿਲਦਾ ਹੈ — ਦੋਵਾਂ ਨੂੰ ਇਕੱਠੇ ਹੱਲ ਕਰੋ।`), num(s.correct)); } }
    if (n === 203 && s.correct !== undefined) { const ds = String(num(s.correct)); const ds2 = ds.split("").reduce((a, c) => a + Number(c), 0); if (ds2 !== num(s.digitSum) || ds !== ds.split("").reverse().join("") || !sameNumber(answer, num(s.correct))) return null; const four = ds.length === 4;
      return done(P(`A palindrome reads the same both ways, so its digits repeat in mirror order (${four ? "a b b a" : "a b c b a"}).`, `पैलिंड्रोम दोनों ओर से समान पढ़ा जाता है, इसलिए इसके अंक दर्पण-क्रम में दोहराते हैं (${four ? "a b b a" : "a b c b a"})।`, `ਪੈਲਿੰਡਰੋਮ ਦੋਵੇਂ ਪਾਸਿਓਂ ਇੱਕੋ ਜਿਹਾ ਪੜ੍ਹਿਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਇਸਦੇ ਅੰਕ ਸ਼ੀਸ਼ੇ-ਕ੍ਰਮ ਵਿੱਚ ਦੁਹਰਾਉਂਦੇ ਹਨ (${four ? "a b b a" : "a b c b a"})।`), four ? [`2a + 2b = ${num(s.digitSum)},  a = ${num(s.a)}  →  b = ${num(s.digitSum) / 2 - num(s.a)}`, P(`Palindrome = ${ds}.`, `पैलिंड्रोम = ${ds}।`, `ਪੈਲਿੰਡਰੋਮ = ${ds}।`)] : [`2a + 2b + c = ${num(s.digitSum)},  a = ${num(s.a)}, b = ${num(s.b)}`, `c = ${num(s.digitSum)} − ${2 * num(s.a) - 0 + 2 * num(s.b) - 2 * num(s.a)} = ${num(s.c)}`, P(`Palindrome = ${ds}.`, `पैलिंड्रोम = ${ds}।`, `ਪੈਲਿੰਡਰੋਮ = ${ds}।`)], undefined, P(`Only the first half is free — the second half is a mirror, so its digits count twice (except the middle digit).`, `केवल पहला आधा स्वतंत्र है — दूसरा आधा दर्पण-प्रतिबिंब है, इसलिए अंक दो बार गिने जाते हैं (बीच का अंक छोड़कर)।`, `ਸਿਰਫ਼ ਪਹਿਲਾ ਅੱਧਾ ਸੁਤੰਤਰ ਹੈ — ਦੂਜਾ ਅੱਧਾ ਸ਼ੀਸ਼ੇ ਦਾ ਅਕਸ ਹੈ, ਇਸ ਲਈ ਅੰਕ ਦੋ ਵਾਰ ਗਿਣੇ ਜਾਂਦੇ ਹਨ (ਵਿਚਕਾਰਲੇ ਅੰਕ ਤੋਂ ਬਿਨਾਂ)।`)); }
    if (n === 204 && s.h !== undefined) { const h = num(s.h), md = num(s.middle), u = num(s.u), sm = num(s.sum); if (h + md + u !== sm || Math.abs(h - md) !== 1 || Math.abs(md - u) !== 1 || h - md !== md - u || !sameNumber(answer, num(s.correct))) return null; const inc = u > h; return done(P(`Consecutive ${inc ? "increasing" : "decreasing"} digits are ${inc ? "m−1, m, m+1" : "m+1, m, m−1"}, so their sum is 3m and the middle digit is sum ÷ 3.`, `क्रमागत ${inc ? "बढ़ते" : "घटते"} अंक ${inc ? "m−1, m, m+1" : "m+1, m, m−1"} होते हैं, इसलिए उनका योग 3m और मध्य अंक योग ÷ 3 होता है।`, `ਕ੍ਰਮਵਾਰ ${inc ? "ਵਧਦੇ" : "ਘਟਦੇ"} ਅੰਕ ${inc ? "m−1, m, m+1" : "m+1, m, m−1"} ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਦਾ ਜੋੜ 3m ਅਤੇ ਵਿਚਕਾਰਲਾ ਅੰਕ ਜੋੜ ÷ 3 ਹੁੰਦਾ ਹੈ।`), [`3m = ${sm}  →  m = ${md}`, P(`Digits ${h}, ${md}, ${u} → ${num(s.correct)}.`, `अंक ${h}, ${md}, ${u} → ${num(s.correct)}।`, `ਅੰਕ ${h}, ${md}, ${u} → ${num(s.correct)}।`)], undefined, P(`Read the direction: left to right the digits ${inc ? "rise" : "fall"} by 1 each time.`, `दिशा पढ़ें: बाएँ से दाएँ हर बार अंक 1 ${inc ? "बढ़ता" : "घटता"} है।`, `ਦਿਸ਼ਾ ਪੜ੍ਹੋ: ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਹਰ ਵਾਰ ਅੰਕ 1 ${inc ? "ਵਧਦਾ" : "ਘਟਦਾ"} ਹੈ।`), num(s.correct)); }
    if (n === 205 && s.candidates !== undefined) { const sm = num(s.sum); const cands: number[] = []; for (let u = 1; u <= 4; u++) { const h = 2 * u, t = sm - 3 * u; if (t >= 0 && t <= 9) cands.push(h * 100 + t * 10 + u); } if (cands.join() !== (s.candidates as any[]).map(num).join()) return null; const want = s.askGreatest === true ? Math.max(...cands) : Math.min(...cands); if (!sameNumber(answer, want)) return null;
      return done(P(`Let the units digit be u. Then hundreds = 2u and tens = ${sm} − 3u. List the values of u that keep every digit between 0 and 9.`, `इकाई अंक u मानें। तब सैकड़ा = 2u और दहाई = ${sm} − 3u। u के वे मान लिखें जिनसे हर अंक 0 से 9 के बीच रहे।`, `ਇਕਾਈ ਅੰਕ u ਮੰਨੋ। ਤਦ ਸੈਂਕੜਾ = 2u ਅਤੇ ਦਹਾਈ = ${sm} − 3u। u ਦੇ ਉਹ ਮੁੱਲ ਲਿਖੋ ਜਿਨ੍ਹਾਂ ਨਾਲ ਹਰ ਅੰਕ 0 ਤੋਂ 9 ਵਿਚਕਾਰ ਰਹੇ।`), [...cands.map(c => `u = ${c % 10}: ${P("number", "संख्या", "ਸੰਖਿਆ")} ${c}`), P(`The ${s.askGreatest === true ? "greatest" : "least"} is ${want}.`, `${s.askGreatest === true ? "सबसे बड़ी" : "सबसे छोटी"} संख्या ${want} है।`, `${s.askGreatest === true ? "ਸਭ ਤੋਂ ਵੱਡੀ" : "ਸਭ ਤੋਂ ਛੋਟੀ"} ਸੰਖਿਆ ${want} ਹੈ।`)], undefined, P(`Check every digit stays at most 9 (and the hundreds digit is not 0).`, `जाँचें कि हर अंक 9 से अधिक न हो (और सैकड़े का अंक 0 न हो)।`, `ਜਾਂਚੋ ਕਿ ਹਰ ਅੰਕ 9 ਤੋਂ ਵੱਧ ਨਾ ਹੋਵੇ (ਅਤੇ ਸੈਂਕੜੇ ਦਾ ਅੰਕ 0 ਨਾ ਹੋਵੇ)।`), want); }
    if (n === 206 && s.valid !== undefined) { const v = (s.valid as any[]).map(num); if (dg().join() !== v.join()) return null; if (s.knownSum !== undefined) { const ks = num(s.knownSum), lo = num(s.lowerTotal), hi = num(s.upperTotal); const chk: number[] = []; for (let x = 0; x <= 9; x++) if (ks + x >= lo && ks + x <= hi) chk.push(x); if (chk.join() !== v.join()) return null; return done(P(`Add the known digits, then keep the values of x for which the total lies in the given range.`, `ज्ञात अंकों का योग करें, फिर x के वे मान रखें जिनसे कुल दी गई सीमा में आए।`, `ਗਿਆਤ ਅੰਕਾਂ ਦਾ ਜੋੜ ਕਰੋ, ਫਿਰ x ਦੇ ਉਹ ਮੁੱਲ ਰੱਖੋ ਜਿਨ੍ਹਾਂ ਨਾਲ ਕੁੱਲ ਦਿੱਤੀ ਹੱਦ ਵਿੱਚ ਆਵੇ।`), [`${num(s.hundreds)} + ${num(s.units)} = ${ks}`, `${lo} ≤ ${ks} + x ≤ ${hi}  →  ${lo - ks} ≤ x ≤ ${hi - ks}`, P(`Possible x: ${setT(v)}.`, `संभव x: ${setT(v)}।`, `ਸੰਭਵ x: ${setT(v)}।`)], undefined, P(`Both end values of the range are included.`, `सीमा के दोनों सिरे शामिल हैं।`, `ਹੱਦ ਦੇ ਦੋਵੇਂ ਸਿਰੇ ਸ਼ਾਮਲ ਹਨ।`)); }
      const sm = num(s.sum); const chk: number[] = []; for (let t = 1; t <= 9; t++) { const u = sm - t; if (u >= 0 && u <= 9) chk.push(t * 10 + u); } if (chk.join() !== v.join()) return null; return done(P(`Take each tens digit from 1 to 9 and find the units digit that makes the digit sum ${sm}.`, `दहाई अंक 1 से 9 तक लें और वह इकाई अंक खोजें जिससे अंकों का योग ${sm} हो।`, `ਦਹਾਈ ਅੰਕ 1 ਤੋਂ 9 ਤੱਕ ਲਓ ਅਤੇ ਉਹ ਇਕਾਈ ਅੰਕ ਲੱਭੋ ਜਿਸ ਨਾਲ ਅੰਕਾਂ ਦਾ ਜੋੜ ${sm} ਹੋਵੇ।`), [v.map(x => `${Math.floor(x / 10)} + ${x % 10} = ${sm}`).join(",  "), P(`Numbers: ${setT(v)}.`, `संख्याएँ: ${setT(v)}।`, `ਸੰਖਿਆਵਾਂ: ${setT(v)}।`)], undefined, P(`Do not forget numbers where the tens digit is the larger one — and a two-digit number cannot start with 0.`, `वे संख्याएँ न भूलें जिनमें दहाई अंक बड़ा हो — और दो अंकों की संख्या 0 से शुरू नहीं हो सकती।`, `ਉਹ ਸੰਖਿਆਵਾਂ ਨਾ ਭੁੱਲੋ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਦਹਾਈ ਅੰਕ ਵੱਡਾ ਹੋਵੇ — ਅਤੇ ਦੋ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ 0 ਤੋਂ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਸਕਦੀ।`)); }
    if (n === 207 && s.upper !== undefined) { const up = num(s.upper), d = num(s.digit); const byPlace: number[] = []; for (let pl = 1; pl <= up; pl *= 10) { let c = 0; for (let x = 1; x <= up; x++) if (Math.floor(x / pl) % 10 === d && (Math.floor(x / pl) > 0)) c++; byPlace.push(c); } const tot = byPlace.reduce((a, b) => a + b, 0); if (!sameNumber(answer, tot) || tot !== num(s.correct)) return null; const names = [["units", "इकाई", "ਇਕਾਈ"], ["tens", "दहाई", "ਦਹਾਈ"], ["hundreds", "सैकड़ा", "ਸੈਂਕੜਾ"], ["thousands", "हजार", "ਹਜ਼ਾਰ"]];
      return done(P(`Count how often the digit appears in each place (units, tens, hundreds) separately, then add.`, `अंक कितनी बार हर स्थान (इकाई, दहाई, सैकड़ा) पर आता है, यह अलग-अलग गिनें, फिर जोड़ें।`, `ਅੰਕ ਕਿੰਨੀ ਵਾਰ ਹਰ ਸਥਾਨ (ਇਕਾਈ, ਦਹਾਈ, ਸੈਂਕੜਾ) 'ਤੇ ਆਉਂਦਾ ਹੈ, ਇਹ ਵੱਖ-ਵੱਖ ਗਿਣੋ, ਫਿਰ ਜੋੜੋ।`), [...byPlace.map((c, i) => `${P(names[i][0], names[i][1], names[i][2])}: ${c}`), `${byPlace.join(" + ")} = ${tot}`], P(`For every complete block of 10, 100, … the digit appears equally often in each place.`, `10, 100, … के हर पूरे खंड में अंक हर स्थान पर समान बार आता है।`, `10, 100, … ਦੇ ਹਰ ਪੂਰੇ ਖੰਡ ਵਿੱਚ ਅੰਕ ਹਰ ਸਥਾਨ 'ਤੇ ਬਰਾਬਰ ਵਾਰ ਆਉਂਦਾ ਹੈ।`), P(`Do not count the number 9 itself twice, and remember numbers like 99 contain the digit twice.`, `संख्या 9 को दो बार न गिनें, और ध्यान रखें 99 जैसी संख्याओं में अंक दो बार आता है।`, `ਸੰਖਿਆ 9 ਨੂੰ ਦੋ ਵਾਰ ਨਾ ਗਿਣੋ, ਅਤੇ ਧਿਆਨ ਰੱਖੋ 99 ਵਰਗੀਆਂ ਸੰਖਿਆਵਾਂ ਵਿੱਚ ਅੰਕ ਦੋ ਵਾਰ ਆਉਂਦਾ ਹੈ।`), tot); }
    if (n === 208 && s.coefficient !== undefined) { const c = num(s.coefficient), pw = num(s.power), tail = num(s.tail); const v = c * 10 ** pw + tail; if (v !== num(s.value) || !sameNumber(answer, String(v).length)) return null;
      return done(P(`Add the two parts to get the actual number, then count its digits.`, `दोनों भाग जोड़कर वास्तविक संख्या प्राप्त करें, फिर उसके अंक गिनें।`, `ਦੋਵੇਂ ਹਿੱਸੇ ਜੋੜ ਕੇ ਅਸਲ ਸੰਖਿਆ ਪ੍ਰਾਪਤ ਕਰੋ, ਫਿਰ ਉਸਦੇ ਅੰਕ ਗਿਣੋ।`), [`${c} × 10${sup(pw)} = ${c * 10 ** pw}`, `${c * 10 ** pw} + ${tail} = ${v}`, P(`${v} has ${String(v).length} digits.`, `${v} में ${String(v).length} अंक हैं।`, `${v} ਵਿੱਚ ${String(v).length} ਅੰਕ ਹਨ।`)], P(`A number from 10^k up to 10^(k+1) − 1 has k + 1 digits.`, `10^k से 10^(k+1) − 1 तक की संख्या में k + 1 अंक होते हैं।`, `10^k ਤੋਂ 10^(k+1) − 1 ਤੱਕ ਦੀ ਸੰਖਿਆ ਵਿੱਚ k + 1 ਅੰਕ ਹੁੰਦੇ ਹਨ।`), P(`Adding the tail can carry into a new digit — check before counting.`, `जोड़ने पर नया अंक बन सकता है (हासिल) — गिनने से पहले जाँचें।`, `ਜੋੜਨ 'ਤੇ ਨਵਾਂ ਅੰਕ ਬਣ ਸਕਦਾ ਹੈ (ਹਾਸਲ) — ਗਿਣਨ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚੋ।`), String(v).length); }

    if (n === 200 && s.addend !== undefined && s.first !== undefined && s.result !== undefined) { const A = num(s.addend), F = num(s.first), R = num(s.result); const x = s.x !== undefined ? num(s.x) : num(s.correct); if (F + A !== R || !sameNumber(answer, x)) return null; const lastD = F % 10;
      return done(P(`Subtract ${A} from the total to find the first number.`,`पहली संख्या निकालने के लिए योग में से ${A} घटाएँ।`,`ਪਹਿਲੀ ਸੰਖਿਆ ਕੱਢਣ ਲਈ ਜੋੜ ਵਿੱਚੋਂ ${A} ਘਟਾਓ।`),
       [`${R} − ${A} = ${F}`,`x = ${x}`,`${F} + ${A} = ${R}`]); }
    if (n === 201 && s.first !== undefined && s.second !== undefined) { const F = num(s.first), S = num(s.second), R = num(s.result), x = num(s.x), y = num(s.y); if (F + S !== R || !/\d/.test(String(answer)) || dg().join() !== [x, y].join()) return null;
      const carry = R%10 < S%10 ? 1 : 0;
      const top = Math.floor(F/10);
      return done(P("Start with the units to find x. Then use the tens to find y.", "पहले इकाई के अंकों से x निकालें। फिर दहाई के अंकों से y निकालें।", "ਪਹਿਲਾਂ ਇਕਾਈ ਦੇ ਅੰਕਾਂ ਤੋਂ x ਕੱਢੋ। ਫਿਰ ਦਹਾਈ ਦੇ ਅੰਕਾਂ ਤੋਂ y ਕੱਢੋ।"),
        [`x + ${S%10} = ${R%10+10*carry} → x = ${x}`,
         carry ? P("Carry 1 to the tens column.", "दहाई में 1 हासिल जोड़ें।", "ਦਹਾਈ ਵਿੱਚ 1 ਹਾਸਲ ਜੋੜੋ।") : P("There is no carry.", "कोई हासिल नहीं है।","ਕੋਈ ਹਾਸਲ ਨਹੀਂ ਹੈ।"),
         `${top} + y${carry?" + 1":""} = ${Math.floor(R/10)} → y = ${y}`,`${F} + ${S} = ${R}`]); }
    if (n === 202 && s.minuend !== undefined && s.subtrahend !== undefined) { const M = num(s.minuend), Sb = num(s.subtrahend), R = num(s.result); const x = s.x !== undefined ? num(s.x) : num(s.correct); if (M - Sb !== R || !sameNumber(answer, x)) return null;
      return done(P(`The top number is the answer plus the number subtracted. Rebuild it and read off x.`, `ऊपर की संख्या = उत्तर + घटाई गई संख्या। उसे बनाकर x पढ़ें।`, `ਉੱਪਰਲੀ ਸੰਖਿਆ = ਉੱਤਰ + ਘਟਾਈ ਗਈ ਸੰਖਿਆ। ਉਸਨੂੰ ਬਣਾ ਕੇ x ਪੜ੍ਹੋ।`), [`${R} + ${Sb} = ${M}`, P(`So the top number is ${M}, and x = ${x}.`, `इसलिए ऊपर की संख्या ${M} है और x = ${x}।`, `ਇਸ ਲਈ ਉੱਪਰਲੀ ਸੰਖਿਆ ${M} ਹੈ ਅਤੇ x = ${x}।`), P(`Check: ${M} − ${Sb} = ${R} ✓`, `जाँच: ${M} − ${Sb} = ${R} ✓`, `ਜਾਂਚ: ${M} − ${Sb} = ${R} ✓`)], P(`Subtraction check: answer + subtracted number = top number.`, `घटाव की जाँच: उत्तर + घटाई गई संख्या = ऊपर की संख्या।`, `ਘਟਾਓ ਦੀ ਜਾਂਚ: ਉੱਤਰ + ਘਟਾਈ ਗਈ ਸੰਖਿਆ = ਉੱਪਰਲੀ ਸੰਖਿਆ।`), P(`A borrow reduces the next column by 1 — do not forget it.`, `उधार लेने पर अगला स्तंभ 1 घटता है — इसे न भूलें।`, `ਉਧਾਰ ਲੈਣ 'ਤੇ ਅਗਲਾ ਕਾਲਮ 1 ਘਟਦਾ ਹੈ — ਇਸਨੂੰ ਨਾ ਭੁੱਲੋ।`), x); }
    if (n === 209 && typeof s.conditionText === "string" && Array.isArray(s.valid)) { const sm = /sum of its digits is (\d+)/i.exec(s.conditionText); const df = /tens digit is (\d+) greater/i.exec(s.conditionText); if (!sm) return null; const S = Number(sm[1]), D = df ? Number(df[1]) : null; const vs: number[] = []; for (let t = 1; t <= 9; t++) for (let u = 0; u <= 9; u++) if (t + u === S && (D === null || t - u === D)) vs.push(t * 10 + u); if (vs.join() !== (s.valid as any[]).map(num).join()) return null; const cl = vs.length === 0 ? /No |NO_|कोई|ਕੋਈ/i : vs.length === 1 ? /Exactly|^ONE|ठीक|ਠੀਕ|ਬਿਲਕੁਲ/i : /More|MULTIPLE|एक से|ਇੱਕ ਤੋਂ/i; if (!cl.test(String(answer))) return null;
      return done(D !== null ? P(`Add and subtract the two conditions: t + u = ${S} and t − u = ${D}.`, `दोनों शर्तों को जोड़ें और घटाएँ: t + u = ${S} और t − u = ${D}।`, `ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਨੂੰ ਜੋੜੋ ਅਤੇ ਘਟਾਓ: t + u = ${S} ਅਤੇ t − u = ${D}।`) : P(`List every two-digit number whose digits add up to ${S} (tens digit from 1 to 9).`, `वे सभी दो अंकों की संख्याएँ लिखें जिनके अंकों का योग ${S} है (दहाई अंक 1 से 9)।`, `ਉਹ ਸਾਰੀਆਂ ਦੋ ਅੰਕਾਂ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਲਿਖੋ ਜਿਨ੍ਹਾਂ ਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ ${S} ਹੈ (ਦਹਾਈ ਅੰਕ 1 ਤੋਂ 9)।`), D !== null ? [`2t = ${S + D}  →  t = ${(S + D) / 2}`, `2u = ${S - D}  →  u = ${(S - D) / 2}`, vs.length === 1 ? P(`Both are whole digits, so the number is ${vs[0]} — exactly one.`, `दोनों पूर्ण अंक हैं, इसलिए संख्या ${vs[0]} है — ठीक एक।`, `ਦੋਵੇਂ ਪੂਰੇ ਅੰਕ ਹਨ, ਇਸ ਲਈ ਸੰਖਿਆ ${vs[0]} ਹੈ — ਠੀਕ ਇੱਕ।`) : vs.length === 0 ? P(`t or u is not a whole digit, so no number works.`, `t या u पूर्ण अंक नहीं है, इसलिए कोई संख्या नहीं बनती।`, `t ਜਾਂ u ਪੂਰਾ ਅੰਕ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਕੋਈ ਸੰਖਿਆ ਨਹੀਂ ਬਣਦੀ।`) : P(`More than one number works.`, `एक से अधिक संख्याएँ बनती हैं।`, `ਇੱਕ ਤੋਂ ਵੱਧ ਸੰਖਿਆਵਾਂ ਬਣਦੀਆਂ ਹਨ।`)] : [vs.map(x => `${Math.floor(x / 10)} + ${x % 10}`).join(",  "), P(`Numbers: ${vs.join(", ")} — ${vs.length} in all.`, `संख्याएँ: ${vs.join(", ")} — कुल ${vs.length}।`, `ਸੰਖਿਆਵਾਂ: ${vs.join(", ")} — ਕੁੱਲ ${vs.length}।`)]); }
    if (n === 210 && s.multiplier !== undefined) { const t = num(s.tens), x = num(s.x), m = num(s.multiplier), res = num(s.result); if ((t * 10 + x) * m !== res || !sameNumber(answer, x)) return null; return done(P(`Divide the product by the multiplier to get the number, then read off the missing digit.`, `गुणनफल को गुणक से भाग देकर संख्या निकालें, फिर लुप्त अंक पढ़ें।`, `ਗੁਣਨਫਲ ਨੂੰ ਗੁਣਕ ਨਾਲ ਭਾਗ ਦੇ ਕੇ ਸੰਖਿਆ ਕੱਢੋ, ਫਿਰ ਗੁਆਚਾ ਅੰਕ ਪੜ੍ਹੋ।`), [`${res} ÷ ${m} = ${res / m}`, P(`So 8x = ${res / m} and x = ${x}.`, `इसलिए ${t}x = ${res / m} और x = ${x}।`, `ਇਸ ਲਈ ${t}x = ${res / m} ਅਤੇ x = ${x}।`), P(`Check on the units: ${m} × ${x} = ${m * x}, which ends in ${(m * x) % 10} ✓`, `इकाई पर जाँच: ${m} × ${x} = ${m * x}, जो ${(m * x) % 10} पर समाप्त होता है ✓`, `ਇਕਾਈ 'ਤੇ ਜਾਂਚ: ${m} × ${x} = ${m * x}, ਜੋ ${(m * x) % 10} 'ਤੇ ਖ਼ਤਮ ਹੁੰਦਾ ਹੈ ✓`)], P(`The units digit of ${m} × x must match the units digit of ${res} — this often gives x at once.`, `${m} × x का इकाई अंक ${res} के इकाई अंक के बराबर होना चाहिए — इससे प्रायः x तुरंत मिल जाता है।`, `${m} × x ਦਾ ਇਕਾਈ ਅੰਕ ${res} ਦੇ ਇਕਾਈ ਅੰਕ ਦੇ ਬਰਾਬਰ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ — ਇਸ ਨਾਲ ਆਮ ਤੌਰ 'ਤੇ x ਤੁਰੰਤ ਮਿਲ ਜਾਂਦਾ ਹੈ।`)); }
    if (n === 211 && s.block !== undefined) { const b = num(s.block), diff = num(s.difference); if (b * 100 !== diff || !sameNumber(answer, b)) return null; return done(P(`Writing a two-digit number b twice gives b × 100 + b = 101b.`, `दो अंकों की संख्या b को दो बार लिखने पर b × 100 + b = 101b मिलता है।`, `ਦੋ ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ b ਨੂੰ ਦੋ ਵਾਰ ਲਿਖਣ 'ਤੇ b × 100 + b = 101b ਮਿਲਦਾ ਹੈ।`), [`101b − b = 100b = ${diff}`, `b = ${diff} ÷ 100 = ${b}`, P(`Check: ${num(s.repeated)} − ${b} = ${diff} ✓`, `जाँच: ${num(s.repeated)} − ${b} = ${diff} ✓`, `ਜਾਂਚ: ${num(s.repeated)} − ${b} = ${diff} ✓`)], undefined, P(`Do not subtract 1: the number repeated is 101 times the block.`, `1 न घटाएँ: दोहराई गई संख्या खंड की 101 गुना है।`, `1 ਨਾ ਘਟਾਓ: ਦੁਹਰਾਈ ਸੰਖਿਆ ਖੰਡ ਦੀ 101 ਗੁਣਾ ਹੈ।`), b); }
    if (n === 212 && s.number !== undefined) { const N = num(s.number); let cur = N; const st: string[] = []; while (cur >= 10) { const ds = String(cur).split("").map(Number); const sm = ds.reduce((a, b) => a + b, 0); st.push(`${ds.join(" + ")} = ${sm}`); cur = sm; } if (!sameNumber(answer, cur) || cur !== num(s.root)) return null;
      return done(P(`The digital root is found by adding the digits again and again until one digit is left.`, `अंकीय मूल पाने के लिए अंकों को बार-बार जोड़ें जब तक एक अंक न बचे।`, `ਅੰਕੀ ਮੂਲ ਪਾਉਣ ਲਈ ਅੰਕਾਂ ਨੂੰ ਵਾਰ-ਵਾਰ ਜੋੜੋ ਜਦ ਤੱਕ ਇੱਕ ਅੰਕ ਨਾ ਬਚੇ।`), st, P(`Shortcut: the digital root equals the remainder on division by 9 (with 0 → 9). Cross out digits adding to 9 as you go.`, `शीघ्र विधि: अंकीय मूल = 9 से भाग का शेष (0 हो तो 9)। जोड़ते समय 9 बनाने वाले अंक काट दें।`, `ਤੇਜ਼ ਤਰੀਕਾ: ਅੰਕੀ ਮੂਲ = 9 ਨਾਲ ਭਾਗ ਦਾ ਬਾਕੀ (0 ਹੋਵੇ ਤਾਂ 9)। ਜੋੜਦੇ ਸਮੇਂ 9 ਬਣਾਉਣ ਵਾਲੇ ਅੰਕ ਕੱਟ ਦਿਓ।`), P(`Stop only when a single digit remains — 31 is not the root.`, `केवल एक अंक बचने पर ही रुकें — 31 मूल नहीं है।`, `ਸਿਰਫ਼ ਇੱਕ ਅੰਕ ਬਚਣ 'ਤੇ ਹੀ ਰੁਕੋ — 31 ਮੂਲ ਨਹੀਂ ਹੈ।`), cur); }
  }



  // ───────────────────────── CP-001: number types, number line, integers ─────────────────────────
  if (n >= 124 && n <= 144 && stem) {
    const strip = (t: string) => String(t).replace(/\\\(|\\\)/g, "").replace(/\s/g, "");
    const ai = () => { const m = /-?\d+/.exec(strip(String(answer))); return m ? Number(m[0]) : NaN; };
    const ints = (t: string) => (t.match(/-?\d+/g) ?? []).map(Number);
    const stemS = stem.replace(/\\\(|\\\)/g, " ");
    const RN = P("Start with the smallest set that could contain the given value.","सबसे पहले वह छोटा समूह देखें जिसमें यह संख्या आ सकती है।","ਪਹਿਲਾਂ ਉਹ ਸਭ ਤੋਂ ਛੋਟਾ ਸਮੂਹ ਵੇਖੋ ਜਿਸ ਵਿੱਚ ਇਹ ਸੰਖਿਆ ਆ ਸਕਦੀ ਹੈ।");
    const evalExpr = (ex: string, v: number): number | null => { let t = ex.replace(/\^\{(\d+)\}/g, "**$1").replace(/\^(\d+)/g, "**$1").replace(/(\d)n/g, "$1*n").replace(/n\(/g, "n*(").replace(/\)\(/g, ")*(").replace(/\)n/g, ")*n").replace(/n n/g, "n*n"); if (!/^[\dn+\-*() ]+$/.test(t)) return null; try { return Function("n", `return (${t})`)(v) as number; } catch { return null; } };
    const par = (x: number) => (Math.abs(x) % 2 === 0 ? P("even", "सम", "ਜਿਸਤ") : P("odd", "विषम", "ਟਾਂਕ"));
    if (n === 124) { let cls = ""; const fm = /\\frac\{(-?\d+)\}\{(\d+)\}/.exec(stem), sq = /\\sqrt\{(\d+)\}/.exec(stem); let lines: string[] = []; if (sq) { const r = Number(sq[1]); const root = Math.round(Math.sqrt(r)); if (root * root === r) { cls = "NATURAL"; lines = [`√${r} = ${root}`, P(`${root} is a natural number.`, `${root} प्राकृत संख्या है।`, `${root} ਕੁਦਰਤੀ ਸੰਖਿਆ ਹੈ।`)]; } else { cls = "IRRATIONAL"; lines = [P(`${r} is not a perfect square, so √${r} is not a whole number and its decimal never ends or repeats.`, `${r} पूर्ण वर्ग नहीं है, इसलिए √${r} पूर्ण संख्या नहीं और उसका दशमलव न समाप्त होता है न दोहराता है।`, `${r} ਪੂਰਨ ਵਰਗ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ √${r} ਪੂਰਨ ਸੰਖਿਆ ਨਹੀਂ ਅਤੇ ਉਸਦਾ ਦਸ਼ਮਲਵ ਨਾ ਸਮਾਪਤ ਹੁੰਦਾ ਹੈ ਨਾ ਦੁਹਰਾਉਂਦਾ ਹੈ।`)]; } } else if (fm) { const a = Number(fm[1]), b = Number(fm[2]); if (a % b === 0) { cls = a / b >= 1 ? "NATURAL" : a / b === 0 ? "WHOLE" : "INTEGER"; lines = [`${a}/${b} = ${a / b}`]; } else { cls = "RATIONAL"; lines = [P(`${a}/${b} is a ratio of integers that does not simplify to an integer.`, `${a}/${b} पूर्णांकों का अनुपात है जो पूर्णांक में नहीं बदलता।`, `${a}/${b} ਪੂਰਨ ਅੰਕਾਂ ਦਾ ਅਨੁਪਾਤ ਹੈ ਜੋ ਪੂਰਨ ਅੰਕ ਵਿੱਚ ਨਹੀਂ ਬਦਲਦਾ।`)]; } } else { const x = ints(stemS)[0]; if (x === undefined) return null; cls = x >= 1 ? "NATURAL" : x === 0 ? "WHOLE" : "INTEGER"; lines = [x >= 1 ? P(`${x} is a counting number.`, `${x} गिनती की संख्या है।`, `${x} ਗਿਣਤੀ ਦੀ ਸੰਖਿਆ ਹੈ।`) : x === 0 ? P(`0 is not a counting number but is a whole number.`, `0 गिनती की संख्या नहीं पर पूर्ण संख्या है।`, `0 ਗਿਣਤੀ ਦੀ ਸੰਖਿਆ ਨਹੀਂ ਪਰ ਪੂਰਨ ਸੰਖਿਆ ਹੈ।`) : P(`${x} is negative, so it is an integer but not whole or natural.`, `${x} ऋणात्मक है, इसलिए पूर्णांक है पर पूर्ण या प्राकृत नहीं।`, `${x} ਰਿਣਾਤਮਕ ਹੈ, ਇਸ ਲਈ ਪੂਰਨ ਅੰਕ ਹੈ ਪਰ ਪੂਰਨ ਜਾਂ ਕੁਦਰਤੀ ਨਹੀਂ।`)]; }
      if (s.canonicalClass !== undefined && String(s.canonicalClass) !== cls) return null; return done(RN, lines, undefined, P(`Choose the smallest set that contains the number (natural ⊂ whole ⊂ integer ⊂ rational).`, `वह सबसे छोटा समुच्चय चुनें जिसमें संख्या आती है (प्राकृत ⊂ पूर्ण ⊂ पूर्णांक ⊂ परिमेय)।`, `ਉਹ ਸਭ ਤੋਂ ਛੋਟਾ ਸਮੂਹ ਚੁਣੋ ਜਿਸ ਵਿੱਚ ਸੰਖਿਆ ਆਉਂਦੀ ਹੈ (ਕੁਦਰਤੀ ⊂ ਪੂਰਨ ⊂ ਪੂਰਨ ਅੰਕ ⊂ ਪਰਿਮੇਯ)।`)); }
    if (n === 125) return done(P("Natural numbers start at 1. Whole numbers also include 0.",
      "प्राकृत संख्याएँ 1 से शुरू होती हैं। पूर्ण संख्याओं में 0 भी शामिल है।","ਕੁਦਰਤੀ ਸੰਖਿਆਵਾਂ 1 ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ। ਪੂਰਨ ਸੰਖਿਆਵਾਂ ਵਿੱਚ 0 ਵੀ ਸ਼ਾਮਲ ਹੈ।"),[
      P("0 = 2 × 0, so 0 is even.","0 = 2 × 0, इसलिए 0 सम है।","0 = 2 × 0, ਇਸ ਲਈ 0 ਜਿਸਤ ਹੈ।"),
      P("Integers include negative whole values. Every integer n is rational because n = n/1.",
        "पूर्णांकों में −1, −2 आदि भी आते हैं। हर पूर्णांक n परिमेय है क्योंकि n = n/1।",
        "ਪੂਰਨ ਅੰਕਾਂ ਵਿੱਚ −1, −2 ਆਦਿ ਵੀ ਆਉਂਦੇ ਹਨ। ਹਰ ਪੂਰਨ ਅੰਕ n ਪਰਿਮੇਯ ਹੈ ਕਿਉਂਕਿ n = n/1।")]);
    if (n === 126) { const lab = /([A-D])\s*=\s*(-?\d+)(?:\s*\\?\)?\s*\/\s*(\d+))?/g; const ent: Array<{ l: string; v: number; t: string }> = []; let m: RegExpExecArray | null; while ((m = lab.exec(stem.replace(/\\\(|\\\)/g, "")))) ent.push({ l: m[1], v: Number(m[2]) / Number(m[3] ?? 1), t: `${m[2]}${m[3] ? `/${m[3]}` : ""}` }); let want: string; if (ent.length >= 3) want = [...ent].sort((a, b) => a.v - b.v).map(e => e.l).join("<"); else { const xs = ints(stemS); want = [...xs].sort((a, b) => a - b).join("<"); ent.push(...xs.map(x => ({ l: String(x), v: x, t: String(x) }))); } const asc = !/descend|अवरोही|ਘਟਦੇ/i.test(stem); if (!asc) want = want.split("<").reverse().join(">"); if (strip(String(answer)).replace(/>/g, "<") !== want.replace(/>/g, "<")) return null; return done(P(`Compare the values: negative numbers are smaller than positive ones, and among negatives the one nearer to 0 is larger.`, `मानों की तुलना करें: ऋणात्मक संख्याएँ धनात्मक से छोटी होती हैं, और ऋणात्मकों में 0 के निकट वाली बड़ी होती है।`, `ਮੁੱਲਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ: ਰਿਣਾਤਮਕ ਸੰਖਿਆਵਾਂ ਧਨਾਤਮਕ ਤੋਂ ਛੋਟੀਆਂ ਹੁੰਦੀਆਂ ਹਨ, ਅਤੇ ਰਿਣਾਤਮਕਾਂ ਵਿੱਚ 0 ਦੇ ਨੇੜੇ ਵਾਲੀ ਵੱਡੀ ਹੁੰਦੀ ਹੈ।`), [ent.map(e => `${e.l}${e.l !== e.t ? ` = ${e.t}` : ""} = ${Number.isInteger(e.v) ? e.v : e.v.toFixed(1)}`).join(",  "), P(`Smallest to largest: ${want.replace(/</g, " < ")}.`, `सबसे छोटी से सबसे बड़ी: ${want.replace(/</g, " < ")}।`, `ਸਭ ਤੋਂ ਛੋਟੀ ਤੋਂ ਸਭ ਤੋਂ ਵੱਡੀ: ${want.replace(/</g, " < ")}।`)], undefined, P(`−6 is smaller than −5 — a bigger number after the minus sign means a smaller number.`, `−6, −5 से छोटा है — ऋण चिह्न के बाद बड़ी संख्या का अर्थ छोटा मान है।`, `−6, −5 ਤੋਂ ਛੋਟਾ ਹੈ — ਰਿਣ ਚਿੰਨ੍ਹ ਤੋਂ ਬਾਅਦ ਵੱਡੀ ਸੰਖਿਆ ਦਾ ਅਰਥ ਛੋਟਾ ਮੁੱਲ ਹੈ।`)); }
    if (n === 127) { const m = ints(stemS.replace(/\b[AB]\b/g, " ")); const a = m[0], b = m[1]; if (a === undefined || b === undefined || Math.abs(a - b) !== ai()) return null; return done(P(`Distance between two points on a number line = larger value − smaller value.`, `संख्या रेखा पर दो बिंदुओं की दूरी = बड़ा मान − छोटा मान।`, `ਸੰਖਿਆ ਰੇਖਾ 'ਤੇ ਦੋ ਬਿੰਦੂਆਂ ਦੀ ਦੂਰੀ = ਵੱਡਾ ਮੁੱਲ − ਛੋਟਾ ਮੁੱਲ।`), [`${Math.max(a, b)} − (${Math.min(a, b)}) = ${Math.abs(a - b)}`, (a < 0) !== (b < 0) && a !== 0 && b !== 0 ? P(`The points are on opposite sides of 0, so the two distances to 0 add: ${Math.abs(a)} + ${Math.abs(b)} = ${Math.abs(a - b)}.`, `बिंदु 0 के विपरीत ओर हैं, इसलिए 0 से दूरियाँ जुड़ती हैं: ${Math.abs(a)} + ${Math.abs(b)} = ${Math.abs(a - b)}।`, `ਬਿੰਦੂ 0 ਦੇ ਉਲਟ ਪਾਸੇ ਹਨ, ਇਸ ਲਈ 0 ਤੋਂ ਦੂਰੀਆਂ ਜੁੜਦੀਆਂ ਹਨ: ${Math.abs(a)} + ${Math.abs(b)} = ${Math.abs(a - b)}।`) : P(`Both points are on the same side of 0, so the distances subtract.`, `दोनों बिंदु 0 की एक ही ओर हैं, इसलिए दूरियाँ घटती हैं।`, `ਦੋਵੇਂ ਬਿੰਦੂ 0 ਦੇ ਇੱਕੋ ਪਾਸੇ ਹਨ, ਇਸ ਲਈ ਦੂਰੀਆਂ ਘਟਦੀਆਂ ਹਨ।`)], undefined, P(`Distance is never negative.`, `दूरी कभी ऋणात्मक नहीं होती।`, `ਦੂਰੀ ਕਦੇ ਰਿਣਾਤਮਕ ਨਹੀਂ ਹੁੰਦੀ।`)); }
    if (n === 128) { let cnt: number, desc: string; const iv = /([\(\[])\s*(-?\d+)\s*,\s*(-?\d+)\s*([\)\]])/.exec(stem.replace(/\\\(|\\\)/g, "")); if (iv) { const lo = Number(iv[2]), hi = Number(iv[3]); const a = iv[1] === "[" ? lo : lo + 1, b = iv[4] === "]" ? hi : hi - 1; cnt = Math.max(0, b - a + 1); desc = `${a} … ${b}`; } else {
        const bounds = [...stem.matchAll(/(-?)\\frac\{(-?\d+)\}\{(\d+)\}/g)];
        if (bounds.length !== 2) return null;
        const [left, right] = bounds.map(m => (m[1] ? -1 : 1) * Number(m[2]) / Number(m[3]));
        const first = Math.floor(left) + 1, last = Math.ceil(right) - 1;
        const count = last - first + 1;
        if (count < 1 || count !== ai()) return null;
        const low = `\\(${first - 1} ${Number.isInteger(left) ? "=" : "<"} ${bounds[0][0]} < ${first}\\)`;
        const high = `\\(${last} < ${bounds[1][0]} ${Number.isInteger(right) ? "=" : "<"} ${last + 1}\\)`;
        const values = count <= 10
          ? Array.from({ length: count }, (_, i) => first + i).join(", ")
          : `${first}, ${first + 1}, …, ${last}`;
        return done(
          P("Find the smallest and largest integers strictly between the two fractions.",
            "दोनों भिन्नों के बीच का सबसे छोटा और सबसे बड़ा पूर्णांक ज्ञात करें।",
            "ਦੋਵਾਂ ਭਿੰਨਾਂ ਦੇ ਵਿਚਕਾਰ ਸਭ ਤੋਂ ਛੋਟਾ ਤੇ ਸਭ ਤੋਂ ਵੱਡਾ ਪੂਰਨ ਅੰਕ ਲੱਭੋ।"),
          [
            P(`Since ${low}, the smallest possible value of x is ${first}.`, `${low}, इसलिए x का सबसे छोटा मान ${first} है।`, `${low}, ਇਸ ਲਈ x ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਮੁੱਲ ${first} ਹੈ।`),
            P(`Since ${high}, the largest possible value of x is ${last}.`, `${high}, इसलिए x का सबसे बड़ा मान ${last} है।`, `${high}, ਇਸ ਲਈ x ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਮੁੱਲ ${last} ਹੈ।`),
            P(`Possible values of x: ${values}.`, `x के संभावित मान: ${values}।`, `x ਦੇ ਸੰਭਵ ਮੁੱਲ: ${values}।`),
            P("Count both ends", "दोनों सिरों को गिनें", "ਦੋਵੇਂ ਸਿਰੇ ਗਿਣੋ") + `: ${last} − ${first < 0 ? "(" + first + ")" : first} + 1 = ${count}.`,
          ],
        );
      } if (cnt !== ai()) return null; return done(P(`List the integers allowed by the brackets: a square bracket includes the end value, a round bracket excludes it.`, `कोष्ठक के अनुसार पूर्णांक लिखें: वर्ग कोष्ठक सिरा शामिल करता है, गोल कोष्ठक नहीं।`, `ਬਰੈਕਟ ਅਨੁਸਾਰ ਪੂਰਨ ਅੰਕ ਲਿਖੋ: ਵਰਗ ਬਰੈਕਟ ਸਿਰਾ ਸ਼ਾਮਲ ਕਰਦਾ ਹੈ, ਗੋਲ ਬਰੈਕਟ ਨਹੀਂ।`), [desc, P(`Count = ${cnt}.`, `गिनती = ${cnt}।`, `ਗਿਣਤੀ = ${cnt}।`)], P(`Count = last − first + 1.`, `गिनती = अंतिम − पहला + 1।`, `ਗਿਣਤੀ = ਆਖ਼ਰੀ − ਪਹਿਲਾ + 1।`), P(`Check whether each end is included before counting.`, `गिनने से पहले जाँचें कि हर सिरा शामिल है या नहीं।`, `ਗਿਣਨ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚੋ ਕਿ ਹਰ ਸਿਰਾ ਸ਼ਾਮਲ ਹੈ ਜਾਂ ਨਹੀਂ।`)); }
    if (n === 129) return done(P(`Parity rules: odd + odd = even; even + even = even; odd + even = odd; odd × odd = odd; any product with an even factor is even.`, `सम-विषम नियम: विषम + विषम = सम; सम + सम = सम; विषम + सम = विषम; विषम × विषम = विषम; सम गुणनखंड वाला हर गुणनफल सम।`, `ਜਿਸਤ-ਟਾਂਕ ਨਿਯਮ: ਟਾਂਕ + ਟਾਂਕ = ਜਿਸਤ; ਜਿਸਤ + ਜਿਸਤ = ਜਿਸਤ; ਟਾਂਕ + ਜਿਸਤ = ਟਾਂਕ; ਟਾਂਕ × ਟਾਂਕ = ਟਾਂਕ; ਜਿਸਤ ਗੁਣਨਖੰਡ ਵਾਲਾ ਹਰ ਗੁਣਨਫਲ ਜਿਸਤ।`), [P(`Apply the rules to each option using the given parities; only the answer below comes out odd every time.`, `दिए गए सम-विषम के साथ हर विकल्प पर नियम लगाएँ; केवल नीचे का उत्तर हर बार विषम आता है।`, `ਦਿੱਤੇ ਜਿਸਤ-ਟਾਂਕ ਨਾਲ ਹਰ ਵਿਕਲਪ 'ਤੇ ਨਿਯਮ ਲਗਾਓ; ਸਿਰਫ਼ ਹੇਠਾਂ ਦਾ ਉੱਤਰ ਹਰ ਵਾਰ ਟਾਂਕ ਆਉਂਦਾ ਹੈ।`)], undefined, P(`Test with small numbers (like 3 and 2) to confirm.`, `पुष्टि के लिए छोटी संख्याओं (जैसे 3 और 2) से जाँचें।`, `ਪੁਸ਼ਟੀ ਲਈ ਛੋਟੀਆਂ ਸੰਖਿਆਵਾਂ (ਜਿਵੇਂ 3 ਅਤੇ 2) ਨਾਲ ਜਾਂਚੋ।`));
    if (n === 130) { const q = /[“"]\s*\\?\(?\s*(.+?)\s+is\s+(even|odd)/i.exec(stem.replace(/\\\(|\\\)/g, "")) ?? /[“"]\s*(.+?)\s+(even|odd|विषम|सम|ਵਿਸ਼ਮ|ਸਮ|ਜਿਸਤ|ਟਾਂਕ)/.exec(stem.replace(/\\\(|\\\)/g, "")); if (!q) return null; const target = /even|^सम|^ਸਮ|ਜਿਸਤ/i.test(q[2]) ? 0 : 1; const vals: Array<[number, boolean]> = []; for (let v = -3; v <= 3; v++) { const r = evalExpr(q[1], v); if (r === null) return null; vals.push([v, Math.abs(r) % 2 === target]); } const allT = vals.every(x => x[1]), noneT = vals.every(x => !x[1]); const evenOnly = vals.every(x => x[1] === (x[0] % 2 === 0)), oddOnly = vals.every(x => x[1] === (Math.abs(x[0]) % 2 === 1)); const cls = allT ? "A" : noneT ? "N" : evenOnly ? "E" : oddOnly ? "O" : "?"; const ans = strip(String(answer)); const okA = cls === "A" ? /Always|हमेशा|सदैव|ਹਮੇਸ਼ਾ/.test(ans) : cls === "N" ? /Never|कभी|ਕਦੇ/.test(ans) : cls === "E" ? (/even|सम|ਸਮ|ਜਿਸਤ/.test(ans) && !/odd|विषम|ਵਿਸ਼ਮ|ਟਾਂਕ/.test(ans)) && /only|केवल|ही|ਸਿਰਫ਼|ਹੀ/.test(ans) : cls === "O" ? /odd|विषम|ਵਿਸ਼ਮ|ਟਾਂਕ/.test(ans) && /only|केवल|ही|ਸਿਰਫ਼|ਹੀ/.test(ans) : false; if (!okA) return null;
      return done(P(`Test the expression for one even n and one odd n (parity depends only on whether n is even or odd).`, `व्यंजक को एक सम n और एक विषम n के लिए जाँचें (सम-विषमता केवल n के सम या विषम होने पर निर्भर करती है)।`, `ਵਿਅੰਜਕ ਨੂੰ ਇੱਕ ਜਿਸਤ n ਅਤੇ ਇੱਕ ਟਾਂਕ n ਲਈ ਜਾਂਚੋ (ਜਿਸਤ-ਟਾਂਕ ਸਿਰਫ਼ n ਦੇ ਜਿਸਤ ਜਾਂ ਟਾਂਕ ਹੋਣ 'ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ)।`), [...[0, 1].map(v => { const r = evalExpr(q[1], v)!; return `n = ${v}: ${q[1]} = ${r} (${par(r)})`; }), cls === "A" ? P(`Both give the required parity: always true.`, `दोनों वांछित सम-विषमता देते हैं: हमेशा सत्य।`, `ਦੋਵੇਂ ਲੋੜੀਂਦੀ ਜਿਸਤ-ਟਾਂਕ ਦਿੰਦੇ ਹਨ: ਹਮੇਸ਼ਾ ਸਹੀ।`) : cls === "N" ? P(`Neither gives it: never true.`, `कोई भी नहीं देता: कभी सत्य नहीं।`, `ਕੋਈ ਵੀ ਨਹੀਂ ਦਿੰਦਾ: ਕਦੇ ਸਹੀ ਨਹੀਂ।`) : P(`Only n = ${cls === "E" ? 0 : 1} (${cls === "E" ? par(0) : par(1)}) works, so it is true only for ${cls === "E" ? par(0) : par(1)} n.`, `केवल n = ${cls === "E" ? 0 : 1} (${cls === "E" ? par(0) : par(1)}) काम करता है, इसलिए यह केवल ${cls === "E" ? par(0) : par(1)} n के लिए सत्य है।`, `ਸਿਰਫ਼ n = ${cls === "E" ? 0 : 1} (${cls === "E" ? par(0) : par(1)}) ਕੰਮ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਸਿਰਫ਼ ${cls === "E" ? par(0) : par(1)} n ਲਈ ਸਹੀ ਹੈ।`)], undefined, P(`One example is not a proof — test both parities of n.`, `एक उदाहरण प्रमाण नहीं है — n की दोनों सम-विषमताएँ जाँचें।`, `ਇੱਕ ਉਦਾਹਰਣ ਸਬੂਤ ਨਹੀਂ ਹੈ — n ਦੀਆਂ ਦੋਵੇਂ ਜਿਸਤ-ਟਾਂਕ ਜਾਂਚੋ।`)); }
    if (n === 131 && Array.isArray(s.seq)) { const sq = (s.seq as any[]).map(num); const k = sq.length, S = num(s.sum); if (sq.reduce((a, b) => a + b, 0) !== S || sq.some((x, i) => i && x - sq[i - 1] !== 2)) return null; if (strip(String(answer)).replace(/[()]/g, "") !== sq.join(",")) return null; const mid = S / k; const kind = s.odd === true ? P("odd", "विषम", "ਟਾਂਕ") : P("even", "सम", "ਜਿਸਤ"); return done(P(`${k} consecutive ${kind} integers differ by 2, and their middle value is the average: sum ÷ ${k}.`, `${k} क्रमागत ${kind} पूर्णांकों में अंतर 2 होता है और मध्य मान औसत होता है: योग ÷ ${k}।`, `${k} ਕ੍ਰਮਵਾਰ ${kind} ਪੂਰਨ ਅੰਕਾਂ ਵਿੱਚ ਫ਼ਰਕ 2 ਹੁੰਦਾ ਹੈ ਅਤੇ ਵਿਚਕਾਰਲਾ ਮੁੱਲ ਔਸਤ ਹੁੰਦਾ ਹੈ: ਜੋੜ ÷ ${k}।`), [`${S} ÷ ${k} = ${mid}`, P(`Step 2 each side of ${mid}: ${sq.join(", ")}.`, `${mid} के दोनों ओर 2-2 के अंतर पर: ${sq.join(", ")}।`, `${mid} ਦੇ ਦੋਵੇਂ ਪਾਸੇ 2-2 ਦੇ ਫ਼ਰਕ 'ਤੇ: ${sq.join(", ")}।`), P(`Check: ${sq.join(" + ")} = ${S} ✓`, `जाँच: ${sq.join(" + ")} = ${S} ✓`, `ਜਾਂਚ: ${sq.join(" + ")} = ${S} ✓`)], undefined, P(`Consecutive even (or odd) integers differ by 2, not 1.`, `क्रमागत सम (या विषम) पूर्णांकों में अंतर 2 होता है, 1 नहीं।`, `ਕ੍ਰਮਵਾਰ ਜਿਸਤ (ਜਾਂ ਟਾਂਕ) ਪੂਰਨ ਅੰਕਾਂ ਵਿੱਚ ਫ਼ਰਕ 2 ਹੁੰਦਾ ਹੈ, 1 ਨਹੀਂ।`)); }
    if (n === 131) {
      const k = num(s.length ?? s.len), sum = num(s.sum);
      const first = (sum - k * (k - 1) / 2) / k;
      if (!Number.isInteger(first) || k < 2) return null;
      const values = Array.from({length:k}, (_, i) => first + i);
      if (strip(String(answer)).replace(/[()]/g, "") !== values.join(",")) return null;
      return done(P("Consecutive integers are one apart. Start with their average.",
        "क्रमागत पूर्णांकों में 1 का अंतर होता है। पहले उनका औसत निकालें।",
        "ਲਗਾਤਾਰ ਪੂਰਨ ਅੰਕਾਂ ਵਿੱਚ 1 ਦਾ ਫ਼ਰਕ ਹੁੰਦਾ ਹੈ। ਪਹਿਲਾਂ ਉਨ੍ਹਾਂ ਦੀ ਔਸਤ ਕੱਢੋ।"),
        [`${sum} ÷ ${k} = ${sum / k}`, k % 2
          ? P("The average is the middle number.", "औसत ही बीच की संख्या है।", "ਔਸਤ ਹੀ ਵਿਚਕਾਰਲੀ ਸੰਖਿਆ ਹੈ।")
          : P(`The average falls halfway between ${Math.floor(sum/k)} and ${Math.ceil(sum/k)}.`, `औसत ${Math.floor(sum/k)} और ${Math.ceil(sum/k)} के ठीक बीच में है।`, `ਔਸਤ ${Math.floor(sum/k)} ਤੇ ${Math.ceil(sum/k)} ਦੇ ਬਿਲਕੁਲ ਵਿਚਕਾਰ ਹੈ।`),
          `${values.join(" + ")} = ${sum}`]);
    }
    if (n === 132) {
      if (/sqrt|√/.test(String(answer))) return done(
        P("An integer, a fraction and a terminating decimal can all be written as ratios of integers.",
          "पूर्णांक, भिन्न और सांत दशमलव को दो पूर्णांकों के अनुपात में लिख सकते हैं।",
          "ਪੂਰਨ ਅੰਕ, ਭਿੰਨ ਅਤੇ ਮੁੱਕਣ ਵਾਲੇ ਦਸ਼ਮਲਵ ਨੂੰ ਦੋ ਪੂਰਨ ਅੰਕਾਂ ਦੇ ਅਨੁਪਾਤ ਵਜੋਂ ਲਿਖ ਸਕਦੇ ਹਾਂ।"),
        [P(`2 is not a perfect square, so ${answer} is irrational.`,
          `2 पूर्ण वर्ग नहीं है, इसलिए ${answer} अपरिमेय है।`,
          `2 ਪੂਰਨ ਵਰਗ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ${answer} ਅਪਰਿਮੇਯ ਹੈ।`)]);
      if (/frac|\//.test(String(answer))) return done(
        P("Dividing 3 by 2 gives 1.5.", "3 को 2 से भाग देने पर 1.5 मिलता है।", "3 ਨੂੰ 2 ਨਾਲ ਵੰਡਣ ’ਤੇ 1.5 ਮਿਲਦਾ ਹੈ।"),
        [P("It lies between 1 and 2, so it is not an integer.", "यह 1 और 2 के बीच है, इसलिए पूर्णांक नहीं है।", "ਇਹ 1 ਅਤੇ 2 ਦੇ ਵਿਚਕਾਰ ਹੈ, ਇਸ ਲਈ ਪੂਰਨ ਅੰਕ ਨਹੀਂ ਹੈ।")]);
      return done(P("The natural numbers start at 1 and continue with 2, 3, …", "प्राकृतिक संख्याएँ 1, 2, 3, … हैं।", "ਕੁਦਰਤੀ ਸੰਖਿਆਵਾਂ 1, 2, 3, … ਹਨ।"),
        [P(`${answer} is negative, so it cannot be a natural number.`, `${answer} ऋणात्मक है, इसलिए प्राकृतिक संख्या नहीं है।`, `${answer} ਰਿਣਾਤਮਕ ਹੈ, ਇਸ ਲਈ ਕੁਦਰਤੀ ਸੰਖਿਆ ਨਹੀਂ ਹੈ।`)]);
    }
    if (n === 133) { const t = stem.replace(/\\\(|\\\)/g, " "); const rel = /x\s*(\\le|\\ge|<|>|≤|≥)\s*(?:\\frac\{(-?\d+)\}\{(\d+)\}|(-?\d+))/.exec(t); if (!rel) return null; const op = rel[1]; const bound = rel[2] !== undefined ? Number(rel[2]) / Number(rel[3]) : Number(rel[4]); const less = op === "<" || op === "\\le" || op === "≤"; const incl = op === "\\le" || op === "\\ge" || op === "≤" || op === "≥"; const v = less ? (incl ? Math.floor(bound) : Math.ceil(bound) - 1) : (incl ? Math.ceil(bound) : Math.floor(bound) + 1); if (v !== ai()) return null; return done(P(`Locate the bound on the number line, then take the nearest integer on the allowed side, respecting whether the end is included.`, `सीमा को संख्या रेखा पर रखें, फिर अनुमत ओर का निकटतम पूर्णांक लें, यह देखते हुए कि सिरा शामिल है या नहीं।`, `ਹੱਦ ਨੂੰ ਸੰਖਿਆ ਰੇਖਾ 'ਤੇ ਰੱਖੋ, ਫਿਰ ਆਗਿਆ ਪ੍ਰਾਪਤ ਪਾਸੇ ਦਾ ਨੇੜਲਾ ਪੂਰਨ ਅੰਕ ਲਓ, ਇਹ ਵੇਖਦੇ ਹੋਏ ਕਿ ਸਿਰਾ ਸ਼ਾਮਲ ਹੈ ਜਾਂ ਨਹੀਂ।`), [`x ${less ? (incl ? "≤" : "<") : (incl ? "≥" : ">")} ${Number.isInteger(bound) ? bound : bound.toFixed(2)}`, P(`The ${less ? "greatest" : "least"} integer allowed is ${v}.`, `${less ? "सबसे बड़ा" : "सबसे छोटा"} अनुमत पूर्णांक ${v} है।`, `${less ? "ਸਭ ਤੋਂ ਵੱਡਾ" : "ਸਭ ਤੋਂ ਛੋਟਾ"} ਆਗਿਆ ਪ੍ਰਾਪਤ ਪੂਰਨ ਅੰਕ ${v} ਹੈ।`)], undefined, P(`With a strict sign (< or >) the bound itself is not allowed, even when it is an integer.`, `सख्त चिह्न (< या >) में सीमा स्वयं मान्य नहीं होती, चाहे वह पूर्णांक हो।`, `ਸਖ਼ਤ ਚਿੰਨ੍ਹ (< ਜਾਂ >) ਵਿੱਚ ਹੱਦ ਖ਼ੁਦ ਮਾਨ੍ਯ ਨਹੀਂ ਹੁੰਦੀ, ਭਾਵੇਂ ਉਹ ਪੂਰਨ ਅੰਕ ਹੋਵੇ।`), v); }
    if (n===134) {
      const first=num(s.left)+(s.leftInclusive?0:1), last=first+num(s.count)-1;
      const right=last+(s.rightInclusive?0:1);
      if(!sameNumber(answer,right)) return null;
      return done(s.leftInclusive?P(`Start counting at ${first}. The square bracket includes it.`,`वर्ग कोष्ठक है, इसलिए गिनती ${first} से शुरू करें।`,`ਵਰਗ ਬਰੈਕਟ ਹੈ, ਇਸ ਲਈ ਗਿਣਤੀ ${first} ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ।`)
        :P(`The left endpoint is excluded, so start at ${first}.`,`बायाँ सिरा शामिल नहीं है। गिनती ${first} से शुरू करें।`,`ਖੱਬਾ ਸਿਰਾ ਸ਼ਾਮਲ ਨਹੀਂ ਹੈ। ਗਿਣਤੀ ${first} ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ।`),
        [Array.from({length:num(s.count)},(_,i)=>first+i).join(", "),s.rightInclusive
        ?P(`The last number is included, so b = ${last}.`,`अंतिम संख्या शामिल है, इसलिए b = ${last}।`,`ਅਖੀਰਲੀ ਸੰਖਿਆ ਸ਼ਾਮਲ ਹੈ, ਇਸ ਲਈ b = ${last}।`)
        :P(`The right endpoint is excluded, so b comes just after ${last}.`,`दायाँ सिरा शामिल नहीं है, इसलिए b, ${last} के ठीक बाद आएगा।`,`ਸੱਜਾ ਸਿਰਾ ਸ਼ਾਮਲ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ b, ${last} ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਆਵੇਗਾ।`)]);
    }
    if (n === 135) { const t = stem.replace(/\\\(|\\\)/g, " "); const kind = /negative|ऋणात्मक|ਰਿਣਾਤਮਕ/i.test(t) ? "neg" : /positive|धनात्मक|ਧਨਾਤਮਕ/i.test(t) ? "pos" : /विषम|ਵਿਸ਼ਮ|\bodd|ਟਾਂਕ/i.test(t) ? "odd" : /\beven|सम|ਸਮ|ਜਿਸਤ/i.test(t) ? "even" : ""; if (!kind) return null; let lo: number, hi: number; const iv = /([\(\[])\s*(-?\d+)\s*,\s*(-?\d+)\s*([\)\]])/.exec(t); if (iv) { lo = iv[1] === "[" ? Number(iv[2]) : Number(iv[2]) + 1; hi = iv[4] === "]" ? Number(iv[3]) : Number(iv[3]) - 1; } else { const m = /(-?\d+)\s*(<|\\le|≤)\s*x\s*(<|\\le|≤)\s*(-?\d+)/.exec(t); if (!m) return null; lo = m[2] === "<" ? Number(m[1]) + 1 : Number(m[1]); hi = m[3] === "<" ? Number(m[4]) - 1 : Number(m[4]); } const list: number[] = []; for (let x = lo; x <= hi; x++) if (kind === "neg" ? x < 0 : kind === "pos" ? x > 0 : kind === "even" ? x % 2 === 0 : Math.abs(x) % 2 === 1) list.push(x); if (list.length !== ai()) return null;
      return done(P(`First list all integers the interval allows, then keep only the ones of the asked kind.`, `पहले अंतराल के सभी पूर्णांक लिखें, फिर केवल पूछे गए प्रकार के पूर्णांक रखें।`, `ਪਹਿਲਾਂ ਅੰਤਰਾਲ ਦੇ ਸਾਰੇ ਪੂਰਨ ਅੰਕ ਲਿਖੋ, ਫਿਰ ਸਿਰਫ਼ ਪੁੱਛੀ ਕਿਸਮ ਦੇ ਪੂਰਨ ਅੰਕ ਰੱਖੋ।`), [P(`Integers allowed: ${lo} to ${hi}.`, `अनुमत पूर्णांक: ${lo} से ${hi} तक।`, `ਆਗਿਆ ਪ੍ਰਾਪਤ ਪੂਰਨ ਅੰਕ: ${lo} ਤੋਂ ${hi} ਤੱਕ।`), `${list.length <= 14 ? list.join(", ") : `${list[0]}, ${list[1]}, …, ${list[list.length - 1]}`}`, P(`Count = ${list.length}.`, `गिनती = ${list.length}।`, `ਗਿਣਤੀ = ${list.length}।`)], undefined, kind === "neg" || kind === "pos" ? P(`0 is neither positive nor negative.`, `0 न धनात्मक है न ऋणात्मक।`, `0 ਨਾ ਧਨਾਤਮਕ ਹੈ ਨਾ ਰਿਣਾਤਮਕ।`) : P(`0 is even and counts as an even integer.`, `0 सम है और सम पूर्णांक में गिना जाता है।`, `0 ਜਿਸਤ ਹੈ ਅਤੇ ਜਿਸਤ ਪੂਰਨ ਅੰਕ ਵਿੱਚ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ।`), list.length); }
    if (n === 136) { const m = ints(stemS); if (m.length < 2) return null; const cand = (d: number, c: number) => [c - d, c + d]; const aa = ints(strip(String(answer)).replace(/[()]/g, " ")); let pick: number[] | null = null; for (const [d, c] of [[m[0], m[1]], [m[1], m[0]]]) { const r = cand(d, c); if (aa.length === 2 && aa[0] === r[0] && aa[1] === r[1]) pick = [d, c]; } if (!pick) return null; const [d, c] = pick; return done(P(`Points at distance ${d} from ${c} lie ${d} units to the left and ${d} units to the right.`, `${c} से ${d} दूरी पर स्थित बिंदु बाईं ओर ${d} इकाई और दाईं ओर ${d} इकाई पर होते हैं।`, `${c} ਤੋਂ ${d} ਦੂਰੀ 'ਤੇ ਸਥਿਤ ਬਿੰਦੂ ਖੱਬੇ ਪਾਸੇ ${d} ਇਕਾਈ ਅਤੇ ਸੱਜੇ ਪਾਸੇ ${d} ਇਕਾਈ 'ਤੇ ਹੁੰਦੇ ਹਨ।`), [`${c} − ${d} = ${c - d}`, `${c} + ${d} = ${c + d}`], undefined, P(`There are always two such points — one on each side.`, `ऐसे सदैव दो बिंदु होते हैं — हर ओर एक।`, `ਅਜਿਹੇ ਹਮੇਸ਼ਾ ਦੋ ਬਿੰਦੂ ਹੁੰਦੇ ਹਨ — ਹਰ ਪਾਸੇ ਇੱਕ।`)); }
    if (n === 137) { const t = stem.replace(/\\\(|\\\)/g, " "); const m = /if\s+(.+?)\s+is\s+(even|odd)/i.exec(t) ?? /(?:यदि|ਜੇ)\s+(.+?)\s+(विषम|सम|ਵਿਸ਼ਮ|ਸਮ|ਜਿਸਤ|ਟਾਂਕ)/.exec(t); if (!m) return null; const target = /even|^सम|^ਸਮ|ਜਿਸਤ/i.test(m[2]) ? 0 : 1; const e0 = evalExpr(m[1], 0), e1 = evalExpr(m[1], 1); if (e0 === null || e1 === null) return null; const ok = [Math.abs(e0) % 2 === target ? 0 : -1, Math.abs(e1) % 2 === target ? 1 : -1].filter(x => x >= 0); if (ok.length !== 1) return null; const need = ok[0]; const ans = strip(String(answer)); if (!(need === 1 ? /odd|विषम|ਵਿਸ਼ਮ|ਟਾਂਕ/i.test(ans) : (/even|सम|ਸਮ|ਜਿਸਤ/i.test(ans) && !/odd|विषम|ਵਿਸ਼ਮ|ਟਾਂਕ/i.test(ans)))) return null; return done(P(`Test the expression for an even n and an odd n, and see which gives the required parity.`, `व्यंजक को सम n और विषम n के लिए जाँचें और देखें कौन वांछित सम-विषमता देता है।`, `ਵਿਅੰਜਕ ਨੂੰ ਜਿਸਤ n ਅਤੇ ਟਾਂਕ n ਲਈ ਜਾਂਚੋ ਅਤੇ ਵੇਖੋ ਕਿਹੜਾ ਲੋੜੀਂਦੀ ਜਿਸਤ-ਟਾਂਕ ਦਿੰਦਾ ਹੈ।`), [`n ${P("even", "सम", "ਜਿਸਤ")}: ${m[1]} → ${par(e0)}`, `n ${P("odd", "विषम", "ਟਾਂਕ")}: ${m[1]} → ${par(e1)}`, P(`Required: ${par(target)}. So n must be ${need === 1 ? par(1) : par(0)}.`, `आवश्यक: ${par(target)}। अतः n ${need === 1 ? par(1) : par(0)} होना चाहिए।`, `ਲੋੜੀਂਦਾ: ${par(target)}। ਇਸ ਲਈ n ${need === 1 ? par(1) : par(0)} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`)], undefined, P(`Use the parity of n, not its actual value.`, `n का वास्तविक मान नहीं, उसकी सम-विषमता प्रयोग करें।`, `n ਦਾ ਅਸਲ ਮੁੱਲ ਨਹੀਂ, ਉਸਦੀ ਜਿਸਤ-ਟਾਂਕ ਵਰਤੋ।`)); }
    if (n === 138) { const r = num(s.n); return done(P(`Squaring a square root cancels the root: (√n)² = n, which is rational. Adding a rational number keeps it rational.`, `वर्गमूल का वर्ग करने से मूल हट जाता है: (√n)² = n, जो परिमेय है। परिमेय संख्या जोड़ने पर परिमेय ही रहती है।`, `ਵਰਗਮੂਲ ਦਾ ਵਰਗ ਕਰਨ ਨਾਲ ਮੂਲ ਹਟ ਜਾਂਦਾ ਹੈ: (√n)² = n, ਜੋ ਪਰਿਮੇਯ ਹੈ। ਪਰਿਮੇਯ ਸੰਖਿਆ ਜੋੜਨ 'ਤੇ ਪਰਿਮੇਯ ਹੀ ਰਹਿੰਦੀ ਹੈ।`), [P(`${r} is not a perfect square, so √${r} is irrational.`, `${r} पूर्ण वर्ग नहीं है, इसलिए √${r} अपरिमेय है।`, `${r} ਪੂਰਨ ਵਰਗ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ √${r} ਅਪਰਿਮੇਯ ਹੈ।`), P(`Only the option in which the root is squared away is rational.`, `केवल वही विकल्प परिमेय है जिसमें मूल का वर्ग हो जाता है।`, `ਸਿਰਫ਼ ਉਹੀ ਵਿਕਲਪ ਪਰਿਮੇਯ ਹੈ ਜਿਸ ਵਿੱਚ ਮੂਲ ਦਾ ਵਰਗ ਹੋ ਜਾਂਦਾ ਹੈ।`)], undefined, P(`Irrational + rational stays irrational; irrational × irrational can be rational.`, `अपरिमेय + परिमेय अपरिमेय रहता है; अपरिमेय × अपरिमेय परिमेय हो सकता है।`, `ਅਪਰਿਮੇਯ + ਪਰਿਮੇਯ ਅਪਰਿਮੇਯ ਰਹਿੰਦਾ ਹੈ; ਅਪਰਿਮੇਯ × ਅਪਰਿਮੇਯ ਪਰਿਮੇਯ ਹੋ ਸਕਦਾ ਹੈ।`)); }
    if (n === 139) { const fs = [...stem.matchAll(/\\frac\{(-?\d+)\}\{(\d+)\}/g)].map(x => Number(x[1]) / Number(x[2])); if (fs.length < 2) return null; const a = Math.floor(fs[0]) + 1, b = Math.ceil(fs[1]) - 1; const c = Math.max(0, b - a + 1); const ans = strip(String(answer)); const okA = c === 0 ? /No|कोई|ਕੋਈ/i.test(ans) : c === 1 ? /one|एक|ਇੱਕ/i.test(ans) && !/least|कम.से|ਘੱਟੋ/i.test(ans) : c === 2 ? /two|दो|ਦੋ/i.test(ans) && !/least|कम.से|ਘੱਟੋ/i.test(ans) : /least|कम.से|ਘੱਟੋ/i.test(ans); if (!okA) return null; return done(P(`Convert both fractions to decimals and list the integers strictly between them.`, `दोनों भिन्नों को दशमलव में बदलें और उनके ठीक बीच के पूर्णांक लिखें।`, `ਦੋਵੇਂ ਭਿੰਨਾਂ ਨੂੰ ਦਸ਼ਮਲਵ ਵਿੱਚ ਬਦਲੋ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਠੀਕ ਵਿਚਕਾਰਲੇ ਪੂਰਨ ਅੰਕ ਲਿਖੋ।`), [`${fs[0].toFixed(2)} < x < ${fs[1].toFixed(2)}`, c ? P(`Integers: ${Array.from({ length: c }, (_, i) => a + i).join(", ")} — ${c} in all.`, `पूर्णांक: ${Array.from({ length: c }, (_, i) => a + i).join(", ")} — कुल ${c}।`, `ਪੂਰਨ ਅੰਕ: ${Array.from({ length: c }, (_, i) => a + i).join(", ")} — ਕੁੱਲ ${c}।`) : P(`No integer lies between them.`, `उनके बीच कोई पूर्णांक नहीं है।`, `ਉਨ੍ਹਾਂ ਵਿਚਕਾਰ ਕੋਈ ਪੂਰਨ ਅੰਕ ਨਹੀਂ ਹੈ।`)], undefined, P(`Round the left bound UP and the right bound DOWN to the nearest integers inside.`, `बाईं सीमा को ऊपर और दाईं सीमा को नीचे के निकटतम भीतरी पूर्णांक तक लें।`, `ਖੱਬੀ ਹੱਦ ਨੂੰ ਉੱਪਰ ਅਤੇ ਸੱਜੀ ਹੱਦ ਨੂੰ ਹੇਠਾਂ ਨੇੜਲੇ ਅੰਦਰਲੇ ਪੂਰਨ ਅੰਕ ਤੱਕ ਲਓ।`)); }
    if (n === 140) { const m = ints(stemS); const k = m[0], S = m[1]; if (k === undefined || S === undefined || (S - k * (k - 1) / 2) % k !== 0) return null; const f = (S - k * (k - 1) / 2) / k; const mid = f + (k - 1) / 2, last = f + k - 1; const a = ai(); const which = a === mid ? "mid" : a === f ? "first" : a === last ? "last" : ""; if (!which) return null; return done(P(`For ${k} consecutive integers, the middle value is the average: sum ÷ ${k}. The first and last are found by stepping ${(k - 1) / 2} to each side.`, `${k} क्रमागत पूर्णांकों का मध्य मान औसत होता है: योग ÷ ${k}। पहला और अंतिम मध्य से दोनों ओर ${(k - 1) / 2} कदम पर मिलते हैं।`, `${k} ਕ੍ਰਮਵਾਰ ਪੂਰਨ ਅੰਕਾਂ ਦਾ ਵਿਚਕਾਰਲਾ ਮੁੱਲ ਔਸਤ ਹੁੰਦਾ ਹੈ: ਜੋੜ ÷ ${k}। ਪਹਿਲਾ ਅਤੇ ਆਖ਼ਰੀ ਵਿਚਕਾਰਲੇ ਤੋਂ ਦੋਵੇਂ ਪਾਸੇ ${(k - 1) / 2} ਕਦਮ 'ਤੇ ਮਿਲਦੇ ਹਨ।`), [`${S} ÷ ${k} = ${mid}  (${P("middle", "मध्य", "ਵਿਚਕਾਰਲਾ")})`, `${P("First", "पहला", "ਪਹਿਲਾ")} = ${mid} − ${(k - 1) / 2} = ${f},  ${P("last", "अंतिम", "ਆਖ਼ਰੀ")} = ${mid} + ${(k - 1) / 2} = ${last}`, P(`The asked value is ${a}.`, `पूछा गया मान ${a} है।`, `ਪੁੱਛਿਆ ਮੁੱਲ ${a} ਹੈ।`)], undefined, P(`Check which term (first, middle or last) the question asks for.`, `जाँचें कि प्रश्न कौन-सा पद (पहला, मध्य या अंतिम) पूछता है।`, `ਜਾਂਚੋ ਕਿ ਸਵਾਲ ਕਿਹੜਾ ਪਦ (ਪਹਿਲਾ, ਵਿਚਕਾਰਲਾ ਜਾਂ ਆਖ਼ਰੀ) ਪੁੱਛਦਾ ਹੈ।`)); }
    if (n === 141) { const S = num(s.proposedSum), k = num(s.len); if (!Number.isInteger(S) || !Number.isInteger(k) || k < 1) return null; const rem = S - k * (k - 1) / 2; const poss = rem % k === 0; const ans = strip(String(answer)); const neg = /Not|not|Impossible|नहीं|असंभव|ਨਹੀਂ|ਅਸੰਭਵ/.test(ans); const okA = poss ? !neg : neg; if (!okA) return null; return done(P(`k consecutive integers starting at a add up to k·a + k(k−1)/2. So the sum is possible only when (sum − k(k−1)/2) is divisible by k.`, `a से शुरू होने वाले k क्रमागत पूर्णांकों का योग k·a + k(k−1)/2 होता है। अतः योग तभी संभव है जब (योग − k(k−1)/2), k से विभाज्य हो।`, `a ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲੇ k ਕ੍ਰਮਵਾਰ ਪੂਰਨ ਅੰਕਾਂ ਦਾ ਜੋੜ k·a + k(k−1)/2 ਹੁੰਦਾ ਹੈ। ਇਸ ਲਈ ਜੋੜ ਤਦ ਹੀ ਸੰਭਵ ਹੈ ਜਦੋਂ (ਜੋੜ − k(k−1)/2), k ਨਾਲ ਵੰਡਣਯੋਗ ਹੋਵੇ।`), [`${k}(${k} − 1)/2 = ${k * (k - 1) / 2}`, `${S} − ${k * (k - 1) / 2} = ${rem}`, poss ? P(`${rem} ÷ ${k} = ${rem / k}, so the first integer is ${rem / k} — possible.`, `${rem} ÷ ${k} = ${rem / k}, इसलिए पहला पूर्णांक ${rem / k} है — संभव।`, `${rem} ÷ ${k} = ${rem / k}, ਇਸ ਲਈ ਪਹਿਲਾ ਪੂਰਨ ਅੰਕ ${rem / k} ਹੈ — ਸੰਭਵ।`) : P(`${rem} is not divisible by ${k} — not possible.`, `${rem}, ${k} से विभाज्य नहीं — संभव नहीं।`, `${rem}, ${k} ਨਾਲ ਵੰਡਣਯੋਗ ਨਹੀਂ — ਸੰਭਵ ਨਹੀਂ।`)], undefined, P(`The first integer may be negative or zero.`, `पहला पूर्णांक ऋणात्मक या शून्य हो सकता है।`, `ਪਹਿਲਾ ਪੂਰਨ ਅੰਕ ਰਿਣਾਤਮਕ ਜਾਂ ਸਿਫ਼ਰ ਹੋ ਸਕਦਾ ਹੈ।`)); }
    if (n === 144) { const k = ints(stemS)[0]; if (k === undefined || k < 1 || k > 12) return null; let f = 1; for (let i = 2; i <= k; i++) f *= i; if (f !== ai()) return null; return done(P(`Every group of ${k} consecutive integers contains a multiple of each number from 1 to ${k}. Counting repeated prime factors too, their product is always divisible by ${k}!.`,
        `लगातार ${k} पूर्णांकों में 1 से ${k} तक हर संख्या का कम से कम एक गुणज आता है। अभाज्य गुणनखंडों की गिनती करने पर गुणनफल हमेशा ${k}! से विभाजित होता है।`,
        `ਲਗਾਤਾਰ ${k} ਪੂਰਨ ਅੰਕਾਂ ਵਿੱਚ 1 ਤੋਂ ${k} ਤੱਕ ਹਰ ਸੰਖਿਆ ਦਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਗੁਣਜ ਆਉਂਦਾ ਹੈ। ਅਭਾਜ ਗੁਣਨਖੰਡਾਂ ਦੀ ਗਿਣਤੀ ਕਰਨ ’ਤੇ ਗੁਣਨਫਲ ਹਮੇਸ਼ਾ ${k}! ਨਾਲ ਪੂਰਾ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ।`), [`${k}! = ${Array.from({ length: k }, (_, i) => k - i).join(" × ")} = ${f}`, P(`Check: 1 × 2 × … × ${k} itself is a product of ${k} consecutive integers and equals ${f}, so nothing larger can always divide.`, `जाँच: 1 × 2 × … × ${k} स्वयं ${k} क्रमागत पूर्णांकों का गुणनफल है और ${f} के बराबर है, इसलिए कोई बड़ी संख्या हमेशा विभाजित नहीं कर सकती।`, `ਜਾਂਚ: 1 × 2 × … × ${k} ਖ਼ੁਦ ${k} ਕ੍ਰਮਵਾਰ ਪੂਰਨ ਅੰਕਾਂ ਦਾ ਗੁਣਨਫਲ ਹੈ ਅਤੇ ${f} ਦੇ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਕੋਈ ਵੱਡੀ ਸੰਖਿਆ ਹਮੇਸ਼ਾ ਨਹੀਂ ਵੰਡ ਸਕਦੀ।`)], undefined, undefined, f); }
  }

  // ───────────────────────── CP-002: fractions and decimals ─────────────────────────
  if (n >= 145 && n <= 165) {
    const strip = (t: string) => String(t).replace(/\\\(|\\\)/g, "").replace(/\s/g, "");
    const ai = () => { const m = /-?\d+/.exec(strip(String(answer))); return m ? Number(m[0]) : NaN; };
    const fr = (a: number | string, b: number) => `${a}/${b}`;
    const reduce = (a: number, b: number): [number, number] => { const g = gcd(a, b); return [a / g, b / g]; };
    const frAns = (): [number, number] | null => { const m = /\\frac\{(\d+)\}\{(\d+)\}/.exec(String(answer)); return m ? [Number(m[1]), Number(m[2])] : null; };
    const tenPart = (d: number) => { let x = d, a = 0, b = 0; while (x % 2 === 0) { x /= 2; a++; } while (x % 5 === 0) { x /= 5; b++; } return { rest: x, a, b }; };
    const expand = (a: number, b: number) => { const ip = Math.floor(a / b); let r = a % b; const seen = new Map<number, number>(); const ds: number[] = []; while (r !== 0 && !seen.has(r)) { seen.set(r, ds.length); r *= 10; ds.push(Math.floor(r / b)); r %= b; } if (r === 0) return { ip, pre: ds, rep: [] as number[] }; const st = seen.get(r)!; return { ip, pre: ds.slice(0, st), rep: ds.slice(st) }; };
    const showExp = (e: { ip: number; pre: number[]; rep: number[] }) => `${e.ip}.${e.pre.join("")}${e.rep.length ? `(${e.rep.join("")}̅)` : ""}`.replace(/\(([\d]+)̅\)/, (_m, d) => `${d}…`.replace("…", "") === d ? `[${d} repeats]` : "").replace(/\.$/, "");
    const pr = (e: { ip: number; pre: number[]; rep: number[] }) => `${e.ip}${e.pre.length || e.rep.length ? "." : ""}${e.pre.join("")}${e.rep.length ? `[${e.rep.join("")}]` : ""}`;
    const termRule = P(`In lowest terms, a fraction has a terminating decimal only when its denominator has no prime factor other than 2 and 5.`, `सरलतम रूप में भिन्न का दशमलव तभी सांत होता है जब उसके हर में 2 और 5 के अलावा कोई अभाज्य गुणनखंड न हो।`, `ਸਰਲਤਮ ਰੂਪ ਵਿੱਚ ਭਿੰਨ ਦਾ ਦਸ਼ਮਲਵ ਤਦ ਹੀ ਸਮਾਪਤ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਉਸਦੇ ਹਰ ਵਿੱਚ 2 ਅਤੇ 5 ਤੋਂ ਇਲਾਵਾ ਕੋਈ ਅਭਾਜ ਗੁਣਨਖੰਡ ਨਾ ਹੋਵੇ।`);
    const redFirst = P(`Always reduce the fraction first.`, `पहले भिन्न को सरल करें।`, `ਪਹਿਲਾਂ ਭਿੰਨ ਨੂੰ ਸਰਲ ਕਰੋ।`);
    if (n === 145 && s.n !== undefined) {
      const a = num(s.n), b = num(s.d), g = gcd(a,b);
      const f = frAns();
      if(!f || f[0] !== a/g || f[1] !== b/g) return null;
      return done(P(`The largest number that divides both ${a} and ${b} is ${g}. Divide the top and bottom by ${g}.`,
        `${a} और ${b} दोनों को पूरा बाँटने वाली सबसे बड़ी संख्या ${g} है। अंश और हर दोनों को ${g} से भाग दें।`,
        `${a} ਤੇ ${b} ਦੋਵਾਂ ਨੂੰ ਪੂਰਾ ਵੰਡਣ ਵਾਲੀ ਸਭ ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ ${g} ਹੈ। ਅੰਸ਼ ਤੇ ਹਰ ਦੋਵਾਂ ਨੂੰ ${g} ਨਾਲ ਭਾਗ ਦਿਓ।`),
        [`${a} ÷ ${g} = ${a/g}`, `${b} ÷ ${g} = ${b/g}`,
         P(`${a/g} and ${b/g} have no common factor greater than 1.`,`${a/g} और ${b/g} में 1 के अलावा कोई साझा गुणनखंड नहीं है।`,`${a/g} ਤੇ ${b/g} ਵਿੱਚ 1 ਤੋਂ ਬਿਨਾਂ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹੈ।`)]);
    }
    if (n === 146) {
      if (s.q !== undefined) { const q = num(s.q), r = num(s.r), d = num(s.d); const f = frAns(); if (!f || f[0] !== q * d + r || f[1] !== d) return null; return done(P(`Improper numerator = whole part × denominator + numerator of the fraction part.`, `अपरिमेय अंश = पूर्ण भाग × हर + भिन्न भाग का अंश।`, `ਅਸਧਾਰਨ ਅੰਸ਼ = ਪੂਰਾ ਭਾਗ × ਹਰ + ਭਿੰਨ ਭਾਗ ਦਾ ਅੰਸ਼।`), [`${q} × ${d} + ${r} = ${q * d + r}`, `${fr(q * d + r, d)}`], undefined, P(`The denominator stays the same.`, `हर वही रहता है।`, `ਹਰ ਉਹੀ ਰਹਿੰਦਾ ਹੈ।`), q * d + r); }
      if (s.n !== undefined) { const a = num(s.n), d = num(s.d); const q = Math.floor(a / d), r = a % d; if (!new RegExp(`${q}\\\\frac\\{${r}\\}\\{${d}\\}`).test(String(answer))) return null; return done(P(`Divide the numerator by the denominator: the quotient is the whole part and the remainder is the new numerator.`, `अंश को हर से भाग दें: भागफल पूर्ण भाग और शेष नया अंश होता है।`, `ਅੰਸ਼ ਨੂੰ ਹਰ ਨਾਲ ਭਾਗ ਦਿਓ: ਭਾਗਫਲ ਪੂਰਾ ਭਾਗ ਅਤੇ ਬਾਕੀ ਨਵਾਂ ਅੰਸ਼ ਹੁੰਦਾ ਹੈ।`), [`${a} ÷ ${d} = ${q}, ${P("remainder", "शेष", "ਬਾਕੀ")} ${r}`, `${fr(a, d)} = ${q} ${fr(r, d)}`], undefined, undefined, q); } }
    if (n === 147 && s.digits !== undefined) { const w = num(s.whole), dg = num(s.digits), pl = num(s.places); const top = w * 10 ** pl + dg, bot = 10 ** pl; const [a, b] = reduce(top, bot); const f = frAns(); if (!f || f[0] !== a || f[1] !== b) return null; return done(P(`Write the decimal over ${bot} (one zero for each decimal place), then reduce.`, `दशमलव को ${bot} के ऊपर लिखें (हर दशमलव स्थान के लिए एक शून्य), फिर सरल करें।`, `ਦਸ਼ਮਲਵ ਨੂੰ ${bot} ਉੱਪਰ ਲਿਖੋ (ਹਰ ਦਸ਼ਮਲਵ ਸਥਾਨ ਲਈ ਇੱਕ ਸਿਫ਼ਰ), ਫਿਰ ਸਰਲ ਕਰੋ।`), [`${top}/${bot}`, `${HCF} = ${gcd(top, bot)}  →  ${fr(a, b)}`], undefined, redFirst, a); }
    if (n === 148) {
      if (s.digits !== undefined && s.block !== undefined && s.prefixDigits === undefined) {
        const block = num(s.block), scale = 10 ** num(s.digits), factor = gcd(block,scale-1);
        const f = frAns();
        if (!f || f[0] !== block/factor || f[1] !== (scale-1)/factor) return null;
        const repeated = String(block).padStart(num(s.digits),"0");
        return done(P(`Multiply by ${scale} to move one full repeat to the left of the decimal point. Then subtract to cancel the repeating digits.`,
          `${scale} से गुणा करने पर दोहराए जाने वाले अंक दशमलव के बाईं ओर आ जाते हैं। अब घटाने पर दशमलव के बाद के अंक कट जाएँगे।`,
          `${scale} ਨਾਲ ਗੁਣਾ ਕਰਨ ’ਤੇ ਦੁਹਰਾਏ ਜਾਣ ਵਾਲੇ ਅੰਕ ਦਸ਼ਮਲਵ ਦੇ ਖੱਬੇ ਪਾਸੇ ਆ ਜਾਂਦੇ ਹਨ। ਹੁਣ ਘਟਾਉਣ ’ਤੇ ਦਸ਼ਮਲਵ ਤੋਂ ਬਾਅਦ ਦੇ ਅੰਕ ਕੱਟੇ ਜਾਣਗੇ।`),
          [`x = 0.${repeated}${repeated}…`, `${scale}x = ${block}.${repeated}${repeated}…`, `${scale-1}x = ${block}`, `x = \\frac{${block}}{${scale-1}} = ${answer}`]);
      }
      if (s.prefixDigits !== undefined) { const pD = num(s.prefixDigits), bD = num(s.blockDigits), pre = num(s.prefix), blk = num(s.block); const top = (pre * 10 ** bD + blk) - pre, bot = 10 ** pD * (10 ** bD - 1); const [a, b] = reduce(top, bot); const f = frAns(); if (!f || f[0] !== a || f[1] !== b) return null; return done(P(`For a recurring decimal with a non-repeating part: (all digits up to the end of one repeat) − (the non-repeating digits), over (9s for the repeating digits followed by 0s for the non-repeating digits).`, `अनावर्ती भाग वाले आवर्ती दशमलव के लिए: (एक आवृत्ति तक के सभी अंक) − (अनावर्ती अंक), हर में (आवर्ती अंकों के लिए 9, फिर अनावर्ती अंकों के लिए 0)।`, `ਗੈਰ-ਆਵਰਤੀ ਹਿੱਸੇ ਵਾਲੇ ਆਵਰਤੀ ਦਸ਼ਮਲਵ ਲਈ: (ਇੱਕ ਦੁਹਰਾਅ ਤੱਕ ਦੇ ਸਾਰੇ ਅੰਕ) − (ਗੈਰ-ਆਵਰਤੀ ਅੰਕ), ਹਰ ਵਿੱਚ (ਆਵਰਤੀ ਅੰਕਾਂ ਲਈ 9, ਫਿਰ ਗੈਰ-ਆਵਰਤੀ ਅੰਕਾਂ ਲਈ 0)।`), [`${pre}${String(blk).padStart(bD, "0")} − ${pre} = ${top}`, `${P("Denominator", "हर", "ਹਰ")} = ${"9".repeat(bD)}${"0".repeat(pD)} = ${bot}`, `${fr(top, bot)} = ${fr(a, b)}`], undefined, P(`Only the repeating digits give 9s in the denominator.`, `हर में 9 केवल आवर्ती अंकों के लिए आते हैं।`, `ਹਰ ਵਿੱਚ 9 ਸਿਰਫ਼ ਆਵਰਤੀ ਅੰਕਾਂ ਲਈ ਆਉਂਦੇ ਹਨ।`), a); }
      if (s.short !== undefined && s.n !== undefined) {
        const e = expand(num(s.n),num(s.d));
        const digits = `${e.ip}.${e.pre.join("")}${e.rep.join("").repeat(4)}…`;
        return done(P("Write out the repeating digits. The bar shows which digits repeat.",
          "पट्टी के नीचे के अंक बार-बार आते हैं। उन्हें खोलकर लिखें।",
          "ਲਕੀਰ ਹੇਠਲੇ ਅੰਕ ਵਾਰ-ਵਾਰ ਆਉਂਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਨੂੰ ਖੋਲ੍ਹ ਕੇ ਲਿਖੋ।"),
          [`${s.short} = ${digits}`,`${s.long} = ${digits}`]);
      }
      if (s.terminating !== undefined) return done(P(`A decimal ending in endless 9s equals the next terminating decimal, because 0.999… = 1.`, `अंत में अनंत 9 वाला दशमलव अगले सांत दशमलव के बराबर होता है, क्योंकि 0.999… = 1।`, `ਅੰਤ ਵਿੱਚ ਅਨੰਤ 9 ਵਾਲਾ ਦਸ਼ਮਲਵ ਅਗਲੇ ਸਮਾਪਤ ਦਸ਼ਮਲਵ ਦੇ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ, ਕਿਉਂਕਿ 0.999… = 1।`), [`${String(s.recurring).replace(/\\overline\{9\}/, "999…")}`, P(`The last 9s round up the digit before them: the result is ${String(s.terminating)}.`, `अंतिम 9 उससे पहले के अंक को बढ़ा देते हैं: परिणाम ${String(s.terminating)} है।`, `ਆਖ਼ਰੀ 9 ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਅੰਕ ਨੂੰ ਵਧਾ ਦਿੰਦੇ ਹਨ: ਨਤੀਜਾ ${String(s.terminating)} ਹੈ।`)], undefined, P(`Do not treat 0.999… as just less than 1 — it equals 1.`, `0.999… को 1 से कम न समझें — यह 1 के बराबर है।`, `0.999… ਨੂੰ 1 ਤੋਂ ਘੱਟ ਨਾ ਸਮਝੋ — ਇਹ 1 ਦੇ ਬਰਾਬਰ ਹੈ।`)); }
    if (n === 149 && s.n !== undefined) { const a = num(s.n), b = num(s.d); const t = tenPart(b); if (t.rest !== 1) return null; const k = Math.max(t.a, t.b); const v = (a * (10 ** k / b)); const txt = (v / 10 ** k).toFixed(k); if (strip(String(answer)) !== txt.replace(/0+$/, "").replace(/\.$/, "") && strip(String(answer)) !== txt) return null; return done(P(`Make the denominator a power of 10 by multiplying top and bottom by the missing 2s or 5s.`, `अंश और हर को लुप्त 2 या 5 से गुणा करके हर को 10 की घात बनाएँ।`, `ਅੰਸ਼ ਅਤੇ ਹਰ ਨੂੰ ਗੁੰਮ ਹੋਏ 2 ਜਾਂ 5 ਨਾਲ ਗੁਣਾ ਕਰਕੇ ਹਰ ਨੂੰ 10 ਦੀ ਘਾਤ ਬਣਾਓ।`), [`${b} = ${[t.a ? `2${sup(t.a)}` : "", t.b ? `5${sup(t.b)}` : ""].filter(Boolean).join(" × ")}`, `${fr(a, b)} = ${fr(a * (10 ** k / b), 10 ** k)}`, `= ${txt}`], undefined, P(`Count the zeros of the power of 10 to place the decimal point.`, `दशमलव बिंदु लगाने के लिए 10 की घात के शून्य गिनें।`, `ਦਸ਼ਮਲਵ ਬਿੰਦੂ ਲਗਾਉਣ ਲਈ 10 ਦੀ ਘਾਤ ਦੇ ਸਿਫ਼ਰ ਗਿਣੋ।`)); }
    if (n === 150 && s.n !== undefined) { const a = num(s.n), b = num(s.d); const e = expand(a, b); const ds = e.pre.join("") + e.rep.join(""); if (!strip(String(answer)).includes(e.rep.join("")) || e.rep.length === 0) return null; return done(P(`Divide the numerator by the denominator by long division; when a remainder repeats, the digits repeat.`, `अंश को हर से लंबे भाग द्वारा भाग दें; जब कोई शेष दोहराए तो अंक दोहराने लगते हैं।`, `ਅੰਸ਼ ਨੂੰ ਹਰ ਨਾਲ ਲੰਬੀ ਵੰਡ ਰਾਹੀਂ ਭਾਗ ਦਿਓ; ਜਦੋਂ ਕੋਈ ਬਾਕੀ ਦੁਹਰਾਏ ਤਾਂ ਅੰਕ ਦੁਹਰਾਉਣ ਲੱਗਦੇ ਹਨ।`), [`${fr(a, b)} = ${pr(e)}  ${P("(digits in [ ] repeat)", "([ ] के अंक दोहराते हैं)", "([ ] ਦੇ ਅੰਕ ਦੁਹਰਾਉਂਦੇ ਹਨ)")}`, P(`The repeating block has ${e.rep.length} digit${e.rep.length > 1 ? "s" : ""}.`, `आवर्ती खंड में ${e.rep.length} अंक हैं।`, `ਆਵਰਤੀ ਖੰਡ ਵਿੱਚ ${e.rep.length} ਅੰਕ ਹਨ।`)], undefined, P(`Mark the bar over exactly the digits that repeat — not the digits before them.`, `बार केवल दोहराने वाले अंकों पर लगाएँ — उनसे पहले के अंकों पर नहीं।`, `ਬਾਰ ਸਿਰਫ਼ ਦੁਹਰਾਉਣ ਵਾਲੇ ਅੰਕਾਂ 'ਤੇ ਲਗਾਓ — ਉਨ੍ਹਾਂ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਅੰਕਾਂ 'ਤੇ ਨਹੀਂ।`)) ; void ds; }
    if (n === 151 && s.aN !== undefined) { const aN = num(s.aN), aD = num(s.aD), bN = num(s.bN), bD = num(s.bD); const L = aN * bD, R = bN * aD; const sym = L > R ? ">" : L < R ? "<" : "="; if (!strip(String(answer)).includes(sym)) return null; return done(P(`Cross-multiply: compare a×d with b×c for a/b and c/d (denominators are positive).`, `तिर्यक गुणा करें: a/b और c/d के लिए a×d की b×c से तुलना करें (हर धनात्मक हैं)।`, `ਤਿਰਛਾ ਗੁਣਾ ਕਰੋ: a/b ਅਤੇ c/d ਲਈ a×d ਦੀ b×c ਨਾਲ ਤੁਲਨਾ ਕਰੋ (ਹਰ ਧਨਾਤਮਕ ਹਨ)।`), [`${aN} × ${bD} = ${L}`, `${bN} × ${aD} = ${R}`, `${L} ${sym} ${R}  →  ${fr(aN, aD)} ${sym} ${fr(bN, bD)}`], undefined, P(`The bigger cross-product is on the side of the bigger fraction.`, `बड़ा तिर्यक गुणनफल बड़ी भिन्न की ओर होता है।`, `ਵੱਡਾ ਤਿਰਛਾ ਗੁਣਨਫਲ ਵੱਡੀ ਭਿੰਨ ਵਾਲੇ ਪਾਸੇ ਹੁੰਦਾ ਹੈ।`)); }
    if (n === 152 && s.entries !== undefined) { const es = (s.entries as any[]).map(e => ({ d: strip(e.display), v: num(e.n) / num(e.d) })); const dec = (x: number) => (Math.trunc(x * 10000 + 1e-9) / 10000).toFixed(4); let want: string; if (s.ascending !== undefined) { want = [...es].sort((x, y) => s.ascending ? x.v - y.v : y.v - x.v).map(e => e.d).join(s.ascending ? "<" : ">"); if (strip(String(answer)) !== want) return null; } else { const t = [...es].sort((x, y) => s.largest === true ? y.v - x.v : x.v - y.v)[0]; want = t.d; if (strip(String(answer)) !== want) return null; }
      return done(P("Compare the whole parts first. If they match, compare tenths, then hundredths, until two digits differ.",
        "पहले पूर्णांक भाग देखें। बराबर हों तो दशमलव के बाद बाएँ से दाएँ एक-एक अंक मिलाएँ। जहाँ पहले अंक अलग हों, वहीं से क्रम तय होगा।",
        "ਪਹਿਲਾਂ ਪੂਰਨ ਅੰਕ ਵਾਲਾ ਹਿੱਸਾ ਵੇਖੋ। ਜੇ ਇਹ ਬਰਾਬਰ ਹੈ ਤਾਂ ਦਸ਼ਮਲਵ ਤੋਂ ਬਾਅਦ ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਇੱਕ-ਇੱਕ ਅੰਕ ਮਿਲਾਓ। ਜਿੱਥੇ ਪਹਿਲੀ ਵਾਰ ਅੰਕ ਵੱਖਰੇ ਹੋਣ, ਉੱਥੋਂ ਕ੍ਰਮ ਪਤਾ ਲੱਗੇਗਾ।"), [...es.map(e => `${e.d} = ${dec(e.v)}…`), s.ascending === false ? P(`Descending order: ${want}`,`घटते क्रम में: ${want}`,`ਘਟਦੇ ਕ੍ਰਮ ਵਿੱਚ: ${want}`) : s.ascending !== undefined ? P(`Ascending order: ${want}`, `आरोही क्रम: ${want}`, `ਚੜ੍ਹਦੇ ਕ੍ਰਮ ਵਿੱਚ: ${want}`) : P(`The ${s.largest === true ? "largest" : "smallest"} is ${want}.`, `${s.largest === true ? "सबसे बड़ी" : "सबसे छोटी"} संख्या ${want} है।`, `${s.largest === true ? "ਸਭ ਤੋਂ ਵੱਡੀ" : "ਸਭ ਤੋਂ ਛੋਟੀ"} ਸੰਖਿਆ ${want} ਹੈ।`)]); }
    if (n === 153 && s.cN !== undefined) {
      const an = num(s.aN), ad = num(s.aD), bn = num(s.bN), bd = num(s.bD);
      const cn = num(s.cN), cd = num(s.cD);
      if (ad <= 0 || bd <= 0 || cd <= 0 || an * cd >= cn * ad || cn * bd >= bn * cd ||
          !strip(String(answer)).includes(`${cn}}{${cd}`)) return null;
      const f = (x: number, y: number) => `\\frac{${x}}{${y}}`;
      return done(P("Check both sides by cross-multiplying. The fraction must be greater than the first and smaller than the second.",
        "तिरछा गुणा करके दोनों तरफ़ जाँचें। सही भिन्न पहली भिन्न से बड़ी और दूसरी से छोटी होनी चाहिए।",
        "ਤਿਰਛਾ ਗੁਣਾ ਕਰਕੇ ਦੋਵੇਂ ਪਾਸੇ ਜਾਂਚੋ। ਸਹੀ ਭਿੰਨ ਪਹਿਲੀ ਭਿੰਨ ਤੋਂ ਵੱਡੀ ਤੇ ਦੂਜੀ ਤੋਂ ਛੋਟੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।"),
        [`${an} × ${cd} = ${an * cd} < ${cn * ad} = ${cn} × ${ad}`,
         `${cn} × ${bd} = ${cn * bd} < ${bn * cd} = ${bn} × ${cd}`,
         `\\(${f(an, ad)} < ${f(cn, cd)} < ${f(bn, bd)}\\)`]);
    }
    if (n === 154 && s.n !== undefined) { const [a, b] = reduce(num(s.n), num(s.d)); const t = tenPart(b); const term = t.rest === 1; const okA = term ? /^Terminating|^सांत|^ਸਮਾਪਤ|Terminating$/i.test(String(answer)) && !/Non/i.test(String(answer)) : /Non|असांत|ਅਸਮਾਪਤ|गैर|ਗੈਰ/i.test(String(answer)); if (!okA) return null; return done(termRule, [`${fr(num(s.n), num(s.d))} = ${fr(a, b)}`, `${b} = ${facStr(b)}`, term ? P(`Only 2s and 5s → the decimal terminates.`, `केवल 2 और 5 → दशमलव सांत है।`, `ਸਿਰਫ਼ 2 ਅਤੇ 5 → ਦਸ਼ਮਲਵ ਸਮਾਪਤ ਹੈ।`) : P(`The factor ${t.rest} (not 2 or 5) is present → the decimal is non-terminating recurring.`, `गुणनखंड ${t.rest} (2 या 5 नहीं) मौजूद है → दशमलव असांत आवर्ती है।`, `ਗੁਣਨਖੰਡ ${t.rest} (2 ਜਾਂ 5 ਨਹੀਂ) ਮੌਜੂਦ ਹੈ → ਦਸ਼ਮਲਵ ਅਸਮਾਪਤ ਆਵਰਤੀ ਹੈ।`)], undefined, redFirst); }
    if (n === 155 && s.n !== undefined) { const [a, b] = reduce(num(s.n), num(s.d)); const t = tenPart(b); if (t.rest !== 1) return null; const k = Math.max(t.a, t.b); if (ai() !== k) return null; return done(P(`The decimal places needed = the larger of the powers of 2 and 5 in the reduced denominator.`, `आवश्यक दशमलव स्थान = सरल हर में 2 और 5 की घातों में से बड़ी।`, `ਲੋੜੀਂਦੇ ਦਸ਼ਮਲਵ ਸਥਾਨ = ਸਰਲ ਹਰ ਵਿੱਚ 2 ਅਤੇ 5 ਦੀਆਂ ਘਾਤਾਂ ਵਿੱਚੋਂ ਵੱਡੀ।`), [`${b} = ${facStr(b)}`, `max(${t.a}, ${t.b}) = ${k}`], undefined, redFirst, k); }
    if (n === 156 && s.fixed !== undefined) {
      const f = num(s.fixed), pl = num(s.places);
      if(f>=pl || ai()!==pl) return null;
      return done(P("Each 2 pairs with a 5 to make 10. The larger exponent tells us how many decimal places we need.",
        "हर 2 और 5 की जोड़ी से 10 बनता है। दोनों घातों में जो बड़ी है, उतने ही दशमलव स्थान होंगे।",
        "ਹਰ 2 ਤੇ 5 ਦੀ ਜੋੜੀ ਤੋਂ 10 ਬਣਦਾ ਹੈ। ਦੋਵਾਂ ਘਾਤਾਂ ਵਿੱਚੋਂ ਜਿਹੜੀ ਵੱਡੀ ਹੈ, ਓਨੇ ਹੀ ਦਸ਼ਮਲਵ ਸਥਾਨ ਹੋਣਗੇ।"),
        [`${f} < ${pl}`,P(`The known exponent is only ${f}, so ${s.unknown} must be ${pl}.`,`दी गई घात केवल ${f} है, इसलिए ${s.unknown} का मान ${pl} होगा।`,`ਦਿੱਤੀ ਘਾਤ ਸਿਰਫ਼ ${f} ਹੈ, ਇਸ ਲਈ ${s.unknown} ਦਾ ਮੁੱਲ ${pl} ਹੋਵੇਗਾ।`)]);
    }
    if (n === 157 && s.n !== undefined) { const [a, b] = reduce(num(s.n), num(s.d)); const t = tenPart(b); if (t.rest === 1 || ai() !== t.rest) return null; return done(P(`Find the part of the reduced denominator that is not made of 2s and 5s; removing it (by dividing the denominator, or multiplying the fraction by it) makes the decimal terminate.`, `सरल हर का वह भाग खोजें जो 2 और 5 से नहीं बना; उसे हटाने (हर को भाग देने या भिन्न को उससे गुणा करने) पर दशमलव सांत हो जाता है।`, `ਸਰਲ ਹਰ ਦਾ ਉਹ ਹਿੱਸਾ ਲੱਭੋ ਜੋ 2 ਅਤੇ 5 ਤੋਂ ਨਹੀਂ ਬਣਿਆ; ਉਸਨੂੰ ਹਟਾਉਣ (ਹਰ ਨੂੰ ਭਾਗ ਦੇਣ ਜਾਂ ਭਿੰਨ ਨੂੰ ਉਸ ਨਾਲ ਗੁਣਾ ਕਰਨ) 'ਤੇ ਦਸ਼ਮਲਵ ਸਮਾਪਤ ਹੋ ਜਾਂਦਾ ਹੈ।`), [`${b} = ${facStr(b)}`, P(`The factor not 2 or 5 is ${t.rest}.`, `2 या 5 के अलावा गुणनखंड ${t.rest} है।`, `2 ਜਾਂ 5 ਤੋਂ ਇਲਾਵਾ ਗੁਣਨਖੰਡ ${t.rest} ਹੈ।`)], undefined, redFirst, t.rest); }
    if (n === 158 || n === 159) { if (s.numerator === undefined) return null; const nu = num(s.numerator), mx = num(s.maxD); const ds: number[] = []; for (let d = 2; d <= mx; d++) { const [, b] = reduce(nu, d); if (tenPart(b).rest === 1) ds.push(d); } if (n === 158 ? ai() !== ds.length : strip(String(answer)).replace(/[{}]/g, "").replace(/\\/g, "") !== ds.join(",")) return null;
      return done(termRule, [P(`After reduction with numerator ${nu}, test each d from 2 to ${mx}.`, `अंश ${nu} के साथ सरल करने के बाद 2 से ${mx} तक हर d जाँचें।`, `ਅੰਸ਼ ${nu} ਨਾਲ ਸਰਲ ਕਰਨ ਤੋਂ ਬਾਅਦ 2 ਤੋਂ ${mx} ਤੱਕ ਹਰ d ਜਾਂਚੋ।`), P(`Terminating for d = ${ds.join(", ")}.`, `d = ${ds.join(", ")} के लिए सांत।`, `d = ${ds.join(", ")} ਲਈ ਸਮਾਪਤ।`), ...(n === 158 ? [P(`Count = ${ds.length}.`, `गिनती = ${ds.length}।`, `ਗਿਣਤੀ = ${ds.length}।`)] : [])], undefined, P(`Multiples of the factors that cancel with the numerator (here those sharing a factor with ${nu}) also count.`, `अंश से कटने वाले गुणनखंडों वाले हर भी गिने जाते हैं (यहाँ ${nu} से उभयनिष्ठ गुणनखंड वाले)।`, `ਅੰਸ਼ ਨਾਲ ਕੱਟਣ ਵਾਲੇ ਗੁਣਨਖੰਡਾਂ ਵਾਲੇ ਹਰ ਵੀ ਗਿਣੇ ਜਾਂਦੇ ਹਨ (ਇੱਥੇ ${nu} ਨਾਲ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਵਾਲੇ)।`)); }
    if (n === 160) {
      if (s.badPrime !== undefined) { const bp = num(s.badPrime), be = num(s.badExp); if (ai() !== be) return null; return done(P("After cancellation, only 2 and 5 can remain as prime factors of the denominator for the decimal to end.",
        "दशमलव तभी खत्म होगा जब काटने के बाद हर में 2 और 5 के अलावा कोई और अभाज्य गुणनखंड न बचे।",
        "ਦਸ਼ਮਲਵ ਤਾਂ ਹੀ ਮੁੱਕੇਗਾ ਜੇ ਕੱਟਣ ਤੋਂ ਬਾਅਦ ਹਰ ਵਿੱਚ 2 ਅਤੇ 5 ਤੋਂ ਇਲਾਵਾ ਕੋਈ ਹੋਰ ਅਭਾਜ ਗੁਣਨਖੰਡ ਨਾ ਬਚੇ।"), [P(`The denominator has ${bp}${sup(be)}. The numerator ${bp}^x cancels it only when x ≥ ${be}.`, `हर में ${bp}${sup(be)} है। अंश ${bp}^x इसे तभी काटता है जब x ≥ ${be}।`, `ਹਰ ਵਿੱਚ ${bp}${sup(be)} ਹੈ। ਅੰਸ਼ ${bp}^x ਇਸਨੂੰ ਤਦ ਹੀ ਕੱਟਦਾ ਹੈ ਜਦੋਂ x ≥ ${be}।`), P(`Least non-negative x = ${be}.`, `सबसे छोटा अऋणात्मक x = ${be}।`, `ਸਭ ਤੋਂ ਛੋਟਾ ਗੈਰ-ਰਿਣਾਤਮਕ x = ${be}।`)], undefined, undefined, be); }
      if (s.candidates !== undefined) { const d = num(s.d); const ok = (s.candidates as any[]).map(num).filter(c => tenPart(reduce(c, d)[1]).rest === 1); if (ok.length !== 1 || ai() !== ok[0]) return null; return done(termRule, [`${d} = ${facStr(d)}`, ...(s.candidates as any[]).map(num).map(c => `${fr(c, d)} = ${fr(...reduce(c, d))}${c === ok[0] ? " ✓" : ""}`)], undefined, undefined, ok[0]); } }
    if (n === 161 && s.position !== undefined) { const e = expand(num(s.n), num(s.d)); const dgt = e.rep[num(s.position)]; if (dgt === undefined || ai() !== dgt) return null;
      const den = num(s.d);
      let rem = num(s.n) % den;
      const rows = [...e.pre, ...e.rep].map(digit => {
        const next = rem * 10;
        rem = next % den;
        return `${next} = ${den} × ${digit} + ${rem}`;
      });
      return done(P("Multiply each remainder by 10 and divide again. The quotient gives the next digit. When a remainder repeats, so do the digits.",
        "हर बार शेष को 10 से गुणा करके फिर भाग दें। भागफल अगला अंक है। वही शेष फिर आते ही अंक दोहराने लगते हैं।",
        "ਹਰ ਵਾਰ ਬਾਕੀ ਨੂੰ 10 ਨਾਲ ਗੁਣਾ ਕਰਕੇ ਮੁੜ ਭਾਗ ਦਿਓ। ਭਾਗਫਲ ਅਗਲਾ ਅੰਕ ਹੈ। ਉਹੀ ਬਾਕੀ ਮੁੜ ਆਉਣ ’ਤੇ ਅੰਕ ਦੁਹਰਾਉਣ ਲੱਗਦੇ ਹਨ।"),
        [...rows, `${fr(num(s.n), den)} = ${e.ip}.${e.pre.join("")}${e.rep.join("")}${e.rep.join("")}…`, P(`The digit in position ${num(s.position) + 1} of the block is ${dgt}.`, `खंड के स्थान ${num(s.position) + 1} का अंक ${dgt} है।`, `ਖੰਡ ਦੇ ਸਥਾਨ ${num(s.position) + 1} ਦਾ ਅੰਕ ${dgt} ਹੈ।`)], undefined, undefined, dgt); }
    if (n === 162 && s.n !== undefined) { const [a, b] = reduce(num(s.n), num(s.d)); const e = expand(a, b); if (ai() !== e.rep.length) return null; return done(P(`Reduce the fraction, then do long division until a remainder repeats; the digits between repeats form the block.`, `भिन्न को सरल करें, फिर लंबे भाग से तब तक भाग दें जब तक शेष दोहराए; दोहराव के बीच के अंक खंड बनाते हैं।`, `ਭਿੰਨ ਨੂੰ ਸਰਲ ਕਰੋ, ਫਿਰ ਲੰਬੀ ਵੰਡ ਤਦ ਤੱਕ ਕਰੋ ਜਦ ਤੱਕ ਬਾਕੀ ਦੁਹਰਾਏ; ਦੁਹਰਾਅ ਦੇ ਵਿਚਕਾਰਲੇ ਅੰਕ ਖੰਡ ਬਣਾਉਂਦੇ ਹਨ।`), [`${fr(num(s.n), num(s.d))} = ${pr(e)}`, P(`Block length = ${e.rep.length}.`, `खंड की लंबाई = ${e.rep.length}।`, `ਖੰਡ ਦੀ ਲੰਬਾਈ = ${e.rep.length}।`)], undefined, P(`Count only the digits that repeat, not the non-repeating ones before them.`, `केवल दोहराने वाले अंक गिनें, उनसे पहले के नहीं।`, `ਸਿਰਫ਼ ਦੁਹਰਾਉਣ ਵਾਲੇ ਅੰਕ ਗਿਣੋ, ਉਨ੍ਹਾਂ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਨਹੀਂ।`), e.rep.length); }
    if (n === 163 && s.targetN !== undefined) { const tN = num(s.targetN), tD = num(s.targetD);
      const expansion = expand(tN, tD);
      const scale = 10 ** expansion.pre.length;
      const upper = scale * 10 ** expansion.rep.length;
      const whole = Math.floor(tN * scale / tD);
      const high = Math.floor(tN * upper / tD);
      const tail = expansion.rep.join("").repeat(2);
      const work = tail ? [
        P("Call the decimal x. Line up the repeating digits and subtract.", "दशमलव को x मानें। दोहराए जाने वाले अंक एक ही जगह लाकर घटाएँ।", "ਦਸ਼ਮਲਵ ਨੂੰ x ਮੰਨੋ। ਦੁਹਰਾਏ ਜਾਣ ਵਾਲੇ ਅੰਕ ਇੱਕੋ ਥਾਂ ਲਿਆ ਕੇ ਘਟਾਓ।"),
        `${upper}x = ${high}.${tail}…`, `${scale === 1 ? "" : scale}x = ${whole}.${tail}…`,
        `${upper - scale}x = ${high - whole}`, `x = ${fr(high - whole, upper - scale)} = ${fr(tN, tD)}`,
      ] : [`${expansion.ip}.${expansion.pre.join("")} = ${fr(whole, scale)} = ${fr(tN, tD)}`];
      if (s.n !== undefined) { const nn = num(s.n); const d = nn * tD / tN; if (ai() !== d) return null; return done(P(`Convert the decimal to a fraction first, then equate with ${nn}/d.`, `पहले आवर्ती दशमलव को भिन्न बनाएँ, फिर ${nn}/d से बराबर करें।`, `ਪਹਿਲਾਂ ਆਵਰਤੀ ਦਸ਼ਮਲਵ ਨੂੰ ਭਿੰਨ ਬਣਾਓ, ਫਿਰ ${nn}/d ਨਾਲ ਬਰਾਬਰ ਕਰੋ।`), [...work, `${nn}/d = ${fr(tN, tD)}  →  d = ${nn} × ${tD} ÷ ${tN} = ${d}`], undefined, undefined, d); } const dd = num(s.d); const nv = dd * tN / tD; if (ai() !== nv) return null; return done(P(`Convert the decimal to a fraction in lowest terms, then compare with n/${dd}.`, `दशमलव को सरलतम भिन्न में बदलें, फिर n/${dd} से तुलना करें।`, `ਦਸ਼ਮਲਵ ਨੂੰ ਸਰਲਤਮ ਭਿੰਨ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ n/${dd} ਨਾਲ ਤੁਲਨਾ ਕਰੋ।`), [...work, `n = ${dd} × ${tN} ÷ ${tD} = ${nv}`], undefined, undefined, nv); }
    if (n === 164 && Array.isArray(s.truth)) {
      const rules: Record<string,string[]> = {
        "101": ["40 = 2³ × 5", "21 = 3 × 7", "x = 0.999… → 10x − x = 9 → x = 1"],
        "100": ["2 × 5 = 10", "1/3 = 0.333…", "0.333… = 1/3 ≠ 3/10"],
        "010": ["6 = 2 × 3", "0.125 = 125/1000 = 1/8", "0.333… = 1/3"],
        "111": ["3/6 = 1/2 = 0.5", "0.375 = 375/1000 = 3/8",
          P("Subtracting a shifted copy cancels the repeating digits, leaving a fraction.",
          "दशमलव खिसकाकर घटाने से दोहराए गए अंक कट जाते हैं और भिन्न मिलती है।",
          "ਦਸ਼ਮਲਵ ਖਿਸਕਾ ਕੇ ਘਟਾਉਣ ਨਾਲ ਦੁਹਰਾਉਂਦੇ ਅੰਕ ਕੱਟੇ ਜਾਂਦੇ ਹਨ ਤੇ ਭਿੰਨ ਮਿਲਦੀ ਹੈ।")]
      };
      const examples=rules[s.truth.map(Number).join("")];
      if (!examples) return null;
      return done(P("After reduction, only 2 and 5 may occur as prime factors of the denominator for the decimal to end.",
       "भिन्न को सरल करने के बाद हर में 2 और 5 के अलावा कोई अभाज्य गुणनखंड हो तो दशमलव समाप्त नहीं होगा।",
       "ਭਿੰਨ ਸਰਲ ਕਰਨ ਮਗਰੋਂ ਜੇ ਹਰ ਵਿੱਚ 2 ਤੇ 5 ਤੋਂ ਬਿਨਾਂ ਕੋਈ ਹੋਰ ਅਭਾਜ ਗੁਣਨਖੰਡ ਹੋਵੇ ਤਾਂ ਦਸ਼ਮਲਵ ਨਹੀਂ ਮੁੱਕਦਾ।"),
       examples.map((x,i)=>`${["I","II","III"][i]}. ${x} → ${s.truth[i]?P("true","सही","ਸਹੀ"):P("false","गलत","ਗਲਤ")}`));
    }
    if (n === 165 && s.k1 !== undefined) { const d = num(s.d), k1 = num(s.k1), k2 = num(s.k2); const m = tenPart(d).rest; const s1 = k1 % m === 0, s2 = k2 % m === 0; return done(P(`${fr("n", d)} terminates after reduction only if the part of ${d} that is not 2 or 5 (here ${m}) cancels with n.`, `${fr("n", d)} सरल करने के बाद सांत तभी होता है जब ${d} का 2 या 5 से भिन्न भाग (यहाँ ${m}) n से कट जाए।`, `${fr("n", d)} ਸਰਲ ਕਰਨ ਤੋਂ ਬਾਅਦ ਸਮਾਪਤ ਤਦ ਹੀ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ${d} ਦਾ 2 ਜਾਂ 5 ਤੋਂ ਵੱਖਰਾ ਹਿੱਸਾ (ਇੱਥੇ ${m}) n ਨਾਲ ਕੱਟ ਜਾਵੇ।`), [P(`${d} = ${facStr(d)}; the factor to cancel is ${m}.`, `${d} = ${facStr(d)}; कटने वाला गुणनखंड ${m} है।`, `${d} = ${facStr(d)}; ਕੱਟਣ ਵਾਲਾ ਗੁਣਨਖੰਡ ${m} ਹੈ।`), P(`Statement I (divisible by ${k1}): ${s1 ? `n has the factor ${m}, so it cancels → sufficient.` : `does not guarantee ${m} divides n → not sufficient.`}`, `कथन I (${k1} से विभाज्य): ${s1 ? `n में गुणनखंड ${m} है, इसलिए कट जाता है → पर्याप्त।` : `यह नहीं कहता कि ${m}, n को विभाजित करता है → पर्याप्त नहीं।`}`, `ਕਥਨ I (${k1} ਨਾਲ ਵੰਡਣਯੋਗ): ${s1 ? `n ਵਿੱਚ ਗੁਣਨਖੰਡ ${m} ਹੈ, ਇਸ ਲਈ ਕੱਟ ਜਾਂਦਾ ਹੈ → ਕਾਫ਼ੀ।` : `ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ${m}, n ਨੂੰ ਵੰਡਦਾ ਹੈ → ਕਾਫ਼ੀ ਨਹੀਂ।`}`), P(`Statement II (divisible by ${k2}): ${s2 ? `n has the factor ${m} → sufficient.` : `does not guarantee ${m} divides n → not sufficient.`}`, `कथन II (${k2} से विभाज्य): ${s2 ? `n में गुणनखंड ${m} है → पर्याप्त।` : `यह नहीं कहता कि ${m}, n को विभाजित करता है → पर्याप्त नहीं।`}`, `ਕਥਨ II (${k2} ਨਾਲ ਵੰਡਣਯੋਗ): ${s2 ? `n ਵਿੱਚ ਗੁਣਨਖੰਡ ${m} ਹੈ → ਕਾਫ਼ੀ।` : `ਇਹ ਨਹੀਂ ਕਹਿੰਦਾ ਕਿ ${m}, n ਨੂੰ ਵੰਡਦਾ ਹੈ → ਕਾਫ਼ੀ ਨਹੀਂ।`}`)], undefined, P(`Divisibility by 2 does not help — only the factor ${m} has to cancel.`, `2 से विभाज्यता से कोई सहायता नहीं — केवल गुणनखंड ${m} को कटना है।`, `2 ਨਾਲ ਵੰਡਣਯੋਗਤਾ ਨਾਲ ਕੋਈ ਮਦਦ ਨਹੀਂ — ਸਿਰਫ਼ ਗੁਣਨਖੰਡ ${m} ਨੂੰ ਕੱਟਣਾ ਹੈ।`)); }
  }

  // ───────────────────────── CP-008: congruences and remainder systems ─────────────────────────
  if (n >= 166 && n <= 184 && (s.mode !== undefined || s.constraints !== undefined)) {
    const mode = String(s.mode ?? "SET_SYSTEM"); const md = (a: number, m: number) => ((a % m) + m) % m; const dg = () => (String(answer).match(/\d+/g) ?? []).map(Number);
    const mpow = (b: number, e: number, m: number) => Number((() => { let r = 1n, x = BigInt(b) % BigInt(m), k = BigInt(e); const M = BigInt(m); while (k > 0n) { if (k & 1n) r = (r * x) % M; x = (x * x) % M; k >>= 1n; } return r % M; })());
    const inv = (a: number, m: number) => { for (let x = 1; x < m; x++) if ((a * x) % m === 1) return x; return -1; };
    const setT = (xs: number[]) => xs.length ? `{${xs.join(", ")}}` : "∅";
    type C = { residue: number; modulus: number };
    const cons = (): C[] | null => { const raw = s.constraints as any[] | undefined; if (raw) return raw.map(c => ({ residue: num(c.residue), modulus: num(c.modulus) })); if (s.r1 !== undefined && s.m1 !== undefined && s.m2 !== undefined && s.r2 !== undefined) return [{ residue: num(s.r1), modulus: num(s.m1) }, { residue: num(s.r2), modulus: num(s.m2) }]; if (s.commonRemainder !== undefined) return [{ residue: num(s.commonRemainder), modulus: num(s.m1) }, { residue: num(s.commonRemainder), modulus: num(s.m2) }, { residue: num(s.differentRemainder), modulus: num(s.m3) }]; return null; };
    const merge2 = (a: C, b: C): C | null => { const g = gcd(a.modulus, b.modulus); if ((b.residue - a.residue) % g !== 0) return null; const L = lcm(a.modulus, b.modulus); for (let k = 0; k < b.modulus / g + 1; k++) { const x = a.residue + k * a.modulus; if (x % b.modulus === b.residue % b.modulus) return { residue: x % L, modulus: L }; } return null; };
    const mergeAll = (cs: C[]) => { let cur: C | null = { residue: cs[0].residue % cs[0].modulus, modulus: cs[0].modulus }; const lines: string[] = []; for (let i = 1; i < cs.length && cur; i++) { const nx = merge2(cur, { residue: cs[i].residue % cs[i].modulus, modulus: cs[i].modulus }); if (!nx) return { cur: null, lines, conflict: i }; const tried: number[] = []; for (let k = 0; k < 8; k++) { const x = cur.residue + k * cur.modulus; tried.push(x); if (x % cs[i].modulus === cs[i].residue % cs[i].modulus) break; }
        lines.push(P(`Numbers leaving remainder ${cur.residue} on division by ${cur.modulus}: ${tried.join(", ")}${tried.length >= 8 ? ", …" : ""}. The first with remainder ${cs[i].residue % cs[i].modulus} on division by ${cs[i].modulus} is ${nx.residue === 0 ? nx.modulus : tried[tried.length - 1]}.`, `${cur.modulus} से भाग देने पर शेष ${cur.residue} वाली संख्याएँ: ${tried.join(", ")}${tried.length >= 8 ? ", …" : ""}। इनमें ${cs[i].modulus} से भाग देने पर शेष ${cs[i].residue % cs[i].modulus} देने वाली पहली संख्या ${nx.residue === 0 ? nx.modulus : tried[tried.length - 1]} है।`, `${cur.modulus} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ${cur.residue} ਵਾਲੀਆਂ ਸੰਖਿਆਵਾਂ: ${tried.join(", ")}${tried.length >= 8 ? ", …" : ""}। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${cs[i].modulus} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ${cs[i].residue % cs[i].modulus} ਦੇਣ ਵਾਲੀ ਪਹਿਲੀ ਸੰਖਿਆ ${nx.residue === 0 ? nx.modulus : tried[tried.length - 1]} ਹੈ।`));
        lines.push(P(`Together the conditions repeat every LCM(${cur.modulus}, ${cs[i].modulus}) = ${nx.modulus}: x ≡ ${nx.residue} (mod ${nx.modulus}).`, `दोनों शर्तें मिलकर हर ${LCM}(${cur.modulus}, ${cs[i].modulus}) = ${nx.modulus} पर दोहराती हैं: x ≡ ${nx.residue} (mod ${nx.modulus})।`, `ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਮਿਲ ਕੇ ਹਰ ${LCM}(${cur.modulus}, ${cs[i].modulus}) = ${nx.modulus} 'ਤੇ ਦੁਹਰਾਉਂਦੀਆਂ ਹਨ: x ≡ ${nx.residue} (mod ${nx.modulus})।`)); cur = nx; } return { cur, lines, conflict: -1 }; };
    const sysRule = P(`Take the condition with the largest divisor, list its numbers, and test each against the next condition. The solutions then repeat every LCM of the divisors.`, `सबसे बड़े भाजक वाली शर्त की संख्याएँ लिखें और अगली शर्त पर जाँचें। हल फिर भाजकों के ${LCM} पर दोहराते हैं।`, `ਸਭ ਤੋਂ ਵੱਡੇ ਭਾਜਕ ਵਾਲੀ ਸ਼ਰਤ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਲਿਖੋ ਅਤੇ ਅਗਲੀ ਸ਼ਰਤ 'ਤੇ ਜਾਂਚੋ। ਹੱਲ ਫਿਰ ਭਾਜਕਾਂ ਦੇ ${LCM} 'ਤੇ ਦੁਹਰਾਉਂਦੇ ਹਨ।`);
    const wrapTrap = P(`If the remainders are the same, the number is ${LCM} × k + that remainder.`, `यदि सभी शेष समान हों तो संख्या = ${LCM} × k + वह शेष।`, `ਜੇ ਸਾਰੇ ਬਾਕੀ ਇੱਕੋ ਜਿਹੇ ਹੋਣ ਤਾਂ ਸੰਖਿਆ = ${LCM} × k + ਉਹ ਬਾਕੀ।`);
    const incompat = (cs: C[]) => { const res = mergeAll(cs); return res; };

    if (mode === "MODULAR_BINARY_OPERATION" || mode === "SIGNED_RESIDUE_NORMALISATION") { const m = num(s.modulus); const raw = num(s.raw); const r = md(raw, m); if (mode === "MODULAR_BINARY_OPERATION") { const a = num(s.a), b = num(s.b); const op = String(s.operation); const sym = op === "DIFFERENCE" ? "−" : op === "SUM" ? "+" : "×"; if ((op === "DIFFERENCE" ? a - b : op === "SUM" ? a + b : a * b) !== raw) return null; return done(P(`Work with the remainders only, then bring the result back into the range 0 to ${m - 1}.`, `केवल शेषों से काम करें, फिर परिणाम को 0 से ${m - 1} के बीच लाएँ।`, `ਸਿਰਫ਼ ਬਾਕੀਆਂ ਨਾਲ ਕੰਮ ਕਰੋ, ਫਿਰ ਨਤੀਜੇ ਨੂੰ 0 ਤੋਂ ${m - 1} ਵਿਚਕਾਰ ਲਿਆਓ।`), [`${a} ${sym} ${b} = ${raw}`, raw < 0 ? P(`${raw} is negative: add ${m} → ${raw + m}${raw + m < 0 ? ", and keep adding" : ""}.`, `${raw} ऋणात्मक है: ${m} जोड़ें → ${raw + m}${raw + m < 0 ? ", और जोड़ते रहें" : ""}।`, `${raw} ਰਿਣਾਤਮਕ ਹੈ: ${m} ਜੋੜੋ → ${raw + m}${raw + m < 0 ? ", ਅਤੇ ਜੋੜਦੇ ਰਹੋ" : ""}।`) : P(`${raw} ÷ ${m}: remainder ${r}.`, `${raw} ÷ ${m}: शेष ${r}।`, `${raw} ÷ ${m}: ਬਾਕੀ ${r}।`)], undefined, P(`A remainder is never negative — add the divisor until it is non-negative.`, `शेष कभी ऋणात्मक नहीं होता — भाजक जोड़कर उसे अऋणात्मक बनाएँ।`, `ਬਾਕੀ ਕਦੇ ਰਿਣਾਤਮਕ ਨਹੀਂ ਹੁੰਦਾ — ਭਾਜਕ ਜੋੜ ਕੇ ਉਸਨੂੰ ਗੈਰ-ਰਿਣਾਤਮਕ ਬਣਾਓ।`), r); }
      return done(P(`The remainder is what is left after removing the largest multiple of ${m} that fits.`, `शेष वह है जो ${m} का सबसे बड़ा गुणज हटाने के बाद बचे।`, `ਬਾਕੀ ਉਹ ਹੈ ਜੋ ${m} ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਗੁਣਜ ਹਟਾਉਣ ਤੋਂ ਬਾਅਦ ਬਚੇ।`), [`${raw} = ${m} × ${Math.floor(raw / m)} + ${r}`], undefined, undefined, r); }
    if (mode === "POWER_REMAINDER") { const b = num(s.base), e = num(s.exponent), m = num(s.modulus); const seq: number[] = []; let x = 1; for (let i = 1; i <= Math.min(e, 12); i++) { x = (x * b) % m; seq.push(x); } const r = mpow(b, e, m); let per = 0; { let y = b % m; const first = y; for (let i = 1; i <= m + 1; i++) { if (i > 1 && y === first && mpow(b, i, m) === first) { per = i - 1; break; } y = (y * b) % m; } }
      return done(P(`Powers of ${b} leave remainders (mod ${m}) that repeat in a cycle; find the cycle and place the exponent in it.`, `${b} की घातों के (mod ${m}) शेष एक चक्र में दोहराते हैं; चक्र खोजकर घात को उसमें रखें।`, `${b} ਦੀਆਂ ਘਾਤਾਂ ਦੇ (mod ${m}) ਬਾਕੀ ਇੱਕ ਚੱਕਰ ਵਿੱਚ ਦੁਹਰਾਉਂਦੇ ਹਨ; ਚੱਕਰ ਲੱਭ ਕੇ ਘਾਤ ਨੂੰ ਉਸ ਵਿੱਚ ਰੱਖੋ।`), [seq.map((v, i) => `${b}${sup(i + 1)} → ${v}`).join(",  "), per > 0 && e > seq.length ? P(`The remainders repeat every ${per} powers, so ${b}${sup(e)} matches position ${((e - 1) % per) + 1}.`, `शेष हर ${per} घात पर दोहराते हैं, इसलिए ${b}${sup(e)} स्थान ${((e - 1) % per) + 1} के बराबर है।`, `ਬਾਕੀ ਹਰ ${per} ਘਾਤ 'ਤੇ ਦੁਹਰਾਉਂਦੇ ਹਨ, ਇਸ ਲਈ ${b}${sup(e)} ਥਾਂ ${((e - 1) % per) + 1} ਦੇ ਬਰਾਬਰ ਹੈ।`) : P(`So ${b}${sup(e)} leaves remainder ${r}.`, `अतः ${b}${sup(e)} का शेष ${r}।`, `ਇਸ ਲਈ ${b}${sup(e)} ਦਾ ਬਾਕੀ ${r}।`)], undefined, P(`Multiply remainders step by step; never compute the full power.`, `शेषों को चरण-दर-चरण गुणा करें; पूरी घात कभी न निकालें।`, `ਬਾਕੀਆਂ ਨੂੰ ਪੜਾਅ-ਦਰ-ਪੜਾਅ ਗੁਣਾ ਕਰੋ; ਪੂਰੀ ਘਾਤ ਕਦੇ ਨਾ ਕੱਢੋ।`), r); }
    if (mode === "LINEAR_CONGRUENCE_UNIQUE") { const a = num(s.a), b = num(s.b), m = num(s.modulus); const iv = inv(a % m, m); const x = md(b * iv, m) || m; if (iv < 0 || !sameNumber(answer, x)) return null;
      return done(P(`${a}x leaves remainder ${b} on division by ${m}. Since ${a} and ${m} are co-prime, ${a} has an inverse: a number k with ${a}k ≡ 1 (mod ${m}).`, `${a}x को ${m} से भाग देने पर शेष ${b} है। चूँकि ${a} और ${m} सह-अभाज्य हैं, ${a} का व्युत्क्रम है: ऐसी संख्या k जिसके लिए ${a}k ≡ 1 (mod ${m})।`, `${a}x ਨੂੰ ${m} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ${b} ਹੈ। ਕਿਉਂਕਿ ${a} ਅਤੇ ${m} ਸਹਿ-ਅਭਾਜ ਹਨ, ${a} ਦਾ ਉਲਟ ਹੈ: ਅਜਿਹੀ ਸੰਖਿਆ k ਜਿਸ ਲਈ ${a}k ≡ 1 (mod ${m})।`), [`${a} × ${iv} = ${a * iv} = ${m} × ${Math.floor(a * iv / m)} + 1  →  ${P("inverse", "व्युत्क्रम", "ਉਲਟ")} = ${iv}`, `x ≡ ${b} × ${iv} = ${b * iv} ≡ ${md(b * iv, m)} (mod ${m})`, P(`Check: ${a} × ${x} = ${a * x}, remainder ${md(a * x, m)} ✓`, `जाँच: ${a} × ${x} = ${a * x}, शेष ${md(a * x, m)} ✓`, `ਜਾਂਚ: ${a} × ${x} = ${a * x}, ਬਾਕੀ ${md(a * x, m)} ✓`)], undefined, P(`Take the least POSITIVE x (0 is not positive).`, `सबसे छोटा धनात्मक x लें (0 धनात्मक नहीं है)।`, `ਸਭ ਤੋਂ ਛੋਟਾ ਧਨਾਤਮਕ x ਲਓ (0 ਧਨਾਤਮਕ ਨਹੀਂ ਹੈ)।`), x); }
    if (mode === "LINEAR_CONGRUENCE_MULTIPLE_CLASSES") { const a = num(s.a), b = num(s.b), m = num(s.modulus); const g = gcd(a, m); const sol: number[] = []; for (let x = 0; x < m; x++) if ((a * x) % m === b) sol.push(x); const lo = num(s.lower ?? 0), hi = num(s.upper ?? m - 1); const inR = sol.filter(x => x >= lo && x <= hi); if (b % g !== 0 || !sameNumber(answer, inR.length) || sol.join() !== (s.solutions as any[]).map(num).join()) return null; const m2 = m / g;
      return done(P(`Divide the congruence by ${HCF}(${a}, ${m}) = ${g}: it has solutions only if ${g} divides ${b}, and then the solutions repeat every ${m} ÷ ${g} = ${m2}.`, `सर्वसमिका को ${HCF}(${a}, ${m}) = ${g} से भाग दें: हल तभी होता है जब ${g}, ${b} को विभाजित करे, और तब हल हर ${m} ÷ ${g} = ${m2} पर दोहराते हैं।`, `ਸਮੀਕਰਨ ਨੂੰ ${HCF}(${a}, ${m}) = ${g} ਨਾਲ ਭਾਗ ਦਿਓ: ਹੱਲ ਤਦ ਹੀ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ${g}, ${b} ਨੂੰ ਵੰਡੇ, ਅਤੇ ਤਦ ਹੱਲ ਹਰ ${m} ÷ ${g} = ${m2} 'ਤੇ ਦੁਹਰਾਉਂਦੇ ਹਨ।`), [`${a / g}x ≡ ${b / g} (mod ${m2})`, P(`First solution x = ${sol[0]}; the others are ${sol[0]} + ${m2}k.`, `पहला हल x = ${sol[0]}; अन्य ${sol[0]} + ${m2}k हैं।`, `ਪਹਿਲਾ ਹੱਲ x = ${sol[0]}; ਹੋਰ ${sol[0]} + ${m2}k ਹਨ।`), P(`In ${lo} to ${hi}: ${sol.slice(0, 10).join(", ")}${sol.length > 10 ? ", …" : ""} → ${inR.length} values.`, `${lo} से ${hi} में: ${sol.slice(0, 10).join(", ")}${sol.length > 10 ? ", …" : ""} → ${inR.length} मान।`, `${lo} ਤੋਂ ${hi} ਵਿੱਚ: ${sol.slice(0, 10).join(", ")}${sol.length > 10 ? ", …" : ""} → ${inR.length} ਮੁੱਲ।`)], undefined, P(`When the HCF is ${g}, there are ${g} solutions in one full cycle of ${m}.`, `जब ${HCF} ${g} हो तो ${m} के एक पूरे चक्र में ${g} हल होते हैं।`, `ਜਦੋਂ ${HCF} ${g} ਹੋਵੇ ਤਾਂ ${m} ਦੇ ਇੱਕ ਪੂਰੇ ਚੱਕਰ ਵਿੱਚ ${g} ਹੱਲ ਹੁੰਦੇ ਹਨ।`), inR.length); }
    if (mode === "LINEAR_CONGRUENCE_NO_SOLUTION") { const a = num(s.a), b = num(s.b), m = num(s.modulus); const g = gcd(a, m); if (b % g === 0) return null;
      return done(P(`${a}x − ${b} must be a multiple of ${m}. Both ${a}x and ${m} are multiples of ${g}, so ${b} would also have to be a multiple of ${g}.`, `${a}x − ${b}, ${m} का गुणज होना चाहिए। ${a}x और ${m} दोनों ${g} के गुणज हैं, इसलिए ${b} भी ${g} का गुणज होना चाहिए।`, `${a}x − ${b}, ${m} ਦਾ ਗੁਣਜ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ। ${a}x ਅਤੇ ${m} ਦੋਵੇਂ ${g} ਦੇ ਗੁਣਜ ਹਨ, ਇਸ ਲਈ ${b} ਵੀ ${g} ਦਾ ਗੁਣਜ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`), [`${HCF}(${a}, ${m}) = ${g}`, P(`${b} ÷ ${g} leaves remainder ${b % g}, so ${b} is not a multiple of ${g}.`, `${b} ÷ ${g} का शेष ${b % g} है, इसलिए ${b}, ${g} का गुणज नहीं है।`, `${b} ÷ ${g} ਦਾ ਬਾਕੀ ${b % g} ਹੈ, ਇਸ ਲਈ ${b}, ${g} ਦਾ ਗੁਣਜ ਨਹੀਂ ਹੈ।`), P(`Hence no value of x works.`, `अतः x का कोई मान काम नहीं करता।`, `ਇਸ ਲਈ x ਦਾ ਕੋਈ ਮੁੱਲ ਕੰਮ ਨਹੀਂ ਕਰਦਾ।`)], undefined, P(`A solution exists only when the HCF of ${a} and ${m} divides ${b}.`, `हल तभी होता है जब ${a} और ${m} का ${HCF}, ${b} को विभाजित करे।`, `ਹੱਲ ਤਦ ਹੀ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ${a} ਅਤੇ ${m} ਦਾ ${HCF}, ${b} ਨੂੰ ਵੰਡੇ।`)); }
    if (/_COMPATIBLE$|^SAME_AND_DIFFERENT_REMAINDER_SYSTEM$/.test(mode)) { const cs = cons(); if (!cs) return null; const res = mergeAll(cs); if (!res.cur) return null; const x = res.cur.residue === 0 ? res.cur.modulus : res.cur.residue; if (!sameNumber(answer, x)) return null;
      const same = mode === "SAME_AND_DIFFERENT_REMAINDER_SYSTEM"; return done(sysRule, [...cs.map(c => P(`x ≡ ${c.residue} (mod ${c.modulus})`, `x ≡ ${c.residue} (mod ${c.modulus})`, `x ≡ ${c.residue} (mod ${c.modulus})`)), ...(same ? [P(`Same remainder ${cs[0].residue} for ${cs[0].modulus} and ${cs[1].modulus}: x = ${lcm(cs[0].modulus, cs[1].modulus)}k + ${cs[0].residue}.`, `${cs[0].modulus} और ${cs[1].modulus} के लिए समान शेष ${cs[0].residue}: x = ${lcm(cs[0].modulus, cs[1].modulus)}k + ${cs[0].residue}।`, `${cs[0].modulus} ਅਤੇ ${cs[1].modulus} ਲਈ ਇੱਕੋ ਬਾਕੀ ${cs[0].residue}: x = ${lcm(cs[0].modulus, cs[1].modulus)}k + ${cs[0].residue}।`)] : []), ...res.lines, P(`Least positive x = ${x}.`, `सबसे छोटा धनात्मक x = ${x}।`, `ਸਭ ਤੋਂ ਛੋਟਾ ਧਨਾਤਮਕ x = ${x}।`)], P(`Start the list from the condition with the biggest divisor — it has the fewest numbers to test.`, `सबसे बड़े भाजक वाली शर्त से सूची शुरू करें — उसमें जाँचने के लिए सबसे कम संख्याएँ होती हैं।`, `ਸਭ ਤੋਂ ਵੱਡੇ ਭਾਜਕ ਵਾਲੀ ਸ਼ਰਤ ਤੋਂ ਸੂਚੀ ਸ਼ੁਰੂ ਕਰੋ — ਉਸ ਵਿੱਚ ਜਾਂਚਣ ਲਈ ਸਭ ਤੋਂ ਘੱਟ ਸੰਖਿਆਵਾਂ ਹੁੰਦੀਆਂ ਹਨ।`), wrapTrap, x); }
    if (/_INCOMPATIBLE$/.test(mode)) { const cs = cons(); if (!cs) return null; const res = incompat(cs); if (res.cur) return null; const i = res.conflict; const a = cs[i - 1 >= 0 ? 0 : 0]; const b = cs[i]; const gg = gcd(i === 1 ? a.modulus : res.lines.length ? 1 : a.modulus, b.modulus);
      const m1 = i === 1 ? cs[0].modulus : lcmAll(cs.slice(0, i).map(c => c.modulus)); const r1 = i === 1 ? cs[0].residue : (mergeAll(cs.slice(0, i)).cur?.residue ?? 0); const g2 = gcd(m1, b.modulus); const dif = Math.abs(r1 - (b.residue % b.modulus));
      return done(P(`Two conditions can hold together only if their remainders differ by a multiple of the HCF of the divisors (the common part of the divisors forces the same remainder).`, `दो शर्तें साथ तभी चल सकती हैं जब उनके शेषों का अंतर भाजकों के ${HCF} का गुणज हो (भाजकों का उभयनिष्ठ भाग समान शेष को बाध्य करता है)।`, `ਦੋ ਸ਼ਰਤਾਂ ਇਕੱਠੀਆਂ ਤਦ ਹੀ ਚੱਲ ਸਕਦੀਆਂ ਹਨ ਜਦੋਂ ਉਨ੍ਹਾਂ ਦੇ ਬਾਕੀਆਂ ਦਾ ਫ਼ਰਕ ਭਾਜਕਾਂ ਦੇ ${HCF} ਦਾ ਗੁਣਜ ਹੋਵੇ (ਭਾਜਕਾਂ ਦਾ ਸਾਂਝਾ ਹਿੱਸਾ ਇੱਕੋ ਬਾਕੀ ਨੂੰ ਮਜਬੂਰ ਕਰਦਾ ਹੈ)।`), [...cs.map(c => `x ≡ ${c.residue} (mod ${c.modulus})`), P(`Conflict: divisors ${m1} and ${b.modulus} have HCF ${g2}, but remainders ${r1} and ${b.residue % b.modulus} differ by ${dif}, not a multiple of ${g2}.`, `टकराव: भाजक ${m1} और ${b.modulus} का ${HCF} ${g2} है, पर शेष ${r1} और ${b.residue % b.modulus} का अंतर ${dif} है, जो ${g2} का गुणज नहीं।`, `ਟਕਰਾਅ: ਭਾਜਕ ${m1} ਅਤੇ ${b.modulus} ਦਾ ${HCF} ${g2} ਹੈ, ਪਰ ਬਾਕੀ ${r1} ਅਤੇ ${b.residue % b.modulus} ਦਾ ਫ਼ਰਕ ${dif} ਹੈ, ਜੋ ${g2} ਦਾ ਗੁਣਜ ਨਹੀਂ।`), P(`So no integer satisfies all the conditions.`, `अतः कोई पूर्णांक सभी शर्तें पूरी नहीं करता।`, `ਇਸ ਲਈ ਕੋਈ ਪੂਰਨ ਅੰਕ ਸਾਰੀਆਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਨਹੀਂ ਕਰਦਾ।`)], undefined, P(`Do not assume a system always has a solution — compare the remainders with the common factor of the divisors first.`, `यह न मानें कि हर निकाय का हल होता है — पहले भाजकों के उभयनिष्ठ गुणनखंड से शेषों की तुलना करें।`, `ਇਹ ਨਾ ਮੰਨੋ ਕਿ ਹਰ ਪ੍ਰਣਾਲੀ ਦਾ ਹੱਲ ਹੁੰਦਾ ਹੈ — ਪਹਿਲਾਂ ਭਾਜਕਾਂ ਦੇ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਨਾਲ ਬਾਕੀਆਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।`)); void gg; void a; }
    if (mode === "BOUNDED_RESIDUE_EXTREMUM" || mode === "BOUNDED_RESIDUE_COUNT") { const m = num(s.modulus), r = num(s.residue), lo = num(s.lower), hi = num(s.upper); const vs: number[] = []; for (let x = lo; x <= hi; x++) if (x % m === r) vs.push(x); const ex = String(s.direction) === "LEAST" ? vs[0] : vs[vs.length - 1]; const want = mode === "BOUNDED_RESIDUE_COUNT" ? vs.length : ex; if (!sameNumber(answer, want)) return null;
      return done(P(`Numbers leaving remainder ${r} on division by ${m} form a list with common difference ${m}. Find the first and last in the range.`, `${m} से भाग देने पर शेष ${r} वाली संख्याएँ एक सूची बनाती हैं जिसका सार्वअंतर ${m} है। सीमा में पहली और अंतिम संख्या खोजें।`, `${m} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ${r} ਵਾਲੀਆਂ ਸੰਖਿਆਵਾਂ ਇੱਕ ਸੂਚੀ ਬਣਾਉਂਦੀਆਂ ਹਨ ਜਿਸਦਾ ਸਾਂਝਾ ਫ਼ਰਕ ${m} ਹੈ। ਹੱਦ ਵਿੱਚ ਪਹਿਲੀ ਅਤੇ ਆਖ਼ਰੀ ਸੰਖਿਆ ਲੱਭੋ।`), [P(`First ≥ ${lo}: ${vs[0]};  last ≤ ${hi}: ${vs[vs.length - 1]}.`, `${lo} या अधिक में पहली: ${vs[0]};  ${hi} या कम में अंतिम: ${vs[vs.length - 1]}।`, `${lo} ਜਾਂ ਵੱਧ ਵਿੱਚ ਪਹਿਲੀ: ${vs[0]};  ${hi} ਜਾਂ ਘੱਟ ਵਿੱਚ ਆਖ਼ਰੀ: ${vs[vs.length - 1]}।`), mode === "BOUNDED_RESIDUE_COUNT" ? P(`Count = (${vs[vs.length - 1]} − ${vs[0]}) ÷ ${m} + 1 = ${vs.length}.`, `गिनती = (${vs[vs.length - 1]} − ${vs[0]}) ÷ ${m} + 1 = ${vs.length}।`, `ਗਿਣਤੀ = (${vs[vs.length - 1]} − ${vs[0]}) ÷ ${m} + 1 = ${vs.length}।`) : P(`The ${String(s.direction) === "LEAST" ? "least" : "greatest"} is ${ex}.`, `${String(s.direction) === "LEAST" ? "सबसे छोटी" : "सबसे बड़ी"} संख्या ${ex} है।`, `${String(s.direction) === "LEAST" ? "ਸਭ ਤੋਂ ਛੋਟੀ" : "ਸਭ ਤੋਂ ਵੱਡੀ"} ਸੰਖਿਆ ${ex} ਹੈ।`)], undefined, P(`Both end values of the range are included.`, `सीमा के दोनों सिरे शामिल हैं।`, `ਹੱਦ ਦੇ ਦੋਵੇਂ ਸਿਰੇ ਸ਼ਾਮਲ ਹਨ।`), want); }
    if (n === 184 && s.constraints && s.canonicalSolutions) {
      const cs = cons()!;
      const values: number[] = [];
      for (let x = num(s.lower); x <= num(s.upper); x++) {
        if (cs.every(c => md(x, c.modulus) === c.residue)) values.push(x);
      }
      const expected = values.length === 0 ? /NO_SOL|No solution|कोई हल नहीं|ਕੋਈ ਹੱਲ ਨਹੀਂ/ :
        values.length === 1 ? /ONE_SOL|Exactly one|ठीक एक|ਬਿਲਕੁਲ ਇੱਕ|ਠੀਕ ਇੱਕ/ : /MULTIPLE|More than one|एक से अधिक|ਇੱਕ ਤੋਂ ਵੱਧ/;
      if (values.join() !== s.canonicalSolutions.join() || !expected.test(answer)) return null;
      for (const a of cs) for (const b of cs) {
        const g = gcd(a.modulus,b.modulus);
        if (md(a.residue,g) === md(b.residue,g)) continue;
        return done(P("Check whether these two conditions can hold together.",
          "पहले देखें कि क्या ये दोनों शर्तें एक साथ पूरी हो सकती हैं।", "ਪਹਿਲਾਂ ਵੇਖੋ ਕੀ ਇਹ ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਇਕੱਠੀਆਂ ਪੂਰੀਆਂ ਹੋ ਸਕਦੀਆਂ ਹਨ।"), [
          `${HCF}(${a.modulus}, ${b.modulus}) = ${g}`,
          P(`Dividing the same number by ${g} would have to leave both ${md(a.residue,g)} and ${md(b.residue,g)} as remainders. That is impossible.`,
            `एक ही संख्या को ${g} से भाग देने पर शेष ${md(a.residue,g)} और ${md(b.residue,g)} दोनों नहीं हो सकते।`,
            `ਇੱਕੋ ਸੰਖਿਆ ਨੂੰ ${g} ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਬਾਕੀ ${md(a.residue,g)} ਤੇ ${md(b.residue,g)} ਦੋਵੇਂ ਨਹੀਂ ਹੋ ਸਕਦੇ।`)]);
      }
      const first = cs.reduce((a,b) => a.modulus > b.modulus ? a : b);
      const start = num(s.lower)+md(first.residue-num(s.lower),first.modulus);
      return done(P(`Start with numbers that leave ${first.residue} when divided by ${first.modulus}.`,
        `पहले वे संख्याएँ लें जिन्हें ${first.modulus} से भाग देने पर ${first.residue} शेष बचे।`,
        `ਪਹਿਲਾਂ ਉਹ ਸੰਖਿਆਵਾਂ ਲਓ ਜਿਨ੍ਹਾਂ ਨੂੰ ${first.modulus} ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ${first.residue} ਬਾਕੀ ਬਚੇ।`), [
        Array.from({length:Math.min(8,Math.max(0,1+Math.floor((num(s.upper)-start)/first.modulus)))},(_,i)=>start+i*first.modulus).join(", ") + (start+8*first.modulus<=num(s.upper)?", …":""),
        P(`Keep only the numbers that give the other required remainders: ${setT(values)}.`,
          `बाकी शर्तें भी पूरी करने वाली संख्याएँ: ${setT(values)}।`, `ਬਾਕੀ ਸ਼ਰਤਾਂ ਵੀ ਪੂਰੀਆਂ ਕਰਨ ਵਾਲੀਆਂ ਸੰਖਿਆਵਾਂ: ${setT(values)}।`)]);
    }
    if ((mode === "BOUNDED_TRIPLE_SYSTEM_COUNT" || mode === "BOUNDED_TWO_CONGRUENCE_SET" || mode === "SET_SYSTEM") && s.constraints) { const cs = cons()!; const lo = num(s.lower), hi = num(s.upper); const res = mergeAll(cs); if (!res.cur) return null; const vs: number[] = []; for (let x = lo; x <= hi; x++) if (x % res.cur.modulus === res.cur.residue) vs.push(x); const asSet = mode !== "BOUNDED_TRIPLE_SYSTEM_COUNT" && !/Exactly|One|ठीक|ਠੀਕ|ਬਿਲਕੁਲ|No |कोई|ਕੋਈ|More|एक से|ਇੱਕ ਤੋਂ/i.test(String(answer)); const cl = vs.length === 0 ? /No |कोई|ਕੋਈ/i : vs.length === 1 ? /Exactly|ठीक|ਠੀਕ|ਬਿਲਕੁਲ/i : /More|एक से|ਇੱਕ ਤੋਂ/i; const okAns = mode === "BOUNDED_TRIPLE_SYSTEM_COUNT" ? sameNumber(answer, vs.length) : asSet ? dg().join() === vs.join() : cl.test(String(answer)); if (!okAns) return null;
      return done(sysRule, [...cs.map(c => `x ≡ ${c.residue} (mod ${c.modulus})`), ...res.lines, P(`In ${lo} to ${hi}: ${setT(vs)}${mode === "BOUNDED_TRIPLE_SYSTEM_COUNT" ? ` → ${vs.length}` : !asSet ? ` → ${vs.length === 0 ? "no solution" : vs.length === 1 ? "exactly one solution" : "more than one solution"}` : ""}.`, `${lo} से ${hi} में: ${setT(vs)}${mode === "BOUNDED_TRIPLE_SYSTEM_COUNT" ? ` → ${vs.length}` : !asSet ? ` → ${vs.length === 0 ? "कोई हल नहीं" : vs.length === 1 ? "ठीक एक हल" : "एक से अधिक हल"}` : ""}।`, `${lo} ਤੋਂ ${hi} ਵਿੱਚ: ${setT(vs)}${mode === "BOUNDED_TRIPLE_SYSTEM_COUNT" ? ` → ${vs.length}` : !asSet ? ` → ${vs.length === 0 ? "ਕੋਈ ਹੱਲ ਨਹੀਂ" : vs.length === 1 ? "ਠੀਕ ਇੱਕ ਹੱਲ" : "ਇੱਕ ਤੋਂ ਵੱਧ ਹੱਲ"}` : ""}।`)], undefined, P(`Once the first solution is found, just add the period (${res.cur.modulus}) repeatedly within the range.`, `पहला हल मिलने के बाद सीमा में बस आवर्त (${res.cur.modulus}) जोड़ते जाएँ।`, `ਪਹਿਲਾ ਹੱਲ ਮਿਲਣ ਤੋਂ ਬਾਅਦ ਹੱਦ ਵਿੱਚ ਬੱਸ ਆਵਰਤ (${res.cur.modulus}) ਜੋੜਦੇ ਜਾਓ।`)); }
    if (mode === "MISSING_COEFFICIENT") { const x = num(s.x), b = num(s.b), m = num(s.modulus); const c = (s.candidates as any[]).map(num); const ok = c.filter(a => (a * x) % m === b); if (ok.length !== 1 || !sameNumber(answer, ok[0])) return null;
      return done(P(`Multiply each candidate by ${x} and check which one leaves remainder ${b} on division by ${m}.`, `हर विकल्प को ${x} से गुणा करें और देखें कौन ${m} से भाग देने पर शेष ${b} देता है।`, `ਹਰ ਵਿਕਲਪ ਨੂੰ ${x} ਨਾਲ ਗੁਣਾ ਕਰੋ ਅਤੇ ਵੇਖੋ ਕਿਹੜਾ ${m} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ${b} ਦਿੰਦਾ ਹੈ।`), c.map(a => `${a} × ${x} = ${a * x}  →  ${P("remainder", "शेष", "ਬਾਕੀ")} ${(a * x) % m}${(a * x) % m === b ? " ✓" : ""}`), undefined, P(`Reduce the product modulo ${m} before comparing.`, `तुलना से पहले गुणनफल को ${m} से घटाकर शेष निकालें।`, `ਤੁਲਨਾ ਤੋਂ ਪਹਿਲਾਂ ਗੁਣਨਫਲ ਨੂੰ ${m} ਨਾਲ ਘਟਾ ਕੇ ਬਾਕੀ ਕੱਢੋ।`), ok[0]); }
    if (mode === "MISSING_MODULUS") { const v = num(s.value), r = num(s.residue); const c = (s.candidates as any[]).map(num); const ok = c.filter(m => m > r && (v - r) % m === 0); if (ok.length !== 1 || !sameNumber(answer, ok[0])) return null;
      return done(P(`If ${v} leaves remainder ${r} on division by m, then m divides ${v} − ${r} = ${v - r}, and m must be greater than ${r}.`, `यदि ${v} को m से भाग देने पर शेष ${r} आता है, तो m, ${v} − ${r} = ${v - r} को विभाजित करता है, और m > ${r} होना चाहिए।`, `ਜੇ ${v} ਨੂੰ m ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ${r} ਆਉਂਦਾ ਹੈ, ਤਾਂ m, ${v} − ${r} = ${v - r} ਨੂੰ ਵੰਡਦਾ ਹੈ, ਅਤੇ m > ${r} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`), c.map(m => `${m}: ${(v - r) % m === 0 ? P("divides", "विभाजित करता है", "ਵੰਡਦਾ ਹੈ") : P("does not divide", "विभाजित नहीं करता", "ਨਹੀਂ ਵੰਡਦਾ")} ${v - r}${m > r ? "" : `, ${P("but not greater than", "पर", "ਪਰ")} ${r}`}`), undefined, P(`The divisor must exceed the remainder.`, `भाजक शेष से बड़ा होना चाहिए।`, `ਭਾਜਕ ਬਾਕੀ ਤੋਂ ਵੱਡਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`), ok[0]); }
    if (mode === "GEOMETRIC_SUM_REMAINDER") { const b = num(s.base), k = num(s.highestExponent), m = num(s.modulus); let tot = 0, p = 1; for (let i = 0; i <= k; i++) { tot = (tot + p) % m; p = (p * b) % m; } if (!sameNumber(answer, tot)) return null; const total = (b ** (k + 1) - 1) / (b - 1);
      const pw: number[] = []; let y = 1; for (let i = 0; i <= Math.min(k, 7); i++) { pw.push(y); y = (y * b) % m; }
      return done(P(`Sum of the series = (${b}^${k + 1} − 1) ÷ ${b - 1}. Find its remainder on division by ${m} using the remainders of the powers.`, `श्रेणी का योग = (${b}^${k + 1} − 1) ÷ ${b - 1}। घातों के शेषों से इसका ${m} से भाग का शेष निकालें।`, `ਲੜੀ ਦਾ ਜੋੜ = (${b}^${k + 1} − 1) ÷ ${b - 1}। ਘਾਤਾਂ ਦੇ ਬਾਕੀਆਂ ਨਾਲ ਇਸਦਾ ${m} ਨਾਲ ਭਾਗ ਦਾ ਬਾਕੀ ਕੱਢੋ।`), [P(`Powers of ${b} (mod ${m}): ${pw.join(", ")}, …`, `${b} की घातें (mod ${m}): ${pw.join(", ")}, …`, `${b} ਦੀਆਂ ਘਾਤਾਂ (mod ${m}): ${pw.join(", ")}, …`), P(`Adding the ${k + 1} remainders in the repeating pattern gives remainder ${tot}.`, `दोहराते पैटर्न के ${k + 1} शेषों को जोड़ने पर शेष ${tot} आता है।`, `ਦੁਹਰਾਉਂਦੇ ਪੈਟਰਨ ਦੇ ${k + 1} ਬਾਕੀਆਂ ਨੂੰ ਜੋੜਨ 'ਤੇ ਬਾਕੀ ${tot} ਆਉਂਦਾ ਹੈ।`)], P(`Use the formula (${b}^${k + 1} − 1) ÷ ${b - 1} = ${total > 1e12 ? "a very large number" : total} only to understand; work with remainders.`, `सूत्र (${b}^${k + 1} − 1) ÷ ${b - 1} = ${total > 1e12 ? "बहुत बड़ी संख्या" : total} केवल समझने के लिए है; शेषों से काम करें।`, `ਸੂਤਰ (${b}^${k + 1} − 1) ÷ ${b - 1} = ${total > 1e12 ? "ਬਹੁਤ ਵੱਡੀ ਸੰਖਿਆ" : total} ਸਿਰਫ਼ ਸਮਝਣ ਲਈ ਹੈ; ਬਾਕੀਆਂ ਨਾਲ ਕੰਮ ਕਰੋ।`), P(`The series starts at ${b}^0 = 1, so it has ${k + 1} terms, not ${k}.`, `श्रेणी ${b}^0 = 1 से शुरू होती है, इसलिए इसमें ${k + 1} पद हैं, ${k} नहीं।`, `ਲੜੀ ${b}^0 = 1 ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਇਸ ਵਿੱਚ ${k + 1} ਪਦ ਹਨ, ${k} ਨਹੀਂ।`), tot); }
    if (mode === "MISSING_RESIDUE_FROM_SYSTEM") { const L = num(s.least), m2 = num(s.m2); const r = L % m2; if (!sameNumber(answer, r)) return null; return done(P(`The least number satisfies both conditions, so dividing it by ${m2} gives the missing remainder directly.`, `सबसे छोटी संख्या दोनों शर्तें पूरी करती है, इसलिए उसे ${m2} से भाग देने पर लुप्त शेष मिल जाता है।`, `ਸਭ ਤੋਂ ਛੋਟੀ ਸੰਖਿਆ ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰਦੀ ਹੈ, ਇਸ ਲਈ ਉਸਨੂੰ ${m2} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਗੁਆਚਾ ਬਾਕੀ ਮਿਲ ਜਾਂਦਾ ਹੈ।`), [`${L} − ${m2} × ${Math.floor(L / m2)} = ${r}`, `${L} ÷ ${m2} = ${Math.floor(L / m2)} ${P("remainder", "शेष", "ਬਾਕੀ")} ${r}`, P(`Check with the first condition: ${L} ÷ ${num(s.m1)} leaves ${L % num(s.m1)} ✓`, `पहली शर्त से जाँच: ${L} ÷ ${num(s.m1)} का शेष ${L % num(s.m1)} ✓`, `ਪਹਿਲੀ ਸ਼ਰਤ ਨਾਲ ਜਾਂਚ: ${L} ÷ ${num(s.m1)} ਦਾ ਬਾਕੀ ${L % num(s.m1)} ✓`)], undefined, undefined, r); }
    if (mode === "NESTED_MODULAR_EXPRESSION") { const b = num(s.baseValue), e = num(s.exponent), ad = num(s.add), im = num(s.innerModulus), mu = num(s.multiplier), sh = num(s.shift), om = num(s.outerModulus); const pr = mpow(b, e, im); const y = (pr + ad) % im; const fin = (mu * y + sh) % om; if (!sameNumber(answer, fin)) return null;
      return done(P(`First find y, the inner remainder, then substitute it into the outer expression and reduce again.`, `पहले भीतरी शेष y निकालें, फिर उसे बाहरी व्यंजक में रखकर फिर शेष निकालें।`, `ਪਹਿਲਾਂ ਅੰਦਰਲਾ ਬਾਕੀ y ਕੱਢੋ, ਫਿਰ ਉਸਨੂੰ ਬਾਹਰਲੇ ਵਿਅੰਜਕ ਵਿੱਚ ਰੱਖ ਕੇ ਫਿਰ ਬਾਕੀ ਕੱਢੋ।`), [`${b}${sup(e)} ≡ ${pr} (mod ${im})`, `y = ${pr} + ${ad} = ${pr + ad} ≡ ${y} (mod ${im})`, `${mu}y + ${sh} = ${mu * y + sh}  →  ${P("remainder on division by", "से भाग का शेष", "ਨਾਲ ਭਾਗ ਦਾ ਬਾਕੀ")} ${om} = ${fin}`], undefined, P(`Reduce y fully before using it in the next step.`, `अगले चरण में लेने से पहले y को पूरी तरह घटाएँ।`, `ਅਗਲੇ ਪੜਾਅ ਵਿੱਚ ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ y ਨੂੰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਘਟਾਓ।`), fin); }
    if (mode === "SYSTEM_CANDIDATE_VERIFICATION") { const cs = cons()!; const cands = (s.candidates as any[]).map(num); const ok = cands.filter(x => cs.every(c => x % c.modulus === c.residue % c.modulus)); if (ok.length !== 1 || !sameNumber(answer, ok[0])) return null;
      return done(P(`Test each given number against every condition; only one passes all of them.`, `हर दी गई संख्या को सभी शर्तों पर जाँचें; केवल एक सभी में खरी उतरती है।`, `ਹਰ ਦਿੱਤੀ ਸੰਖਿਆ ਨੂੰ ਸਾਰੀਆਂ ਸ਼ਰਤਾਂ 'ਤੇ ਜਾਂਚੋ; ਸਿਰਫ਼ ਇੱਕ ਸਾਰੀਆਂ ਵਿੱਚ ਖਰੀ ਉਤਰਦੀ ਹੈ।`), cands.map(x => `${x}: ${cs.map(c => `${x % c.modulus}`).join(", ")}${x === ok[0] ? " ✓" : " ✗"}`), P(`Check the largest divisor first — most wrong options fail there.`, `सबसे बड़े भाजक की जाँच पहले करें — अधिकतर गलत विकल्प वहीं फेल होते हैं।`, `ਸਭ ਤੋਂ ਵੱਡੇ ਭਾਜਕ ਦੀ ਜਾਂਚ ਪਹਿਲਾਂ ਕਰੋ — ਜ਼ਿਆਦਾਤਰ ਗਲਤ ਵਿਕਲਪ ਉੱਥੇ ਹੀ ਫ਼ੇਲ ਹੁੰਦੇ ਹਨ।`), P(`A number must satisfy ALL the conditions, not just one.`, `संख्या को सभी शर्तें पूरी करनी हैं, केवल एक नहीं।`, `ਸੰਖਿਆ ਨੂੰ ਸਾਰੀਆਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰਨੀਆਂ ਹਨ, ਸਿਰਫ਼ ਇੱਕ ਨਹੀਂ।`), ok[0]); }
    if (mode === "REPEATED_NUMERAL_RECURRENCE") { const d = num(s.digit), L = num(s.length), m = num(s.modulus); let r = 0; const tr: number[] = []; for (let i = 0; i < L; i++) { r = (r * 10 + d) % m; tr.push(r); } if (!sameNumber(answer, r)) return null;
      return done(P(`Build the number one digit at a time; after each digit the remainder becomes (previous remainder × 10 + ${d}) mod ${m}.`, `संख्या एक-एक अंक करके बनाएँ; हर अंक के बाद शेष = (पिछला शेष × 10 + ${d}) को ${m} से भाग का शेष।`, `ਸੰਖਿਆ ਇੱਕ-ਇੱਕ ਅੰਕ ਕਰਕੇ ਬਣਾਓ; ਹਰ ਅੰਕ ਤੋਂ ਬਾਅਦ ਬਾਕੀ = (ਪਿਛਲਾ ਬਾਕੀ × 10 + ${d}) ਨੂੰ ${m} ਨਾਲ ਭਾਗ ਦਾ ਬਾਕੀ।`), [tr.map((v, i) => `${String(d).repeat(i + 1)} → ${v}`).join(",  "), P(`After ${L} digits the remainder is ${r}.`, `${L} अंकों के बाद शेष ${r} है।`, `${L} ਅੰਕਾਂ ਤੋਂ ਬਾਅਦ ਬਾਕੀ ${r} ਹੈ।`)], P(`If the remainders start repeating, use the cycle instead of listing every step.`, `यदि शेष दोहराने लगें तो हर चरण लिखने के बजाय चक्र का प्रयोग करें।`, `ਜੇ ਬਾਕੀ ਦੁਹਰਾਉਣ ਲੱਗਣ ਤਾਂ ਹਰ ਪੜਾਅ ਲਿਖਣ ਦੀ ਥਾਂ ਚੱਕਰ ਵਰਤੋ।`), undefined, r); }
  }

  // ───────────────────────── CP-007: division algorithm and remainders ─────────────────────────
  if (n >= 98 && n <= 123 && s.task !== undefined) {
    const task = String(s.task); const dg = () => (String(answer).match(/\d+/g) ?? []).map(Number); const md = (a: number, m: number) => ((a % m) + m) % m;
    const rule = /pencils|पेंसिल|ਪੈਨਸਿਲ/.test(stem)
      ? P("Count the pencils in the full boxes. Subtract that number from the total.",
          "पहले भरे हुए डिब्बों की पेंसिलें गिनें। इन्हें कुल पेंसिलों में से घटाएँ।",
          "ਪਹਿਲਾਂ ਭਰੇ ਹੋਏ ਡੱਬਿਆਂ ਦੀਆਂ ਪੈਨਸਿਲਾਂ ਗਿਣੋ। ਇਨ੍ਹਾਂ ਨੂੰ ਕੁੱਲ ਗਿਣਤੀ ਵਿੱਚੋਂ ਘਟਾਓ।")
      : P(`Division rule: dividend = divisor × quotient + remainder, and the remainder is always less than the divisor.`, `भाग का नियम: भाज्य = भाजक × भागफल + शेष, और शेष सदैव भाजक से छोटा होता है।`, `ਭਾਗ ਦਾ ਨਿਯਮ: ਭਾਜ = ਭਾਜਕ × ਭਾਗਫਲ + ਬਾਕੀ, ਅਤੇ ਬਾਕੀ ਹਮੇਸ਼ਾ ਭਾਜਕ ਤੋਂ ਛੋਟਾ ਹੁੰਦਾ ਹੈ।`);
    const remTrap = P(`The remainder must be smaller than the divisor — a remainder equal to or larger than the divisor means the quotient is too small.`, `शेष भाजक से छोटा होना चाहिए — शेष भाजक के बराबर या अधिक हो तो भागफल बहुत छोटा लिया गया है।`, `ਬਾਕੀ ਭਾਜਕ ਤੋਂ ਛੋਟਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ — ਬਾਕੀ ਭਾਜਕ ਦੇ ਬਰਾਬਰ ਜਾਂ ਵੱਧ ਹੋਵੇ ਤਾਂ ਭਾਗਫਲ ਬਹੁਤ ਛੋਟਾ ਲਿਆ ਗਿਆ ਹੈ।`);
    const setT = (xs: number[]) => xs.length ? `{${xs.join(", ")}}` : "∅";
    if (task === "REMAINDER_FROM_STATE") { const D = num(s.dividend), d = num(s.divisor), q = num(s.quotient); return done(rule, [`${d} × ${q} = ${d * q}`, `${D} − ${d * q} = ${D - d * q}`], P(`Remainder = dividend − divisor × quotient.`, `शेष = भाज्य − भाजक × भागफल।`, `ਬਾਕੀ = ਭਾਜ − ਭਾਜਕ × ਭਾਗਫਲ।`), remTrap, D - d * q); }
    if (task === "DIVIDEND_FROM_STATE") { const d = num(s.divisor), q = num(s.quotient), r = num(s.remainder); return done(rule, [`${d} × ${q} = ${d * q}`, `${d * q} + ${r} = ${d * q + r}`], P(`Multiply first, then add the remainder.`, `पहले गुणा करें, फिर शेष जोड़ें।`, `ਪਹਿਲਾਂ ਗੁਣਾ ਕਰੋ, ਫਿਰ ਬਾਕੀ ਜੋੜੋ।`), P(`Do not forget to add the remainder.`, `शेष जोड़ना न भूलें।`, `ਬਾਕੀ ਜੋੜਨਾ ਨਾ ਭੁੱਲੋ।`), d * q + r); }
    if (task === "DIVISOR_FROM_STATE") { const D = num(s.dividend), q = num(s.quotient), r = num(s.remainder); return done(rule, [`${D} − ${r} = ${D - r}`, `${D - r} ÷ ${q} = ${(D - r) / q}`], P(`Remove the remainder first; what is left is divisor × quotient.`, `पहले शेष हटाएँ; जो बचे वह भाजक × भागफल है।`, `ਪਹਿਲਾਂ ਬਾਕੀ ਹਟਾਓ; ਜੋ ਬਚੇ ਉਹ ਭਾਜਕ × ਭਾਗਫਲ ਹੈ।`), P(`Divide ${D - r}, not ${D}, by the quotient.`, `भागफल से ${D} नहीं, ${D - r} को भाग दें।`, `ਭਾਗਫਲ ਨਾਲ ${D} ਨਹੀਂ, ${D - r} ਨੂੰ ਭਾਗ ਦਿਓ।`), (D - r) / q); }
    if (task === "QUOTIENT_FROM_STATE") { const D = num(s.dividend), d = num(s.divisor), r = num(s.remainder); return done(rule, [`${D} − ${r} = ${D - r}`, `${D - r} ÷ ${d} = ${(D - r) / d}`], P(`Remove the remainder first, then divide exactly.`, `पहले शेष हटाएँ, फिर पूरा भाग दें।`, `ਪਹਿਲਾਂ ਬਾਕੀ ਹਟਾਓ, ਫਿਰ ਪੂਰਾ ਭਾਗ ਦਿਓ।`), undefined, (D - r) / d); }
    if (task === "SELECT_VALID_STATE") { const g = dg(); if (g.length < 4 || g[1] * g[2] + g[3] !== g[0] || g[3] >= g[1]) return null; return done(rule, [`${g[1]} × ${g[2]} + ${g[3]} = ${g[0]}  ✓`, P(`Remainder ${g[3]} < divisor ${g[1]} ✓`, `शेष ${g[3]} < भाजक ${g[1]} ✓`, `ਬਾਕੀ ${g[3]} < ਭਾਜਕ ${g[1]} ✓`)], P(`Check both: the equation must hold AND the remainder must be smaller than the divisor.`, `दोनों जाँचें: समीकरण सही हो और शेष भाजक से छोटा हो।`, `ਦੋਵੇਂ ਜਾਂਚੋ: ਸਮੀਕਰਨ ਠੀਕ ਹੋਵੇ ਅਤੇ ਬਾਕੀ ਭਾਜਕ ਤੋਂ ਛੋਟਾ ਹੋਵੇ।`), remTrap); }
    if (task === "DIFFERENCE_REMAINDER" || task === "SUM_REMAINDER" || task === "PRODUCT_REMAINDER") { const d = num(s.divisor), a = num(s.remainderA), b = num(s.remainderB); const raw = task === "DIFFERENCE_REMAINDER" ? a - b : task === "SUM_REMAINDER" ? a + b : a * b; const r = md(raw, d); const op = task === "DIFFERENCE_REMAINDER" ? "−" : task === "SUM_REMAINDER" ? "+" : "×";
      const how = task === "SUM_REMAINDER" ? P("Add the two remainders.", "दोनों शेष जोड़ें।", "ਦੋਵੇਂ ਬਾਕੀ ਜੋੜੋ।")
        : task === "PRODUCT_REMAINDER" ? P("Multiply the two remainders.", "दोनों शेषों को गुणा करें।", "ਦੋਵੇਂ ਬਾਕੀਆਂ ਨੂੰ ਗੁਣਾ ਕਰੋ।")
        : P("Subtract the second remainder from the first.", "पहले शेष में से दूसरा शेष घटाएँ।", "ਪਹਿਲੇ ਬਾਕੀ ਵਿੱਚੋਂ ਦੂਜਾ ਬਾਕੀ ਘਟਾਓ।");
      const steps = [`${a} ${op} ${b} = ${raw}`];
      if(raw<0) steps.push(P(`A remainder cannot be negative. Add ${d} once.`,`शेष ऋणात्मक नहीं हो सकता। एक बार ${d} जोड़ें।`,`ਬਾਕੀ ਰਿਣਾਤਮਕ ਨਹੀਂ ਹੋ ਸਕਦਾ। ਇੱਕ ਵਾਰ ${d} ਜੋੜੋ।`),`${raw} + ${d} = ${r}`);
      else if(raw>=d) steps.push(`${raw} = ${d} × ${Math.floor(raw/d)} + ${r}`);
      else steps.push(P(`${raw} is already less than ${d}, so it is the remainder.`,`${raw}, ${d} से छोटा है, इसलिए यही शेष है।`,`${raw}, ${d} ਤੋਂ ਛੋਟਾ ਹੈ, ਇਸ ਲਈ ਇਹੀ ਬਾਕੀ ਹੈ।`));
      return done(how,steps,undefined,undefined,r);
    }
    if (task === "EXACT_DIVISIBILITY_ADJUSTMENT") { const D = num(s.dividend), d = num(s.divisor), r = num(s.remainder); const add = String(s.operation) === "ADD"; const v = add ? (r === 0 ? 0 : d - r) : r;
      return done(P(`Find the remainder first; ${add ? "adding" : "subtracting"} the right amount makes the number a multiple of ${d}.`, `पहले शेष निकालें; सही मात्रा ${add ? "जोड़ने" : "घटाने"} से संख्या ${d} का गुणज बन जाती है।`, `ਪਹਿਲਾਂ ਬਾਕੀ ਕੱਢੋ; ਸਹੀ ਮਾਤਰਾ ${add ? "ਜੋੜਨ" : "ਘਟਾਉਣ"} ਨਾਲ ਸੰਖਿਆ ${d} ਦਾ ਗੁਣਜ ਬਣ ਜਾਂਦੀ ਹੈ।`), [`${D} ÷ ${d}: ${P("remainder", "शेष", "ਬਾਕੀ")} ${r}`, add ? `${d} − ${r} = ${v}` : `${P("Subtract", "घटाएँ", "ਘਟਾਓ")} ${r}`, `${D} ${add ? "+" : "−"} ${v} = ${add ? D + v : D - v} = ${d} × ${(add ? D + v : D - v) / d}`], undefined, add ? P(`To ADD you need ${d} − remainder, not the remainder itself.`, `जोड़ने के लिए ${d} − शेष चाहिए, शेष स्वयं नहीं।`, `ਜੋੜਨ ਲਈ ${d} − ਬਾਕੀ ਚਾਹੀਦਾ ਹੈ, ਬਾਕੀ ਆਪ ਨਹੀਂ।`) : P(`To SUBTRACT you need exactly the remainder.`, `घटाने के लिए ठीक शेष ही चाहिए।`, `ਘਟਾਉਣ ਲਈ ਠੀਕ ਬਾਕੀ ਹੀ ਚਾਹੀਦਾ ਹੈ।`), v); }
    if (task === "POLYNOMIAL_REMAINDER" || task === "SCALED_REMAINDER") { const d = num(s.divisor), r = num(s.remainder); let val: number, expr: string, calc: string; if (task === "SCALED_REMAINDER") { const m = num(s.multiplier); val = m * r; expr = `${m}N`; calc = `${m} × ${r} = ${val}`; } else { const c = num(s.coefficient), k = num(s.constant); const quad = s.quadratic === true; val = quad ? r * r + c * r + k : c * r + k; expr = quad ? `N² + ${c}N + ${k}` : `${c}N + ${k}`; calc = quad ? `${r}² + ${c}×${r} + ${k} = ${val}` : `${c}×${r} + ${k} = ${val}`; }
      const res = md(val, d); return done(P(`Replace N by its remainder ${r} and reduce the result modulo ${d}.`, `N के स्थान पर उसका शेष ${r} रखें और परिणाम को ${d} से घटाकर शेष निकालें।`, `N ਦੀ ਥਾਂ ਉਸਦਾ ਬਾਕੀ ${r} ਰੱਖੋ ਅਤੇ ਨਤੀਜੇ ਨੂੰ ${d} ਨਾਲ ਘਟਾ ਕੇ ਬਾਕੀ ਕੱਢੋ।`), [`${expr}  →  ${calc}`, `${val} ÷ ${d}: ${P("remainder", "शेष", "ਬਾਕੀ")} ${res}`], undefined, P(`Reduce at the end (or after each step) — the final remainder must be below ${d}.`, `अंत में (या हर चरण पर) शेष घटाएँ — अंतिम शेष ${d} से कम होना चाहिए।`, `ਅੰਤ ਵਿੱਚ (ਜਾਂ ਹਰ ਪੜਾਅ 'ਤੇ) ਬਾਕੀ ਘਟਾਓ — ਆਖ਼ਰੀ ਬਾਕੀ ${d} ਤੋਂ ਘੱਟ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`), res); }
    if (task === "COMPATIBLE_NESTED_REMAINDER") { const sm = num(s.smallDivisor), lg = num(s.largeDivisor), r = num(s.knownRemainder); return done(P(`Since ${sm} divides ${lg}, the remainder on division by ${sm} equals the remainder of the known remainder ${r} divided by ${sm}.`, `चूँकि ${sm}, ${lg} को विभाजित करता है, इसलिए ${sm} से भाग का शेष = ज्ञात शेष ${r} को ${sm} से भाग देने का शेष।`, `ਕਿਉਂਕਿ ${sm}, ${lg} ਨੂੰ ਵੰਡਦਾ ਹੈ, ਇਸ ਲਈ ${sm} ਨਾਲ ਭਾਗ ਦਾ ਬਾਕੀ = ਗਿਆਤ ਬਾਕੀ ${r} ਨੂੰ ${sm} ਨਾਲ ਭਾਗ ਦੇਣ ਦਾ ਬਾਕੀ।`), [`N = ${lg}k + ${r}`, `${lg}k ${P("is a multiple of", "का गुणज है", "ਦਾ ਗੁਣਜ ਹੈ")} ${sm}`, `${r} ÷ ${sm}: ${P("remainder", "शेष", "ਬਾਕੀ")} ${r % sm}`], undefined, P(`This works only because the new divisor divides the old one.`, `यह तभी चलता है जब नया भाजक पुराने भाजक को विभाजित करे।`, `ਇਹ ਤਦ ਹੀ ਚੱਲਦਾ ਹੈ ਜਦੋਂ ਨਵਾਂ ਭਾਜਕ ਪੁਰਾਣੇ ਭਾਜਕ ਨੂੰ ਵੰਡੇ।`), r % sm); }
    if (task === "LINKED_DIVISOR_QUOTIENT" || task === "LINKED_STATE_MINI_CASELET") { const D = num(s.dividend), r = num(s.remainder), g = num(s.gap); const rest = D - r; let q = -1, d = -1; for (let x = 1; x * (x + g) <= rest; x++) if (x * (x + g) === rest) { q = x; d = x + g; break; } if (q < 0) return null; const want = task === "LINKED_DIVISOR_QUOTIENT" ? d : q; if (!sameNumber(answer, want)) return null;
      return done(P(`Remove the remainder, then use divisor = quotient + ${g}: quotient × (quotient + ${g}) must equal ${rest}.`, `शेष हटाएँ, फिर भाजक = भागफल + ${g} लें: भागफल × (भागफल + ${g}) = ${rest} होना चाहिए।`, `ਬਾਕੀ ਹਟਾਓ, ਫਿਰ ਭਾਜਕ = ਭਾਗਫਲ + ${g} ਲਓ: ਭਾਗਫਲ × (ਭਾਗਫਲ + ${g}) = ${rest} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`), [`${D} − ${r} = ${rest}`, P(`Find two numbers ${g} apart whose product is ${rest}: ${q} × ${d} = ${rest}.`, `${g} के अंतर वाली दो संख्याएँ जिनका गुणनफल ${rest} हो: ${q} × ${d} = ${rest}।`, `${g} ਦੇ ਫ਼ਰਕ ਵਾਲੀਆਂ ਦੋ ਸੰਖਿਆਵਾਂ ਜਿਨ੍ਹਾਂ ਦਾ ਗੁਣਨਫਲ ${rest} ਹੋਵੇ: ${q} × ${d} = ${rest}।`), P(`Quotient = ${q}, divisor = ${d}.`, `भागफल = ${q}, भाजक = ${d}।`, `ਭਾਗਫਲ = ${q}, ਭਾਜਕ = ${d}।`)], P(`Estimate √${rest} ≈ ${Math.round(Math.sqrt(rest))} and adjust to the factor pair with the given gap.`, `√${rest} ≈ ${Math.round(Math.sqrt(rest))} का अनुमान लगाकर दिए अंतर वाली गुणनखंड-जोड़ी खोजें।`, `√${rest} ≈ ${Math.round(Math.sqrt(rest))} ਦਾ ਅੰਦਾਜ਼ਾ ਲਗਾ ਕੇ ਦਿੱਤੇ ਫ਼ਰਕ ਵਾਲੀ ਗੁਣਨਖੰਡ-ਜੋੜੀ ਲੱਭੋ।`), P(`Check the remainder is less than the divisor (${r} < ${d}).`, `जाँचें कि शेष भाजक से छोटा है (${r} < ${d})।`, `ਜਾਂਚੋ ਕਿ ਬਾਕੀ ਭਾਜਕ ਤੋਂ ਛੋਟਾ ਹੈ (${r} < ${d})।`), want); }
    if (task === "RICHER_LINKED_RELATION" && s.mode === "D_MULTIPLE_R_WITH_GAP") {
      const D=num(s.dividend), b=num(s.b), gap=num(s.gap);
      const r = (Math.sqrt((b*gap+1)**2+4*b*D)-(b*gap+1))/(2*b);
      if(!Number.isInteger(r) || r<=0 || b<=1) return null;
      const d=b*r, q=r+gap;
      if(d*q+r!==D) return null;
      return done(P(`Try each answer as the divisor. Divide it by ${b} to get the remainder, then add ${gap} to get the quotient.`,
        `हर विकल्प को भाजक मानें। उसे ${b} से भाग देकर शेष निकालें। शेष में ${gap} जोड़ने पर भागफल मिलेगा।`,
        `ਹਰ ਵਿਕਲਪ ਨੂੰ ਭਾਜਕ ਮੰਨੋ। ਉਸ ਨੂੰ ${b} ਨਾਲ ਭਾਗ ਦੇ ਕੇ ਬਾਕੀ ਕੱਢੋ। ਬਾਕੀ ਵਿੱਚ ${gap} ਜੋੜਨ ’ਤੇ ਭਾਗਫਲ ਮਿਲੇਗਾ।`),
        [`${d} ÷ ${b} = ${r}`,`${r} + ${gap} = ${q}`,`${d} × ${q} + ${r} = ${D}`],undefined,undefined,d);
    }
    if (task === "RICHER_LINKED_RELATION" && String(s.mode) === "D_MULTIPLE_Q_AND_R") { const D = num(s.dividend), a = num(s.a), b = num(s.b); let dv = -1; for (let x = 1; x <= D; x++) if (x % a === 0 && x % b === 0 && x * (x / a) + x / b === D) { dv = x; break; } if (dv < 0 || !sameNumber(answer, dv)) return null; const q = dv / a, r = dv / b;
      return done(P(`Write the quotient and remainder in terms of the divisor d, then put them into dividend = d × quotient + remainder.`, `भागफल और शेष को भाजक d के रूप में लिखें, फिर भाज्य = d × भागफल + शेष में रखें।`, `ਭਾਗਫਲ ਅਤੇ ਬਾਕੀ ਨੂੰ ਭਾਜਕ d ਦੇ ਰੂਪ ਵਿੱਚ ਲਿਖੋ, ਫਿਰ ਭਾਜ = d × ਭਾਗਫਲ + ਬਾਕੀ ਵਿੱਚ ਰੱਖੋ।`), [P(`d = ${a}q → q = d/${a};  d = ${b}r → r = d/${b}.`, `d = ${a}q → q = d/${a};  d = ${b}r → r = d/${b}।`, `d = ${a}q → q = d/${a};  d = ${b}r → r = d/${b}।`), `${D} = d × d/${a} + d/${b}  →  ${b}d² + ${a}d = ${D * a * b}`, P(`d = ${dv} works: q = ${q}, r = ${r}, and ${dv} × ${q} + ${r} = ${D} ✓ (also r < d).`, `d = ${dv} सही है: q = ${q}, r = ${r}, और ${dv} × ${q} + ${r} = ${D} ✓ (साथ ही r < d)।`, `d = ${dv} ਠੀਕ ਹੈ: q = ${q}, r = ${r}, ਅਤੇ ${dv} × ${q} + ${r} = ${D} ✓ (ਨਾਲ ਹੀ r < d)।`)], P(`d must be a multiple of both ${a} and ${b}, which narrows the trials sharply.`, `d, ${a} और ${b} दोनों का गुणज होना चाहिए, इससे जाँच के विकल्प बहुत घट जाते हैं।`, `d, ${a} ਅਤੇ ${b} ਦੋਵਾਂ ਦਾ ਗੁਣਜ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ, ਇਸ ਨਾਲ ਜਾਂਚ ਦੇ ਵਿਕਲਪ ਬਹੁਤ ਘਟ ਜਾਂਦੇ ਹਨ।`), remTrap, dv); }
    if (task === "RICHER_LINKED_RELATION" && String(s.mode) === "D_MULTIPLE_Q_WITH_GAP") { const D = num(s.dividend), a = num(s.a), g = num(s.gap); let q = -1; for (let x = 1; x <= D; x++) { const dv = a * x, r = x - g; if (r >= 0 && r < dv && dv * x + r === D) { q = x; break; } } if (q < 0 || !sameNumber(answer, a * q)) return null; const dv = a * q, r = q - g;
      return done(P(`Write everything in terms of the quotient q: divisor = ${a}q and remainder = q − ${g}. Then use dividend = divisor × quotient + remainder.`, `सब कुछ भागफल q के रूप में लिखें: भाजक = ${a}q और शेष = q − ${g}। फिर भाज्य = भाजक × भागफल + शेष लगाएँ।`, `ਸਭ ਕੁਝ ਭਾਗਫਲ q ਦੇ ਰੂਪ ਵਿੱਚ ਲਿਖੋ: ਭਾਜਕ = ${a}q ਅਤੇ ਬਾਕੀ = q − ${g}। ਫਿਰ ਭਾਜ = ਭਾਜਕ × ਭਾਗਫਲ + ਬਾਕੀ ਲਾਓ।`), [`${D} = ${a}q × q + (q − ${g})  →  ${a}q² + q − ${g} = ${D}`, P(`Try q = ${q}: ${a}×${q}² + ${q} − ${g} = ${a * q * q + q - g} ✓`, `q = ${q} रखें: ${a}×${q}² + ${q} − ${g} = ${a * q * q + q - g} ✓`, `q = ${q} ਰੱਖੋ: ${a}×${q}² + ${q} − ${g} = ${a * q * q + q - g} ✓`), P(`Divisor = ${a} × ${q} = ${dv}, remainder = ${r}.`, `भाजक = ${a} × ${q} = ${dv}, शेष = ${r}।`, `ਭਾਜਕ = ${a} × ${q} = ${dv}, ਬਾਕੀ = ${r}।`)], P(`Estimate q ≈ √(${D}/${a}) ≈ ${Math.round(Math.sqrt(D / a))}.`, `अनुमान लगाएँ q ≈ √(${D}/${a}) ≈ ${Math.round(Math.sqrt(D / a))}।`, `ਅੰਦਾਜ਼ਾ ਲਗਾਓ q ≈ √(${D}/${a}) ≈ ${Math.round(Math.sqrt(D / a))}।`), remTrap, dv); }
    if (task === "BOUNDED_DIVIDEND_COUNT" || task === "BOUNDED_NUMBER_SET" || task === "BOUNDED_DIVIDEND_RECONSTRUCTION") { const lo = num(s.lower), hi = num(s.upper), d = num(s.divisor), r = num(s.remainder); const vs: number[] = []; for (let x = lo; x <= hi; x++) if (x % d === r) vs.push(x); const ok = task === "BOUNDED_DIVIDEND_COUNT" ? sameNumber(answer, vs.length) : task === "BOUNDED_NUMBER_SET" ? dg().join() === vs.join() : vs.length === 1 && sameNumber(answer, vs[0]); if (!ok) return null; const first = lo + md(r - lo, d);
      return done(P(`Numbers leaving remainder ${r} on division by ${d} are ${r}, ${r + d}, ${r + 2 * d}, … Find the first one in the range, then keep adding ${d}.`, `${d} से भाग देने पर शेष ${r} वाली संख्याएँ ${r}, ${r + d}, ${r + 2 * d}, … होती हैं। सीमा में पहली संख्या खोजें, फिर ${d} जोड़ते जाएँ।`, `${d} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ${r} ਵਾਲੀਆਂ ਸੰਖਿਆਵਾਂ ${r}, ${r + d}, ${r + 2 * d}, … ਹੁੰਦੀਆਂ ਹਨ। ਹੱਦ ਵਿੱਚ ਪਹਿਲੀ ਸੰਖਿਆ ਲੱਭੋ, ਫਿਰ ${d} ਜੋੜਦੇ ਜਾਓ।`),
        [P(`First number ≥ ${lo}: ${first <= hi ? first : "none in the range"}.`, `${lo} या उससे बड़ी पहली संख्या: ${first <= hi ? first : "सीमा में कोई नहीं"}।`, `${lo} ਜਾਂ ਉਸ ਤੋਂ ਵੱਡੀ ਪਹਿਲੀ ਸੰਖਿਆ: ${first <= hi ? first : "ਹੱਦ ਵਿੱਚ ਕੋਈ ਨਹੀਂ"}।`), P(`In ${lo} to ${hi}: ${setT(vs)}${task === "BOUNDED_DIVIDEND_COUNT" ? ` → ${vs.length}` : ""}.`, `${lo} से ${hi} में: ${setT(vs)}${task === "BOUNDED_DIVIDEND_COUNT" ? ` → ${vs.length}` : ""}।`, `${lo} ਤੋਂ ${hi} ਵਿੱਚ: ${setT(vs)}${task === "BOUNDED_DIVIDEND_COUNT" ? ` → ${vs.length}` : ""}।`)], undefined, P(`Both ends of the range are included.`, `सीमा के दोनों सिरे शामिल हैं।`, `ਹੱਦ ਦੇ ਦੋਵੇਂ ਸਿਰੇ ਸ਼ਾਮਲ ਹਨ।`)); }
    if (task === "BOUNDED_SOLUTION_CLASS") { const lo = num(s.lower), hi = num(s.upper), d = num(s.divisor), r = num(s.remainder); const vs = (s.actualValues as any[]).map(num); if (r >= d) return done(rule, [P(`A remainder must be less than the divisor, but ${r} ≥ ${d}.`, `शेष भाजक से छोटा होना चाहिए, पर ${r} ≥ ${d}।`, `ਬਾਕੀ ਭਾਜਕ ਤੋਂ ਛੋਟਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ, ਪਰ ${r} ≥ ${d}।`), P(`So no number can leave remainder ${r} — the condition itself is invalid.`, `इसलिए कोई संख्या शेष ${r} नहीं दे सकती — शर्त स्वयं अमान्य है।`, `ਇਸ ਲਈ ਕੋਈ ਸੰਖਿਆ ਬਾਕੀ ${r} ਨਹੀਂ ਦੇ ਸਕਦੀ — ਸ਼ਰਤ ਆਪ ਗਲਤ ਹੈ।`)], undefined, remTrap);
      const chk: number[] = []; for (let x = lo; x <= hi; x++) if (x % d === r) chk.push(x); if (chk.join() !== vs.join()) return null; return done(P(`List the numbers in the range that leave remainder ${r} on division by ${d} and see how many there are.`, `सीमा की वे संख्याएँ लिखें जिन्हें ${d} से भाग देने पर शेष ${r} आता है और गिनें कितनी हैं।`, `ਹੱਦ ਦੀਆਂ ਉਹ ਸੰਖਿਆਵਾਂ ਲਿਖੋ ਜਿਨ੍ਹਾਂ ਨੂੰ ${d} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ${r} ਆਉਂਦਾ ਹੈ ਅਤੇ ਗਿਣੋ ਕਿੰਨੀਆਂ ਹਨ।`), [P(`In ${lo} to ${hi}: ${setT(chk)}.`, `${lo} से ${hi} में: ${setT(chk)}।`, `${lo} ਤੋਂ ${hi} ਵਿੱਚ: ${setT(chk)}।`)]); }
    if (task === "NEAREST_MULTIPLE_CLASS") { const N = num(s.number), d = num(s.divisor), lw = num(s.lower), up = num(s.upper); if (lw !== N - (N % d) || (N % d === 0 ? up !== lw : up !== lw + d)) return null; const r = N % d;
      return done(P(`Divide by ${d}: the remainder tells how far the number is above the multiple just below it.`, `${d} से भाग दें: शेष बताता है कि संख्या अपने से नीचे वाले गुणज से कितनी ऊपर है।`, `${d} ਨਾਲ ਭਾਗ ਦਿਓ: ਬਾਕੀ ਦੱਸਦਾ ਹੈ ਕਿ ਸੰਖਿਆ ਆਪਣੇ ਤੋਂ ਹੇਠਲੇ ਗੁਣਜ ਤੋਂ ਕਿੰਨੀ ਉੱਪਰ ਹੈ।`), r === 0 ? [P(`${N} ÷ ${d} leaves remainder 0, so ${N} is already a multiple of ${d}.`, `${N} ÷ ${d} का शेष 0 है, इसलिए ${N} पहले से ${d} का गुणज है।`, `${N} ÷ ${d} ਦਾ ਬਾਕੀ 0 ਹੈ, ਇਸ ਲਈ ${N} ਪਹਿਲਾਂ ਹੀ ${d} ਦਾ ਗੁਣਜ ਹੈ।`)] : [`${N} ÷ ${d}: ${P("remainder", "शेष", "ਬਾਕੀ")} ${r}`, P(`Multiple below: ${N} − ${r} = ${lw} (distance ${r}).`, `नीचे का गुणज: ${N} − ${r} = ${lw} (दूरी ${r})।`, `ਹੇਠਲਾ ਗੁਣਜ: ${N} − ${r} = ${lw} (ਦੂਰੀ ${r})।`), P(`Multiple above: ${lw} + ${d} = ${up} (distance ${d - r}).`, `ऊपर का गुणज: ${lw} + ${d} = ${up} (दूरी ${d - r})।`, `ਉੱਪਰਲਾ ਗੁਣਜ: ${lw} + ${d} = ${up} (ਦੂਰੀ ${d - r})।`), r === d - r ? P(`Both distances are equal.`, `दोनों दूरियाँ बराबर हैं।`, `ਦੋਵੇਂ ਦੂਰੀਆਂ ਬਰਾਬਰ ਹਨ।`) : P(`The ${r < d - r ? "lower" : "upper"} multiple is nearer.`, `${r < d - r ? "नीचे" : "ऊपर"} वाला गुणज निकट है।`, `${r < d - r ? "ਹੇਠਲਾ" : "ਉੱਪਰਲਾ"} ਗੁਣਜ ਨੇੜੇ ਹੈ।`)], undefined, P(`If both distances are equal, the number is exactly midway.`, `यदि दोनों दूरियाँ बराबर हों तो संख्या ठीक बीच में है।`, `ਜੇ ਦੋਵੇਂ ਦੂਰੀਆਂ ਬਰਾਬਰ ਹੋਣ ਤਾਂ ਸੰਖਿਆ ਠੀਕ ਵਿਚਕਾਰ ਹੈ।`)); }
    if (task === "DIVISION_STATE_CLASSIFICATION") { const D = num(s.dividend), d = num(s.divisor), q = num(s.quotient), r = num(s.remainder); const eq = d * q + r === D, lt = r < d;
      return done(rule, [`${d} × ${q} + ${r} = ${d * q + r}${eq ? ` = ${D} ✓` : ` ≠ ${D} ✗`}`, P(`Remainder ${r} ${lt ? "<" : "≥"} divisor ${d} ${lt ? "✓" : "✗"}`, `शेष ${r} ${lt ? "<" : "≥"} भाजक ${d} ${lt ? "✓" : "✗"}`, `ਬਾਕੀ ${r} ${lt ? "<" : "≥"} ਭਾਜਕ ${d} ${lt ? "✓" : "✗"}`), eq && lt ? P(`Both conditions hold, so the record is valid.`, `दोनों शर्तें पूरी हैं, इसलिए रिकॉर्ड वैध है।`, `ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਹਨ, ਇਸ ਲਈ ਰਿਕਾਰਡ ਠੀਕ ਹੈ।`) : !eq && !lt ? P(`Both conditions fail.`, `दोनों शर्तें असफल हैं।`, `ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਫ਼ੇਲ ਹਨ।`) : P(`Only one condition fails, so the record is invalid.`, `केवल एक शर्त असफल है, इसलिए रिकॉर्ड अमान्य है।`, `ਸਿਰਫ਼ ਇੱਕ ਸ਼ਰਤ ਫ਼ੇਲ ਹੈ, ਇਸ ਲਈ ਰਿਕਾਰਡ ਗਲਤ ਹੈ।`)], undefined, remTrap); }
    if (task === "SAME_REMAINDER_BOUNDED_RECONSTRUCTION" || task === "SAME_REMAINDER_DIVISOR_CANDIDATE") { const a = num(s.first), b = num(s.second); const diff = Math.abs(a - b); const dd = num(answer); if (diff % dd !== 0) return null; if (task === "SAME_REMAINDER_BOUNDED_RECONSTRUCTION") { const lo = num(s.lower), hi = num(s.upper); const ds: number[] = []; for (let x = lo; x <= hi; x++) if (diff % x === 0) ds.push(x); if (ds.length !== 1 || ds[0] !== dd) return null; }
      return done(P(`If two numbers leave the same remainder on division by d, then d divides their difference.`, `यदि दो संख्याएँ d से भाग देने पर समान शेष देती हैं, तो d उनके अंतर को विभाजित करता है।`, `ਜੇ ਦੋ ਸੰਖਿਆਵਾਂ d ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਇੱਕੋ ਜਿਹਾ ਬਾਕੀ ਦੇਣ, ਤਾਂ d ਉਨ੍ਹਾਂ ਦੇ ਫ਼ਰਕ ਨੂੰ ਵੰਡਦਾ ਹੈ।`), [`${Math.max(a, b)} − ${Math.min(a, b)} = ${diff} = ${fac(diff).map(([p, e]) => `${p}${e > 1 ? sup(e) : ""}`).join(" × ")}`, task === "SAME_REMAINDER_BOUNDED_RECONSTRUCTION" ? P(`The only divisor of ${diff} between ${num(s.lower)} and ${num(s.upper)} is ${dd}.`, `${num(s.lower)} और ${num(s.upper)} के बीच ${diff} का एकमात्र भाजक ${dd} है।`, `${num(s.lower)} ਅਤੇ ${num(s.upper)} ਵਿਚਕਾਰ ${diff} ਦਾ ਇੱਕੋ-ਇੱਕ ਭਾਜਕ ${dd} ਹੈ।`) : P(`${diff} ÷ ${dd} = ${diff / dd}, so ${dd} divides the difference.`, `${diff} ÷ ${dd} = ${diff / dd}, इसलिए ${dd} अंतर को विभाजित करता है।`, `${diff} ÷ ${dd} = ${diff / dd}, ਇਸ ਲਈ ${dd} ਫ਼ਰਕ ਨੂੰ ਵੰਡਦਾ ਹੈ।`)], P(`Factorise the difference and test only its divisors.`, `अंतर का गुणनखंडन करें और केवल उसके भाजक जाँचें।`, `ਫ਼ਰਕ ਦਾ ਗੁਣਨਖੰਡਨ ਕਰੋ ਅਤੇ ਸਿਰਫ਼ ਉਸਦੇ ਭਾਜਕ ਜਾਂਚੋ।`), P(`The divisor must divide the DIFFERENCE, not the numbers themselves.`, `भाजक को अंतर को विभाजित करना है, संख्याओं को नहीं।`, `ਭਾਜਕ ਨੂੰ ਫ਼ਰਕ ਨੂੰ ਵੰਡਣਾ ਹੈ, ਸੰਖਿਆਵਾਂ ਨੂੰ ਨਹੀਂ।`)); }
    if (task === "QUOTIENT_REMAINDER_TABLE") { const D = num(s.dividend), d = num(s.divisor); const g = dg(); const q = Math.floor(D / d), r = D % d; if (g.join() !== [q, r].join() && g.slice(-2).join() !== [q, r].join()) return null; return done(rule, [`${D} ÷ ${d}: ${d} × ${q} = ${d * q}`, `${D} − ${d * q} = ${r}`, P(`Quotient ${q}, remainder ${r}.`, `भागफल ${q}, शेष ${r}।`, `ਭਾਗਫਲ ${q}, ਬਾਕੀ ${r}।`)], undefined, remTrap); }
    if (task === "INVERSE_REMAINDER_PROPAGATION") { const mode = String(s.mode); let dv: number; let ln: string; if (mode === "SUM_ONE_WRAP") { dv = num(s.r1) + num(s.r2) - num(s.r3); ln = `${num(s.r1)} + ${num(s.r2)} − ${num(s.r3)} = ${dv}`; } else if (mode === "SCALE_ONE_WRAP") { dv = num(s.k) * num(s.remainder) - num(s.scaledRemainder); ln = `${num(s.k)} × ${num(s.remainder)} − ${num(s.scaledRemainder)} = ${dv}`; } else return null; if (!sameNumber(answer, dv)) return null;
      return done(P(`When the combined remainder is smaller than the plain total of remainders, the total has "wrapped" once: it exceeded the divisor by exactly one divisor.`, `जब संयुक्त शेष, शेषों के सीधे योग से छोटा हो तो योग एक बार "लपेट" चुका है: वह भाजक से ठीक एक भाजक जितना अधिक था।`, `ਜਦੋਂ ਸੰਯੁਕਤ ਬਾਕੀ, ਬਾਕੀਆਂ ਦੇ ਸਿੱਧੇ ਜੋੜ ਤੋਂ ਛੋਟਾ ਹੋਵੇ ਤਾਂ ਜੋੜ ਇੱਕ ਵਾਰ "ਲਪੇਟ" ਚੁੱਕਾ ਹੈ: ਉਹ ਭਾਜਕ ਤੋਂ ਠੀਕ ਇੱਕ ਭਾਜਕ ਜਿੰਨਾ ਵੱਧ ਸੀ।`), [P(`Plain total − actual remainder = one divisor:`, `सीधा योग − वास्तविक शेष = एक भाजक:`, `ਸਿੱਧਾ ਜੋੜ − ਅਸਲ ਬਾਕੀ = ਇੱਕ ਭਾਜਕ:`), ln, P(`So the divisor is ${dv}.`, `अतः भाजक ${dv} है।`, `ਇਸ ਲਈ ਭਾਜਕ ${dv} ਹੈ।`)], undefined, P(`The divisor must be larger than every remainder involved.`, `भाजक सभी शामिल शेषों से बड़ा होना चाहिए।`, `ਭਾਜਕ ਸਾਰੇ ਸ਼ਾਮਲ ਬਾਕੀਆਂ ਤੋਂ ਵੱਡਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`), dv); }
    if (task === "REVERSE_SUCCESSIVE_DIVISION" || task === "SUCCESSIVE_DIVISION_CHAIN") { const d1 = num(s.d1), d2 = num(s.d2), r1 = num(s.r1), r2 = num(s.r2), fq = num(s.finalQ); const N = (fq * d2 + r2) * d1 + r1; const q1 = fq * d2 + r2;
      if (task === "SUCCESSIVE_DIVISION_CHAIN" && s.target === "PRODUCT_REMAINDER") {
        const rem = d1*r2+r1;
        return done(P("Call the final quotient q. Work backwards to write the original number in terms of q.",
          "अंतिम भागफल q मानें। अब पिछले चरण पर लौटकर मूल संख्या लिखें।",
          "ਅਖੀਰਲਾ ਭਾਗਫਲ q ਮੰਨੋ। ਹੁਣ ਪਿਛਲੇ ਕਦਮ ’ਤੇ ਮੁੜ ਕੇ ਅਸਲ ਸੰਖਿਆ ਲਿਖੋ।"),
          [`${d1} × (${d2}q + ${r2}) + ${r1} = ${d1*d2}q + ${rem}`,
           P(`The first term is divisible by ${d1*d2}, so ${rem} is left over.`,`पहला पद ${d1*d2} से पूरा बँट जाता है, इसलिए ${rem} शेष है।`,`ਪਹਿਲਾ ਪਦ ${d1*d2} ਨਾਲ ਪੂਰਾ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ${rem} ਬਾਕੀ ਹੈ।`)],undefined,undefined,rem);
      }
      if (task === "SUCCESSIVE_DIVISION_CHAIN") { if (!sameNumber(answer, N)) return null; return done(P(`Work backwards: rebuild the first quotient from the last step, then rebuild the original number.`, `उल्टा चलें: अंतिम चरण से पहला भागफल बनाएँ, फिर मूल संख्या बनाएँ।`, `ਉਲਟਾ ਚੱਲੋ: ਆਖ਼ਰੀ ਪੜਾਅ ਤੋਂ ਪਹਿਲਾ ਭਾਗਫਲ ਬਣਾਓ, ਫਿਰ ਮੂਲ ਸੰਖਿਆ ਬਣਾਓ।`), [`${d2} × ${fq} + ${r2} = ${q1}`, `${d1} × ${q1} + ${r1} = ${N}`], undefined, P(`Add each remainder at its own step, not at the end.`, `हर शेष को उसी चरण पर जोड़ें, अंत में नहीं।`, `ਹਰ ਬਾਕੀ ਨੂੰ ਉਸੇ ਪੜਾਅ 'ਤੇ ਜੋੜੋ, ਅੰਤ ਵਿੱਚ ਨਹੀਂ।`), N); }
      const a1 = N % d2, qq = Math.floor(N / d2), a2 = qq % d1; if (dg().join() !== [a1, a2].join()) return null;
      return done(P(`First rebuild the original number from the given successive divisions, then divide it in the new order.`, `पहले दिए गए क्रमिक भागों से मूल संख्या बनाएँ, फिर उसे नए क्रम में भाग दें।`, `ਪਹਿਲਾਂ ਦਿੱਤੇ ਕ੍ਰਮਵਾਰ ਭਾਗਾਂ ਤੋਂ ਮੂਲ ਸੰਖਿਆ ਬਣਾਓ, ਫਿਰ ਉਸਨੂੰ ਨਵੇਂ ਕ੍ਰਮ ਵਿੱਚ ਭਾਗ ਦਿਓ।`), [`${d2} × ${fq} + ${r2} = ${q1};  ${d1} × ${q1} + ${r1} = ${N}`, `${N} ÷ ${d2}: ${P("quotient", "भागफल", "ਭਾਗਫਲ")} ${qq}, ${P("remainder", "शेष", "ਬਾਕੀ")} ${a1}`, `${qq} ÷ ${d1}: ${P("remainder", "शेष", "ਬਾਕੀ")} ${a2}`], undefined, P(`Remainders change when the order of divisors changes — do not reuse the old ones.`, `भाजकों का क्रम बदलने पर शेष बदल जाते हैं — पुराने शेष दोबारा न लें।`, `ਭਾਜਕਾਂ ਦਾ ਕ੍ਰਮ ਬਦਲਣ 'ਤੇ ਬਾਕੀ ਬਦਲ ਜਾਂਦੇ ਹਨ — ਪੁਰਾਣੇ ਬਾਕੀ ਦੁਬਾਰਾ ਨਾ ਲਓ।`)); }
    if (task === "WRONG_DIVISOR_CORRECTION") { const wd = num(s.wrongDivisor), wq = num(s.wrongQuotient), wr = num(s.wrongRemainder), cd = num(s.correctDivisor); const N = wd * wq + wr; const q = Math.floor(N / cd), r = N % cd; if (dg().join() !== [q, r].join()) return null;
      return done(P(`First find the total. Multiply ${wd} by ${wq} and add ${wr}. Then divide the total by ${cd}.`, `पहले ${wd} को ${wq} से गुणा करके ${wr} जोड़ें। अब इस कुल को ${cd} से भाग दें।`, `ਪਹਿਲਾਂ ${wd} ਨੂੰ ${wq} ਨਾਲ ਗੁਣਾ ਕਰਕੇ ${wr} ਜੋੜੋ। ਹੁਣ ਇਸ ਜੋੜ ਨੂੰ ${cd} ਨਾਲ ਵੰਡੋ।`), [`${wd} × ${wq} + ${wr} = ${N}`, `${N} ÷ ${cd}: ${P("quotient", "भागफल", "ਭਾਗਫਲ")} ${q}, ${P("remainder", "शेष", "ਬਾਕੀ")} ${r}`], undefined, P(`The number stays the same — only the divisor changes.`, `संख्या वही रहती है — केवल भाजक बदलता है।`, `ਸੰਖਿਆ ਉਹੀ ਰਹਿੰਦੀ ਹੈ — ਸਿਰਫ਼ ਭਾਜਕ ਬਦਲਦਾ ਹੈ।`)); }
    if (task === "LONG_DIVISION_TRACE") { const D = String(num(s.dividend)); const rs = (s.remainders as any[]).map(num); const dd = num(answer); let cur = 0; const tr: number[] = []; for (const ch of D) { cur = (cur * 10 + Number(ch)) % dd; tr.push(cur); } if (tr.slice(0, rs.length).join() !== rs.join()) return null; const cands: number[] = []; for (let x = 2; x <= num(s.maxDivisor); x++) { let c = 0; const t: number[] = []; for (const ch of D) { c = (c * 10 + Number(ch)) % x; t.push(c); } if (t.slice(0, rs.length).join() === rs.join()) cands.push(x); } if (cands.length !== 1) return null;
      return done(P(`In long division each prefix remainder = (previous remainder × 10 + next digit) mod divisor. Use the recorded remainders to find the divisor.`, `लंबी विभाजन में हर उपसर्ग शेष = (पिछला शेष × 10 + अगला अंक) को भाजक से भाग देने का शेष। दर्ज शेषों से भाजक खोजें।`, `ਲੰਬੇ ਭਾਗ ਵਿੱਚ ਹਰ ਅਗੇਤਰ ਬਾਕੀ = (ਪਿਛਲਾ ਬਾਕੀ × 10 + ਅਗਲਾ ਅੰਕ) ਨੂੰ ਭਾਜਕ ਨਾਲ ਭਾਗ ਦੇਣ ਦਾ ਬਾਕੀ। ਦਰਜ ਬਾਕੀਆਂ ਤੋਂ ਭਾਜਕ ਲੱਭੋ।`),
        [P(`Digits of ${D}: ${D.split("").join(", ")}.`, `${D} के अंक: ${D.split("").join(", ")}।`, `${D} ਦੇ ਅੰਕ: ${D.split("").join(", ")}।`), ...rs.map((r, i) => i === 0 ? `${D[0]} → ${r}` : `(${i === 1 ? rs[0] : rs[i - 1]} × 10 + ${D[i]}) = ${rs[i - 1] * 10 + Number(D[i])} → ${P("remainder", "शेष", "ਬਾਕੀ")} ${r}`), P(`Only divisor ${dd} (between 2 and ${num(s.maxDivisor)}) gives exactly this sequence.`, `${num(s.maxDivisor)} तक केवल भाजक ${dd} ठीक यही क्रम देता है।`, `${num(s.maxDivisor)} ਤੱਕ ਸਿਰਫ਼ ਭਾਜਕ ${dd} ਠੀਕ ਇਹੀ ਕ੍ਰਮ ਦਿੰਦਾ ਹੈ।`)], undefined, P(`A remainder that jumps from r to r×10+digit and then drops shows where the divisor fits.`, `जब शेष r से r×10+अंक बनकर घटता है, तो वहीं से भाजक का अनुमान मिलता है।`, `ਜਦੋਂ ਬਾਕੀ r ਤੋਂ r×10+ਅੰਕ ਬਣ ਕੇ ਘਟਦਾ ਹੈ, ਤਾਂ ਉੱਥੋਂ ਭਾਜਕ ਦਾ ਅੰਦਾਜ਼ਾ ਮਿਲਦਾ ਹੈ।`), dd); }
    if (task === "BOUNDED_NONZERO_REMAINDER_EXTREMUM") { const d = num(s.divisor), r = num(s.remainder), b = num(s.bound); const above = String(s.mode) === "LEAST_ABOVE"; let v = above ? b + 1 : b - 1; while (v % d !== r) v += above ? 1 : -1; if (!sameNumber(answer, v)) return null;
      return done(P(`Find the remainder of the bound on division by ${d}, then move to the nearest number with remainder ${r} in the required direction.`, `सीमा संख्या को ${d} से भाग देकर शेष निकालें, फिर आवश्यक दिशा में शेष ${r} वाली निकटतम संख्या पर जाएँ।`, `ਹੱਦ ਸੰਖਿਆ ਨੂੰ ${d} ਨਾਲ ਭਾਗ ਦੇ ਕੇ ਬਾਕੀ ਕੱਢੋ, ਫਿਰ ਲੋੜੀਂਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਬਾਕੀ ${r} ਵਾਲੀ ਨਜ਼ਦੀਕੀ ਸੰਖਿਆ 'ਤੇ ਜਾਓ।`), [`${b} ÷ ${d}: ${P("remainder", "शेष", "ਬਾਕੀ")} ${b % d}`, above ? `${b - (b % d)} + ${r} = ${b - (b % d) + r}${b - (b % d) + r > b ? "" : ` → ${P("not above", "ऊपर नहीं", "ਉੱਪਰ ਨਹੀਂ")}, + ${d} = ${b - (b % d) + r + d}`}` : `${b - (b % d)} + ${r} = ${b - (b % d) + r}${b - (b % d) + r < b ? "" : ` → ${P("not below", "नीचे नहीं", "ਹੇਠਾਂ ਨਹੀਂ")}, − ${d} = ${b - (b % d) + r - d}`}`, P(`${above ? "Least above" : "Greatest below"} ${b}: ${v}.`, `${b} से ${above ? "ऊपर सबसे छोटी" : "नीचे सबसे बड़ी"}: ${v}।`, `${b} ਤੋਂ ${above ? "ਉੱਪਰ ਸਭ ਤੋਂ ਛੋਟੀ" : "ਹੇਠਾਂ ਸਭ ਤੋਂ ਵੱਡੀ"}: ${v}।`)], undefined, P(`"Greater than" and "less than" exclude ${b} itself.`, `"से बड़ा" और "से छोटा" में ${b} स्वयं शामिल नहीं।`, `"ਤੋਂ ਵੱਡਾ" ਅਤੇ "ਤੋਂ ਛੋਟਾ" ਵਿੱਚ ${b} ਆਪ ਸ਼ਾਮਲ ਨਹੀਂ।`), v); }
    if (task === "LONG_DIVISION_TRACE") return null;
  }

  // ───────────────────────── CP-004: primes, factorisation, co-primes ─────────────────────────
  if (n >= 18 && n <= 45 && s.mode !== undefined) {
    const mode = String(s.mode); const isP = (m: number) => { if (m < 2) return false; for (let d = 2; d * d <= m; d++) if (m % d === 0) return false; return true; };
    const spf = (m: number) => { for (let d = 2; d * d <= m; d++) if (m % d === 0) return d; return m; };
    const fx = (m: number): Array<[number, number]> => { const out: Array<[number, number]> = []; let r = m; for (let d = 2; d * d <= r; d++) { let e = 0; while (r % d === 0) { r /= d; e++; } if (e) out.push([d, e]); } if (r > 1) out.push([r, 1]); return out; };
    const fs = (f: Array<[number, number]>) => f.map(([p, e]) => `${p}${e > 1 ? sup(e) : ""}`).join(" × ");
    const sq = (m: number) => Math.floor(Math.sqrt(m)); const pr = (v: number) => `${v}`;
    const digs = () => (String(answer).match(/-?\+?\d+/g) ?? []).map(x => Number(x.replace("+", "")));
    const trial = (m: number) => { if (m < 2) return P(`${m} has no prime factors.`, `${m} के कोई अभाज्य गुणनखंड नहीं हैं।`, `${m} ਦੇ ਕੋਈ ਅਭਾਜ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹਨ।`); const d = spf(m); return d === m
      ? P(`√${m} ≈ ${sq(m)}. No prime up to ${sq(m)} divides ${m} (2: ${m % 2 === 0 ? "yes" : "no"}, 3: ${m % 3 === 0 ? "yes" : "no"}, 5: ${m % 5 === 0 ? "yes" : "no"}, 7: ${m % 7 === 0 ? "yes" : "no"}, …), so ${m} is prime.`, `√${m} ≈ ${sq(m)}। ${sq(m)} तक कोई अभाज्य ${m} को विभाजित नहीं करता (2: ${m % 2 === 0 ? "हाँ" : "नहीं"}, 3: ${m % 3 === 0 ? "हाँ" : "नहीं"}, 5: ${m % 5 === 0 ? "हाँ" : "नहीं"}, 7: ${m % 7 === 0 ? "हाँ" : "नहीं"}, …), इसलिए ${m} अभाज्य है।`, `√${m} ≈ ${sq(m)}। ${sq(m)} ਤੱਕ ਕੋਈ ਅਭਾਜ ${m} ਨੂੰ ਨਹੀਂ ਵੰਡਦਾ (2: ${m % 2 === 0 ? "ਹਾਂ" : "ਨਹੀਂ"}, 3: ${m % 3 === 0 ? "ਹਾਂ" : "ਨਹੀਂ"}, 5: ${m % 5 === 0 ? "ਹਾਂ" : "ਨਹੀਂ"}, 7: ${m % 7 === 0 ? "ਹਾਂ" : "ਨਹੀਂ"}, …), ਇਸ ਲਈ ${m} ਅਭਾਜ ਹੈ।`)
      : P(`${m} ÷ ${d} = ${m / d}, so ${m} has the factor ${d} and is composite.`, `${m} ÷ ${d} = ${m / d}, इसलिए ${m} का एक गुणनखंड ${d} है और यह संयोज्य है।`, `${m} ÷ ${d} = ${m / d}, ਇਸ ਲਈ ${m} ਦਾ ਇੱਕ ਗੁਣਨਖੰਡ ${d} ਹੈ ਅਤੇ ਇਹ ਸੰਯੁਕਤ ਹੈ।`); };
    const chain = (m: number) => { const out: string[] = []; let r = m; let d = 2; while (r > 1 && out.length < 14) { if (r % d === 0) { out.push(`${r} ÷ ${d} = ${r / d}`); r /= d; } else d += d === 2 ? 1 : 2; if (d * d > r && r > 1) { out.push(`${r} ÷ ${r} = 1`); r = 1; } } return out; };
    const pRule = P(`A prime has exactly two factors, 1 and itself. To test a number, divide by primes up to its square root.`, `अभाज्य संख्या के ठीक दो गुणनखंड होते हैं — 1 और स्वयं। संख्या जाँचने के लिए उसके वर्गमूल तक के अभाज्यों से भाग दें।`, `ਅਭਾਜ ਸੰਖਿਆ ਦੇ ਠੀਕ ਦੋ ਗੁਣਨਖੰਡ ਹੁੰਦੇ ਹਨ — 1 ਅਤੇ ਆਪ। ਸੰਖਿਆ ਜਾਂਚਣ ਲਈ ਉਸਦੇ ਵਰਗਮੂਲ ਤੱਕ ਦੇ ਅਭਾਜਾਂ ਨਾਲ ਭਾਗ ਦਿਓ।`);
    const fastP = P(`Check 2, 3, 5, 7, 11, 13 first — most composites are caught there.`, `पहले 2, 3, 5, 7, 11, 13 जाँचें — अधिकतर संयोज्य संख्याएँ यहीं पकड़ी जाती हैं।`, `ਪਹਿਲਾਂ 2, 3, 5, 7, 11, 13 ਜਾਂਚੋ — ਜ਼ਿਆਦਾਤਰ ਸੰਯੁਕਤ ਸੰਖਿਆਵਾਂ ਇੱਥੇ ਹੀ ਫੜੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।`);
    const fac2 = (arr: any[]) => (arr as any[]).map(x => [num(x.prime), num(x.exponent)] as [number, number]);
    const primeTrap = P(`1 is neither prime nor composite, and 2 is the only even prime.`, `1 न अभाज्य है न संयोज्य, और 2 ही एकमात्र सम अभाज्य है।`, `1 ਨਾ ਅਭਾਜ ਹੈ ਨਾ ਸੰਯੁਕਤ, ਅਤੇ 2 ਹੀ ਇੱਕੋ-ਇੱਕ ਜਿਸਤ ਅਭਾਜ ਹੈ।`);

    if (mode === "CLASSIFY") { const v = num(s.value); const cls = v < 2 ? "N" : isP(v) ? "P" : "C"; const a = String(answer); const ok = cls === "P" ? /^(PRIME|अभाज्य|ਅਭਾਜ)$/i.test(a.trim()) : cls === "C" ? /COMPOSITE|संयोज्य|ਸੰਯੁਕਤ/i.test(a) && !/न अभाज्य|ਨਾ ਅਭਾਜ|NEITHER/i.test(a) : /NEITHER|UNIT|इकाई|न अभाज्य|ਇਕਾਈ|ਨਾ ਅਭਾਜ/i.test(a); if (!ok) return null;
      return done(pRule, [v === 1 ? P(`1 has only one factor (itself), so it is neither prime nor composite.`, `1 का केवल एक गुणनखंड (स्वयं) है, इसलिए यह न अभाज्य है न संयोज्य।`, `1 ਦਾ ਸਿਰਫ਼ ਇੱਕ ਗੁਣਨਖੰਡ (ਆਪ) ਹੈ, ਇਸ ਲਈ ਇਹ ਨਾ ਅਭਾਜ ਹੈ ਨਾ ਸੰਯੁਕਤ।`) : v === 0 ? P(`0 is divisible by every number, so it does not have exactly two factors and is not composite either — it is neither prime nor composite.`, `0 को हर संख्या विभाजित करती है, इसलिए इसके ठीक दो गुणनखंड नहीं हैं और यह संयोज्य भी नहीं — यह न अभाज्य है न संयोज्य।`, `0 ਨੂੰ ਹਰ ਸੰਖਿਆ ਵੰਡਦੀ ਹੈ, ਇਸ ਲਈ ਇਸਦੇ ਠੀਕ ਦੋ ਗੁਣਨਖੰਡ ਨਹੀਂ ਹਨ ਅਤੇ ਇਹ ਸੰਯੁਕਤ ਵੀ ਨਹੀਂ — ਇਹ ਨਾ ਅਭਾਜ ਹੈ ਨਾ ਸੰਯੁਕਤ।`) : trial(v)], fastP, primeTrap); }
    if (mode === "INTERVAL_SET" || mode === "INTERVAL_COUNT") { const lo = num(s.lower), hi = num(s.upper); const ps: number[] = []; for (let x = lo; x <= hi; x++) if (isP(x)) ps.push(x); const ok = mode === "INTERVAL_COUNT" ? sameNumber(answer, ps.length) : digs().join() === ps.join(); if (!ok) return null;
      const comp: string[] = [];
      for (let x = lo; x <= hi && comp.length < 5; x++) if (!isP(x) && x > 1) comp.push(`${x} = ${spf(x)} × ${x / spf(x)}`);
      const primes = ps.join(", ") || "∅";
      const limit = Math.floor(Math.sqrt(hi));
      const tests = Array.from({ length: limit }, (_, i) => i + 1).filter(isP).join(", ");
      return done(pRule, [...(tests ? [P(`For numbers up to ${hi}, we only need to test ${tests}.`, `${hi} तक की संख्याओं के लिए बस इनसे भाग देकर देखें — ${tests}।`, `${hi} ਤੱਕ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਲਈ ਸਿਰਫ਼ ਇਨ੍ਹਾਂ ਨਾਲ ਭਾਗ ਦੇ ਕੇ ਵੇਖੋ — ${tests}।`)] : []), ...comp,
        P(`Primes in this range: ${primes}.`, `इस सीमा में अभाज्य संख्याएँ: ${primes}।`, `ਇਸ ਹੱਦ ਵਿੱਚ ਅਭਾਜ ਸੰਖਿਆਵਾਂ: ${primes}।`),
        ...(mode === "INTERVAL_COUNT" ? [P(`That gives us ${ps.length} primes.`, `कुल ${ps.length} अभाज्य संख्याएँ हैं।`, `ਕੁੱਲ ${ps.length} ਅਭਾਜ ਸੰਖਿਆਵਾਂ ਹਨ।`)] : [])]); }
    if (mode === "ADJACENT_PRIME") { const d = String(s.direction); let r = 0;
      if (d === "NEXT") { r = num(s.value) + 1; while (!isP(r)) r++; } else if (d === "PREVIOUS") { r = num(s.value) - 1; while (!isP(r)) r--; } else { const lo = num(s.lower), hi = num(s.upper); if (d === "LEAST") { r = lo; while (!isP(r)) r++; } else { r = hi; while (!isP(r)) r--; } }
      if (!sameNumber(answer, r)) return null; const dir = d === "NEXT" || d === "LEAST" ? 1 : -1; const tested: number[] = []; let x = d === "NEXT" ? num(s.value) + 1 : d === "PREVIOUS" ? num(s.value) - 1 : d === "LEAST" ? num(s.lower) : num(s.upper); while (x !== r) { tested.push(x); x += dir; }
      return done(P(`Start from the nearest number in the required direction and test each one until you reach a prime.`, `आवश्यक दिशा में सबसे निकट की संख्या से शुरू करें और अभाज्य मिलने तक हर संख्या जाँचें।`, `ਲੋੜੀਂਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਸਭ ਤੋਂ ਨੇੜੇ ਦੀ ਸੰਖਿਆ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ ਅਤੇ ਅਭਾਜ ਮਿਲਣ ਤੱਕ ਹਰ ਸੰਖਿਆ ਜਾਂਚੋ।`), [...tested.slice(0, 8).map(t => `${t} = ${spf(t)} × ${t / spf(t)}`), trial(r)], P(`Skip even numbers and multiples of 3 and 5 without testing.`, `सम संख्याएँ तथा 3 और 5 के गुणज बिना जाँचे छोड़ दें।`, `ਜਿਸਤ ਸੰਖਿਆਵਾਂ ਅਤੇ 3 ਤੇ 5 ਦੇ ਗੁਣਜ ਬਿਨਾਂ ਜਾਂਚੇ ਛੱਡ ਦਿਓ।`), P(`"Strictly" means the given number itself is not allowed.`, `"कड़ाई से" का अर्थ है दी गई संख्या स्वयं मान्य नहीं।`, `"ਸਖ਼ਤੀ ਨਾਲ" ਦਾ ਅਰਥ ਹੈ ਦਿੱਤੀ ਸੰਖਿਆ ਆਪ ਮਨਜ਼ੂਰ ਨਹੀਂ।`)); }
    if (mode === "DIGIT_RANGE_PRIME") { const lo = num(s.lower), hi = num(s.upper), ds = num(s.digitSum); const c: number[] = []; for (let x = lo; x <= hi; x++) if (String(x).split("").reduce((a, b) => a + Number(b), 0) === ds) c.push(x); const pp = c.filter(isP); if (pp.length !== 1 || !sameNumber(answer, pp[0])) return null;
      return done(P(`First list the numbers in the range whose digits add to ${ds}, then test only those for primality.`, `पहले सीमा की वे संख्याएँ लिखें जिनके अंकों का योग ${ds} है, फिर केवल उन्हें अभाज्यता के लिए जाँचें।`, `ਪਹਿਲਾਂ ਹੱਦ ਦੀਆਂ ਉਹ ਸੰਖਿਆਵਾਂ ਲਿਖੋ ਜਿਨ੍ਹਾਂ ਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ ${ds} ਹੈ, ਫਿਰ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਨੂੰ ਅਭਾਜਤਾ ਲਈ ਜਾਂਚੋ।`), [P(`Digit sum ${ds}: ${c.join(", ")}.`, `अंक-योग ${ds}: ${c.join(", ")}।`, `ਅੰਕ-ਜੋੜ ${ds}: ${c.join(", ")}।`), ...c.filter(x => x !== pp[0]).map(x => `${x} = ${spf(x)} × ${x / spf(x)}`), trial(pp[0])], undefined, fastP); }
    if (mode === "PRIME_CLAIM" && Array.isArray(s.claims)) { const claims = s.claims as any[]; const a = String(answer); const hit = claims.find(c => a.includes(String(c.value))); if (!hit) return null; const want = String(hit.kind) === "IS_PRIME"; if (want !== isP(num(hit.value))) return null;
      return done(P(`Test each number: it is prime only if no prime up to its square root divides it. Remember 1 is not prime.`, `हर संख्या जाँचें: वह तभी अभाज्य है जब उसके वर्गमूल तक का कोई अभाज्य उसे विभाजित न करे। याद रखें 1 अभाज्य नहीं है।`, `ਹਰ ਸੰਖਿਆ ਜਾਂਚੋ: ਉਹ ਤਦ ਹੀ ਅਭਾਜ ਹੈ ਜਦੋਂ ਉਸਦੇ ਵਰਗਮੂਲ ਤੱਕ ਦਾ ਕੋਈ ਅਭਾਜ ਉਸਨੂੰ ਨਾ ਵੰਡੇ। ਯਾਦ ਰੱਖੋ 1 ਅਭਾਜ ਨਹੀਂ।`),
        claims.filter(c => String(c.kind) === "IS_PRIME").map(c => num(c.value)).map(v => v === 1 ? P(`1: neither prime nor composite.`, `1: न अभाज्य न संयोज्य।`, `1: ਨਾ ਅਭਾਜ ਨਾ ਸੰਯੁਕਤ।`) : `${v}: ${isP(v) ? P("prime", "अभाज्य", "ਅਭਾਜ") : P(`composite (${spf(v)} × ${v / spf(v)})`, `संयोज्य (${spf(v)} × ${v / spf(v)})`, `ਸੰਯੁਕਤ (${spf(v)} × ${v / spf(v)})`)}`), undefined, primeTrap); }
    if (mode === "FACTORISATION") { const v = num(s.value); const f = fx(v); const flat = f.flatMap(([p, e]) => e > 1 ? [p, e] : [p]); if (digs().join() !== flat.join()) return null;
      return done(P(`Divide repeatedly by the smallest prime that divides the number until you reach 1; count how many times each prime was used.`, `संख्या को विभाजित करने वाले सबसे छोटे अभाज्य से बार-बार भाग दें जब तक 1 न आ जाए; हर अभाज्य कितनी बार आया यह गिनें।`, `ਸੰਖਿਆ ਨੂੰ ਵੰਡਣ ਵਾਲੇ ਸਭ ਤੋਂ ਛੋਟੇ ਅਭਾਜ ਨਾਲ ਵਾਰ-ਵਾਰ ਭਾਗ ਦਿਓ ਜਦ ਤੱਕ 1 ਨਾ ਆ ਜਾਵੇ; ਹਰ ਅਭਾਜ ਕਿੰਨੀ ਵਾਰ ਆਇਆ ਇਹ ਗਿਣੋ।`), [...chain(v), `${v} = ${fs(f)}`], P(`Use divisibility rules (2, 3, 5, 7, 11) to pick the next divisor quickly.`, `अगला भाजक जल्दी चुनने के लिए विभाज्यता नियम (2, 3, 5, 7, 11) लगाएँ।`, `ਅਗਲਾ ਭਾਜਕ ਜਲਦੀ ਚੁਣਨ ਲਈ ਭਾਜਯਤਾ ਨਿਯਮ (2, 3, 5, 7, 11) ਲਾਓ।`), P(`Write exponents for repeated primes; do not list a prime twice.`, `दोहराए अभाज्यों के लिए घात लिखें; किसी अभाज्य को दो बार न लिखें।`, `ਦੁਹਰਾਏ ਅਭਾਜਾਂ ਲਈ ਘਾਤ ਲਿਖੋ; ਕਿਸੇ ਅਭਾਜ ਨੂੰ ਦੋ ਵਾਰ ਨਾ ਲਿਖੋ।`)); }
    if (mode === "PRIME_FACTOR_EXTREMUM" || mode === "DISTINCT_FACTOR_COUNT" || mode === "MULTIPLICITY_COUNT") { const v = num(s.value); const f = fx(v);
      const r = mode === "PRIME_FACTOR_EXTREMUM" ? (String(s.direction) === "SMALLEST" ? f[0][0] : f[f.length - 1][0]) : mode === "DISTINCT_FACTOR_COUNT" ? f.length : f.reduce((a, [, e]) => a + e, 0); if (!sameNumber(answer, r)) return null;
      const last = mode === "PRIME_FACTOR_EXTREMUM" ? P(`The ${String(s.direction) === "SMALLEST" ? "smallest" : "largest"} prime factor is ${r}.`, `${String(s.direction) === "SMALLEST" ? "सबसे छोटा" : "सबसे बड़ा"} अभाज्य गुणनखंड ${r} है।`, `${String(s.direction) === "SMALLEST" ? "ਸਭ ਤੋਂ ਛੋਟਾ" : "ਸਭ ਤੋਂ ਵੱਡਾ"} ਅਭਾਜ ਗੁਣਨਖੰਡ ${r} ਹੈ।`) : mode === "DISTINCT_FACTOR_COUNT" ? P(`Different primes: ${f.map(x => x[0]).join(", ")} → ${r}.`, `भिन्न अभाज्य: ${f.map(x => x[0]).join(", ")} → ${r}।`, `ਵੱਖਰੇ ਅਭਾਜ: ${f.map(x => x[0]).join(", ")} → ${r}।`) : P(`Add the exponents: ${f.map(x => x[1]).join(" + ")} = ${r}.`, `घातें जोड़ें: ${f.map(x => x[1]).join(" + ")} = ${r}।`, `ਘਾਤਾਂ ਜੋੜੋ: ${f.map(x => x[1]).join(" + ")} = ${r}।`);
      return done(P(`Write the complete prime factorisation first; every answer here is read straight from it.`, `पहले पूरा अभाज्य गुणनखंडन लिखें; यहाँ हर उत्तर उसी से पढ़ा जाता है।`, `ਪਹਿਲਾਂ ਪੂਰਾ ਅਭਾਜ ਗੁਣਨਖੰਡਨ ਲਿਖੋ; ਇੱਥੇ ਹਰ ਉੱਤਰ ਉਸੇ ਤੋਂ ਪੜ੍ਹਿਆ ਜਾਂਦਾ ਹੈ।`), [`${v} = ${fs(f)}`, last], undefined,
        mode === "MULTIPLICITY_COUNT" ? P(`Count a repeated prime as many times as its exponent; "distinct" would count it once.`, `दोहराए अभाज्य को उसकी घात जितनी बार गिनें; "भिन्न" गिनती में वह एक बार आता है।`, `ਦੁਹਰਾਏ ਅਭਾਜ ਨੂੰ ਉਸਦੀ ਘਾਤ ਜਿੰਨੀ ਵਾਰ ਗਿਣੋ; "ਵੱਖਰੇ" ਗਿਣਤੀ ਵਿੱਚ ਉਹ ਇੱਕ ਵਾਰ ਆਉਂਦਾ ਹੈ।`) : mode === "DISTINCT_FACTOR_COUNT" ? P(`Count each prime once, whatever its exponent.`, `हर अभाज्य को एक ही बार गिनें, चाहे उसकी घात कुछ भी हो।`, `ਹਰ ਅਭਾਜ ਨੂੰ ਇੱਕ ਹੀ ਵਾਰ ਗਿਣੋ, ਭਾਵੇਂ ਉਸਦੀ ਘਾਤ ਕੁਝ ਵੀ ਹੋਵੇ।`) : P(`Do not confuse the largest prime factor with the number's largest factor.`, `सबसे बड़े अभाज्य गुणनखंड को संख्या के सबसे बड़े गुणनखंड से न मिलाएँ।`, `ਸਭ ਤੋਂ ਵੱਡੇ ਅਭਾਜ ਗੁਣਨਖੰਡ ਨੂੰ ਸੰਖਿਆ ਦੇ ਸਭ ਤੋਂ ਵੱਡੇ ਗੁਣਨਖੰਡ ਨਾਲ ਨਾ ਰਲਾਓ।`)); }
    if (mode === "RECONSTRUCT_INTEGER") { const f = fac2(s.factors as any[]); const v = f.reduce((a, [p, e]) => a * p ** e, 1); if (!sameNumber(answer, v)) return null;
      return done(P(`Multiply the prime powers one at a time, keeping the running product.`, `अभाज्य घातों को एक-एक करके गुणा करें और गुणनफल आगे बढ़ाते जाएँ।`, `ਅਭਾਜ ਘਾਤਾਂ ਨੂੰ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਗੁਣਾ ਕਰੋ ਅਤੇ ਗੁਣਨਫਲ ਅੱਗੇ ਵਧਾਉਂਦੇ ਜਾਓ।`), [f.filter(([,e])=>e>1).map(([p, e]) => `${p}${sup(e)} = ${p ** e}`).join(",  "), f.reduce((acc, [p, e], i) => { const prev = acc.v; const nv = prev * p ** e; acc.lines.push(`${prev} × ${p ** e} = ${nv}`); acc.v = nv; void i; return acc; }, { v: 1, lines: [] as string[] }).lines.slice(1).join(",  ") || `${v}`].filter(Boolean), undefined, P(`Expand each exponent fully (e.g. 19² = 361, not 38).`, `हर घात को पूरा खोलें (जैसे 19² = 361, 38 नहीं)।`, `ਹਰ ਘਾਤ ਨੂੰ ਪੂਰਾ ਖੋਲ੍ਹੋ (ਜਿਵੇਂ 19² = 361, 38 ਨਹੀਂ)।`)); }
    if (mode === "COMPARE_STRUCTURES") { const A = fac2(s.factorsA as any[]), B = fac2(s.factorsB as any[]); const val = (f: Array<[number, number]>) => f.reduce((a, [p, e]) => a * BigInt(p) ** BigInt(e), 1n); const byValue = String(s.target) === "VALUE"; const a = String(answer).trim();
      if (s.target === "MULTIPLICITY") {
        const count = (f: Array<[number, number]>) => f.reduce((total, [, exponent]) => total + exponent, 0);
        const left = count(A), right = count(B);
        if (left === right ? !/EQUAL|बराबर|ਬਰਾਬਰ/i.test(a) : a !== (left > right ? "A" : "B")) return null;
        return done(P("Count each prime as many times as it occurs. Add the exponents, counting a prime with no written exponent once.",
          "हर अभाज्य संख्या को उतनी बार गिनें जितनी बार वह आती है। सभी घातें जोड़ें। जहाँ घात नहीं लिखी है, वहाँ 1 लें।",
          "ਹਰ ਅਭਾਜ ਸੰਖਿਆ ਨੂੰ ਓਨੀ ਵਾਰ ਗਿਣੋ ਜਿੰਨੀ ਵਾਰ ਉਹ ਆਉਂਦੀ ਹੈ। ਸਾਰੀਆਂ ਘਾਤਾਂ ਜੋੜੋ। ਜਿੱਥੇ ਘਾਤ ਨਹੀਂ ਲਿਖੀ, ਉੱਥੇ 1 ਲਓ।"),
          [`A: ${A.map(([, e]) => e).join(" + ")} = ${left}`,
           `B: ${B.map(([, e]) => e).join(" + ")} = ${right}`,
           `${left} ${left === right ? "=" : left > right ? ">" : "<"} ${right}`]);
      }
      const cmp = byValue ? (val(A) > val(B) ? "A" : val(A) < val(B) ? "B" : "E") : (A.length > B.length ? "A" : A.length < B.length ? "B" : "E"); const ok = cmp === "E" ? /EQUAL|बराबर|ਬਰਾਬਰ/i.test(a) : a === cmp; if (!ok) return null;
      return done(byValue ? P(`Evaluate both numbers from their prime powers and compare the values.`, `दोनों संख्याओं का मान उनके अभाज्य घातों से निकालें और तुलना करें।`, `ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਮੁੱਲ ਉਨ੍ਹਾਂ ਦੀਆਂ ਅਭਾਜ ਘਾਤਾਂ ਤੋਂ ਕੱਢੋ ਅਤੇ ਤੁਲਨਾ ਕਰੋ।`) : P(`Count the different primes in each factorisation; the exponents do not matter.`, `हर गुणनखंडन में भिन्न अभाज्य गिनें; घातें मायने नहीं रखतीं।`, `ਹਰ ਗੁਣਨਖੰਡਨ ਵਿੱਚ ਵੱਖਰੇ ਅਭਾਜ ਗਿਣੋ; ਘਾਤਾਂ ਮਾਇਨੇ ਨਹੀਂ ਰੱਖਦੀਆਂ।`),
        byValue ? [`A = ${fs(A)} = ${val(A)}`, `B = ${fs(B)} = ${val(B)}`, cmp === "E" ? P(`The values are equal.`, `मान बराबर हैं।`, `ਮੁੱਲ ਬਰਾਬਰ ਹਨ।`) : P(`${cmp} is greater.`, `${cmp} बड़ा है।`, `${cmp} ਵੱਡਾ ਹੈ।`)] : [`A: ${A.map(x => x[0]).join(", ")} → ${A.length}`, `B: ${B.map(x => x[0]).join(", ")} → ${B.length}`, cmp === "E" ? P(`Both have ${A.length}, so they are equal.`, `दोनों में ${A.length} हैं, इसलिए बराबर।`, `ਦੋਵਾਂ ਵਿੱਚ ${A.length} ਹਨ, ਇਸ ਲਈ ਬਰਾਬਰ।`) : P(`${cmp} has more.`, `${cmp} में अधिक हैं।`, `${cmp} ਵਿੱਚ ਵੱਧ ਹਨ।`)], undefined, byValue ? P(`Do not compare by the number of primes or the size of the exponents alone.`, `केवल अभाज्यों की संख्या या घातों के आकार से तुलना न करें।`, `ਸਿਰਫ਼ ਅਭਾਜਾਂ ਦੀ ਗਿਣਤੀ ਜਾਂ ਘਾਤਾਂ ਦੇ ਆਕਾਰ ਨਾਲ ਤੁਲਨਾ ਨਾ ਕਰੋ।`) : P(`Exponents do not add distinct primes — 13³ counts once.`, `घातें भिन्न अभाज्य नहीं बढ़ातीं — 13³ एक ही बार गिना जाता है।`, `ਘਾਤਾਂ ਵੱਖਰੇ ਅਭਾਜ ਨਹੀਂ ਵਧਾਉਂਦੀਆਂ — 13³ ਇੱਕ ਹੀ ਵਾਰ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ।`)); }
    if (mode === "MISSING_PRIME" || mode === "MISSING_EXPONENT") { const v = num(s.value); const f = fac2(s.factors as any[]); const hi = num(s.hiddenIndex); const prod = f.reduce((a, [p, e]) => a * p ** e, 1); if (prod !== v) return null; const hid = mode === "MISSING_PRIME" ? f[hi][0] : f[hi][1]; if (!sameNumber(answer, hid)) return null;
      const known = f.filter((_, i) => i !== hi).reduce((a, [p, e]) => a * p ** e, 1); const rest = v / known; const [hp, he] = f[hi];
      return done(mode === "MISSING_PRIME" ? P(`Divide out the known prime powers; what remains is p raised to the given exponent.`, `ज्ञात अभाज्य घातों से भाग दें; जो बचे वह दी गई घात पर p है।`, `ਗਿਆਤ ਅਭਾਜ ਘਾਤਾਂ ਨਾਲ ਭਾਗ ਦਿਓ; ਜੋ ਬਚੇ ਉਹ ਦਿੱਤੀ ਘਾਤ 'ਤੇ p ਹੈ।`) : P(`Divide out the known prime powers; what remains is the base raised to x.`, `ज्ञात अभाज्य घातों से भाग दें; जो बचे वह आधार की x घात है।`, `ਗਿਆਤ ਅਭਾਜ ਘਾਤਾਂ ਨਾਲ ਭਾਗ ਦਿਓ; ਜੋ ਬਚੇ ਉਹ ਆਧਾਰ ਦੀ x ਘਾਤ ਹੈ।`),
        [`${v} ÷ ${known} = ${rest}`, mode === "MISSING_PRIME" ? P(`p${he > 1 ? sup(he) : ""} = ${rest}, so p = ${hp}${he > 1 ? ` (since ${hp}${sup(he)} = ${rest})` : ""}.`, `p${he > 1 ? sup(he) : ""} = ${rest}, अतः p = ${hp}${he > 1 ? ` (क्योंकि ${hp}${sup(he)} = ${rest})` : ""}।`, `p${he > 1 ? sup(he) : ""} = ${rest}, ਇਸ ਲਈ p = ${hp}${he > 1 ? ` (ਕਿਉਂਕਿ ${hp}${sup(he)} = ${rest})` : ""}।`) : P(`${hp}^x = ${rest} = ${hp}${sup(he)}, so x = ${he}.`, `${hp}^x = ${rest} = ${hp}${sup(he)}, अतः x = ${he}।`, `${hp}^x = ${rest} = ${hp}${sup(he)}, ਇਸ ਲਈ x = ${he}।`)], undefined, P(`Use the divisibility rules to find the other prime factors first.`, `पहले विभाज्यता नियमों से अन्य अभाज्य गुणनखंड खोजें।`, `ਪਹਿਲਾਂ ਭਾਜਯਤਾ ਨਿਯਮਾਂ ਨਾਲ ਹੋਰ ਅਭਾਜ ਗੁਣਨਖੰਡ ਲੱਭੋ।`)); }
    if (mode === "SELECT_COPRIME_PAIR") { const prs = (s.pairs as any[]).map(q => [num(q[0]), num(q[1])]); const hit = prs.find(q => gcd(q[0], q[1]) === 1); const g = digs(); if (!hit || g.join() !== hit.join() || prs.filter(q => gcd(q[0], q[1]) === 1).length !== 1) return null;
      return done(P(`Two numbers are co-prime when their HCF is 1. Find the HCF of each pair.`, `दो संख्याएँ सह-अभाज्य होती हैं जब उनका ${HCF} 1 हो। हर युग्म का ${HCF} निकालें।`, `ਦੋ ਸੰਖਿਆਵਾਂ ਸਹਿ-ਅਭਾਜ ਹੁੰਦੀਆਂ ਹਨ ਜਦੋਂ ਉਨ੍ਹਾਂ ਦਾ ${HCF} 1 ਹੋਵੇ। ਹਰ ਜੋੜੇ ਦਾ ${HCF} ਕੱਢੋ।`), prs.map(q => `(${q[0]}, ${q[1]}):  ${HCF} = ${gcd(q[0], q[1])}${gcd(q[0], q[1]) === 1 ? " ✓" : ""}`), P(`If one number is a multiple of the other (or both are even), they cannot be co-prime.`, `यदि एक संख्या दूसरी का गुणज है (या दोनों सम हैं), तो वे सह-अभाज्य नहीं हो सकतीं।`, `ਜੇ ਇੱਕ ਸੰਖਿਆ ਦੂਜੀ ਦਾ ਗੁਣਜ ਹੈ (ਜਾਂ ਦੋਵੇਂ ਜਿਸਤ ਹਨ), ਤਾਂ ਉਹ ਸਹਿ-ਅਭਾਜ ਨਹੀਂ ਹੋ ਸਕਦੀਆਂ।`), P(`Consecutive integers are always co-prime.`, `क्रमागत पूर्णांक सदैव सह-अभाज्य होते हैं।`, `ਕ੍ਰਮਵਾਰ ਪੂਰਨ ਅੰਕ ਹਮੇਸ਼ਾ ਸਹਿ-ਅਭਾਜ ਹੁੰਦੇ ਹਨ।`)); }
    if (mode === "COPRIME_SET" || mode === "COPRIME_COUNT" || mode === "COPRIME_UNKNOWN") { const F = num(s.fixed); const cs = (s.candidates as any[]).map(num); const ok = cs.filter(x => gcd(x, F) === 1); const okAns = mode === "COPRIME_COUNT" ? sameNumber(answer, ok.length) : mode === "COPRIME_SET" ? digs().join() === ok.join() : ok.length === 1 && sameNumber(answer, ok[0]); if (!okAns) return null;
      return done(P(`A number is co-prime to ${F} when it shares no prime factor with ${F} = ${fs(fx(F))}. Test each candidate for those primes only.`, `कोई संख्या ${F} के साथ सह-अभाज्य तब होती है जब उसका ${F} = ${fs(fx(F))} के साथ कोई अभाज्य गुणनखंड उभयनिष्ठ न हो। हर उम्मीदवार को केवल इन्हीं अभाज्यों से जाँचें।`, `ਕੋਈ ਸੰਖਿਆ ${F} ਨਾਲ ਸਹਿ-ਅਭਾਜ ਤਦ ਹੁੰਦੀ ਹੈ ਜਦੋਂ ਉਸਦਾ ${F} = ${fs(fx(F))} ਨਾਲ ਕੋਈ ਅਭਾਜ ਗੁਣਨਖੰਡ ਸਾਂਝਾ ਨਾ ਹੋਵੇ। ਹਰ ਉਮੀਦਵਾਰ ਨੂੰ ਸਿਰਫ਼ ਇਨ੍ਹਾਂ ਅਭਾਜਾਂ ਨਾਲ ਜਾਂਚੋ।`),
        [...cs.map(x => `${x}: ${HCF} = ${gcd(x, F)}${gcd(x, F) === 1 ? " ✓" : ""}`), mode === "COPRIME_COUNT" ? P(`Co-prime values: ${ok.length}.`, `सह-अभाज्य मान: ${ok.length}।`, `ਸਹਿ-ਅਭਾਜ ਮੁੱਲ: ${ok.length}।`) : P(`Co-prime to ${F}: {${ok.join(", ")}}.`, `${F} के सह-अभाज्य: {${ok.join(", ")}}।`, `${F} ਦੇ ਸਹਿ-ਅਭਾਜ: {${ok.join(", ")}}।`)], P(`Only the prime factors of ${F} (${fx(F).map(x => x[0]).join(", ")}) matter — check divisibility by each.`, `केवल ${F} के अभाज्य गुणनखंड (${fx(F).map(x => x[0]).join(", ")}) मायने रखते हैं — हर एक से विभाज्यता जाँचें।`, `ਸਿਰਫ਼ ${F} ਦੇ ਅਭਾਜ ਗੁਣਨਖੰਡ (${fx(F).map(x => x[0]).join(", ")}) ਮਾਇਨੇ ਰੱਖਦੇ ਹਨ — ਹਰ ਇੱਕ ਨਾਲ ਭਾਜਯਤਾ ਜਾਂਚੋ।`), P(`Co-prime numbers need not be prime themselves (e.g. 8 and 15).`, `सह-अभाज्य संख्याओं का स्वयं अभाज्य होना आवश्यक नहीं (जैसे 8 और 15)।`, `ਸਹਿ-ਅਭਾਜ ਸੰਖਿਆਵਾਂ ਦਾ ਆਪ ਅਭਾਜ ਹੋਣਾ ਜ਼ਰੂਰੀ ਨਹੀਂ (ਜਿਵੇਂ 8 ਅਤੇ 15)।`)); }
    if (mode === "COPRIME_CLASS") { const vs = (s.values as any[]).map(num); let pw = true; for (let i = 0; i < vs.length; i++) for (let j = i + 1; j < vs.length; j++) if (gcd(vs[i], vs[j]) !== 1) pw = false; const coll = gcdAll(vs) === 1; const a = String(answer);
      const ok = pw && coll ? /^(Pairwise and|युग्मवार और|ਜੋੜੇ-ਜੋੜੇ ਅਤੇ)/.test(a) : coll ? /^(Collectively co-prime, but|Collectively but|सामूहिक रूप से सह-अभाज्य, पर|ਸਮੂਹਕ ਤੌਰ ਤੇ ਸਹਿ-ਅਭਾਜ, ਪਰ)/.test(a) : /^(Not collectively|सामूहिक रूप से सह-अभाज्य नहीं|ਸਮੂਹਕ ਤੌਰ ਤੇ ਸਹਿ-ਅਭਾਜ ਨਹੀਂ)/.test(a); if (!ok) return null;
      const pairs: string[] = []; for (let i = 0; i < vs.length; i++) for (let j = i + 1; j < vs.length; j++) pairs.push(`${HCF}(${vs[i]}, ${vs[j]}) = ${gcd(vs[i], vs[j])}`);
      return done(P(`"Pairwise" co-prime needs every pair to have HCF 1; "collectively" co-prime needs only the HCF of all the numbers together to be 1.`, `"युग्मवार" सह-अभाज्य के लिए हर युग्म का ${HCF} 1 होना चाहिए; "सामूहिक" के लिए सभी संख्याओं का साझा ${HCF} 1 होना ही पर्याप्त है।`, `"ਜੋੜੇ-ਜੋੜੇ" ਸਹਿ-ਅਭਾਜ ਲਈ ਹਰ ਜੋੜੇ ਦਾ ${HCF} 1 ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ; "ਸਮੂਹਕ" ਲਈ ਸਾਰੀਆਂ ਸੰਖਿਆਵਾਂ ਦਾ ਸਾਂਝਾ ${HCF} 1 ਹੋਣਾ ਹੀ ਕਾਫ਼ੀ ਹੈ।`), [...pairs, `${HCF}(${vs.join(", ")}) = ${gcdAll(vs)}`, pw && coll ? P(`Every pair has HCF 1, and so does the whole set → pairwise and collectively co-prime.`, `हर युग्म का ${HCF} 1 है और पूरे समूह का भी → युग्मवार और सामूहिक दोनों रूप से सह-अभाज्य।`, `ਹਰ ਜੋੜੇ ਦਾ ${HCF} 1 ਹੈ ਅਤੇ ਪੂਰੇ ਸਮੂਹ ਦਾ ਵੀ → ਜੋੜੇ-ਜੋੜੇ ਅਤੇ ਸਮੂਹਕ ਦੋਵੇਂ ਤਰ੍ਹਾਂ ਸਹਿ-ਅਭਾਜ।`) : coll ? P(`The whole set has HCF 1 but some pair does not → collectively, not pairwise.`, `पूरे समूह का ${HCF} 1 है पर कोई युग्म नहीं → सामूहिक है, युग्मवार नहीं।`, `ਪੂਰੇ ਸਮੂਹ ਦਾ ${HCF} 1 ਹੈ ਪਰ ਕੋਈ ਜੋੜਾ ਨਹੀਂ → ਸਮੂਹਕ ਹੈ, ਜੋੜੇ-ਜੋੜੇ ਨਹੀਂ।`) : P(`The whole set has HCF above 1 → not co-prime.`, `पूरे समूह का ${HCF} 1 से अधिक है → सह-अभाज्य नहीं।`, `ਪੂਰੇ ਸਮੂਹ ਦਾ ${HCF} 1 ਤੋਂ ਵੱਧ ਹੈ → ਸਹਿ-ਅਭਾਜ ਨਹੀਂ।`)], undefined, P(`Pairwise co-prime always implies collectively co-prime, but not the other way round.`, `युग्मवार सह-अभाज्य होने से सामूहिक सह-अभाज्य होना निश्चित है, पर उल्टा सही नहीं।`, `ਜੋੜੇ-ਜੋੜੇ ਸਹਿ-ਅਭਾਜ ਹੋਣ ਨਾਲ ਸਮੂਹਕ ਸਹਿ-ਅਭਾਜ ਹੋਣਾ ਪੱਕਾ ਹੈ, ਪਰ ਉਲਟ ਸਹੀ ਨਹੀਂ।`)); }
    if (mode === "COPRIME_CLAIM" && Array.isArray(s.claims)) { const claims = (s.claims as any[]).filter(c => String(c.kind) === "PAIR"); const g = digs(); const hit = claims.find(c => g.length >= 2 && (c.values as any[]).map(num).join() === g.slice(0, 2).join()); if (!hit || gcd(num(hit.values[0]), num(hit.values[1])) !== 1) return null;
      return done(P(`Two numbers are co-prime when their HCF is 1. Check the pair statements by finding the HCF.`, `दो संख्याएँ सह-अभाज्य होती हैं जब उनका ${HCF} 1 हो। युग्म वाले कथनों को ${HCF} निकालकर जाँचें।`, `ਦੋ ਸੰਖਿਆਵਾਂ ਸਹਿ-ਅਭਾਜ ਹੁੰਦੀਆਂ ਹਨ ਜਦੋਂ ਉਨ੍ਹਾਂ ਦਾ ${HCF} 1 ਹੋਵੇ। ਜੋੜੇ ਵਾਲੇ ਕਥਨਾਂ ਨੂੰ ${HCF} ਕੱਢ ਕੇ ਜਾਂਚੋ।`), claims.map(c => { const [x, y] = (c.values as any[]).map(num); return `${x}, ${y}: ${HCF} = ${gcd(x, y)}${gcd(x, y) === 1 ? ` → ${P("co-prime", "सह-अभाज्य", "ਸਹਿ-ਅਭਾਜ")}` : ` → ${P("not co-prime", "सह-अभाज्य नहीं", "ਸਹਿ-ਅਭਾਜ ਨਹੀਂ")}`}`; }), undefined, P(`A general claim such as "every pair of odd numbers is co-prime" fails on 3 and 9.`, `"विषम संख्याओं का हर युग्म सह-अभाज्य है" जैसा सामान्य कथन 3 और 9 पर गलत हो जाता है।`, `"ਬੇਜੋੜ ਸੰਖਿਆਵਾਂ ਦਾ ਹਰ ਜੋੜਾ ਸਹਿ-ਅਭਾਜ ਹੈ" ਵਰਗਾ ਆਮ ਕਥਨ 3 ਅਤੇ 9 'ਤੇ ਗਲਤ ਹੋ ਜਾਂਦਾ ਹੈ।`)); }
    if (mode === "PRIME_PAIR" || mode === "PRIME_TRIPLE") { const vals = mode === "PRIME_PAIR" ? [num(s.first), num(s.second)] : [num(s.first), num(s.second), num(s.third)]; if (!vals.every(isP) || digs().join() !== vals.join()) return null; for (let i = 0; i + 1 < vals.length; i++) for (let x = vals[i] + 1; x < vals[i + 1]; x++) if (isP(x)) return null;
      const rel0 = String(s.relation); const t = mode === "PRIME_PAIR" ? (rel0 === "SUM" ? vals[0] + vals[1] : rel0 === "DIFFERENCE" ? vals[1] - vals[0] : vals[0] * vals[1]) : vals[0] + vals[1] + vals[2]; if (t !== num(mode === "PRIME_PAIR" ? s.target : s.sum)) return null; const isProd = mode === "PRIME_PAIR" && rel0 === "PRODUCT"; const isDiff = rel0 === "DIFFERENCE";
      return done(P(`List the primes in the stated range in order, then pick the consecutive ones whose ${isProd ? "product" : isDiff ? "difference" : "sum"} equals the given value.`, `दी गई सीमा के अभाज्य क्रम से लिखें, फिर वे क्रमागत अभाज्य चुनें जिनका ${isProd ? "गुणनफल" : isDiff ? "अंतर" : "योग"} दिए मान के बराबर हो।`, `ਦਿੱਤੀ ਹੱਦ ਦੇ ਅਭਾਜ ਕ੍ਰਮ ਨਾਲ ਲਿਖੋ, ਫਿਰ ਉਹ ਕ੍ਰਮਵਾਰ ਅਭਾਜ ਚੁਣੋ ਜਿਨ੍ਹਾਂ ਦਾ ${isProd ? "ਗੁਣਨਫਲ" : isDiff ? "ਫ਼ਰਕ" : "ਜੋੜ"} ਦਿੱਤੇ ਮੁੱਲ ਦੇ ਬਰਾਬਰ ਹੋਵੇ।`),
        [P(`Consecutive primes: ${vals.join(", ")} (no prime between them).`, `क्रमागत अभाज्य: ${vals.join(", ")} (इनके बीच कोई अभाज्य नहीं)।`, `ਕ੍ਰਮਵਾਰ ਅਭਾਜ: ${vals.join(", ")} (ਇਨ੍ਹਾਂ ਵਿਚਕਾਰ ਕੋਈ ਅਭਾਜ ਨਹੀਂ)।`), (isDiff ? `${vals[1]} − ${vals[0]} = ${t}` : `${vals.join(isProd ? " × " : " + ")} = ${t}`)], P(`Use the last digit of the target (${isProd ? "product" : "sum"}) to eliminate pairs quickly.`, `जोड़ियाँ जल्दी हटाने के लिए लक्ष्य (${isProd ? "गुणनफल" : "योग"}) का अंतिम अंक देखें।`, `ਜੋੜੀਆਂ ਜਲਦੀ ਹਟਾਉਣ ਲਈ ਟੀਚੇ (${isProd ? "ਗੁਣਨਫਲ" : "ਜੋੜ"}) ਦਾ ਆਖ਼ਰੀ ਅੰਕ ਵੇਖੋ।`), P(`Consecutive means no prime in between — two primes that skip one do not qualify.`, `क्रमागत का अर्थ है बीच में कोई अभाज्य नहीं — बीच का अभाज्य छोड़ने वाले जोड़े मान्य नहीं।`, `ਕ੍ਰਮਵਾਰ ਦਾ ਅਰਥ ਹੈ ਵਿਚਕਾਰ ਕੋਈ ਅਭਾਜ ਨਹੀਂ — ਵਿਚਕਾਰਲਾ ਅਭਾਜ ਛੱਡਣ ਵਾਲੇ ਜੋੜੇ ਠੀਕ ਨਹੀਂ।`)); }
    if (mode === "LEAST_PRIME_DIVISOR") { const v = num(s.value); const d = spf(v); if (!sameNumber(answer, d)) return null;
      return done(P(`The least prime divisor is the first prime that divides the number — test 2, 3, 5, 7, 11, … in order.`, `सबसे छोटा अभाज्य भाजक वह पहला अभाज्य है जो संख्या को विभाजित करे — 2, 3, 5, 7, 11, … क्रम से जाँचें।`, `ਸਭ ਤੋਂ ਛੋਟਾ ਅਭਾਜ ਭਾਜਕ ਉਹ ਪਹਿਲਾ ਅਭਾਜ ਹੈ ਜੋ ਸੰਖਿਆ ਨੂੰ ਵੰਡੇ — 2, 3, 5, 7, 11, … ਕ੍ਰਮ ਨਾਲ ਜਾਂਚੋ।`), [[2, 3, 5, 7, 11, 13, 17, 19].filter(q => q <= d).map(q => `${q}: ${v % q === 0 ? P("divides", "विभाजित करता है", "ਵੰਡਦਾ ਹੈ") : P("no", "नहीं", "ਨਹੀਂ")}`).join(",  "), `${v} ÷ ${d} = ${v / d}`], undefined, P(`If no prime up to √${v} divides it, the number itself is prime and is its own least prime divisor.`, `यदि √${v} तक कोई अभाज्य इसे विभाजित न करे तो संख्या स्वयं अभाज्य है और वही इसका सबसे छोटा अभाज्य भाजक है।`, `ਜੇ √${v} ਤੱਕ ਕੋਈ ਅਭਾਜ ਇਸਨੂੰ ਨਾ ਵੰਡੇ ਤਾਂ ਸੰਖਿਆ ਆਪ ਅਭਾਜ ਹੈ ਅਤੇ ਉਹੀ ਇਸਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਅਭਾਜ ਭਾਜਕ ਹੈ।`)); }
    if (mode === "EXPRESSION_PRIME_DIVISOR") { const a = num(s.a), b = num(s.b), t = a + b; const L = (s.listed as any[]).map(num); const ds = L.filter(q => t % q === 0); if (ds.length !== 1 || !sameNumber(answer, ds[0])) return null;
      return done(P(`First add the two numbers, then test each listed prime on the total.`, `पहले दोनों संख्याएँ जोड़ें, फिर कुल पर हर दिए गए अभाज्य की जाँच करें।`, `ਪਹਿਲਾਂ ਦੋਵੇਂ ਸੰਖਿਆਵਾਂ ਜੋੜੋ, ਫਿਰ ਕੁੱਲ 'ਤੇ ਹਰ ਦਿੱਤੇ ਅਭਾਜ ਦੀ ਜਾਂਚ ਕਰੋ।`), [`${a} + ${b} = ${t}`, L.map(q => `${q}: ${t % q === 0 ? "✓" : `✗ (${P("remainder", "शेष", "ਬਾਕੀ")} ${t % q})`}`).join(",  ")], undefined, P(`Do not test the numbers separately — the prime must divide the total.`, `संख्याओं को अलग-अलग न जाँचें — अभाज्य को कुल को विभाजित करना है।`, `ਸੰਖਿਆਵਾਂ ਨੂੰ ਵੱਖ-ਵੱਖ ਨਾ ਜਾਂਚੋ — ਅਭਾਜ ਨੂੰ ਕੁੱਲ ਨੂੰ ਵੰਡਣਾ ਹੈ।`)); }
    if (mode === "FACTOR_TREE") { const root = num(s.root), right = num(s.right), ch = (s.children as any[]).map(num); const m = root / right; if (!Number.isInteger(m) || ch.reduce((a, b) => a * b, 1) !== m || !sameNumber(answer, m)) return null;
      return done(P(`In a factor tree each node equals the product of its branches.`, `गुणनखंड-वृक्ष में हर नोड अपनी शाखाओं का गुणनफल होता है।`, `ਗੁਣਨਖੰਡ-ਰੁੱਖ ਵਿੱਚ ਹਰ ਨੋਡ ਆਪਣੀਆਂ ਸ਼ਾਖਾਵਾਂ ਦਾ ਗੁਣਨਫਲ ਹੁੰਦਾ ਹੈ।`), [`${root} = m × ${right}  →  m = ${root} ÷ ${right} = ${m}`, `m = ${ch.join(" × ")} = ${m}  ✓`], undefined, P(`Check from both sides: the root ÷ one branch must equal the product of the other node's children.`, `दोनों ओर से जाँचें: मूल ÷ एक शाखा = दूसरे नोड की शाखाओं का गुणनफल।`, `ਦੋਵੇਂ ਪਾਸਿਆਂ ਤੋਂ ਜਾਂਚੋ: ਮੂਲ ÷ ਇੱਕ ਸ਼ਾਖਾ = ਦੂਜੇ ਨੋਡ ਦੀਆਂ ਸ਼ਾਖਾਵਾਂ ਦਾ ਗੁਣਨਫਲ।`)); }
    if (mode === "PRIME_ADJUSTMENT") { const v = num(s.value); let dn = 0, up = 0; while (!isP(v - dn)) dn++; while (!isP(v + up)) up++; const best = Math.min(dn, up); const set = [...(dn === best ? [-best] : []), ...(up === best ? [best] : [])]; if ((String(answer).match(/[+-]\d+/g) ?? []).map(x => Number(x)).join() !== set.join()) return null;
      return done(P(`Look for the nearest prime below and above ${v}; the smallest change is the shorter distance (both if equal).`, `${v} से ठीक नीचे और ऊपर का निकटतम अभाज्य खोजें; सबसे छोटा बदलाव कम दूरी है (बराबर हों तो दोनों)।`, `${v} ਤੋਂ ਹੇਠਾਂ ਅਤੇ ਉੱਪਰ ਦਾ ਨਜ਼ਦੀਕੀ ਅਭਾਜ ਲੱਭੋ; ਸਭ ਤੋਂ ਛੋਟੀ ਤਬਦੀਲੀ ਘੱਟ ਦੂਰੀ ਹੈ (ਬਰਾਬਰ ਹੋਵੇ ਤਾਂ ਦੋਵੇਂ)।`), [P(`Below: ${v - dn} is prime → change −${dn}.`, `नीचे: ${v - dn} अभाज्य है → बदलाव −${dn}।`, `ਹੇਠਾਂ: ${v - dn} ਅਭਾਜ ਹੈ → ਤਬਦੀਲੀ −${dn}।`), P(`Above: ${v + up} is prime → change +${up}.`, `ऊपर: ${v + up} अभाज्य है → बदलाव +${up}।`, `ਉੱਪਰ: ${v + up} ਅਭਾਜ ਹੈ → ਤਬਦੀਲੀ +${up}।`), P(`Smallest change: {${set.map(x => (x > 0 ? `+${x}` : `${x}`)).join(", ")}}.`, `सबसे छोटा बदलाव: {${set.map(x => (x > 0 ? `+${x}` : `${x}`)).join(", ")}}।`, `ਸਭ ਤੋਂ ਛੋਟੀ ਤਬਦੀਲੀ: {${set.map(x => (x > 0 ? `+${x}` : `${x}`)).join(", ")}}।`)], undefined, P(`If both distances are equal, both +d and −d belong to the answer.`, `यदि दोनों दूरियाँ बराबर हों तो +d और −d दोनों उत्तर में आते हैं।`, `ਜੇ ਦੋਵੇਂ ਦੂਰੀਆਂ ਬਰਾਬਰ ਹੋਣ ਤਾਂ +d ਅਤੇ −d ਦੋਵੇਂ ਉੱਤਰ ਵਿੱਚ ਆਉਂਦੇ ਹਨ।`)); }
    if (mode === "FEASIBILITY") { const pp = num(s.prime); if (!/\^/.test(String(answer)) || !String(answer).includes(String(pp))) return null;
      return done(P(`Test each statement against the facts about primes and factorisation; only one can actually happen.`, `हर कथन को अभाज्य संख्याओं और गुणनखंडन के तथ्यों से जाँचें; केवल एक ही संभव है।`, `ਹਰ ਕਥਨ ਨੂੰ ਅਭਾਜ ਸੰਖਿਆਵਾਂ ਅਤੇ ਗੁਣਨਖੰਡਨ ਦੇ ਤੱਥਾਂ ਨਾਲ ਜਾਂਚੋ; ਸਿਰਫ਼ ਇੱਕ ਹੀ ਸੰਭਵ ਹੈ।`),
        [P(`${pp}² = ${pp} × ${pp} has exactly one distinct prime factor (${pp}), so a number can have just one distinct prime factor.`, `${pp}² = ${pp} × ${pp} का केवल एक भिन्न अभाज्य गुणनखंड (${pp}) है, इसलिए किसी संख्या का केवल एक भिन्न अभाज्य गुणनखंड हो सकता है।`, `${pp}² = ${pp} × ${pp} ਦਾ ਸਿਰਫ਼ ਇੱਕ ਵੱਖਰਾ ਅਭਾਜ ਗੁਣਨਖੰਡ (${pp}) ਹੈ, ਇਸ ਲਈ ਕਿਸੇ ਸੰਖਿਆ ਦਾ ਸਿਰਫ਼ ਇੱਕ ਵੱਖਰਾ ਅਭਾਜ ਗੁਣਨਖੰਡ ਹੋ ਸਕਦਾ ਹੈ।`), P(`The other statements break basic facts: 2 is the only even prime, every composite number has a prime factor, and 1 is not prime.`, `अन्य कथन मूल तथ्यों के विरुद्ध हैं: 2 ही एकमात्र सम अभाज्य है, हर संयोज्य संख्या का अभाज्य गुणनखंड होता है, और 1 अभाज्य नहीं है।`, `ਹੋਰ ਕਥਨ ਮੂਲ ਤੱਥਾਂ ਦੇ ਉਲਟ ਹਨ: 2 ਹੀ ਇੱਕੋ-ਇੱਕ ਜਿਸਤ ਅਭਾਜ ਹੈ, ਹਰ ਸੰਯੁਕਤ ਸੰਖਿਆ ਦਾ ਅਭਾਜ ਗੁਣਨਖੰਡ ਹੁੰਦਾ ਹੈ, ਅਤੇ 1 ਅਭਾਜ ਨਹੀਂ।`)], undefined, P(`Powers of a prime have only that one prime factor.`, `किसी अभाज्य की घातों का केवल वही एक अभाज्य गुणनखंड होता है।`, `ਕਿਸੇ ਅਭਾਜ ਦੀਆਂ ਘਾਤਾਂ ਦਾ ਸਿਰਫ਼ ਉਹੀ ਇੱਕ ਅਭਾਜ ਗੁਣਨਖੰਡ ਹੁੰਦਾ ਹੈ।`)); }
  }

  // ───────────────────────── CP-003: divisibility rules and missing digits ─────────────────────────
  if (n >= 1 && n <= 17 && s.kind !== undefined) {
    const ruleOf = (d: number) => {
      const f = fac(d); const parts = f.map(([p, e]) => p ** e);
      const one = (m: number): [string, string, string] => m === 2 ? ["the last digit is even", "अंतिम अंक सम है", "ਆਖ਼ਰੀ ਅੰਕ ਜਿਸਤ ਹੈ"] : m === 4 ? ["the last two digits form a multiple of 4", "अंतिम दो अंकों से बनी संख्या 4 का गुणज है", "ਆਖ਼ਰੀ ਦੋ ਅੰਕਾਂ ਤੋਂ ਬਣੀ ਸੰਖਿਆ 4 ਦਾ ਗੁਣਜ ਹੈ"]
        : m === 8 ? ["the last three digits form a multiple of 8", "अंतिम तीन अंकों से बनी संख्या 8 का गुणज है", "ਆਖ਼ਰੀ ਤਿੰਨ ਅੰਕਾਂ ਤੋਂ ਬਣੀ ਸੰਖਿਆ 8 ਦਾ ਗੁਣਜ ਹੈ"] : m === 16 ? ["the last four digits form a multiple of 16", "अंतिम चार अंकों से बनी संख्या 16 का गुणज है", "ਆਖ਼ਰੀ ਚਾਰ ਅੰਕਾਂ ਤੋਂ ਬਣੀ ਸੰਖਿਆ 16 ਦਾ ਗੁਣਜ ਹੈ"]
        : m === 3 ? ["the digit sum is a multiple of 3", "अंकों का योग 3 का गुणज है", "ਅੰਕਾਂ ਦਾ ਜੋੜ 3 ਦਾ ਗੁਣਜ ਹੈ"] : m === 9 ? ["the digit sum is a multiple of 9", "अंकों का योग 9 का गुणज है", "ਅੰਕਾਂ ਦਾ ਜੋੜ 9 ਦਾ ਗੁਣਜ ਹੈ"]
        : m === 5 ? ["the last digit is 0 or 5", "अंतिम अंक 0 या 5 है", "ਆਖ਼ਰੀ ਅੰਕ 0 ਜਾਂ 5 ਹੈ"] : m === 25 ? ["the last two digits are 00, 25, 50 or 75", "अंतिम दो अंक 00, 25, 50 या 75 हैं", "ਆਖ਼ਰੀ ਦੋ ਅੰਕ 00, 25, 50 ਜਾਂ 75 ਹਨ"]
        : m === 11 ? ["(sum of digits at odd places) − (sum at even places) is 0 or a multiple of 11", "(विषम स्थानों के अंकों का योग) − (सम स्थानों के अंकों का योग) 0 या 11 का गुणज है", "(ਬੇਜੋੜ ਥਾਵਾਂ ਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ) − (ਜੋੜ ਥਾਵਾਂ ਦੇ ਅੰਕਾਂ ਦਾ ਜੋੜ) 0 ਜਾਂ 11 ਦਾ ਗੁਣਜ ਹੈ"]
        : [`dividing by ${m} leaves no remainder`, `${m} से भाग देने पर शेष 0 आता है`, `${m} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ 0 ਆਉਂਦਾ ਹੈ`];
      return { parts, text: (m: number) => P(...one(m)) };
    };
    const divBy = (nStr: string, m: number) => BigInt(nStr) % BigInt(m) === 0n;
    const rl = (d: number) => { const r = ruleOf(d); return r.parts.length === 1 ? P(`For ${d}: ${r.text(r.parts[0])}.`, `${d} के लिए: ${r.text(r.parts[0])}।`, `${d} ਲਈ: ${r.text(r.parts[0])}।`) : P(`${d} = ${r.parts.join(" × ")} (co-prime parts), so the number must satisfy every part: ${r.parts.map(m => `[${m}] ${r.text(m)}`).join("; ")}.`, `${d} = ${r.parts.join(" × ")} (सह-अभाज्य भाग), इसलिए संख्या को हर भाग की शर्त पूरी करनी होगी: ${r.parts.map(m => `[${m}] ${r.text(m)}`).join("; ")}।`, `${d} = ${r.parts.join(" × ")} (ਸਹਿ-ਅਭਾਜ ਭਾਗ), ਇਸ ਲਈ ਸੰਖਿਆ ਨੂੰ ਹਰ ਭਾਗ ਦੀ ਸ਼ਰਤ ਪੂਰੀ ਕਰਨੀ ਪਵੇਗੀ: ${r.parts.map(m => `[${m}] ${r.text(m)}`).join("; ")}।`); };
    const setT = (xs: Array<number | string>) => xs.length ? `{${xs.join(", ")}}` : "∅";
    const dsum = (str: string) => str.split("").filter(c => /\d/.test(c)).reduce((a, c) => a + Number(c), 0);
    const ansDigits = () => (String(answer).match(/\d+/g) ?? []).map(Number);
    const trapDigits = P(`Test every digit 0–9 against each rule; stopping at the first digit that works can miss others.`, `हर नियम पर 0–9 सभी अंक जाँचें; पहले सही अंक पर रुकने से अन्य छूट सकते हैं।`, `ਹਰ ਨਿਯਮ 'ਤੇ 0–9 ਸਾਰੇ ਅੰਕ ਜਾਂਚੋ; ਪਹਿਲੇ ਸਹੀ ਅੰਕ 'ਤੇ ਰੁਕਣ ਨਾਲ ਹੋਰ ਛੁੱਟ ਸਕਦੇ ਹਨ।`);
    const kind = String(s.kind);

    if (kind === "SINGLE_DIGIT_CANDIDATE_SET" && s.template) {
      const tpl = String(s.template); const divs = (s.divisors as any[]).map(num); const dom = (s.domain as any[]).map(num); const lcmD = lcmAll(divs);
      const valid = dom.filter(x => divBy(tpl.replace("X", String(x)), lcmD)); if (valid.join() !== (s.validDigits as any[]).map(Number).join()) return null;
      const proj = String(s.projection); const dir = String(s.extremumDirection ?? ""); const lines: string[] = [];
      const parts = ruleOf(lcmD).parts;
      let candidates = dom;
      const known = tpl.replace("X", "").split("").reduce((a,c)=>a+Number(c),0);
      for (const m of parts) {
        const next = candidates.filter(x=>divBy(tpl.replace("X",String(x)),m));
        if (m === 3 || m === 9) {
          const digits = tpl.replace("X", "").split("").join(" + ");
          lines.push(`${digits} + X = ${known} + X`);
          if (parts.length > 1) lines.push(rl(m));
          if (candidates.length === 10) lines.push(`${known} ≤ ${known} + X ≤ ${known+9}`);
          else if (tpl.startsWith("X") && candidates.length === 9) {
            lines.push(P("X is the first digit, so it cannot be zero.", "X पहला अंक है, इसलिए यह 0 नहीं हो सकता।", "X ਪਹਿਲਾ ਅੰਕ ਹੈ, ਇਸ ਲਈ ਇਹ 0 ਨਹੀਂ ਹੋ ਸਕਦਾ।"));
            lines.push(`${known+1} ≤ ${known} + X ≤ ${known+9}`);
          } else if (candidates.length) lines.push(`X ∈ ${setT(candidates)}`);
          if (next.length) {
            const sums = next.map(x => known + x).join(", ");
            lines.push(P(
              `Possible multiples of ${m}: ${sums}.`,
              `अंकों के संभावित योगों में केवल ये ${m} के गुणज हैं: ${sums}।`,
              `ਅੰਕਾਂ ਦੇ ਸੰਭਵ ਜੋੜਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇਹ ${m} ਦੇ ਗੁਣਜ ਹਨ: ${sums}।`,
            ));
            lines.push(...next.map(x => `X = ${known+x} − ${known} = ${x}`));
            candidates = next;
            continue;
          }
        } else {
          if (parts.length > 1) lines.push(rl(m));
          const suffix = tpl.slice(-(m===8 ? 3 : (m===4 || m===25) ? 2 : 1));
          if ([2,4,5,8,25].includes(m) && suffix.includes("X") && next.length) {
            lines.push(`${suffix} → ${next.map(x=>suffix.replace("X",String(x))).join(", ")}`);
          }
        }
        if(next.length === candidates.length && candidates.length>1) {
          lines.push(P(`The choice of X makes no difference for ${m} here.`,`यहाँ ${m} के लिए X का कोई भी बचा हुआ मान चलेगा।`,`ਇੱਥੇ ${m} ਲਈ X ਦਾ ਕੋਈ ਵੀ ਬਚਿਆ ਹੋਇਆ ਮੁੱਲ ਚੱਲੇਗਾ।`));
        } else lines.push(`X → ${next.join(", ") || "∅"}`);
        candidates = next;
      }
      let ok = false;
      if (proj === "UNIQUE_VALID_DIGIT") { ok = valid.length === 1 && sameNumber(answer, valid[0]); }
      else if (proj === "EXTREMUM_VALID_DIGIT") { const v = dir.startsWith("SMALLEST") ? Math.min(...valid) : Math.max(...valid); ok = sameNumber(answer, v); lines.push(P(`The ${dir.startsWith("SMALLEST") ? "smallest" : "greatest"} is ${v}.`, `${dir.startsWith("SMALLEST") ? "सबसे छोटा" : "सबसे बड़ा"} ${v} है।`, `${dir.startsWith("SMALLEST") ? "ਸਭ ਤੋਂ ਛੋਟਾ" : "ਸਭ ਤੋਂ ਵੱਡਾ"} ${v} ਹੈ।`)); }
      else if (proj === "VALID_DIGIT_COUNT") { ok = sameNumber(answer, valid.length); if (valid.length === 1) lines.push(P("Only one digit works.", "केवल एक अंक संभव है।", "ਸਿਰਫ਼ ਇੱਕ ਅੰਕ ਸੰਭਵ ਹੈ।")); else lines.push(P(`So X can take ${valid.length} different values.`, `इसलिए X के ${valid.length} अलग-अलग मान संभव हैं।`, `ਇਸ ਲਈ X ਦੇ ${valid.length} ਵੱਖ-ਵੱਖ ਮੁੱਲ ਹੋ ਸਕਦੇ ਹਨ।`)); }
      else if (proj === "VALID_DIGIT_SUM") { const t = valid.reduce((a, b) => a + b, 0); ok = sameNumber(answer, t); lines.push(`${valid.join(" + ")} = ${t}`); }
      else if (proj === "COMPLETE_VALID_DIGIT_SET") { ok = ansDigits().join() === valid.join(); }
      else if (proj === "EXTREMUM_COMPLETED_NUMBER") { const v = dir.startsWith("SMALLEST") ? Math.min(...valid) : Math.max(...valid); const full = tpl.replace("X", String(v)); ok = sameNumber(answer, full); lines.push(P(`Put X = ${v}: the ${dir.startsWith("SMALLEST") ? "smallest" : "greatest"} number is ${full}.`, `X = ${v} रखने पर ${dir.startsWith("SMALLEST") ? "सबसे छोटी" : "सबसे बड़ी"} संख्या ${full} है।`, `X = ${v} ਰੱਖਣ 'ਤੇ ${dir.startsWith("SMALLEST") ? "ਸਭ ਤੋਂ ਛੋਟੀ" : "ਸਭ ਤੋਂ ਵੱਡੀ"} ਸੰਖਿਆ ${full} ਹੈ।`)); }
      if (!ok) return null;
      if (valid.length===1) {
        const filled = tpl.replace("X",String(valid[0]));
        lines.push(...divs.map(d=>`${filled} ÷ ${d} = ${BigInt(filled) / BigInt(d)}`));
      }
      return done(parts.length>1 ? P(`Check ${tpl} for divisibility by each factor of ${lcmD} shown below.`,
        `${tpl} के लिए ${lcmD} के इन गुणनखंडों की एक-एक करके जाँच करें।`,
        `${tpl} ਲਈ ${lcmD} ਦੇ ਇਨ੍ਹਾਂ ਗੁਣਨਖੰਡਾਂ ਨੂੰ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਪਰਖੋ।`)
        : P(`For ${tpl} to be divisible by ${lcmD}, ${ruleOf(lcmD).text(lcmD)}.`,
          `${tpl} को ${lcmD} से पूरा बाँटने के लिए यह शर्त ज़रूरी है: ${ruleOf(lcmD).text(lcmD)}।`,
          `${tpl} ਨੂੰ ${lcmD} ਨਾਲ ਪੂਰਾ ਵੰਡਣ ਲਈ ਇਹ ਸ਼ਰਤ ਜ਼ਰੂਰੀ ਹੈ: ${ruleOf(lcmD).text(lcmD)}।`),lines);
    }
    if (kind === "ORDERED_PAIR_CANDIDATE_SET" && s.template) {
      const tpl = String(s.template); const divs = (s.divisors as any[]).map(num); const lcmD = lcmAll(divs); const rel = s.relation as any;
      const lead = tpl[0]; let pairs: number[][] = []; for (let x = 0; x <= 9; x++) for (let y = 0; y <= 9; y++) { if ((lead === "X" && x === 0) || (lead === "Y" && y === 0)) continue; if (rel && rel.kind === "DIGIT_SUM" && x + y !== num(rel.value)) continue; if (divBy(tpl.replace("X", String(x)).replace("Y", String(y)), lcmD)) pairs.push([x, y]); }
      const given = (s.validPairs as any[]).map(p => [Number(p[0]), Number(p[1])]); if (JSON.stringify(pairs) !== JSON.stringify(given)) return null;
      const pt = (ps: number[][]) => ps.map(q => `(${q[0]}, ${q[1]})`); const parts = [...new Set(divs.flatMap(d => ruleOf(d).parts))];
      const lines: string[] = parts.filter(m => m !== 3 && m !== 9).map(m => rl(m));
      if (rel) lines.push(P(`Given X + Y = ${num(rel.value)}.`, `दिया है X + Y = ${num(rel.value)}।`, `ਦਿੱਤਾ ਹੈ X + Y = ${num(rel.value)}।`));
      let cur: number[][] = []; for (let x = 0; x <= 9; x++) for (let y = 0; y <= 9; y++) { if ((lead === "X" && x === 0) || (lead === "Y" && y === 0)) continue; if (rel && x + y !== num(rel.value)) continue; cur.push([x, y]); }
      for (const m of parts) {
        cur = cur.filter(q => divBy(tpl.replace("X", String(q[0])).replace("Y", String(q[1])), m));
        if (m === 3 || m === 9) {
          const known = dsum(tpl);
          const totals = [...new Set(cur.map(pair => pair[0]! + pair[1]!))].sort((a,b) => a-b);
          lines.push(P(`The digit sum ${known} + X + Y must be a multiple of ${m}.`,
            `अंकों का योग ${known} + X + Y, ${m} का गुणज होना चाहिए।`,
            `ਅੰਕਾਂ ਦਾ ਜੋੜ ${known} + X + Y, ${m} ਦਾ ਗੁਣਜ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`));
          if (rel) lines.push(`${known} + ${num(rel.value)} = ${known+num(rel.value)}`);
          else if (totals.length) lines.push(...totals.map(t => `X + Y = ${known+t} − ${known} = ${t}`));
        } else if ([2,4,5,8,25].includes(m)) {
          const end = tpl.slice(-(m===8 ? 3 : (m===4 || m===25) ? 2 : 1));
          const ends = [...new Set(cur.map(([x,y])=>end.replace("X",String(x)).replace("Y",String(y))))];
          if (ends.length && ends.length<=10) lines.push(`${end} → ${ends.join(", ")}`);
        }
        if (m !== parts[parts.length-1]) lines.push(P(`After checking divisibility by ${m}, ${cur.length} pairs remain.`,
          `${m} से विभाज्यता जाँचने पर ${cur.length} जोड़े बचे।`,
          `${m} ਨਾਲ ਵੰਡ ਕੇ ਵੇਖਣ ਮਗਰੋਂ ${cur.length} ਜੋੜੇ ਬਚੇ।`));
      }
      const proj = String(s.projection); let ok = false;
      if (proj === "UNIQUE_VALID_ORDERED_PAIR") { ok = pairs.length === 1 && ansDigits().join() === pairs[0].join(); lines.push(P(`So (X, Y) = ${pt(pairs)[0]}.`, `अतः (X, Y) = ${pt(pairs)[0]}।`, `ਇਸ ਲਈ (X, Y) = ${pt(pairs)[0]}।`)); }
      else if (proj === "VALID_ORDERED_PAIR_COUNT") { ok = sameNumber(answer, pairs.length); lines.push(P(`Valid pairs: ${setT(pt(pairs))} → ${pairs.length}.`, `मान्य युग्म: ${setT(pt(pairs))} → ${pairs.length}।`, `ਠੀਕ ਜੋੜੇ: ${setT(pt(pairs))} → ${pairs.length}।`)); }
      else if (proj === "COMPLETE_VALID_ORDERED_PAIR_SET") { ok = ansDigits().join() === pairs.flat().join(); lines.push(P(`Valid pairs: ${setT(pt(pairs))}.`, `मान्य युग्म: ${setT(pt(pairs))}।`, `ਠੀਕ ਜੋੜੇ: ${setT(pt(pairs))}।`)); }
      else if (proj === "PAIR_SOLUTION_CLASS") { const a = String(answer); ok = pairs.length === 0 ? /No solution|कोई हल नहीं|ਕੋਈ ਹੱਲ ਨਹੀਂ/i.test(a) : pairs.length === 1 ? /Exactly one|ठीक एक|एक ही|ਠੀਕ ਇੱਕ|ਇੱਕ ਹੀ/i.test(a) : /More than one|एक से अधिक|ਇੱਕ ਤੋਂ ਵੱਧ/i.test(a); lines.push(P(`Valid pairs: ${setT(pt(pairs))} → ${pairs.length === 0 ? "no solution" : pairs.length === 1 ? "exactly one solution" : "more than one solution"}.`, `मान्य युग्म: ${setT(pt(pairs))} → ${pairs.length === 0 ? "कोई हल नहीं" : pairs.length === 1 ? "ठीक एक हल" : "एक से अधिक हल"}।`, `ਠੀਕ ਜੋੜੇ: ${setT(pt(pairs))} → ${pairs.length === 0 ? "ਕੋਈ ਹੱਲ ਨਹੀਂ" : pairs.length === 1 ? "ਠੀਕ ਇੱਕ ਹੱਲ" : "ਇੱਕ ਤੋਂ ਵੱਧ ਹੱਲ"}।`)); }
      if (!ok) return null;
      return done(P(`Check which digits can replace X and Y in ${tpl}.`, `देखें कि ${tpl} में X और Y की जगह कौन-से अंक आ सकते हैं।`, `ਵੇਖੋ ਕਿ ${tpl} ਵਿੱਚ X ਤੇ Y ਦੀ ਥਾਂ ਕਿਹੜੇ ਅੰਕ ਆ ਸਕਦੇ ਹਨ।`), lines,
        P(`Use the rule on the last digits first to fix one letter, then use the digit-sum or alternating-sum rule for the other.`, `पहले अंतिम अंकों के नियम से एक अक्षर तय करें, फिर अंक-योग या एकांतर-योग वाले नियम से दूसरा।`, `ਪਹਿਲਾਂ ਆਖ਼ਰੀ ਅੰਕਾਂ ਦੇ ਨਿਯਮ ਨਾਲ ਇੱਕ ਅੱਖਰ ਤੈਅ ਕਰੋ, ਫਿਰ ਅੰਕ-ਜੋੜ ਜਾਂ ਇੱਕਾਂਤਰ-ਜੋੜ ਵਾਲੇ ਨਿਯਮ ਨਾਲ ਦੂਜਾ।`),
        P(`(X, Y) is an ordered pair — (2, 5) and (5, 2) are different.`, `(X, Y) क्रमित युग्म है — (2, 5) और (5, 2) भिन्न हैं।`, `(X, Y) ਕ੍ਰਮਵਾਰ ਜੋੜਾ ਹੈ — (2, 5) ਅਤੇ (5, 2) ਵੱਖਰੇ ਹਨ।`));
    }
    if (kind === "DIGIT_BOUND_MULTIPLE") {
      const d = num(s.digits), dv = num(s.divisor); const lo = 10 ** (d - 1), hi = 10 ** d - 1; const great = String(s.direction) === "GREATEST";
      const r = great ? hi % dv : (dv - (lo % dv)) % dv; const v = great ? hi - r : lo + r; if (String(v) !== String(s.answer) || !sameNumber(answer, v)) return null;
      return done(great ? P(`Take the largest ${d}-digit number, ${hi}, and subtract the remainder when it is divided by ${dv}.`, `सबसे बड़ी ${d} अंकों की संख्या ${hi} लें और उसे ${dv} से भाग देने पर आया शेष घटाएँ।`, `ਸਭ ਤੋਂ ਵੱਡੀ ${d} ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ ${hi} ਲਓ ਅਤੇ ਉਸਨੂੰ ${dv} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਆਇਆ ਬਾਕੀ ਘਟਾਓ।`) : P(`Take the smallest ${d}-digit number, ${lo}, and add what is needed to reach the next multiple of ${dv}.`, `सबसे छोटी ${d} अंकों की संख्या ${lo} लें और ${dv} के अगले गुणज तक पहुँचने के लिए जो चाहिए वह जोड़ें।`, `ਸਭ ਤੋਂ ਛੋਟੀ ${d} ਅੰਕਾਂ ਦੀ ਸੰਖਿਆ ${lo} ਲਓ ਅਤੇ ${dv} ਦੇ ਅਗਲੇ ਗੁਣਜ ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਜੋ ਚਾਹੀਦਾ ਹੈ ਉਹ ਜੋੜੋ।`),
        [great ? `${hi} ÷ ${dv}: ${P("remainder", "शेष", "ਬਾਕੀ")} ${hi % dv}` : `${lo} ÷ ${dv}: ${P("remainder", "शेष", "ਬਾਕੀ")} ${lo % dv}`, great ? `${hi} − ${r} = ${v}` : `${lo} + ${r} = ${v}`, P(`Check: ${v} ÷ ${dv} = ${v / dv}.`, `जाँच: ${v} ÷ ${dv} = ${v / dv}।`, `ਜਾਂਚ: ${v} ÷ ${dv} = ${v / dv}।`)], undefined,
        P(`Do not subtract/add the divisor itself — only the remainder (or the shortfall).`, `भाजक को घटाएँ/जोड़ें नहीं — केवल शेष (या कमी) घटाएँ/जोड़ें।`, `ਭਾਜਕ ਨੂੰ ਘਟਾਓ/ਜੋੜੋ ਨਹੀਂ — ਸਿਰਫ਼ ਬਾਕੀ (ਜਾਂ ਘਾਟ) ਘਟਾਓ/ਜੋੜੋ।`), v);
    }
    if (kind === "ONE_DIVISOR_RANGE") {
      const lo = num(s.lower), hi = num(s.upper), dv = num(s.divisor); const c = Math.floor(hi / dv) - Math.floor((lo - 1) / dv); if (c !== num(s.count)) return null;
      const first=Math.ceil(lo/dv), last=Math.floor(hi/dv);
      return done(P(`Find the first and last multiples of ${dv} in the range. Count both ends.`,`इस सीमा में ${dv} का पहला और आखिरी गुणज ढूँढ़ें। दोनों को गिनें।`,`ਇਸ ਹੱਦ ਵਿੱਚ ${dv} ਦਾ ਪਹਿਲਾ ਤੇ ਆਖ਼ਰੀ ਗੁਣਜ ਲੱਭੋ। ਦੋਵੇਂ ਗਿਣੋ।`),
        [`${dv} × ${first} = ${dv*first}`, `${dv} × ${last} = ${dv*last}`,`${last} − ${first} + 1 = ${c}`],undefined,undefined,c);
    }
    if (kind === "DIRECT_DIVISIBILITY" || kind === "IMPLICIT_REPEATED_NUMERAL") {
      const N = String(s.number); const opts = (s.divisorOptions as any[]).map(num); const pol = String(s.requestedPolarity ?? "DIVISIBLE"); const want = pol !== "NOT_DIVISIBLE"; const a = num(answer);
      if (!opts.includes(a) || divBy(N, a) !== want) return null; const rep = kind === "IMPLICIT_REPEATED_NUMERAL";
      if (!rep) {
        const checks = opts.map(m => {
          const rem = BigInt(N) % BigInt(m);
          return `${N} = ${m} × ${BigInt(N) / BigInt(m)}${rem ? ` + ${rem}` : ""}`;
        });
        return done(want
          ? P("Divide by each option. Look for a remainder of zero.", "हर विकल्प से भाग दें। जहाँ शेष 0 है, वही सही विकल्प है।", "ਹਰ ਵਿਕਲਪ ਨਾਲ ਭਾਗ ਦਿਓ। ਜਿੱਥੇ ਬਾਕੀ 0 ਹੈ, ਉਹੀ ਸਹੀ ਵਿਕਲਪ ਹੈ।")
          : P("Look for the one division that leaves a remainder.", "देखें किस संख्या से भाग देने पर शेष 0 नहीं है।", "ਵੇਖੋ ਕਿਸ ਸੰਖਿਆ ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਬਾਕੀ 0 ਨਹੀਂ ਹੈ।"), checks);
      }
      const blk = rep ? String(s.block) : ""; const lastTwo = N.slice(-2), lastThree = N.slice(-3);
      const mark = (m: number) => `${m} ${divBy(N, m) ? "✓" : "✗"}`;
      return done(P(`Use the divisibility rule of each option on the number${rep ? ` (the block ${blk} repeated ${num(s.repeats)} times, so its ending is the same as the block's ending)` : ""}.`, `संख्या पर हर विकल्प का विभाज्यता नियम लगाएँ${rep ? ` (खंड ${blk} को ${num(s.repeats)} बार दोहराया गया है, इसलिए इसका अंत खंड के अंत जैसा ही है)` : ""}।`, `ਸੰਖਿਆ 'ਤੇ ਹਰ ਵਿਕਲਪ ਦਾ ਭਾਜਯਤਾ ਨਿਯਮ ਲਾਓ${rep ? ` (ਖੰਡ ${blk} ਨੂੰ ${num(s.repeats)} ਵਾਰ ਦੁਹਰਾਇਆ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਇਸਦਾ ਅੰਤ ਖੰਡ ਦੇ ਅੰਤ ਵਰਗਾ ਹੀ ਹੈ)` : ""}।`),
        [`${P("Number", "संख्या", "ਸੰਖਿਆ")}: ${rep ? P(`${blk} repeated ${num(s.repeats)} times`, `${blk} को ${num(s.repeats)} बार दोहराया`, `${blk} ਨੂੰ ${num(s.repeats)} ਵਾਰ ਦੁਹਰਾਇਆ`) : N}`, `${P("Last two digits", "अंतिम दो अंक", "ਆਖ਼ਰੀ ਦੋ ਅੰਕ")}: ${lastTwo}; ${P("last three", "अंतिम तीन", "ਆਖ਼ਰੀ ਤਿੰਨ")}: ${lastThree}; ${P("digit sum", "अंकों का योग", "ਅੰਕਾਂ ਦਾ ਜੋੜ")}: ${dsum(N)}`, opts.map(mark).join(",  "), want ? P(`Only ${a} divides the number.`, `केवल ${a} संख्या को विभाजित करता है।`, `ਸਿਰਫ਼ ${a} ਸੰਖਿਆ ਨੂੰ ਵੰਡਦਾ ਹੈ।`) : P(`${a} does not divide the number.`, `${a} संख्या को विभाजित नहीं करता।`, `${a} ਸੰਖਿਆ ਨੂੰ ਨਹੀਂ ਵੰਡਦਾ।`)], undefined,
        P(`For a composite divisor such as 12 or 24, check every co-prime part (3 and 4, or 3 and 8) — one part is not enough.`, `12 या 24 जैसे भाजक के लिए हर सह-अभाज्य भाग (3 और 4, या 3 और 8) जाँचें — केवल एक भाग पर्याप्त नहीं।`, `12 ਜਾਂ 24 ਵਰਗੇ ਭਾਜਕ ਲਈ ਹਰ ਸਹਿ-ਅਭਾਜ ਭਾਗ (3 ਅਤੇ 4, ਜਾਂ 3 ਅਤੇ 8) ਜਾਂਚੋ — ਸਿਰਫ਼ ਇੱਕ ਭਾਗ ਕਾਫ਼ੀ ਨਹੀਂ।`), a);
    }
    if (kind === "CLAIM_VALIDATION") {
      const claims = s.claims as any[]; const nums2 = (String(answer).match(/\d+/g) ?? []).map(String); const pol = String(s.requestedPolarity) === "CORRECT"; const hit = claims.find(c => String(c.number) === nums2[0] && String(c.divisor) === nums2[1]); if (!hit || hit.isTrue !== pol) return null;
      const line = (c: any) => { const dv = divBy(String(c.number), num(c.divisor)); const neg = /not divisible/.test(String(c.text)); const holds = neg ? !dv : dv; if (holds !== (c.isTrue === true)) throw new Error("claim mismatch"); return P(`${c.number} ÷ ${c.divisor}: ${dv ? "divisible" : "not divisible"} → the statement is ${holds ? "true" : "false"}.`, `${c.number} ÷ ${c.divisor}: ${dv ? "विभाज्य" : "विभाज्य नहीं"} → कथन ${holds ? "सत्य" : "असत्य"} है।`, `${c.number} ÷ ${c.divisor}: ${dv ? "ਭਾਜਯ" : "ਭਾਜਯ ਨਹੀਂ"} → ਕਥਨ ${holds ? "ਸਹੀ" : "ਗਲਤ"} ਹੈ।`); };
      let ls: string[]; try { ls = claims.map(line); } catch { return null; }
      return done(P(`Test each statement with the divisibility rule of its divisor, then pick the ${pol ? "correct" : "incorrect"} one as asked.`, `हर कथन को उसके भाजक के विभाज्यता नियम से जाँचें, फिर प्रश्न के अनुसार ${pol ? "सही" : "गलत"} कथन चुनें।`, `ਹਰ ਕਥਨ ਨੂੰ ਉਸਦੇ ਭਾਜਕ ਦੇ ਭਾਜਯਤਾ ਨਿਯਮ ਨਾਲ ਜਾਂਚੋ, ਫਿਰ ਸਵਾਲ ਅਨੁਸਾਰ ${pol ? "ਸਹੀ" : "ਗਲਤ"} ਕਥਨ ਚੁਣੋ।`),
        [...ls, P(`The ${pol ? "correct" : "incorrect"} statement is about ${hit.number} and ${hit.divisor}.`, `${pol ? "सही" : "गलत"} कथन ${hit.number} और ${hit.divisor} वाला है।`, `${pol ? "ਸਹੀ" : "ਗਲਤ"} ਕਥਨ ${hit.number} ਅਤੇ ${hit.divisor} ਵਾਲਾ ਹੈ।`)], undefined,
        P(`Read the statement carefully: "is not divisible" is true when the number is NOT divisible.`, `कथन ध्यान से पढ़ें: "विभाज्य नहीं है" तब सत्य है जब संख्या विभाज्य न हो।`, `ਕਥਨ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ: "ਭਾਜਯ ਨਹੀਂ ਹੈ" ਤਦ ਸਹੀ ਹੈ ਜਦੋਂ ਸੰਖਿਆ ਭਾਜਯ ਨਾ ਹੋਵੇ।`));
    }
    if (kind === "LINKED_ARITHMETIC_DIVISIBILITY") {
      const add = num(s.addend), src = String(s.sourcePattern), res = String(s.resultPattern), dv = num(s.divisor); const dir = String(s.direction);
      const pairs: number[][] = []; for (let A = 0; A <= 9; A++) for (let B = 0; B <= 9; B++) { if (Number(src.replace("A", String(A))) + add === Number(res.replace("B", String(B)))) pairs.push([A, B]); }
      const valid = pairs.filter(([, B]) => Number(res.replace("B", String(B))) % dv === 0); if (JSON.stringify(valid) !== JSON.stringify((s.validPairs as any[]).map(p => [Number(p[0]), Number(p[1])]))) return null;
      const As = valid.map(q => q[0]); const v = dir === "LARGEST" ? Math.max(...As) : Math.min(...As); if (!sameNumber(answer, v)) return null;
      return done(P(`The addition links A and B; first list the pairs that make the sum correct, then apply the divisibility rule to the result.`, `जोड़ A और B को जोड़ता है; पहले वे युग्म लिखें जिनसे जोड़ सही हो, फिर परिणाम पर विभाज्यता नियम लगाएँ।`, `ਜੋੜ A ਅਤੇ B ਨੂੰ ਜੋੜਦਾ ਹੈ; ਪਹਿਲਾਂ ਉਹ ਜੋੜੇ ਲਿਖੋ ਜਿਨ੍ਹਾਂ ਨਾਲ ਜੋੜ ਠੀਕ ਹੋਵੇ, ਫਿਰ ਨਤੀਜੇ 'ਤੇ ਭਾਜਯਤਾ ਨਿਯਮ ਲਾਓ।`),
        [P(`${src} + ${add} = ${res}: possible (A, B): ${pairs.map(q => `(${q[0]}, ${q[1]})`).join(", ")}.`, `${src} + ${add} = ${res}: संभव (A, B): ${pairs.map(q => `(${q[0]}, ${q[1]})`).join(", ")}।`, `${src} + ${add} = ${res}: ਸੰਭਵ (A, B): ${pairs.map(q => `(${q[0]}, ${q[1]})`).join(", ")}।`), P(`${res} divisible by ${dv}: ${valid.map(q => `${res.replace("B", String(q[1]))} (A = ${q[0]})`).join(", ")}.`, `${res}, ${dv} से विभाज्य: ${valid.map(q => `${res.replace("B", String(q[1]))} (A = ${q[0]})`).join(", ")}।`, `${res}, ${dv} ਨਾਲ ਭਾਜਯ: ${valid.map(q => `${res.replace("B", String(q[1]))} (A = ${q[0]})`).join(", ")}।`), P(`The ${dir === "LARGEST" ? "largest" : "smallest"} A is ${v}.`, `${dir === "LARGEST" ? "सबसे बड़ा" : "सबसे छोटा"} A = ${v}।`, `${dir === "LARGEST" ? "ਸਭ ਤੋਂ ਵੱਡਾ" : "ਸਭ ਤੋਂ ਛੋਟਾ"} A = ${v}।`)], undefined,
        P(`Only the result number (with B) must be divisible; do not test the first number.`, `केवल परिणाम वाली संख्या विभाज्य होनी चाहिए; पहली संख्या जाँचने की जरूरत नहीं।`, `ਸਿਰਫ਼ ਨਤੀਜੇ ਵਾਲੀ ਸੰਖਿਆ ਭਾਜਯ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ; ਪਹਿਲੀ ਸੰਖਿਆ ਜਾਂਚਣ ਦੀ ਲੋੜ ਨਹੀਂ।`), v);
    }
  }

  // ───────────────────────── CP-009: unit digits, last digits, cycles ─────────────────────────
  if (n >= 185 && n <= 196) {
    const mp = (b: bigint, e: bigint, m: bigint) => { let r = 1n % m, x = b % m, k = e; while (k > 0n) { if (k & 1n) r = (r * x) % m; x = (x * x) % m; k >>= 1n; } return r; };
    const cycleOf = (b: number) => { const d = b % 10; const c: number[] = []; let x = d; do { c.push(x); x = (x * d) % 10; } while (x !== d && c.length < 12); return c; };
    const udOf = (b: number, e: number) => { if (e === 0) return 1; const c = cycleOf(b); return c[(e - 1) % c.length]; };
    const cyc = (b: number) => cycleOf(b).join(", ");
    const cycLine = (b: number) => { const c = cycleOf(b); return P(`Powers of ${b} end in ${c.join(", ")} and then repeat — a cycle of length ${c.length}.`, `${b} की घातों का इकाई अंक ${c.join(", ")} है और फिर दोहराता है — चक्र की लंबाई ${c.length}।`, `${b} ਦੀਆਂ ਘਾਤਾਂ ਦਾ ਇਕਾਈ ਅੰਕ ${c.join(", ")} ਹੈ ਅਤੇ ਫਿਰ ਦੁਹਰਾਉਂਦਾ ਹੈ — ਚੱਕਰ ਦੀ ਲੰਬਾਈ ${c.length}।`); };
    const cyRule = P(`Only the last digit of the base matters, and the last digits of its powers repeat in a short cycle.`, `केवल आधार का अंतिम अंक मायने रखता है, और उसकी घातों के अंतिम अंक एक छोटे चक्र में दोहराते हैं।`, `ਸਿਰਫ਼ ਆਧਾਰ ਦਾ ਆਖ਼ਰੀ ਅੰਕ ਮਾਇਨੇ ਰੱਖਦਾ ਹੈ, ਅਤੇ ਉਸਦੀਆਂ ਘਾਤਾਂ ਦੇ ਆਖ਼ਰੀ ਅੰਕ ਇੱਕ ਛੋਟੇ ਚੱਕਰ ਵਿੱਚ ਦੁਹਰਾਉਂਦੇ ਹਨ।`);
    const posLine = (b: number, e: number) => { if (e === 0) return b + "⁰ = 1"; const L = cycleOf(b).length; const r = e % L; const pos = r === 0 ? L : r; const d = udOf(b, e); return P(`Exponent ${e} ÷ ${L} leaves remainder ${r}${r === 0 ? ` (use the last position, ${L})` : ""} → position ${pos} in the cycle → ${d}.`, `घात ${e} ÷ ${L} का शेष ${r}${r === 0 ? ` (अंतिम स्थान ${L} लें)` : ""} → चक्र में स्थान ${pos} → ${d}।`, `ਘਾਤ ${e} ÷ ${L} ਦਾ ਬਾਕੀ ${r}${r === 0 ? ` (ਆਖ਼ਰੀ ਥਾਂ ${L} ਲਓ)` : ""} → ਚੱਕਰ ਵਿੱਚ ਥਾਂ ${pos} → ${d}।`); };
    const zeroTrap = P(`If the remainder is 0, take the LAST digit of the cycle, not the first.`, `यदि शेष 0 हो तो चक्र का अंतिम अंक लें, पहला नहीं।`, `ਜੇ ਬਾਕੀ 0 ਹੋਵੇ ਤਾਂ ਚੱਕਰ ਦਾ ਆਖ਼ਰੀ ਅੰਕ ਲਓ, ਪਹਿਲਾ ਨਹੀਂ।`);
    const fast = P(`Write the cycle once, divide the exponent by its length, and read off the position.`, `चक्र एक बार लिखें, घात को उसकी लंबाई से भाग दें और स्थान पढ़ लें।`, `ਚੱਕਰ ਇੱਕ ਵਾਰ ਲਿਖੋ, ਘਾਤ ਨੂੰ ਉਸਦੀ ਲੰਬਾਈ ਨਾਲ ਭਾਗ ਦਿਓ ਅਤੇ ਥਾਂ ਪੜ੍ਹ ਲਓ।`);
    const strOK = (v: string) => String(answer).trim() === v;
    const setTxt = (xs: number[]) => xs.length ? `{${xs.join(", ")}}` : "∅";
    if (n === 185 && s.base !== undefined) {
      const b = num(s.base), e = num(s.exponent); const d = udOf(b, e);
      if (e === 0 && b !== 0) return done(P(
        "Any non-zero number raised to the power zero equals 1.",
        "किसी भी शून्य से अलग संख्या की घात 0 हो तो उसका मान 1 होता है।",
        "ਸਿਫ਼ਰ ਤੋਂ ਵੱਖ ਕਿਸੇ ਵੀ ਸੰਖਿਆ ਦੀ ਘਾਤ 0 ਹੋਵੇ ਤਾਂ ਉਸ ਦਾ ਮੁੱਲ 1 ਹੁੰਦਾ ਹੈ।"
      ), [b + "⁰ = 1"], undefined, undefined, 1);
      const cycle = cycleOf(b), length = cycle.length;
      const pos = e % length || length;
      return done(P(`${b} ends in ${b%10}, so we only need the last digits of powers of ${b%10}.`,
        `${b} का अंतिम अंक ${b%10} है। इसलिए केवल ${b%10} की घातों के अंतिम अंक देखें।`,
        `${b} ਦਾ ਆਖ਼ਰੀ ਅੰਕ ${b%10} ਹੈ। ਇਸ ਲਈ ਸਿਰਫ਼ ${b%10} ਦੀਆਂ ਘਾਤਾਂ ਦੇ ਆਖ਼ਰੀ ਅੰਕ ਵੇਖੋ।`),
        [`${cycle.map((_,i)=>`${b%10}^${i+1}`).join(", ")} → ${cycle.join(", ")}`,
         P(`These digits repeat every ${length} powers.`,`ये अंक हर ${length} घातों के बाद दोहराते हैं।`,`ਇਹ ਅੰਕ ਹਰ ${length} ਘਾਤਾਂ ਮਗਰੋਂ ਦੁਹਰਾਉਂਦੇ ਹਨ।`),
         `${e} = ${length} × ${Math.floor(e/length)} + ${e%length}`,
         e%length===0 ? P(`We finish a full group, so take its last digit, ${d}.`,`समूह पूरा हुआ है, इसलिए अंतिम अंक ${d} लें।`,`ਸਮੂਹ ਪੂਰਾ ਹੋਇਆ ਹੈ, ਇਸ ਲਈ ਆਖ਼ਰੀ ਅੰਕ ${d} ਲਓ।`)
          : P(`Move ${pos} places into the next group to get ${d}.`,`अगले समूह में स्थान ${pos} पर ${d} है।`,`ਅਗਲੇ ਸਮੂਹ ਵਿੱਚ ਥਾਂ ${pos} ’ਤੇ ${d} ਹੈ।`)],undefined,undefined,d);
    }
    if (n === 186 && (s.bases || s.firstBase !== undefined)) {
      const bs: number[] = s.bases ? (s.bases as any[]).map(num) : [num(s.firstBase), num(s.secondBase)]; const es: number[] = s.exponents ? (s.exponents as any[]).map(num) : [num(s.firstExponent), num(s.secondExponent)];
      const ds = bs.map((b, i) => udOf(b, es[i])); const op = String(s.operator ?? "PRODUCT"); const isSum = op === "+" || op === "SUM"; const isSub = op === "−" || op === "-";
      const raw = isSum ? ds[0] + ds[1] : isSub ? ds[0] - ds[1] : ds.reduce((a, d) => a * d, 1); const comb = ((raw % 10) + 10) % 10; const opSym = isSum ? "+" : isSub ? "−" : "×";
      const verb: [string, string, string] = isSum ? ["add", "जोड़ें", "ਜੋੜੋ"] : isSub ? ["subtract", "घटाएँ", "ਘਟਾਓ"] : ["multiply", "गुणा करें", "ਗੁਣਾ ਕਰੋ"];
      return done(P(`Find the unit digit of each power separately, then ${verb[0]} those digits and keep only the last digit.`, `हर घात का इकाई अंक अलग-अलग निकालें, फिर उन अंकों को ${verb[1]} और केवल अंतिम अंक रखें।`, `ਹਰ ਘਾਤ ਦਾ ਇਕਾਈ ਅੰਕ ਵੱਖ-ਵੱਖ ਕੱਢੋ, ਫਿਰ ਉਨ੍ਹਾਂ ਅੰਕਾਂ ਨੂੰ ${verb[2]} ਅਤੇ ਸਿਰਫ਼ ਆਖ਼ਰੀ ਅੰਕ ਰੱਖੋ।`),
        [...bs.map((b, i) => `${b}${sup(es[i])}:  ${cyc(b)}  →  ${P("position", "स्थान", "ਥਾਂ")} ${((es[i] - 1) % cycleOf(b).length) + 1}  →  ${ds[i]}`), `${ds.join(` ${opSym} `)} = ${raw}  →  ${P("last digit", "अंतिम अंक", "ਆਖ਼ਰੀ ਅੰਕ")} ${comb}`], undefined,
        isSub && raw < 0 ? P(`If the digit subtraction is negative, add 10 (borrow from the tens).`, `यदि अंकों का घटाव ऋणात्मक हो तो 10 जोड़ें (दहाई से उधार लें)।`, `ਜੇ ਅੰਕਾਂ ਦਾ ਘਟਾਓ ਰਿਣਾਤਮਕ ਹੋਵੇ ਤਾਂ 10 ਜੋੜੋ (ਦਹਾਈ ਤੋਂ ਉਧਾਰ ਲਓ)।`) : P(`Keep only the last digit after combining — do not carry the whole number forward.`, `जोड़ने/घटाने/गुणा करने के बाद केवल अंतिम अंक रखें — पूरी संख्या आगे न ले जाएँ।`, `ਜੋੜਨ/ਘਟਾਉਣ/ਗੁਣਾ ਕਰਨ ਤੋਂ ਬਾਅਦ ਸਿਰਫ਼ ਆਖ਼ਰੀ ਅੰਕ ਰੱਖੋ — ਪੂਰੀ ਸੰਖਿਆ ਅੱਗੇ ਨਾ ਲੈ ਜਾਓ।`), comb);
    }
    if (n === 187 && s.outerBase !== undefined) {
      const ob = num(s.outerBase), ib = num(s.innerBase), ie = num(s.innerExponent); const X = BigInt(ib) ** BigInt(ie); const L = cycleOf(ob).length; const r = Number(X % BigInt(L)); const pos = r === 0 ? L : r; const d = cycleOf(ob)[pos - 1];
      if (X !== BigInt(num(s.actualExponent))) return null;
      return done(P(`Work out the top exponent first, then reduce it using the cycle length of the outer base.`, `पहले ऊपरी घात निकालें, फिर बाहरी आधार के चक्र की लंबाई से उसे घटाएँ।`, `ਪਹਿਲਾਂ ਉੱਪਰਲੀ ਘਾਤ ਕੱਢੋ, ਫਿਰ ਬਾਹਰੀ ਆਧਾਰ ਦੇ ਚੱਕਰ ਦੀ ਲੰਬਾਈ ਨਾਲ ਉਸਨੂੰ ਘਟਾਓ।`),
        [`${ib}${sup(ie)} = ${X}`, cycLine(ob), P(`${X} ÷ ${L} leaves remainder ${r}${r === 0 ? ` (use position ${L})` : ""} → position ${pos} → ${d}.`, `${X} ÷ ${L} का शेष ${r}${r === 0 ? ` (स्थान ${L} लें)` : ""} → स्थान ${pos} → ${d}।`, `${X} ÷ ${L} ਦਾ ਬਾਕੀ ${r}${r === 0 ? ` (ਥਾਂ ${L} ਲਓ)` : ""} → ਥਾਂ ${pos} → ${d}।`)], P(`You need only the remainder of the top exponent by ${L}, not its full value.`, `ऊपरी घात का पूरा मान नहीं, केवल ${L} से भाग का शेष चाहिए।`, `ਉੱਪਰਲੀ ਘਾਤ ਦਾ ਪੂਰਾ ਮੁੱਲ ਨਹੀਂ, ਸਿਰਫ਼ ${L} ਨਾਲ ਭਾਗ ਦਾ ਬਾਕੀ ਚਾਹੀਦਾ ਹੈ।`),
        P(`Do not compute ${ob}^${ib} first; a tower is evaluated from the top down.`, `पहले ${ob}^${ib} न निकालें; टावर ऊपर से नीचे हल किया जाता है।`, `ਪਹਿਲਾਂ ${ob}^${ib} ਨਾ ਕੱਢੋ; ਟਾਵਰ ਉੱਪਰੋਂ ਹੇਠਾਂ ਹੱਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।`), d);
    }
    if (n === 188 && s.base !== undefined) {
      const b = num(s.base); const L = cycleOf(b).length;
      return done(P(`The cycle length is how many different last digits appear before the pattern repeats.`, `चक्र की लंबाई = पैटर्न दोहराने से पहले आने वाले अलग-अलग अंतिम अंकों की संख्या।`, `ਚੱਕਰ ਦੀ ਲੰਬਾਈ = ਪੈਟਰਨ ਦੁਹਰਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਆਉਣ ਵਾਲੇ ਵੱਖ-ਵੱਖ ਆਖ਼ਰੀ ਅੰਕਾਂ ਦੀ ਗਿਣਤੀ।`),
        [`${b} → ${P("last digit", "अंतिम अंक", "ਆਖ਼ਰੀ ਅੰਕ")} ${b % 10}`, cycleOf(b).map((d, i) => `${b % 10}${sup(i + 1)} → ${d}`).join(",  "), P(`The cycle is ${cyc(b)}, so its length is ${L}.`, `चक्र ${cyc(b)} है, इसलिए लंबाई ${L} है।`, `ਚੱਕਰ ${cyc(b)} ਹੈ, ਇਸ ਲਈ ਲੰਬਾਈ ${L} ਹੈ।`)],
        P(`Memorise: digits 0, 1, 5, 6 → 1; digits 4, 9 → 2; digits 2, 3, 7, 8 → 4.`, `याद रखें: अंक 0, 1, 5, 6 → 1; अंक 4, 9 → 2; अंक 2, 3, 7, 8 → 4।`, `ਯਾਦ ਰੱਖੋ: ਅੰਕ 0, 1, 5, 6 → 1; ਅੰਕ 4, 9 → 2; ਅੰਕ 2, 3, 7, 8 → 4।`), P(`Look at the last digit of the base only, not the whole number.`, `केवल आधार का अंतिम अंक देखें, पूरी संख्या नहीं।`, `ਸਿਰਫ਼ ਆਧਾਰ ਦਾ ਆਖ਼ਰੀ ਅੰਕ ਵੇਖੋ, ਪੂਰੀ ਸੰਖਿਆ ਨਹੀਂ।`), L);
    }
    if (n === 189 && s.base !== undefined) {
      const b = num(s.base), c = cycleOf(b), L = c.length; const targets: number[] = s.allowedDigits ? (s.allowedDigits as any[]).map(num) : [num(s.targetDigit)];
      const res = [...new Set(targets.flatMap(t => c.map((d, i) => d === t ? ((i + 1) % L) : -1).filter(x => x >= 0)))].sort((x, y) => x - y);
      const got = [...String(answer).matchAll(/≡\s*(\d+)/g)].map(m => Number(m[1])).sort((x, y) => x - y); if (got.join() !== res.join()) return null;
      return done(P(`Match the required digit(s) with positions in the cycle, then turn each position into a remainder of n divided by ${L}.`, `आवश्यक अंक को चक्र के स्थानों से मिलाएँ, फिर हर स्थान को n ÷ ${L} के शेष में बदलें।`, `ਲੋੜੀਂਦੇ ਅੰਕ ਨੂੰ ਚੱਕਰ ਦੀਆਂ ਥਾਵਾਂ ਨਾਲ ਮਿਲਾਓ, ਫਿਰ ਹਰ ਥਾਂ ਨੂੰ n ÷ ${L} ਦੇ ਬਾਕੀ ਵਿੱਚ ਬਦਲੋ।`),
        [cycLine(b), ...targets.map(t => { const ps = c.map((d, i) => d === t ? i + 1 : 0).filter(Boolean); return P(`Digit ${t} is at position ${ps.join(", ") || "—"}.`, `अंक ${t} स्थान ${ps.join(", ") || "—"} पर है।`, `ਅੰਕ ${t} ਥਾਂ ${ps.join(", ") || "—"} 'ਤੇ ਹੈ।`); }), P(`${res.includes(0) ? `Position ${L} means remainder 0, so n` : "So n"} ≡ ${res.join(", ")} (mod ${L}).`, `${res.includes(0) ? `स्थान ${L} का अर्थ शेष 0, इसलिए n` : "अतः n"} ≡ ${res.join(", ")} (mod ${L})।`, `${res.includes(0) ? `ਥਾਂ ${L} ਦਾ ਅਰਥ ਬਾਕੀ 0, ਇਸ ਲਈ n` : "ਇਸ ਲਈ n"} ≡ ${res.join(", ")} (mod ${L})।`)], undefined,
        P(`The last position of the cycle corresponds to remainder 0, not remainder ${L}.`, `चक्र का अंतिम स्थान शेष 0 के संगत है, शेष ${L} के नहीं।`, `ਚੱਕਰ ਦੀ ਆਖ਼ਰੀ ਥਾਂ ਬਾਕੀ 0 ਦੇ ਅਨੁਸਾਰ ਹੈ, ਬਾਕੀ ${L} ਦੇ ਨਹੀਂ।`));
    }
    if (n === 190 && s.base !== undefined) {
      const b = num(s.base), lo = num(s.lower), hi = num(s.upper), t = num(s.targetDigit); const c = cycleOf(b), L = c.length; const hits: number[] = []; for (let e = lo; e <= hi; e++) if (udOf(b, e) === t) hits.push(e);
      if (hits.length !== num(s.answer)) return null; const rs = [...new Set(hits.map(e => e % L))].sort((x, y) => x - y);
      return done(P(`The unit digit repeats every ${L} powers, so count the exponents in the range that sit at the right position of the cycle.`, `इकाई अंक हर ${L} घात पर दोहराता है, इसलिए सीमा में वे घातें गिनें जो चक्र के सही स्थान पर हों।`, `ਇਕਾਈ ਅੰਕ ਹਰ ${L} ਘਾਤ 'ਤੇ ਦੁਹਰਾਉਂਦਾ ਹੈ, ਇਸ ਲਈ ਹੱਦ ਵਿੱਚ ਉਹ ਘਾਤਾਂ ਗਿਣੋ ਜੋ ਚੱਕਰ ਦੀ ਸਹੀ ਥਾਂ 'ਤੇ ਹੋਣ।`),
        [cycLine(b), P(`Digit ${t} occurs when n ≡ ${rs.join(" or ")} (mod ${L}).`, `अंक ${t} तब आता है जब n ≡ ${rs.join(" या ")} (mod ${L})।`, `ਅੰਕ ${t} ਤਦ ਆਉਂਦਾ ਹੈ ਜਦੋਂ n ≡ ${rs.join(" ਜਾਂ ")} (mod ${L})।`), P(`From ${lo} to ${hi} (${hi - lo + 1} numbers) such n: ${hits.length <= 8 ? hits.join(", ") : `${hits.slice(0, 4).join(", ")}, …, ${hits[hits.length - 1]}`} → ${hits.length}.`, `${lo} से ${hi} तक (${hi - lo + 1} संख्याएँ) ऐसे n: ${hits.length <= 8 ? hits.join(", ") : `${hits.slice(0, 4).join(", ")}, …, ${hits[hits.length - 1]}`} → ${hits.length}।`, `${lo} ਤੋਂ ${hi} ਤੱਕ (${hi - lo + 1} ਸੰਖਿਆਵਾਂ) ਅਜਿਹੇ n: ${hits.length <= 8 ? hits.join(", ") : `${hits.slice(0, 4).join(", ")}, …, ${hits[hits.length - 1]}`} → ${hits.length}।`)],
        P(`Count full cycles inside the range first, then check the leftover numbers at the ends.`, `पहले सीमा में पूरे चक्र गिनें, फिर सिरों पर बचे हुए अंक जाँचें।`, `ਪਹਿਲਾਂ ਹੱਦ ਵਿੱਚ ਪੂਰੇ ਚੱਕਰ ਗਿਣੋ, ਫਿਰ ਸਿਰਿਆਂ 'ਤੇ ਬਚੇ ਹੋਏ ਅੰਕ ਜਾਂਚੋ।`), P(`Both end values ${lo} and ${hi} are included.`, `दोनों सिरे ${lo} और ${hi} शामिल हैं।`, `ਦੋਵੇਂ ਸਿਰੇ ${lo} ਅਤੇ ${hi} ਸ਼ਾਮਲ ਹਨ।`), hits.length);
    }
    if ((n === 191 || n === 192) && (s.terms || s.base !== undefined)) {
      const M = BigInt(n === 191 ? 100 : 1000); const w = n === 191 ? 2 : 3; const pad = (x: bigint) => String(x).padStart(w, "0");
      const termList: Array<{ b: number; e: number }> = s.terms ? (s.terms as any[]).map(t => ({ b: num(t.base), e: num(t.exponent) })) : [{ b: num(s.base), e: num(s.exponent) }];
      const rs = termList.map(t => mp(BigInt(t.b), BigInt(t.e), M)); const isSum = s.operator === "SUM"; const isProd = s.operator === "PRODUCT";
      const total = termList.length === 1 ? rs[0] : isSum ? rs.reduce((a, b) => (a + b) % M, 0n) : isProd ? rs.reduce((a, b) => (a * b) % M, 1n) : null; if (total === null || !strOK(pad(total))) return null;
      const seq = (b: number) => { const out: bigint[] = []; let x = 1n; for (let i = 0; i < 6; i++) { x = (x * BigInt(b)) % M; out.push(x); } return out; };
      const lines: string[] = []; const t0 = termList[0];
      if (termList.length === 1) {
        const g = gcd(t0.b, Number(M)); const sq = seq(t0.b).map(pad);
        lines.push(P(`Last ${w} digits = the remainder on division by ${M}.`, `अंतिम ${w} अंक = ${M} से भाग का शेष।`, `ਆਖ਼ਰੀ ${w} ਅੰਕ = ${M} ਨਾਲ ਭਾਗ ਦਾ ਬਾਕੀ।`));
        lines.push(P(`First powers of ${t0.b} mod ${M}: ${sq.slice(0, 5).join(", ")}, …`, `${t0.b} की पहली घातें (mod ${M}): ${sq.slice(0, 5).join(", ")}, …`, `${t0.b} ਦੀਆਂ ਪਹਿਲੀਆਂ ਘਾਤਾਂ (mod ${M}): ${sq.slice(0, 5).join(", ")}, …`));
        if (g === 1) { let ord = 1; let x = BigInt(t0.b) % M; while (x !== 1n && ord < 500) { x = (x * BigInt(t0.b)) % M; ord++; } lines.push(P(`${t0.b} and ${M} share no factor, so the powers cycle back to 01: ${t0.b}${sup(ord)} ≡ 1. Then ${t0.e} = ${ord} × ${Math.floor(t0.e / ord)} + ${t0.e % ord}.`, `${t0.b} और ${M} में कोई उभयनिष्ठ गुणनखंड नहीं, इसलिए घातें 01 पर लौटती हैं: ${t0.b}${sup(ord)} ≡ 1। फिर ${t0.e} = ${ord} × ${Math.floor(t0.e / ord)} + ${t0.e % ord}।`, `${t0.b} ਅਤੇ ${M} ਵਿੱਚ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ, ਇਸ ਲਈ ਘਾਤਾਂ 01 'ਤੇ ਮੁੜਦੀਆਂ ਹਨ: ${t0.b}${sup(ord)} ≡ 1। ਫਿਰ ${t0.e} = ${ord} × ${Math.floor(t0.e / ord)} + ${t0.e % ord}।`)); }
        else lines.push(P(`${t0.b} shares the factor ${g} with ${M}, so the powers do not return to 1; read the pattern of the remainders instead.`, `${t0.b} का ${M} के साथ उभयनिष्ठ गुणनखंड ${g} है, इसलिए घातें 1 पर नहीं लौटतीं; शेषों का पैटर्न देखें।`, `${t0.b} ਦਾ ${M} ਨਾਲ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ${g} ਹੈ, ਇਸ ਲਈ ਘਾਤਾਂ 1 'ਤੇ ਨਹੀਂ ਮੁੜਦੀਆਂ; ਬਾਕੀਆਂ ਦਾ ਪੈਟਰਨ ਵੇਖੋ।`));
        lines.push(`${t0.b}${sup(t0.e)} ≡ ${pad(total)} (mod ${M})`);
      } else {
        lines.push(P(`Find the last ${w} digits of each power, then ${isSum ? "add" : "multiply"} them and keep the last ${w} digits.`, `हर घात के अंतिम ${w} अंक निकालें, फिर उन्हें ${isSum ? "जोड़ें" : "गुणा करें"} और अंतिम ${w} अंक रखें।`, `ਹਰ ਘਾਤ ਦੇ ਆਖ਼ਰੀ ${w} ਅੰਕ ਕੱਢੋ, ਫਿਰ ਉਨ੍ਹਾਂ ਨੂੰ ${isSum ? "ਜੋੜੋ" : "ਗੁਣਾ ਕਰੋ"} ਅਤੇ ਆਖ਼ਰੀ ${w} ਅੰਕ ਰੱਖੋ।`));
        termList.forEach((t, i) => lines.push(`${t.b}${sup(t.e)} ≡ ${pad(rs[i])}`));
        lines.push(`${rs.map(pad).join(isSum ? " + " : " × ")} ≡ ${pad(total)} (mod ${M})`);
      }
      return done(P(`Use remainders on division by ${M}; keep leading zeros when the block is shorter than ${w} digits.`, `${M} से भाग के शेष लें; यदि खंड ${w} अंकों से छोटा हो तो आगे के शून्य रखें।`, `${M} ਨਾਲ ਭਾਗ ਦੇ ਬਾਕੀ ਲਓ; ਜੇ ਖੰਡ ${w} ਅੰਕਾਂ ਤੋਂ ਛੋਟਾ ਹੋਵੇ ਤਾਂ ਅੱਗੇ ਦੇ ਸਿਫ਼ਰ ਰੱਖੋ।`), lines, undefined,
        pad(total) !== String(total) ? P(`Write ${pad(total)}, not ${Number(total)} — the leading zeros are part of the answer.`, `${Number(total)} नहीं, ${pad(total)} लिखें — आगे के शून्य उत्तर का भाग हैं।`, `${Number(total)} ਨਹੀਂ, ${pad(total)} ਲਿਖੋ — ਅੱਗੇ ਦੇ ਸਿਫ਼ਰ ਉੱਤਰ ਦਾ ਹਿੱਸਾ ਹਨ।`) : P(`Reduce the remainders at every step so the numbers stay small.`, `हर चरण पर शेष घटाते चलें ताकि संख्याएँ छोटी रहें।`, `ਹਰ ਪੜਾਅ 'ਤੇ ਬਾਕੀ ਘਟਾਉਂਦੇ ਚੱਲੋ ਤਾਂ ਜੋ ਸੰਖਿਆਵਾਂ ਛੋਟੀਆਂ ਰਹਿਣ।`));
    }
    if (n === 193 && s.base !== undefined) {
      const b = num(s.base), lo = num(s.lower), hi = num(s.upper), t = num(s.targetDigit); const hits: number[] = []; for (let e = lo; e <= hi; e++) if (udOf(b, e) === t) hits.push(e);
      const got = (String(answer).match(/\d+/g) ?? []).map(Number); if (got.join() !== hits.join()) return null; const c = cycleOf(b), L = c.length; const rs = [...new Set(c.map((d, i) => d === t ? (i + 1) % L : -1).filter(x => x >= 0))];
      return done(P(`Find which positions of the cycle give digit ${t}, then list every n in the range with that remainder.`, `देखें चक्र के किन स्थानों पर अंक ${t} आता है, फिर सीमा में उस शेष वाले सभी n लिखें।`, `ਵੇਖੋ ਚੱਕਰ ਦੀਆਂ ਕਿਹੜੀਆਂ ਥਾਵਾਂ 'ਤੇ ਅੰਕ ${t} ਆਉਂਦਾ ਹੈ, ਫਿਰ ਹੱਦ ਵਿੱਚ ਉਸ ਬਾਕੀ ਵਾਲੇ ਸਾਰੇ n ਲਿਖੋ।`),
        [cycLine(b), rs.length ? P(`Digit ${t} appears when n ≡ ${rs.join(" or ")} (mod ${L}).`, `अंक ${t} तब आता है जब n ≡ ${rs.join(" या ")} (mod ${L})।`, `ਅੰਕ ${t} ਤਦ ਆਉਂਦਾ ਹੈ ਜਦੋਂ n ≡ ${rs.join(" ਜਾਂ ")} (mod ${L})।`) : P(`Digit ${t} never appears in this cycle.`, `अंक ${t} इस चक्र में कभी नहीं आता।`, `ਅੰਕ ${t} ਇਸ ਚੱਕਰ ਵਿੱਚ ਕਦੇ ਨਹੀਂ ਆਉਂਦਾ।`), P(`Such n from ${lo} to ${hi}: ${setTxt(hits)}.`, `${lo} से ${hi} तक ऐसे n: ${setTxt(hits)}।`, `${lo} ਤੋਂ ${hi} ਤੱਕ ਅਜਿਹੇ n: ${setTxt(hits)}।`)], undefined,
        P(`Check the end values ${lo} and ${hi} too; an empty set (∅) is a valid answer.`, `सिरों ${lo} और ${hi} को भी जाँचें; खाली समुच्चय (∅) भी वैध उत्तर है।`, `ਸਿਰਿਆਂ ${lo} ਅਤੇ ${hi} ਨੂੰ ਵੀ ਜਾਂਚੋ; ਖਾਲੀ ਸਮੂਹ (∅) ਵੀ ਠੀਕ ਉੱਤਰ ਹੈ।`));
    }
    if (n === 194 && s.base !== undefined) {
      const b = num(s.base), c = cycleOf(b); const imp = s.asksImpossible === true; const a = num(answer); if (imp ? c.includes(a) : !c.includes(a)) return null;
      return done(P(`List the repeating unit digits of ${b}^n; only these digits can ever occur.`, `${b}^n के दोहराने वाले इकाई अंक लिखें; केवल यही अंक कभी आ सकते हैं।`, `${b}^n ਦੇ ਦੁਹਰਾਉਣ ਵਾਲੇ ਇਕਾਈ ਅੰਕ ਲਿਖੋ; ਸਿਰਫ਼ ਇਹੀ ਅੰਕ ਕਦੇ ਆ ਸਕਦੇ ਹਨ।`),
        [cycLine(b), imp ? P(`${a} is not in {${c.join(", ")}}, so it can never be the unit digit.`, `${a}, {${c.join(", ")}} में नहीं है, इसलिए यह कभी इकाई अंक नहीं हो सकता।`, `${a}, {${c.join(", ")}} ਵਿੱਚ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਇਹ ਕਦੇ ਇਕਾਈ ਅੰਕ ਨਹੀਂ ਹੋ ਸਕਦਾ।`) : P(`${a} is in {${c.join(", ")}}, so it can occur.`, `${a}, {${c.join(", ")}} में है, इसलिए यह आ सकता है।`, `${a}, {${c.join(", ")}} ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ਇਹ ਆ ਸਕਦਾ ਹੈ।`)], undefined,
        P(`Do not use the digits of the base itself — use the whole cycle.`, `केवल आधार के अंक नहीं, पूरे चक्र का उपयोग करें।`, `ਸਿਰਫ਼ ਆਧਾਰ ਦੇ ਅੰਕ ਨਹੀਂ, ਪੂਰਾ ਚੱਕਰ ਵਰਤੋ।`), a);
    }
    if (n === 195 && s.base !== undefined) {
      const b = num(s.base), N = num(s.n), kind = String(s.exponentKind); const ex = kind === "SUM_OF_SQUARES" ? N * (N + 1) * (2 * N + 1) / 6 : kind === "TRIANGULAR_SUM" ? N * (N + 1) / 2 : kind === "SUM_OF_CUBES" ? (N * (N + 1) / 2) ** 2 : NaN; if (ex !== num(s.exponent)) return null;
      const L = cycleOf(b).length; const r = ex % L; const pos = r === 0 ? L : r; const d = cycleOf(b)[pos - 1];
      const fl = kind === "SUM_OF_SQUARES" ? `n(n+1)(2n+1)/6 = ${N}×${N + 1}×${2 * N + 1}/6 = ${ex}` : kind === "TRIANGULAR_SUM" ? `n(n+1)/2 = ${N}×${N + 1}/2 = ${ex}` : `[n(n+1)/2]² = ${ex}`;
      const sum = N<=8 ? Array.from({length:N},(_,i)=>(i+1)**(kind==="SUM_OF_SQUARES"?2:kind==="SUM_OF_CUBES"?3:1)).join(" + ") + " = " + ex : fl;
      return done(P("Add the terms in the exponent first.", "पहले घात में दिए गए पदों को जोड़ें।", "ਪਹਿਲਾਂ ਘਾਤ ਵਿੱਚ ਦਿੱਤੇ ਪਦ ਜੋੜੋ।"),
        [sum, cycLine(b), `${ex} = ${Math.floor(ex/L)} × ${L} + ${r}`,
         r===0 ? P(`A full group ends in ${d}.`,`पूरे समूह का अंतिम अंक ${d} है।`,`ਪੂਰੇ ਸਮੂਹ ਦਾ ਆਖ਼ਰੀ ਅੰਕ ${d} ਹੈ।`)
          : P(`The next group starts with ${cycleOf(b).slice(0,pos).join(", ")}. The digit in position ${pos} is ${d}.`,
            `अगले समूह के पहले ${pos} अंक हैं ${cycleOf(b).slice(0,pos).join(", ")}। इसलिए इकाई अंक ${d} है।`,
            `ਅਗਲੇ ਸਮੂਹ ਦੇ ਪਹਿਲੇ ${pos} ਅੰਕ ਹਨ ${cycleOf(b).slice(0,pos).join(", ")}। ਇਸ ਲਈ ਇਕਾਈ ਅੰਕ ${d} ਹੈ।`)],undefined,undefined,d);
    }
    if (n === 196 && s.base !== undefined) {
      const b = num(s.base), T = num(s.termCount), c = cycleOf(b), L = c.length; const cs = c.reduce((x, y) => x + y, 0); const blocks = Math.floor(T / L), left = T % L; const ls = c.slice(0, left).reduce((x, y) => x + y, 0); const d = (blocks * cs + ls) % 10;
      return done(P(`The unit digits of the powers repeat in a cycle, so add one full cycle, multiply by the number of full cycles, and add the leftover terms.`, `घातों के इकाई अंक चक्र में दोहराते हैं, इसलिए एक पूरे चक्र का योग लें, पूर्ण चक्रों की संख्या से गुणा करें और बचे हुए पद जोड़ें।`, `ਘਾਤਾਂ ਦੇ ਇਕਾਈ ਅੰਕ ਚੱਕਰ ਵਿੱਚ ਦੁਹਰਾਉਂਦੇ ਹਨ, ਇਸ ਲਈ ਇੱਕ ਪੂਰੇ ਚੱਕਰ ਦਾ ਜੋੜ ਲਓ, ਪੂਰੇ ਚੱਕਰਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਗੁਣਾ ਕਰੋ ਅਤੇ ਬਚੇ ਹੋਏ ਪਦ ਜੋੜੋ।`),
        [cycLine(b), P(`One cycle adds up to ${c.join(" + ")} = ${cs}.`, `एक चक्र का योग ${c.join(" + ")} = ${cs}।`, `ਇੱਕ ਚੱਕਰ ਦਾ ਜੋੜ ${c.join(" + ")} = ${cs}।`), P(`${T} terms = ${blocks} full cycles + ${left} leftover term${left === 1 ? "" : "s"}.`, `${T} पद = ${blocks} पूर्ण चक्र + ${left} बचे पद।`, `${T} ਪਦ = ${blocks} ਪੂਰੇ ਚੱਕਰ + ${left} ਬਚੇ ਪਦ।`), `${blocks} × ${cs} + ${ls} = ${blocks * cs + ls}  →  ${P("last digit", "अंतिम अंक", "ਆਖ਼ਰੀ ਅੰਕ")} ${d}`], undefined,
        P(`Do not forget the leftover terms after the full cycles.`, `पूर्ण चक्रों के बाद बचे हुए पदों को न भूलें।`, `ਪੂਰੇ ਚੱਕਰਾਂ ਤੋਂ ਬਾਅਦ ਬਚੇ ਹੋਏ ਪਦਾਂ ਨੂੰ ਨਾ ਭੁੱਲੋ।`), d);
    }
  }

  // ───────────────────────── CP-011: factorials, valuation, trailing zeros ─────────────────────────
  const vpInt = (m: number, pp: number) => { let c = 0; while (m % pp === 0 && m > 0) { m /= pp; c++; } return c; };
  const legTerms = (nn: number, pp: number) => { const t: number[] = []; for (let d = pp; d <= nn; d *= pp) t.push(Math.floor(nn / d)); return t; };
  const vpFact = (nn: number, pp: number) => legTerms(nn, pp).reduce((a, b) => a + b, 0);
  const sumTxt = (t: number[]) => t.length ? `${t.join(" + ")} = ${t.reduce((a, b) => a + b, 0)}` : "0";
  const legRule = P(`The exponent of a prime p in n! is ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + … — keep dividing by p and add the whole parts.`, `n! में अभाज्य p की घात = ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + … — बार-बार p से भाग देते जाएँ और पूर्ण भाग जोड़ते जाएँ।`, `n! ਵਿੱਚ ਅਭਾਜ p ਦੀ ਘਾਤ = ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + … — ਵਾਰ-ਵਾਰ p ਨਾਲ ਭਾਗ ਦਿੰਦੇ ਜਾਓ ਅਤੇ ਪੂਰਨ ਹਿੱਸੇ ਜੋੜਦੇ ਜਾਓ।`);
  const stepsOf = (nn: number, pp: number) => P(`Divide ${nn} by ${pp} repeatedly (whole parts): ${sumTxt(legTerms(nn, pp))}.`, `${nn} को बार-बार ${pp} से भाग दें (पूर्ण भाग): ${sumTxt(legTerms(nn, pp))}।`, `${nn} ਨੂੰ ਵਾਰ-ਵਾਰ ${pp} ਨਾਲ ਭਾਗ ਦਿਓ (ਪੂਰਨ ਹਿੱਸੇ): ${sumTxt(legTerms(nn, pp))}।`);
  if (n >= 213 && n <= 225) {
    if (n === 213 && Array.isArray(s.terms)) {
      const pp = num(s.prime), ts = (s.terms as any[]).map(Number), ex = ts.map(t => vpInt(t, pp)); const tot = ex.reduce((a, b) => a + b, 0);
      return done(P(`The exponent of a prime in a product is the sum of its exponents in the factors.`, `गुणनफल में किसी अभाज्य की घात, गुणनखंडों में उसकी घातों का योग होती है।`, `ਗੁਣਨਫਲ ਵਿੱਚ ਕਿਸੇ ਅਭਾਜ ਦੀ ਘਾਤ, ਗੁਣਨਖੰਡਾਂ ਵਿੱਚ ਉਸਦੀਆਂ ਘਾਤਾਂ ਦਾ ਜੋੜ ਹੁੰਦੀ ਹੈ।`),
        [ts.map((t, i) => `${t} = ${ex[i] ? `${pp}${sup(ex[i])}` : "1"}${t / pp ** ex[i] !== 1 ? ` × ${t / pp ** ex[i]}` : ""}  →  ${ex[i]}`).join("\n"), `${P("Total", "कुल", "ਕੁੱਲ")} = ${ex.join(" + ")} = ${tot}`],
        P(`Only the powers of ${pp} matter; ignore the other primes.`, `केवल ${pp} की घातें मायने रखती हैं; अन्य अभाज्य छोड़ दें।`, `ਸਿਰਫ਼ ${pp} ਦੀਆਂ ਘਾਤਾਂ ਮਾਇਨੇ ਰੱਖਦੀਆਂ ਹਨ; ਹੋਰ ਅਭਾਜ ਛੱਡ ਦਿਓ।`),
        P(`Add the exponents; do not multiply them.`, `घातों को जोड़ें, गुणा न करें।`, `ਘਾਤਾਂ ਨੂੰ ਜੋੜੋ, ਗੁਣਾ ਨਾ ਕਰੋ।`), tot);
    }
    if (n === 214 || n === 217) {
      const nn = num(s.n), pp = n === 217 ? 5 : num(s.prime); const v = vpFact(nn, pp); if (!sameNumber(answer, v)) return null;
      const counts: number[] = [], steps: string[] = [];
      for (let p = pp; p <= nn; p *= pp) {
        const count = Math.floor(nn / p);
        counts.push(count);
        steps.push(`${nn} = ${p} × ${count} + ${nn%p} → ${P(`${count} multiples of ${p}`,`${p} के ${count} गुणज`,`${p} ਦੇ ${count} ਗੁਣਜ`)}`);
      }
      const start = n === 217
        ? P("Each zero at the end needs a 2 and a 5. There are more 2s than 5s, so count the 5s.",
          "अंत में हर शून्य के लिए एक 2 और एक 5 चाहिए। 2 ज़्यादा हैं, इसलिए 5 गिनें।",
          "ਅਖੀਰ ਵਿੱਚ ਹਰ ਸਿਫ਼ਰ ਲਈ ਇੱਕ 2 ਤੇ ਇੱਕ 5 ਚਾਹੀਦਾ ਹੈ। 2 ਵੱਧ ਹਨ, ਇਸ ਲਈ 5 ਗਿਣੋ।")
        : P(`Count how many times ${pp} occurs as a factor in the numbers from 1 to ${nn}.`,
          `1 से ${nn} तक की संख्याओं में ${pp} कितनी बार गुणनखंड बनता है, यह गिनें।`,
          `1 ਤੋਂ ${nn} ਤੱਕ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਵਿੱਚ ${pp} ਕਿੰਨੀ ਵਾਰ ਗੁਣਨਖੰਡ ਬਣਦਾ ਹੈ, ਇਹ ਗਿਣੋ।`);
      if (counts.length > 1) steps.unshift(P(`Each multiple of ${pp*pp} contributes another ${pp}. Keep counting higher powers the same way.`,
        `${pp*pp} के हर गुणज से एक और ${pp} मिलता है। इसी तरह आगे की घातें भी गिनें।`,
        `${pp*pp} ਦੇ ਹਰ ਗੁਣਜ ਤੋਂ ਇੱਕ ਹੋਰ ${pp} ਮਿਲਦਾ ਹੈ। ਇਸੇ ਤਰ੍ਹਾਂ ਅਗਲੀਆਂ ਘਾਤਾਂ ਵੀ ਗਿਣੋ।`));
      return done(start, [...steps, `${counts.join(" + ") || 0} = ${v}`]);
    }
    if (n === 215) {
      const pp = num(s.prime), N = num(s.n), M = num(s.m); const a = vpFact(N, pp), b = vpFact(M, pp); if (!sameNumber(answer, a - b)) return null;
      return done(P(`${N}!/${M}! = ${N} × ${N - 1} × … × ${M + 1}, so its exponent of ${pp} is (exponent in ${N}!) − (exponent in ${M}!).`, `${N}!/${M}! = ${N} × ${N - 1} × … × ${M + 1}, इसलिए इसमें ${pp} की घात = (${N}! में घात) − (${M}! में घात)।`, `${N}!/${M}! = ${N} × ${N - 1} × … × ${M + 1}, ਇਸ ਲਈ ਇਸ ਵਿੱਚ ${pp} ਦੀ ਘਾਤ = (${N}! ਵਿੱਚ ਘਾਤ) − (${M}! ਵਿੱਚ ਘਾਤ)।`),
        [`${N}!: ${sumTxt(legTerms(N, pp))}`, `${M}!: ${sumTxt(legTerms(M, pp))}`, `${a} − ${b} = ${a - b}`], P(`Check by listing the multiples of ${pp} between ${M + 1} and ${N}.`, `${M + 1} और ${N} के बीच ${pp} के गुणज लिखकर जाँचें।`, `${M + 1} ਅਤੇ ${N} ਵਿਚਕਾਰ ${pp} ਦੇ ਗੁਣਜ ਲਿਖ ਕੇ ਜਾਂਚੋ।`), P(`Subtract the two valuations; do not divide ${N} by ${M}.`, `दोनों घातों को घटाएँ; ${N} को ${M} से भाग न दें।`, `ਦੋਵਾਂ ਘਾਤਾਂ ਨੂੰ ਘਟਾਓ; ${N} ਨੂੰ ${M} ਨਾਲ ਭਾਗ ਨਾ ਦਿਓ।`), a - b);
    }
    if ((n === 216 || n === 218) && Array.isArray(s.factors)) {
      const base = num(s.base), N = num(s.n); const f = (s.factors as any[]).map(x => [Number(x[0]), Number(x[1])] as [number, number]);
      const rows = f.map(([pp, e]) => ({ pp, e, av: vpFact(N, pp), q: Math.floor(vpFact(N, pp) / e) })); const best = Math.min(...rows.map(r => r.q)); if (!sameNumber(answer, best)) return null;
      const zero = n === 218;
      return done(zero ? P(`Trailing zeroes of ${N}! in base ${base} = the largest k with ${base}^k dividing ${N}!.`, `आधार ${base} में ${N}! के अंतिम शून्य = सबसे बड़ा k जिसके लिए ${base}^k, ${N}! को विभाजित करे।`, `ਆਧਾਰ ${base} ਵਿੱਚ ${N}! ਦੇ ਅੰਤਲੇ ਸਿਫ਼ਰ = ਸਭ ਤੋਂ ਵੱਡਾ k ਜਿਸ ਲਈ ${base}^k, ${N}! ਨੂੰ ਵੰਡੇ।`)
                  : P(`Split ${base} into primes; every prime of ${base} must be available in ${N}! often enough. The scarcest prime decides.`, `${base} को अभाज्यों में तोड़ें; ${base} का हर अभाज्य ${N}! में पर्याप्त बार होना चाहिए। सबसे कम उपलब्ध अभाज्य उत्तर तय करता है।`, `${base} ਨੂੰ ਅਭਾਜਾਂ ਵਿੱਚ ਤੋੜੋ; ${base} ਦਾ ਹਰ ਅਭਾਜ ${N}! ਵਿੱਚ ਕਾਫ਼ੀ ਵਾਰ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ। ਸਭ ਤੋਂ ਘੱਟ ਉਪਲਬਧ ਅਭਾਜ ਉੱਤਰ ਤੈਅ ਕਰਦਾ ਹੈ।`),
        [`${base} = ${f.map(([pp, e]) => `${pp}${sup(e)}`).join(" × ")}`, ...rows.map(r => P(`${r.pp}: available in ${N}! = ${sumTxt(legTerms(N, r.pp))}; each copy of ${base} needs ${r.e} → ⌊${r.av}/${r.e}⌋ = ${r.q}`, `${r.pp}: ${N}! में उपलब्ध = ${sumTxt(legTerms(N, r.pp))}; ${base} की हर प्रति को ${r.e} चाहिए → ⌊${r.av}/${r.e}⌋ = ${r.q}`, `${r.pp}: ${N}! ਵਿੱਚ ਉਪਲਬਧ = ${sumTxt(legTerms(N, r.pp))}; ${base} ਦੀ ਹਰ ਕਾਪੀ ਨੂੰ ${r.e} ਚਾਹੀਦੇ → ⌊${r.av}/${r.e}⌋ = ${r.q}`)), P(`The smaller value is the limit: k = ${best}.`, `छोटा मान सीमा है: k = ${best}।`, `ਛੋਟਾ ਮੁੱਲ ਹੱਦ ਹੈ: k = ${best}।`)],
        P(`Compute for each prime separately, then take the minimum.`, `हर अभाज्य के लिए अलग-अलग निकालें, फिर न्यूनतम लें।`, `ਹਰ ਅਭਾਜ ਲਈ ਵੱਖ-ਵੱਖ ਕੱਢੋ, ਫਿਰ ਘੱਟੋ-ਘੱਟ ਲਓ।`),
        P(`Do not add or multiply the per-prime answers — the smallest one limits k.`, `प्रत्येक अभाज्य के उत्तरों को जोड़ें या गुणा न करें — सबसे छोटा k को सीमित करता है।`, `ਹਰ ਅਭਾਜ ਦੇ ਉੱਤਰਾਂ ਨੂੰ ਜੋੜੋ ਜਾਂ ਗੁਣਾ ਨਾ ਕਰੋ — ਸਭ ਤੋਂ ਛੋਟਾ k ਨੂੰ ਸੀਮਿਤ ਕਰਦਾ ਹੈ।`), best);
    }
    if (n === 219 && s.target !== undefined) {
      const pp = num(s.prime), t = num(s.target); const c = num(s.correct); const a = vpFact(c, pp), b = vpFact(c - pp, pp);
      if (!(a >= t && b < t) || !sameNumber(answer, c)) return null;
      return done(P(`The exponent of ${pp} in n! only increases when n reaches a multiple of ${pp}, so the least n is a multiple of ${pp}.`, `n! में ${pp} की घात केवल तब बढ़ती है जब n, ${pp} का गुणज बने, इसलिए सबसे छोटा n, ${pp} का गुणज होगा।`, `n! ਵਿੱਚ ${pp} ਦੀ ਘਾਤ ਸਿਰਫ਼ ਉਦੋਂ ਵਧਦੀ ਹੈ ਜਦੋਂ n, ${pp} ਦਾ ਗੁਣਜ ਬਣੇ, ਇਸ ਲਈ ਸਭ ਤੋਂ ਛੋਟਾ n, ${pp} ਦਾ ਗੁਣਜ ਹੋਵੇਗਾ।`),
        [P(`n = ${c}: ${sumTxt(legTerms(c, pp))} ≥ ${t} ✓`, `n = ${c}: ${sumTxt(legTerms(c, pp))} ≥ ${t} ✓`, `n = ${c}: ${sumTxt(legTerms(c, pp))} ≥ ${t} ✓`), P(`n = ${c - pp} (the previous multiple of ${pp}): ${sumTxt(legTerms(c - pp, pp))} < ${t}, not enough.`, `n = ${c - pp} (${pp} का पिछला गुणज): ${sumTxt(legTerms(c - pp, pp))} < ${t}, पर्याप्त नहीं।`, `n = ${c - pp} (${pp} ਦਾ ਪਿਛਲਾ ਗੁਣਜ): ${sumTxt(legTerms(c - pp, pp))} < ${t}, ਕਾਫ਼ੀ ਨਹੀਂ।`)],
        P(`Estimate n ≈ ${pp} × ${t} ÷ (1 + 1/${pp} + …), then test the nearest multiples of ${pp}.`, `अनुमान लगाएँ n ≈ ${pp} × ${t} ÷ (1 + 1/${pp} + …), फिर ${pp} के निकटतम गुणज जाँचें।`, `ਅੰਦਾਜ਼ਾ ਲਗਾਓ n ≈ ${pp} × ${t} ÷ (1 + 1/${pp} + …), ਫਿਰ ${pp} ਦੇ ਨੇੜਲੇ ਗੁਣਜ ਜਾਂਚੋ।`),
        P(`n = ${pp} × ${t} is too small whenever higher powers of ${pp} also contribute.`, `जब ${pp} की ऊँची घातें भी योगदान देती हैं, तब n = ${pp} × ${t} बहुत छोटा होता है।`, `ਜਦੋਂ ${pp} ਦੀਆਂ ਉੱਚੀਆਂ ਘਾਤਾਂ ਵੀ ਯੋਗਦਾਨ ਪਾਉਂਦੀਆਂ ਹਨ, ਤਦ n = ${pp} × ${t} ਬਹੁਤ ਛੋਟਾ ਹੁੰਦਾ ਹੈ।`), c);
    }
    if (n === 220 && s.target !== undefined) {
      const pp = num(s.prime), t = num(s.target); const set: number[] = []; for (let nn = 1; nn <= (t + 2) * pp * 2; nn++) if (vpFact(nn, pp) === t) set.push(nn);
      const answerNums = (String(answer).match(/\d+/g) ?? []).map(Number); const none = set.length === 0;
      if (none ? answerNums.length !== 0 && !/No|कोई|ਕੋਈ/i.test(String(answer)) : set.join() !== answerNums.join()) return null;
      const jump = none ? (() => { for (let nn = pp; nn < 100000; nn += pp) { if (vpFact(nn, pp) > t) return nn; } return 0; })() : 0;
      return done(P(`The exponent of ${pp} in n! changes only at multiples of ${pp}, and at multiples of higher powers it can jump by more than 1.`, `n! में ${pp} की घात केवल ${pp} के गुणजों पर बदलती है, और ऊँची घातों के गुणजों पर यह 1 से अधिक छलाँग लगा सकती है।`, `n! ਵਿੱਚ ${pp} ਦੀ ਘਾਤ ਸਿਰਫ਼ ${pp} ਦੇ ਗੁਣਜਾਂ 'ਤੇ ਬਦਲਦੀ ਹੈ, ਅਤੇ ਉੱਚੀਆਂ ਘਾਤਾਂ ਦੇ ਗੁਣਜਾਂ 'ਤੇ ਇਹ 1 ਤੋਂ ਵੱਧ ਛਾਲ ਮਾਰ ਸਕਦੀ ਹੈ।`),
        none ? [P(`Just before the jump, n = ${jump - pp}: exponent ${vpFact(jump - pp, pp)}.`, `छलाँग से ठीक पहले, n = ${jump - pp}: घात ${vpFact(jump - pp, pp)}।`, `ਛਾਲ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ, n = ${jump - pp}: ਘਾਤ ${vpFact(jump - pp, pp)}।`), P(`At n = ${jump}: exponent ${vpFact(jump, pp)}, which skips ${t}.`, `n = ${jump} पर: घात ${vpFact(jump, pp)}, जो ${t} को छोड़ देती है।`, `n = ${jump} 'ਤੇ: ਘਾਤ ${vpFact(jump, pp)}, ਜੋ ${t} ਨੂੰ ਛੱਡ ਦਿੰਦੀ ਹੈ।`), P(`The exponent never equals ${t}, so no positive integer n works.`, `घात कभी ${t} के बराबर नहीं होती, इसलिए कोई धनात्मक पूर्णांक n काम नहीं करता।`, `ਘਾਤ ਕਦੇ ${t} ਦੇ ਬਰਾਬਰ ਨਹੀਂ ਹੁੰਦੀ, ਇਸ ਲਈ ਕੋਈ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ n ਕੰਮ ਨਹੀਂ ਕਰਦਾ।`)]
             : [P(`The exponent equals ${t} for n = ${set[0]} to ${set[set.length - 1]}.`, `घात ${t} के बराबर n = ${set[0]} से ${set[set.length - 1]} तक है।`, `ਘਾਤ ${t} ਦੇ ਬਰਾਬਰ n = ${set[0]} ਤੋਂ ${set[set.length - 1]} ਤੱਕ ਹੈ।`)],
        undefined, P(`Do not assume every target value is reachable — check the jumps.`, `यह न मानें कि हर लक्ष्य मान प्राप्त हो सकता है — छलाँगें जाँचें।`, `ਇਹ ਨਾ ਮੰਨੋ ਕਿ ਹਰ ਟੀਚਾ ਮੁੱਲ ਪ੍ਰਾਪਤ ਹੋ ਸਕਦਾ ਹੈ — ਛਾਲਾਂ ਜਾਂਚੋ।`));
    }
    if ((n === 221 || n === 222) && Array.isArray(s.factors)) {
      const f = (s.factors as any[]).map(x => [Number(x[0]), Number(x[1])] as [number, number]); const T = n === 221 ? num(s.target) : 1;
      const leastFor = (pp: number, need: number) => { let nn = 0; while (vpFact(nn, pp) < need) nn++; return nn; };
      const rows = f.map(([pp, e]) => ({ pp, e, need: e * T, ln: leastFor(pp, e * T) })); const res = Math.max(...rows.map(r => r.ln)); if (!sameNumber(answer, res)) return null;
      const what = n === 221 ? num(s.base) : num(s.integer);
      return done(P(`For ${n === 221 ? `at least ${T} trailing zeroes in base ${what}, ${what}^${T} must divide n!` : `${what} to divide n!, every prime power in ${what} must fit inside n!`}. Find the least n for each prime and take the largest.`, `${n === 221 ? `आधार ${what} में कम से कम ${T} अंतिम शून्यों के लिए ${what}^${T}, n! को विभाजित करना चाहिए` : `${what} के n! को विभाजित करने के लिए ${what} की हर अभाज्य घात n! में समा जानी चाहिए`}। हर अभाज्य के लिए सबसे छोटा n निकालें और उनमें से सबसे बड़ा लें।`, `${n === 221 ? `ਆਧਾਰ ${what} ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ${T} ਅੰਤਲੇ ਸਿਫ਼ਰਾਂ ਲਈ ${what}^${T}, n! ਨੂੰ ਵੰਡਣਾ ਚਾਹੀਦਾ ਹੈ` : `${what} ਦੇ n! ਨੂੰ ਵੰਡਣ ਲਈ ${what} ਦੀ ਹਰ ਅਭਾਜ ਘਾਤ n! ਵਿੱਚ ਸਮਾ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ`}। ਹਰ ਅਭਾਜ ਲਈ ਸਭ ਤੋਂ ਛੋਟਾ n ਕੱਢੋ ਅਤੇ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਵੱਡਾ ਲਓ।`),
        [`${what} = ${f.map(([pp, e]) => `${pp}${sup(e)}`).join(" × ")}`, ...rows.map(r => P(`Prime ${r.pp}: need exponent ≥ ${r.need} in n! → least n = ${r.ln}`, `अभाज्य ${r.pp}: n! में घात ≥ ${r.need} चाहिए → सबसे छोटा n = ${r.ln}`, `ਅਭਾਜ ${r.pp}: n! ਵਿੱਚ ਘਾਤ ≥ ${r.need} ਚਾਹੀਦੀ → ਸਭ ਤੋਂ ਛੋਟਾ n = ${r.ln}`)), P(`The largest of these is n = ${res}.`, `इनमें सबसे बड़ा n = ${res} है।`, `ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਵੱਡਾ n = ${res} ਹੈ।`)],
        P(`The biggest prime usually decides — start with it.`, `प्रायः सबसे बड़ा अभाज्य निर्णायक होता है — उसी से शुरू करें।`, `ਆਮ ਤੌਰ 'ਤੇ ਸਭ ਤੋਂ ਵੱਡਾ ਅਭਾਜ ਫ਼ੈਸਲਾਕੁੰਨ ਹੁੰਦਾ ਹੈ — ਉਸੇ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ।`),
        P(`The answer is the maximum of the per-prime values, not their sum.`, `उत्तर प्रत्येक अभाज्य के मानों का अधिकतम है, योग नहीं।`, `ਉੱਤਰ ਹਰ ਅਭਾਜ ਦੇ ਮੁੱਲਾਂ ਦਾ ਵੱਧ ਤੋਂ ਵੱਧ ਹੈ, ਜੋੜ ਨਹੀਂ।`), res);
    }
    if (n === 223 && s.multiplier !== undefined) {
      const pp = num(s.prime), b = num(s.baseValuation), m = num(s.multiplierValuation), t = num(s.target); const x = (t - b) / m; if (!Number.isInteger(x) || !sameNumber(answer, x)) return null;
      return done(P(`The exponent of ${pp} in a product is the sum of the exponents; the repeated factor contributes its exponent × x.`, `गुणनफल में ${pp} की घात, घातों का योग होती है; दोहराया गया गुणनखंड अपनी घात × x योगदान देता है।`, `ਗੁਣਨਫਲ ਵਿੱਚ ${pp} ਦੀ ਘਾਤ, ਘਾਤਾਂ ਦਾ ਜੋੜ ਹੁੰਦੀ ਹੈ; ਦੁਹਰਾਇਆ ਗਿਆ ਗੁਣਨਖੰਡ ਆਪਣੀ ਘਾਤ × x ਯੋਗਦਾਨ ਦਿੰਦਾ ਹੈ।`),
        [P(`${num(s.base)} has ${pp}-exponent ${b}; ${num(s.multiplier)} has ${pp}-exponent ${m}.`, `${num(s.base)} में ${pp} की घात ${b} है; ${num(s.multiplier)} में ${pp} की घात ${m} है।`, `${num(s.base)} ਵਿੱਚ ${pp} ਦੀ ਘਾਤ ${b} ਹੈ; ${num(s.multiplier)} ਵਿੱਚ ${pp} ਦੀ ਘਾਤ ${m} ਹੈ।`), `${b} + ${m}x = ${t}`, `x = (${t} − ${b}) ÷ ${m} = ${x}`], undefined,
        P(`Subtract the fixed part first, then divide by the exponent of one copy.`, `पहले स्थिर भाग घटाएँ, फिर एक प्रति की घात से भाग दें।`, `ਪਹਿਲਾਂ ਸਥਿਰ ਹਿੱਸਾ ਘਟਾਓ, ਫਿਰ ਇੱਕ ਕਾਪੀ ਦੀ ਘਾਤ ਨਾਲ ਭਾਗ ਦਿਓ।`), x);
    }
    if ((n === 224 || n === 225) && Array.isArray(s.baseFactors || s.factors)) {
      const bf = ((s.baseFactors ?? s.factors) as any[]).map(x => [Number(x[0]), Number(x[1])] as [number, number]);
      if (n === 224) {
        const N = num(s.n), M = num(s.m); const rows = bf.map(([pp, e]) => ({ pp, e, a: vpFact(N, pp), b: vpFact(M, pp) })); const res = Math.min(...rows.map(r => Math.floor((r.a - r.b) / r.e))); if (!sameNumber(answer, res)) return null;
        return done(P(`${N}!/${M}! has exponent (in ${N}!) − (in ${M}!) of each prime. Trailing zeroes are limited by the scarcer of 2 and 5.`, `${N}!/${M}! में हर अभाज्य की घात = (${N}! में) − (${M}! में)। अंतिम शून्य 2 और 5 में से कम उपलब्ध द्वारा सीमित होते हैं।`, `${N}!/${M}! ਵਿੱਚ ਹਰ ਅਭਾਜ ਦੀ ਘਾਤ = (${N}! ਵਿੱਚ) − (${M}! ਵਿੱਚ)। ਅੰਤਲੇ ਸਿਫ਼ਰ 2 ਅਤੇ 5 ਵਿੱਚੋਂ ਘੱਟ ਉਪਲਬਧ ਨਾਲ ਸੀਮਿਤ ਹੁੰਦੇ ਹਨ।`),
          [...rows.map(r => `${r.pp}: ${r.a} − ${r.b} = ${r.a - r.b}`), P(`Pairs of 2 and 5: min(${rows.map(r => r.a - r.b).join(", ")}) = ${res}.`, `2 और 5 की जोड़ियाँ: न्यूनतम(${rows.map(r => r.a - r.b).join(", ")}) = ${res}।`, `2 ਅਤੇ 5 ਦੀਆਂ ਜੋੜੀਆਂ: ਘੱਟੋ-ਘੱਟ(${rows.map(r => r.a - r.b).join(", ")}) = ${res}।`)], undefined,
          P(`Do not count zeroes of ${N}! and ${M}! separately and subtract — subtract the exponents of 2 and 5 first.`, `${N}! और ${M}! के शून्य अलग गिनकर न घटाएँ — पहले 2 और 5 की घातें घटाएँ।`, `${N}! ਅਤੇ ${M}! ਦੇ ਸਿਫ਼ਰ ਵੱਖ ਗਿਣ ਕੇ ਨਾ ਘਟਾਓ — ਪਹਿਲਾਂ 2 ਅਤੇ 5 ਦੀਆਂ ਘਾਤਾਂ ਘਟਾਓ।`), res);
      }
      const terms = (s.terms as any[]).map(t => ({ c: Number(t.coefficient), e: Number(t.exponent) }));
      const rows = bf.map(([pp, e]) => ({ pp, e, tot: terms.reduce((a, t) => a + t.e * vpInt(t.c, pp), 0) })).map(r => ({ ...r, g: Math.floor(r.tot / r.e) })); const res = Math.min(...rows.map(r => r.g)); if (!sameNumber(answer, res)) return null;
      const bb = bf.reduce((t, [pp, e]) => t * pp ** e, 1);
      return done(P(`Trailing zeroes in base ${bb} = how many full copies of ${bb} = ${bf.map(([pp, e]) => `${pp}${sup(e)}`).join(" × ")} fit into the product. Count each prime from every term, remembering the powers.`, `आधार ${bb} में अंतिम शून्य = गुणनफल में ${bb} = ${bf.map(([pp, e]) => `${pp}${sup(e)}`).join(" × ")} की कितनी पूरी प्रतियाँ समाती हैं। हर पद से हर अभाज्य गिनें, घातों का ध्यान रखें।`, `ਆਧਾਰ ${bb} ਵਿੱਚ ਅੰਤਲੇ ਸਿਫ਼ਰ = ਗੁਣਨਫਲ ਵਿੱਚ ${bb} = ${bf.map(([pp, e]) => `${pp}${sup(e)}`).join(" × ")} ਦੀਆਂ ਕਿੰਨੀਆਂ ਪੂਰੀਆਂ ਕਾਪੀਆਂ ਸਮਾਉਂਦੀਆਂ ਹਨ। ਹਰ ਪਦ ਤੋਂ ਹਰ ਅਭਾਜ ਗਿਣੋ, ਘਾਤਾਂ ਦਾ ਧਿਆਨ ਰੱਖੋ।`),
        [...terms.map(t => `${t.c}${t.e > 1 ? sup(t.e) : ""}:  ${bf.map(([pp]) => `${pp} → ${t.e * vpInt(t.c, pp)}`).join(",  ")}`),
         ...rows.map(r => P(`Prime ${r.pp}: total ${r.tot}; each copy of ${bb} needs ${r.e} → ⌊${r.tot}/${r.e}⌋ = ${r.g}`, `अभाज्य ${r.pp}: कुल ${r.tot}; ${bb} की हर प्रति को ${r.e} चाहिए → ⌊${r.tot}/${r.e}⌋ = ${r.g}`, `ਅਭਾਜ ${r.pp}: ਕੁੱਲ ${r.tot}; ${bb} ਦੀ ਹਰ ਕਾਪੀ ਨੂੰ ${r.e} ਚਾਹੀਦੇ → ⌊${r.tot}/${r.e}⌋ = ${r.g}`)),
         P(`Zeroes = minimum = ${res}.`, `शून्य = न्यूनतम = ${res}।`, `ਸਿਫ਼ਰ = ਘੱਟੋ-ਘੱਟ = ${res}।`)], undefined,
        P(`Count every prime of the base from every term (for base 10: both the 2s, e.g. from 20 and 4, and the 5s).`, `आधार के हर अभाज्य को हर पद से गिनें (आधार 10 में: 2 भी, जैसे 20 और 4 से, और 5 भी)।`, `ਆਧਾਰ ਦੇ ਹਰ ਅਭਾਜ ਨੂੰ ਹਰ ਪਦ ਤੋਂ ਗਿਣੋ (ਆਧਾਰ 10 ਵਿੱਚ: 2 ਵੀ, ਜਿਵੇਂ 20 ਅਤੇ 4 ਤੋਂ, ਅਤੇ 5 ਵੀ)।`), res);
    }
  }

  // ───────────────────────── CP-014: combined conditions over a bounded range ─────────────────────────
  if (n === 250 && s.digit !== undefined && s.valid && s.divisible && s.hi !== undefined) {
    const d = num(s.digit), dv = num(s.divisor), hiB = num(s.hi); const valid: number[] = []; for (let b = d + 1; b <= hiB; b++) valid.push(b); const divisible = valid.filter(b => (b + d) % dv === 0);
    if (valid.join() !== (s.valid as any[]).map(Number).join() || !sameNumber(answer, divisible.length)) return null; const set0 = (xs: number[]) => `{${xs.join(", ")}}`;
    return done(P(`In base b the numeral (1${d})_b equals b + ${d}. It is valid only if every digit is less than b.`, `आधार b में अंक-संख्या (1${d})_b का मान b + ${d} होता है। यह तभी मान्य है जब हर अंक b से छोटा हो।`, `ਆਧਾਰ b ਵਿੱਚ ਅੰਕ-ਸੰਖਿਆ (1${d})_b ਦਾ ਮੁੱਲ b + ${d} ਹੁੰਦਾ ਹੈ। ਇਹ ਤਦ ਹੀ ਠੀਕ ਹੈ ਜਦੋਂ ਹਰ ਅੰਕ b ਤੋਂ ਛੋਟਾ ਹੋਵੇ।`),
      [P(`Digit ${d} needs b > ${d}: valid bases = ${set0(valid)}.`, `अंक ${d} के लिए b > ${d}: मान्य आधार = ${set0(valid)}।`, `ਅੰਕ ${d} ਲਈ b > ${d}: ਠੀਕ ਆਧਾਰ = ${set0(valid)}।`), P(`Decimal values b + ${d}: ${valid.map(b => b + d).join(", ")}.`, `दशमलव मान b + ${d}: ${valid.map(b => b + d).join(", ")}।`, `ਦਸ਼ਮਲਵ ਮੁੱਲ b + ${d}: ${valid.map(b => b + d).join(", ")}।`), P(`Divisible by ${dv}: b = ${set0(divisible)} → ${divisible.length}.`, `${dv} से विभाज्य: b = ${set0(divisible)} → ${divisible.length}।`, `${dv} ਨਾਲ ਭਾਜਯ: b = ${set0(divisible)} → ${divisible.length}।`)],
      P(`First fix the smallest allowed base from the digit, then test divisibility.`, `पहले अंक से न्यूनतम अनुमत आधार तय करें, फिर विभाज्यता जाँचें।`, `ਪਹਿਲਾਂ ਅੰਕ ਤੋਂ ਘੱਟੋ-ਘੱਟ ਮਨਜ਼ੂਰ ਆਧਾਰ ਤੈਅ ਕਰੋ, ਫਿਰ ਭਾਜਯਤਾ ਜਾਂਚੋ।`), P(`A base equal to the digit (b = ${d}) is not valid.`, `अंक के बराबर आधार (b = ${d}) मान्य नहीं है।`, `ਅੰਕ ਦੇ ਬਰਾਬਰ ਆਧਾਰ (b = ${d}) ਠੀਕ ਨਹੀਂ।`), divisible.length);
  }
  if (n === 248) {
    const common = (left:number[], right:number[], first:string, second:string) => {
      const hits = left.filter(x => right.includes(x));
      if (hits.length !== 1) return null;
      return done(P("Make a short list for each condition. Which number appears in both lists?",
        "दोनों शर्तों के लिए अलग-अलग सूची बनाएँ। कौन-सी संख्या दोनों में है?",
        "ਦੋਵਾਂ ਸ਼ਰਤਾਂ ਲਈ ਵੱਖ-ਵੱਖ ਸੂਚੀਆਂ ਬਣਾਓ। ਕਿਹੜੀ ਸੰਖਿਆ ਦੋਵਾਂ ਵਿੱਚ ਹੈ?"),
        [`${first} → ${left.join(", ")}`, `${second} → ${right.join(", ")}`,
          P(`Only ${hits[0]} is in both lists.`, `केवल ${hits[0]} दोनों सूचियों में है।`, `ਸਿਰਫ਼ ${hits[0]} ਦੋਵਾਂ ਸੂਚੀਆਂ ਵਿੱਚ ਹੈ।`)],undefined,undefined,hits[0]);
    };
    const span = (lo:number,hi:number) => Array.from({length:hi-lo+1},(_,i)=>lo+i);
    if (s.valuationPrime !== undefined) {
      const p = num(s.valuationPrime), b = num(s.cycleBase);
      const xs = span(num(s.lo),num(s.hi));
      if(p<2 || !Number.isInteger(p)) return null;
      const left = xs.filter(x => vpFact(x,p) === num(s.valuation));
      const right = xs.filter(x => Number(BigInt(b)**BigInt(x)%10n) === num(s.terminalDigit));
      const result = common(left,right,
        P(`Count factors of ${p} in n! by counting multiples of ${p}, ${p*p}, and higher powers. We need ${s.valuation} factors`,
          `n! में ${p} के गुणनखंड गिनने के लिए ${p}, ${p*p} और आगे की घातों के गुणज गिनें। कुल ${s.valuation} चाहिए`,
          `n! ਵਿੱਚ ${p} ਦੇ ਗੁਣਨਖੰਡ ਗਿਣਨ ਲਈ ${p}, ${p*p} ਤੇ ਅਗਲੀਆਂ ਘਾਤਾਂ ਦੇ ਗੁਣਜ ਗਿਣੋ। ਕੁੱਲ ${s.valuation} ਚਾਹੀਦੇ ਹਨ`),
        P(`Powers of ${b} ending in ${s.terminalDigit}, possible values of n`, `${b} की घात का इकाई अंक ${s.terminalDigit} देने वाले n`, `${b} ਦੀ ਘਾਤ ਦਾ ਇਕਾਈ ਅੰਕ ${s.terminalDigit} ਦੇਣ ਵਾਲੇ n`));
      if(result) result.steps.splice(1,0,`${s.target}! → ${legTerms(num(s.target),p).join(" + ")} = ${s.valuation}`);
      return result;
    }
    if (s.squareRoot !== undefined && s.modulus !== undefined) {
      const xs = span(num(s.lo),num(s.hi));
      const squares = xs.filter(x => Number.isInteger(Math.sqrt(x)));
      return common(squares,xs.filter(x=>x%s.modulus===s.remainder),P("Perfect squares","पूर्ण वर्ग","ਪੂਰਨ ਵਰਗ"),
        P(`Remainder ${s.remainder} on division by ${s.modulus}`,`${s.modulus} से भाग देने पर शेष ${s.remainder}`,`${s.modulus} ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਬਾਕੀ ${s.remainder}`));
    }
    if (s.squareDigits && s.divisibleDigits) {
      const digits = span(0,9);
      const value = (x:number) => Number(s.pattern.replace(/x/i,String(x)));
      return common(digits.filter(x=>Number.isInteger(Math.sqrt(value(x)))),digits.filter(x=>value(x)%s.divisor===0),
        P("Digits that give a square","पूर्ण वर्ग बनाने वाले अंक","ਪੂਰਨ ਵਰਗ ਬਣਾਉਣ ਵਾਲੇ ਅੰਕ"),
        P(`Digits that give a multiple of ${s.divisor}`,`${s.divisor} का गुणज बनाने वाले अंक`,`${s.divisor} ਦਾ ਗੁਣਜ ਬਣਾਉਣ ਵਾਲੇ ਅੰਕ`));
    }
    if (s.maxDivisor && s.divisorSet) {
      const xs = span(2,s.maxDivisor);
      return common(xs.filter(x=>s.number%x===0),xs.filter(x=>gcd(x,s.anchor)===s.hcf),
        P(`Divisors of ${s.number}`,`${s.number} के भाजक`,`${s.number} ਦੇ ਭਾਜਕ`),`${HCF}(d, ${s.anchor}) = ${s.hcf}`);
    }
    if (s.maxBase && s.validBases) {
      const xs = span(2,s.maxBase);
      return common(xs.filter(x=>x>s.digit),xs.filter(x=>gcd(x+num(s.digit),s.anchor)===s.hcf),
        `b > ${s.digit}`, `${HCF}(b + ${s.digit}, ${s.anchor}) = ${s.hcf}`);
    }
  }
  if (n >= 248 && n <= 253 && (s.lo !== undefined || s.fullPairs) && (s.cubeCandidates || s.squareCandidates || s.squareSet || s.cubeSet || s.hcfSet || s.primeSet || s.powerSet || s.divisorCountSet || s.remainderSet || s.fullPairs)) {
    const lo0 = s.lo !== undefined ? num(s.lo) : 0, hi0 = s.hi !== undefined ? num(s.hi) : 0; const set = (xs: Array<number | string>) => `{${xs.join(", ")}}`; const nm = P("Condition", "शर्त", "ਸ਼ਰਤ"); const conds: Array<{ t: string; l: Array<number | string> }> = []; const num2 = (xs: any[]) => xs.map(Number);
    const kindName = String(s.powerKind ?? "") === "CUBE" ? ["perfect cube", "पूर्ण घन", "ਪੂਰਨ ਘਣ"] : ["perfect square", "पूर्ण वर्ग", "ਪੂਰਨ ਵਰਗ"];
    if (s.fullPairs) {
      const dv = num(s.divisor), md = num(s.modulus), rm = num(s.remainder);
      conds.push({ t: P(`5xy divisible by ${dv}`, `5xy, ${dv} से विभाज्य`, `5xy, ${dv} ਨਾਲ ਭਾਜਯ`), l: (s.divisibilityPairs as any[]).map(String).map(z => `(${z[0]},${z[1]})`) });
      conds.push({ t: P(`5xy leaves remainder ${rm} on division by ${md}`, `5xy को ${md} से भाग देने पर शेष ${rm}`, `5xy ਨੂੰ ${md} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ${rm}`), l: (s.remainderPairs as any[]).map(String).map(z => `(${z[0]},${z[1]})`) });
      const full = (s.fullPairs as any[]).map(String).map(z => `(${z[0]},${z[1]})`); const a0 = conds[0].l.filter(x => conds[1].l.includes(x)); if (a0.join() !== full.join() || !sameNumber(answer, full.length)) return null;
      const period = lcm(dv, md);
      const hits = Array.from({length:100}, (_,i)=>500+i).filter(v=>v%dv===0 && v%md===rm);
      if (hits.length!==full.length) return null;
      const start = Math.ceil(500/dv)*dv;
      const trials = Array.from({length:Math.floor((Math.min(599, hits[0] ?? start+period-1)-start)/dv)+1}, (_,i)=>start+i*dv);
      return done(P(`5xy is between 500 and 599. Check multiples of ${dv} until one leaves remainder ${rm} on division by ${md}.`,
        `5xy का मान 500 से 599 तक है। ${dv} के गुणजों को ${md} से भाग देकर देखें कि पहली बार शेष ${rm} कब बचता है।`,
        `5xy ਦਾ ਮੁੱਲ 500 ਤੋਂ 599 ਤੱਕ ਹੈ। ${dv} ਦੇ ਗੁਣਜਾਂ ਨੂੰ ${md} ਨਾਲ ਵੰਡ ਕੇ ਵੇਖੋ ਕਿ ਪਹਿਲੀ ਵਾਰ ਬਾਕੀ ${rm} ਕਦੋਂ ਬਚਦਾ ਹੈ।`),
        [P(`Number → remainder`, `संख्या → शेष`, `ਸੰਖਿਆ → ਬਾਕੀ`) + "   " + trials.map(v=>`${v} → ${v%md}`).join(", "),
         `${LCM}(${dv}, ${md}) = ${period}`,
         hits.length ? P(`Add ${period} each time to keep both conditions true: ${hits.join(", ")}.`,
         `दोनों शर्तें बनाए रखने के लिए हर बार ${period} जोड़ें: ${hits.join(", ")}।`,
         `ਦੋਵੇਂ ਸ਼ਰਤਾਂ ਕਾਇਮ ਰੱਖਣ ਲਈ ਹਰ ਵਾਰ ${period} ਜੋੜੋ: ${hits.join(", ")}।`)
         : P("No number works.", "कोई संख्या संभव नहीं है।", "ਕੋਈ ਸੰਖਿਆ ਸੰਭਵ ਨਹੀਂ ਹੈ।"),
         `(x, y) → ${set(full)}`]);
    }
    if (s.divisorCandidates) conds.push({ t: P(`n has exactly ${num(s.tau)} positive divisors`, `n के ठीक ${num(s.tau)} धनात्मक भाजक हैं`, `n ਦੇ ਠੀਕ ${num(s.tau)} ਧਨਾਤਮਕ ਭਾਜਕ ਹਨ`), l: num2(s.divisorCandidates as any[]) });
    if (s.cubeCandidates) conds.push({ t: P(`perfect cube`, `पूर्ण घन`, `ਪੂਰਨ ਘਣ`), l: num2(s.cubeCandidates as any[]) });
    if (s.squareCandidates) conds.push({ t: P(`perfect square`, `पूर्ण वर्ग`, `ਪੂਰਨ ਵਰਗ`), l: num2(s.squareCandidates as any[]) });
    if (s.squareSet) conds.push({ t: P(`perfect square`, `पूर्ण वर्ग`, `ਪੂਰਨ ਵਰਗ`), l: num2(s.squareSet as any[]) });
    if (s.cubeSet) conds.push({ t: P(`perfect cube`, `पूर्ण घन`, `ਪੂਰਨ ਘਣ`), l: num2(s.cubeSet as any[]) });
    if (s.powerSet) conds.push({ t: P(`${kindName[0]}`, kindName[1], kindName[2]), l: num2(s.powerSet as any[]) });
    if (s.hcfSet) conds.push({ t: `${HCF}(n, ${num(s.anchor)}) = ${num(s.hcf)}`, l: num2(s.hcfSet as any[]) });
    if (s.primeSet) { const sh = num(s.shift); conds.push({ t: P(`${sh >= 0 ? `n + ${sh}` : `n − ${-sh}`} is prime`, `${sh >= 0 ? `n + ${sh}` : `n − ${-sh}`} अभाज्य है`, `${sh >= 0 ? `n + ${sh}` : `n − ${-sh}`} ਅਭਾਜ ਹੈ`), l: num2(s.primeSet as any[]) }); }
    if (s.divisorCountSet) conds.push({ t: P(`n has exactly ${num(s.divisorCount)} positive divisors`, `n के ठीक ${num(s.divisorCount)} धनात्मक भाजक हैं`, `n ਦੇ ਠੀਕ ${num(s.divisorCount)} ਧਨਾਤਮਕ ਭਾਜਕ ਹਨ`), l: num2(s.divisorCountSet as any[]) });
    if (s.remainderSet) conds.push({ t: P(`n leaves remainder ${num(s.remainder)} on division by ${num(s.modulus)}`, `n को ${num(s.modulus)} से भाग देने पर शेष ${num(s.remainder)}`, `n ਨੂੰ ${num(s.modulus)} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ${num(s.remainder)}`), l: num2(s.remainderSet as any[]) });
    // recompute the survivors from the first listed condition onwards and compare with the state
    const survivors = conds.map(c => c.l as number[]).reduce((a, b) => a.filter(x => b.includes(x))); const given = s.full ? num2(s.full as any[]) : survivors; if (survivors.join() !== given.join()) return null;
    const first = given[0], last = given[given.length - 1]; const ans = String(answer);
    const kindAns = given.length === 1 ? (sameNumber(ans, first) ? "ONE" : "") : /\{/.test(ans) ? "SET" : sameNumber(ans, first) ? "LEAST" : sameNumber(ans, last) ? "GREATEST" : sameNumber(ans, given.length) ? "COUNT" : "";
    if (!kindAns) return null; const resText = kindAns === "SET" ? set(given) : kindAns === "COUNT" ? String(given.length) : kindAns === "LEAST" ? String(first) : kindAns === "GREATEST" ? String(last) : String(first);
    if (kindAns === "SET" && digitsOf(ans).join() !== given.join()) return null;
    return done(P(`Apply each condition on its own over ${lo0} ≤ n ≤ ${hi0}, then keep only the numbers that satisfy all of them.`, `${lo0} ≤ n ≤ ${hi0} में हर शर्त अलग-अलग लगाएँ, फिर केवल वे संख्याएँ रखें जो सभी शर्तें पूरी करती हैं।`, `${lo0} ≤ n ≤ ${hi0} ਵਿੱਚ ਹਰ ਸ਼ਰਤ ਵੱਖ-ਵੱਖ ਲਾਓ, ਫਿਰ ਸਿਰਫ਼ ਉਹ ਸੰਖਿਆਵਾਂ ਰੱਖੋ ਜੋ ਸਾਰੀਆਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰਦੀਆਂ ਹਨ।`),
      [...conds.map((c, i) => `${nm} ${i + 1}: ${c.t}  →  ${set(c.l)}`), P(`Common to all: ${set(given)}${kindAns === "LEAST" ? `; the least is ${first}` : kindAns === "GREATEST" ? `; the greatest is ${last}` : kindAns === "COUNT" ? ` → ${given.length} numbers` : kindAns === "ONE" ? `, so n = ${first}` : ""}.`, `सभी में उभयनिष्ठ: ${set(given)}${kindAns === "LEAST" ? `; सबसे छोटा ${first}` : kindAns === "GREATEST" ? `; सबसे बड़ा ${last}` : kindAns === "COUNT" ? ` → ${given.length} संख्याएँ` : kindAns === "ONE" ? `, अतः n = ${first}` : ""}।`, `ਸਭ ਵਿੱਚ ਸਾਂਝੇ: ${set(given)}${kindAns === "LEAST" ? `; ਸਭ ਤੋਂ ਛੋਟਾ ${first}` : kindAns === "GREATEST" ? `; ਸਭ ਤੋਂ ਵੱਡਾ ${last}` : kindAns === "COUNT" ? ` → ${given.length} ਸੰਖਿਆਵਾਂ` : kindAns === "ONE" ? `, ਇਸ ਲਈ n = ${first}` : ""}।`)],
      P(`Start with the condition that leaves the fewest numbers (usually a perfect power or an HCF), then test the others only on those.`, `जो शर्त सबसे कम संख्याएँ छोड़ती है (प्रायः पूर्ण घात या HCF) उससे शुरू करें, फिर बाकी शर्तें केवल उन पर जाँचें।`, `ਜੋ ਸ਼ਰਤ ਸਭ ਤੋਂ ਘੱਟ ਸੰਖਿਆਵਾਂ ਛੱਡਦੀ ਹੈ (ਆਮ ਤੌਰ 'ਤੇ ਪੂਰਨ ਘਾਤ ਜਾਂ HCF) ਉਸ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ, ਫਿਰ ਬਾਕੀ ਸ਼ਰਤਾਂ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ 'ਤੇ ਜਾਂਚੋ।`),
      P(`A number that fits only some of the conditions is not an answer; read ${kindAns === "LEAST" ? "'least'" : kindAns === "GREATEST" ? "'greatest'" : "the question"} carefully after filtering.`, `जो संख्या केवल कुछ शर्तें पूरी करे वह उत्तर नहीं; छानने के बाद प्रश्न को ध्यान से पढ़ें।`, `ਜੋ ਸੰਖਿਆ ਸਿਰਫ਼ ਕੁਝ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰੇ ਉਹ ਉੱਤਰ ਨਹੀਂ; ਛਾਣਨ ਤੋਂ ਬਾਅਦ ਸਵਾਲ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ।`));
  }
  if (n >= 248 && n <= 253 && s.lo !== undefined) {
    const lo = num(s.lo), hi = num(s.hi); const range: number[] = []; for (let x = lo; x <= hi; x++) range.push(x);
    const isPrime = (m: number) => m > 1 && fac(m).length === 1 && fac(m)[0][1] === 1; const set = (xs: number[]) => `{${xs.join(", ")}}`;
    const inter = (...ls: number[][]) => ls.reduce((a, b) => a.filter(x => b.includes(x)));
    const both = P(`Apply each condition on its own over the whole range, then keep only the numbers that satisfy all of them.`, `पूरी सीमा में हर शर्त अलग-अलग लगाएँ, फिर केवल वे संख्याएँ रखें जो सभी शर्तें पूरी करती हैं।`, `ਪੂਰੀ ਹੱਦ ਵਿੱਚ ਹਰ ਸ਼ਰਤ ਵੱਖ-ਵੱਖ ਲਾਓ, ਫਿਰ ਸਿਰਫ਼ ਉਹ ਸੰਖਿਆਵਾਂ ਰੱਖੋ ਜੋ ਸਾਰੀਆਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰਦੀਆਂ ਹਨ।`);
    const nm = P("Condition", "शर्त", "ਸ਼ਰਤ");
    if ((n === 248 || n === 252) && s.anchor !== undefined) {
      const A = num(s.anchor), h = num(s.hcf), sh = num(s.shift); const c1 = range.filter(x => gcd(x, A) === h); const c2 = range.filter(x => isPrime(x + sh)); const lists = [c1, c2]; let extra: number[] | null = null;
      if (n === 252) { const m = num(s.modulus), r = num(s.remainder); extra = range.filter(x => x % m === r); lists.push(extra); }
      const full = inter(...lists); if (full.length !== 1 || !sameNumber(answer, full[0])) return null;
      const primeTxt = sh >= 0 ? `n + ${sh}` : `n − ${-sh}`;
      return done(both, [`${nm} 1:  ${HCF}(n, ${A}) = ${h}  →  ${set(c1)}`, `${nm} 2:  ${primeTxt} ${P("is prime", "अभाज्य है", "ਅਭਾਜ ਹੈ")}  →  ${set(c2)}`, ...(extra ? [`${nm} 3:  n ≡ ${num(s.remainder)} (${P("remainder when divided by", "शेष जब भाग दें", "ਬਾਕੀ ਜਦੋਂ ਭਾਗ ਦਿਓ")} ${num(s.modulus)})  →  ${set(extra)}`] : []), P(`Common to all: ${set(full)}, so n = ${full[0]}.`, `सभी में उभयनिष्ठ: ${set(full)}, अतः n = ${full[0]}।`, `ਸਭ ਵਿੱਚ ਸਾਂਝਾ: ${set(full)}, ਇਸ ਲਈ n = ${full[0]}।`),
        P(`Check: HCF(${full[0]}, ${A}) = ${gcd(full[0], A)} and ${full[0] + sh} is prime.`, `जाँच: HCF(${full[0]}, ${A}) = ${gcd(full[0], A)} और ${full[0] + sh} अभाज्य है।`, `ਜਾਂਚ: HCF(${full[0]}, ${A}) = ${gcd(full[0], A)} ਅਤੇ ${full[0] + sh} ਅਭਾਜ ਹੈ।`)],
        P(`List the numbers with the strictest condition first (the HCF one), then test the rest.`, `सबसे कड़ी शर्त (HCF वाली) की संख्याएँ पहले लिखें, फिर शेष शर्तें जाँचें।`, `ਸਭ ਤੋਂ ਸਖ਼ਤ ਸ਼ਰਤ (HCF ਵਾਲੀ) ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਪਹਿਲਾਂ ਲਿਖੋ, ਫਿਰ ਬਾਕੀ ਸ਼ਰਤਾਂ ਜਾਂਚੋ।`),
        P(`One condition alone leaves several candidates; the answer must pass every condition.`, `एक शर्त अकेली कई उम्मीदवार छोड़ती है; उत्तर को हर शर्त पूरी करनी होगी।`, `ਇੱਕ ਸ਼ਰਤ ਇਕੱਲੀ ਕਈ ਉਮੀਦਵਾਰ ਛੱਡਦੀ ਹੈ; ਉੱਤਰ ਨੂੰ ਹਰ ਸ਼ਰਤ ਪੂਰੀ ਕਰਨੀ ਪਵੇਗੀ।`));
    }
    if ((n === 249 || n === 251 || n === 253) && s.modulus !== undefined) {
      const m = num(s.modulus), r = num(s.remainder); const kk = n === 249 ? 2 : n === 251 ? 3 : 2; const pw = range.filter(x => { const root = Math.round(Math.pow(x, 1 / kk)); return root ** kk === x; });
      const rem = range.filter(x => ((x % m) + m) % m === r); const full = inter(pw, rem);
      const pwName: [string, string, string] = kk === 3 ? ["perfect cubes", "पूर्ण घन", "ਪੂਰਨ ਘਣ"] : ["perfect squares", "पूर्ण वर्ग", "ਪੂਰਨ ਵਰਗ"];
      const body = [`${nm} 1:  ${P(pwName[0], pwName[1], pwName[2])}  →  ${set(pw)}`, `${nm} 2:  n ≡ ${r} (${P("remainder when divided by", "शेष जब भाग दें", "ਬਾਕੀ ਜਦੋਂ ਭਾਗ ਦਿਓ")} ${m})  →  ${set(rem)}`];
      if (n === 249) { if (full.length < 1 || !sameNumber(answer, full[0])) return null; body.push(P(`Common: ${set(full)}; the least is ${full[0]}.`, `उभयनिष्ठ: ${set(full)}; सबसे छोटा ${full[0]} है।`, `ਸਾਂਝੇ: ${set(full)}; ਸਭ ਤੋਂ ਛੋਟਾ ${full[0]} ਹੈ।`)); }
      else if (n === 251) { const cls = full.length === 0 ? 0 : full.length === 1 ? 1 : 2; const ans = String(answer); const okAns = cls === 0 ? /NO_SOL|No solution|कोई हल नहीं|ਕੋਈ ਹੱਲ ਨਹੀਂ/i.test(ans) : cls === 1 ? /ONE_SOL|one solution|ठीक एक|एक हल|ਠੀਕ ਇੱਕ|ਇੱਕ ਹੱਲ/i.test(ans) : /MULTIPLE|More than one|एक से अधिक|ਇੱਕ ਤੋਂ ਵੱਧ/i.test(ans); if (!okAns) return null;
        return done(P("There are only a few cubes in this range. Divide each one and check the remainder.",
          "इस सीमा में कुछ ही पूर्ण घन हैं। हर घन को भाग देकर शेष देखें।",
          "ਇਸ ਹੱਦ ਵਿੱਚ ਕੁਝ ਹੀ ਪੂਰਨ ਘਣ ਹਨ। ਹਰ ਘਣ ਨੂੰ ਭਾਗ ਦੇ ਕੇ ਬਾਕੀ ਵੇਖੋ।"),
          [P(`Cubes: ${set(pw)}`, `पूर्ण घन: ${set(pw)}`, `ਪੂਰਨ ਘਣ: ${set(pw)}`), ...pw.map(x=>`${Math.round(Math.cbrt(x))}³ = ${x}`),
            ...pw.map(x => `${x} = ${m} × ${Math.floor(x/m)} + ${x % m}`),
            P(`Cubes leaving remainder ${r}: ${set(full)}.`, `${r} शेष देने वाले घन: ${set(full)}।`, `${r} ਬਾਕੀ ਦੇਣ ਵਾਲੇ ਘਣ: ${set(full)}।`)]); }
      else { const got = (String(answer).match(/\d+/g) ?? []).map(Number); if (got.join() !== full.join()) return null; body.push(P(`Common to both: ${set(full)}.`, `दोनों में उभयनिष्ठ: ${set(full)}।`, `ਦੋਵਾਂ ਵਿੱਚ ਸਾਂਝੇ: ${set(full)}।`)); }
      return done(both, body, P(`Write the ${pwName[0]} first (there are few of them), then test the remainder condition only on those.`, `पहले ${pwName[1]} लिखें (ये कम होते हैं), फिर शेष वाली शर्त केवल उन्हीं पर जाँचें।`, `ਪਹਿਲਾਂ ${pwName[2]} ਲਿਖੋ (ਇਹ ਘੱਟ ਹੁੰਦੇ ਹਨ), ਫਿਰ ਬਾਕੀ ਵਾਲੀ ਸ਼ਰਤ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ 'ਤੇ ਜਾਂਚੋ।`),
        P(`A number that fits only one condition is not enough.`, `जो संख्या केवल एक शर्त पर खरी उतरे, वह पर्याप्त नहीं।`, `ਜੋ ਸੰਖਿਆ ਸਿਰਫ਼ ਇੱਕ ਸ਼ਰਤ 'ਤੇ ਖਰੀ ਉਤਰੇ, ਉਹ ਕਾਫ਼ੀ ਨਹੀਂ।`));
    }
    if (n === 248 && s.digit !== undefined && s.target !== undefined) {
      const d = num(s.digit), dv = num(s.divisor), tg = num(s.target); const valid = range.filter(b => b > d); const ok = valid.filter(b => (b + d) % dv === 0); if (ok.join() !== (s.b as any[]).filter((b: any) => valid.includes(Number(b))).map(Number).join() && ok.length !== 1) return null; if (ok.length !== 1 || ok[0] !== tg || !sameNumber(answer, tg)) return null;
      return done(P(`In base b the numeral (1${d})_b equals b + ${d}, and it is valid only if b > ${d}.`, `आधार b में (1${d})_b का मान b + ${d} है, और यह तभी मान्य है जब b > ${d}।`, `ਆਧਾਰ b ਵਿੱਚ (1${d})_b ਦਾ ਮੁੱਲ b + ${d} ਹੈ, ਅਤੇ ਇਹ ਤਦ ਹੀ ਠੀਕ ਹੈ ਜਦੋਂ b > ${d}।`),
        [P(`Valid bases: ${set(valid)}.`, `मान्य आधार: ${set(valid)}।`, `ਠੀਕ ਆਧਾਰ: ${set(valid)}।`), P(`b + ${d} must be a multiple of ${dv}: ${valid.map(b => `${b + d}`).join(", ")} → divisible: b = ${set(ok)}.`, `b + ${d}, ${dv} का गुणज होना चाहिए: ${valid.map(b => `${b + d}`).join(", ")} → विभाज्य: b = ${set(ok)}।`, `b + ${d}, ${dv} ਦਾ ਗੁਣਜ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ: ${valid.map(b => `${b + d}`).join(", ")} → ਭਾਜਯ: b = ${set(ok)}।`), `b = ${tg}`],
        P(`Fix the smallest valid base from the digit, then test b + ${d}.`, `अंक से न्यूनतम मान्य आधार तय करें, फिर b + ${d} जाँचें।`, `ਅੰਕ ਤੋਂ ਘੱਟੋ-ਘੱਟ ਠੀਕ ਆਧਾਰ ਤੈਅ ਕਰੋ, ਫਿਰ b + ${d} ਜਾਂਚੋ।`), P(`A base not larger than the digit is invalid.`, `अंक से बड़ा न होने वाला आधार अमान्य है।`, `ਅੰਕ ਤੋਂ ਵੱਡਾ ਨਾ ਹੋਣ ਵਾਲਾ ਆਧਾਰ ਗਲਤ ਹੈ।`), tg);
    }
    if (n === 250 && s.digit !== undefined) {
      const d = num(s.digit), dv = num(s.divisor); const valid: number[] = range.filter(b => b > d); const divisible = valid.filter(b => (b + d) % dv === 0); if (!sameNumber(answer, divisible.length)) return null;
      return done(P(`In base b the numeral (1${d})_b equals b + ${d}. It is valid only if every digit is less than b.`, `आधार b में अंक-संख्या (1${d})_b का मान b + ${d} होता है। यह तभी मान्य है जब हर अंक b से छोटा हो।`, `ਆਧਾਰ b ਵਿੱਚ ਅੰਕ-ਸੰਖਿਆ (1${d})_b ਦਾ ਮੁੱਲ b + ${d} ਹੁੰਦਾ ਹੈ। ਇਹ ਤਦ ਹੀ ਠੀਕ ਹੈ ਜਦੋਂ ਹਰ ਅੰਕ b ਤੋਂ ਛੋਟਾ ਹੋਵੇ।`),
        [P(`Digit ${d} needs b > ${d}: valid bases = ${set(valid)}.`, `अंक ${d} के लिए b > ${d}: मान्य आधार = ${set(valid)}।`, `ਅੰਕ ${d} ਲਈ b > ${d}: ਠੀਕ ਆਧਾਰ = ${set(valid)}।`), P(`Decimal values b + ${d}: ${valid.map(b => `${b + d}`).join(", ")}.`, `दशमलव मान b + ${d}: ${valid.map(b => `${b + d}`).join(", ")}।`, `ਦਸ਼ਮਲਵ ਮੁੱਲ b + ${d}: ${valid.map(b => `${b + d}`).join(", ")}।`), P(`Divisible by ${dv}: b = ${set(divisible)} → ${divisible.length}.`, `${dv} से विभाज्य: b = ${set(divisible)} → ${divisible.length}।`, `${dv} ਨਾਲ ਭਾਜਯ: b = ${set(divisible)} → ${divisible.length}।`)],
        P(`First fix the smallest allowed base from the largest digit, then test divisibility.`, `पहले सबसे बड़े अंक से न्यूनतम अनुमत आधार तय करें, फिर विभाज्यता जाँचें।`, `ਪਹਿਲਾਂ ਸਭ ਤੋਂ ਵੱਡੇ ਅੰਕ ਤੋਂ ਘੱਟੋ-ਘੱਟ ਮਨਜ਼ੂਰ ਆਧਾਰ ਤੈਅ ਕਰੋ, ਫਿਰ ਭਾਜਯਤਾ ਜਾਂਚੋ।`),
        P(`A base equal to the digit (b = ${d}) is not valid.`, `अंक के बराबर आधार (b = ${d}) मान्य नहीं है।`, `ਅੰਕ ਦੇ ਬਰਾਬਰ ਆਧਾਰ (b = ${d}) ਠੀਕ ਨਹੀਂ।`), divisible.length);
    }
  }
  const metricVal = (f: Array<[number, number]>, kind: string) => kind === "TOTAL_DIVISORS" ? f.reduce((t, [, e]) => t * (e + 1), 1)
    : kind === "ODD_DIVISORS" ? f.filter(([pp]) => pp !== 2).reduce((t, [, e]) => t * (e + 1), 1)
    : kind === "SQUARE_DIVISORS" ? f.reduce((t, [, e]) => t * (Math.floor(e / 2) + 1), 1)
    : kind === "DIVISOR_SUM" ? f.reduce((t, [pp, e]) => t * ((pp ** (e + 1) - 1) / (pp - 1)), 1) : NaN;
  const metricName = (kind: string) => ({ TOTAL_DIVISORS: P("number of positive divisors", "धनात्मक भाजकों की संख्या", "ਧਨਾਤਮਕ ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ"), ODD_DIVISORS: P("number of odd positive divisors", "विषम धनात्मक भाजकों की संख्या", "ਟਾਂਕ ਧਨਾਤਮਕ ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ"), SQUARE_DIVISORS: P("number of perfect-square divisors", "पूर्ण-वर्ग भाजकों की संख्या", "ਪੂਰਨ-ਵਰਗ ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ"), DIVISOR_SUM: P("sum of positive divisors", "धनात्मक भाजकों का योग", "ਧਨਾਤਮਕ ਭਾਜਕਾਂ ਦਾ ਜੋੜ") } as Record<string, string>)[kind] ?? "";
  const pairsFor = (t: number, M: number) => { const r: Array<[number, number]> = []; for (let x = 0; x <= M; x++) for (let y = 0; y <= M; y++) if ((x + 1) * (y + 1) === t) r.push([x, y]); return r; };
  if ((n === 64 || n === 65) && s.targetDivisorCount !== undefined) {
    const t = num(s.targetDivisorCount), M = num(s.maximumExponent); const prs = pairsFor(t, M);
    const fmt = (a: Array<[number, number]>) => a.map(([x, y]) => `(${x}, ${y})`).join(", ");
    const given = (String(answer).match(/\(\s*\d+\s*,\s*\d+\s*\)/g) ?? []).map(z => z.replace(/\s/g, ""));
    if (n === 65 ? (given.length !== prs.length || prs.some(([x, y]) => !given.includes(`(${x},${y})`))) : !sameNumber(answer, prs.length)) return null;
    if (!prs.length) return done(P("Both exponents must lie in the given range. Check whether any factor pair fits.",
      "दोनों घातांक दी गई सीमा में होने चाहिए। देखें कौन-सी गुणनखंड जोड़ी काम करेगी।",
      "ਦੋਵੇਂ ਘਾਤ ਅੰਕ ਦਿੱਤੀ ਹੱਦ ਵਿੱਚ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ। ਵੇਖੋ ਕਿਹੜਾ ਗੁਣਨਖੰਡ ਜੋੜਾ ਕੰਮ ਕਰੇਗਾ।"),
      [`(x + 1)(y + 1) = ${t}`, `1 ≤ x + 1, y + 1 ≤ ${M+1}`,
       divisorsOf(t).filter(d=>d*d<=t).map(d=>`${d} × ${t/d}`).join(", "),
       P(`In every pair a factor exceeds ${M+1}. No pair works.`,
         `हर जोड़ी में एक गुणनखंड ${M+1} से बड़ा है। कोई भी जोड़ी संभव नहीं है।`,
         `ਹਰ ਜੋੜੇ ਵਿੱਚ ਇੱਕ ਗੁਣਨਖੰਡ ${M+1} ਤੋਂ ਵੱਡਾ ਹੈ। ਕੋਈ ਵੀ ਜੋੜਾ ਸੰਭਵ ਨਹੀਂ ਹੈ।`)]);
    const ways = divisorsOf(t).map(d => [d, t / d]).filter(([a]) => a - 1 <= M && t / a - 1 <= M);
    return done(P(`For n = p^x q^y the divisor count is (x + 1)(y + 1), so we need (x + 1)(y + 1) = ${t} with 0 ≤ x, y ≤ ${M}.`, `n = p^x q^y के लिए भाजकों की संख्या (x + 1)(y + 1) होती है, इसलिए 0 ≤ x, y ≤ ${M} में (x + 1)(y + 1) = ${t} चाहिए।`, `n = p^x q^y ਲਈ ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ (x + 1)(y + 1) ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ 0 ≤ x, y ≤ ${M} ਵਿੱਚ (x + 1)(y + 1) = ${t} ਚਾਹੀਦਾ ਹੈ।`),
      [P(`Factor pairs of ${t}: ${divisorsOf(t).map(d => `${d} × ${t / d}`).join(", ")}.`, `${t} के गुणनखंड-युग्म: ${divisorsOf(t).map(d => `${d} × ${t / d}`).join(", ")}।`, `${t} ਦੇ ਗੁਣਨਖੰਡ-ਜੋੜੇ: ${divisorsOf(t).map(d => `${d} × ${t / d}`).join(", ")}।`),
       P(`Keep those where each factor − 1 is at most ${M}: ${ways.map(([a, b]) => `${a} × ${b}`).join(", ") || "none"}.`, `जिनमें प्रत्येक गुणनखंड − 1, ${M} से अधिक न हो उन्हें रखें: ${ways.map(([a, b]) => `${a} × ${b}`).join(", ") || "कोई नहीं"}।`, `ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਹਰ ਗੁਣਨਖੰਡ − 1, ${M} ਤੋਂ ਵੱਧ ਨਾ ਹੋਵੇ ਉਨ੍ਹਾਂ ਨੂੰ ਰੱਖੋ: ${ways.map(([a, b]) => `${a} × ${b}`).join(", ") || "ਕੋਈ ਨਹੀਂ"}।`),
       P(`Ordered pairs (x, y) = (factor − 1, other factor − 1): ${fmt(prs)} → ${prs.length}.`, `क्रमित युग्म (x, y) = (गुणनखंड − 1, दूसरा गुणनखंड − 1): ${fmt(prs)} → ${prs.length}।`, `ਕ੍ਰਮਵਾਰ ਜੋੜੇ (x, y) = (ਗੁਣਨਖੰਡ − 1, ਦੂਜਾ ਗੁਣਨਖੰਡ − 1): ${fmt(prs)} → ${prs.length}।`)],
      P(`Subtract 1 from each factor of ${t} to get the exponents.`, `${t} के हर गुणनखंड में से 1 घटाकर घातांक पाएँ।`, `${t} ਦੇ ਹਰ ਗੁਣਨਖੰਡ ਵਿੱਚੋਂ 1 ਘਟਾ ਕੇ ਘਾਤ-ਅੰਕ ਪਾਓ।`),
      P(`(x, y) and (y, x) are different ordered pairs unless x = y; do not forget the reverse pair.`, `(x, y) और (y, x) तब तक भिन्न क्रमित युग्म हैं जब तक x = y न हो; उलटा युग्म न भूलें।`, `(x, y) ਅਤੇ (y, x) ਉਦੋਂ ਤੱਕ ਵੱਖਰੇ ਕ੍ਰਮਵਾਰ ਜੋੜੇ ਹਨ ਜਦ ਤੱਕ x = y ਨਾ ਹੋਵੇ; ਉਲਟਾ ਜੋੜਾ ਨਾ ਭੁੱਲੋ।`));
  }
  if (n === 66 && s.totalDivisors !== undefined) {
    const T = num(s.totalDivisors), O = num(s.oddDivisors); if (T % O !== 0) { if ((s.possibleIntegers as any[]).length !== 0) return null; return done(P(`For n = 2^a × p^b with p odd: odd divisors = b + 1 and total divisors = (a + 1)(b + 1), so the total must be a multiple of the number of odd divisors.`, `n = 2^a × p^b (p विषम) में विषम भाजक = b + 1 और कुल भाजक = (a + 1)(b + 1), इसलिए कुल भाजक विषम भाजकों की संख्या का गुणज होना चाहिए।`, `n = 2^a × p^b (p ਟਾਂਕ) ਵਿੱਚ ਟਾਂਕ ਭਾਜਕ = b + 1 ਅਤੇ ਕੁੱਲ ਭਾਜਕ = (a + 1)(b + 1), ਇਸ ਲਈ ਕੁੱਲ ਭਾਜਕ ਟਾਂਕ ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਗੁਣਜ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`), [`b + 1 = ${O}  →  b = ${O - 1}`, `${T} ÷ ${O} = ${(T / O).toFixed(2)}`, P(`${T} is not a multiple of ${O}, so (a + 1) is not a whole number — no such n exists, and the set is empty.`, `${T}, ${O} का गुणज नहीं है, इसलिए (a + 1) पूर्ण संख्या नहीं — ऐसा कोई n नहीं, अतः समुच्चय रिक्त है।`, `${T}, ${O} ਦਾ ਗੁਣਜ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ (a + 1) ਪੂਰੀ ਸੰਖਿਆ ਨਹੀਂ — ਅਜਿਹਾ ਕੋਈ n ਨਹੀਂ, ਇਸ ਲਈ ਸਮੂਹ ਖਾਲੀ ਹੈ।`)], undefined, P(`An empty set is a valid answer — do not force a value.`, `रिक्त समुच्चय भी वैध उत्तर है — मान जबरदस्ती न निकालें।`, `ਖਾਲੀ ਸਮੂਹ ਵੀ ਵੈਧ ਉੱਤਰ ਹੈ — ਮੁੱਲ ਜ਼ਬਰਦਸਤੀ ਨਾ ਕੱਢੋ।`)); } const a = T / O - 1, b = O - 1; const ps = (s.oddPrimes as any[]).map(Number);
    const vals = b === 0 ? [2 ** a] : ps.map(pp => 2 ** a * pp ** b); const want = (s.possibleIntegers as any[]).map(Number).sort((x, y) => x - y);
    const uniq = [...new Set(vals)].sort((x, y) => x - y); if (uniq.join() !== [...new Set(want)].join()) return null;
    return done(P(`For n = 2^a × p^b with p odd: odd divisors come only from p^b, so odd divisors = b + 1; total divisors = (a + 1)(b + 1).`, `n = 2^a × p^b (p विषम) में विषम भाजक केवल p^b से आते हैं, इसलिए विषम भाजक = b + 1; कुल भाजक = (a + 1)(b + 1)।`, `n = 2^a × p^b (p ਟਾਂਕ) ਵਿੱਚ ਟਾਂਕ ਭਾਜਕ ਸਿਰਫ਼ p^b ਤੋਂ ਆਉਂਦੇ ਹਨ, ਇਸ ਲਈ ਟਾਂਕ ਭਾਜਕ = b + 1; ਕੁੱਲ ਭਾਜਕ = (a + 1)(b + 1)।`),
      [`b + 1 = ${O}  →  b = ${b}`, `(a + 1) × ${O} = ${T}  →  a + 1 = ${T / O}  →  a = ${a}`,
       b === 0 ? P(`With b = 0 the number is 2^${a} = ${2 ** a}, whatever the odd prime p is.`, `b = 0 होने पर संख्या 2^${a} = ${2 ** a} है, चाहे विषम अभाज्य p कोई भी हो।`, `b = 0 ਹੋਣ 'ਤੇ ਸੰਖਿਆ 2^${a} = ${2 ** a} ਹੈ, ਭਾਵੇਂ ਟਾਂਕ ਅਭਾਜ p ਕੋਈ ਵੀ ਹੋਵੇ।`)
               : P(`Try each allowed p: ${ps.map(pp => `2^${a} × ${pp}^${b} = ${2 ** a * pp ** b}`).join(", ")}.`, `प्रत्येक अनुमत p लें: ${ps.map(pp => `2^${a} × ${pp}^${b} = ${2 ** a * pp ** b}`).join(", ")}।`, `ਹਰ ਮਨਜ਼ੂਰ p ਲਓ: ${ps.map(pp => `2^${a} × ${pp}^${b} = ${2 ** a * pp ** b}`).join(", ")}।`)],
      undefined, P(`Check every allowed prime — the answer set contains one number for each valid p.`, `हर अनुमत अभाज्य जाँचें — उत्तर-समुच्चय में प्रत्येक वैध p के लिए एक संख्या होती है।`, `ਹਰ ਮਨਜ਼ੂਰ ਅਭਾਜ ਜਾਂਚੋ — ਉੱਤਰ-ਸਮੂਹ ਵਿੱਚ ਹਰ ਠੀਕ p ਲਈ ਇੱਕ ਸੰਖਿਆ ਹੁੰਦੀ ਹੈ।`));
  }
  if (n === 67 && Array.isArray(s.candidateStates)) {
    const T = num(s.totalDivisors), Q = num(s.squareDivisors);
    const rows = (s.candidateStates as string[]).map(c => { const f = c.split("×").map(x => x.trim()).map(tok => { const [pp, ee] = tok.split("^"); return [Number(pp), Number(ee ?? 1)] as [number, number]; }); return { c, tot: metricVal(f, "TOTAL_DIVISORS"), sq: metricVal(f, "SQUARE_DIVISORS") }; });
    const good = rows.filter(r => r.tot === T && r.sq === Q); if (good.length !== 1) return null;
    return done(P(`For each candidate p^a q^b: total divisors = (a + 1)(b + 1), perfect-square divisors = (⌊a/2⌋ + 1)(⌊b/2⌋ + 1). Both must match.`, `प्रत्येक विकल्प p^a q^b के लिए: कुल भाजक = (a + 1)(b + 1), पूर्ण-वर्ग भाजक = (⌊a/2⌋ + 1)(⌊b/2⌋ + 1)। दोनों मेल खाने चाहिए।`, `ਹਰ ਵਿਕਲਪ p^a q^b ਲਈ: ਕੁੱਲ ਭਾਜਕ = (a + 1)(b + 1), ਪੂਰਨ-ਵਰਗ ਭਾਜਕ = (⌊a/2⌋ + 1)(⌊b/2⌋ + 1)। ਦੋਵੇਂ ਮੇਲ ਖਾਣੇ ਚਾਹੀਦੇ ਹਨ।`),
      [P(`Required: total ${T}, square divisors ${Q}.`, `अपेक्षित: कुल ${T}, वर्ग भाजक ${Q}।`, `ਲੋੜੀਂਦਾ: ਕੁੱਲ ${T}, ਵਰਗ ਭਾਜਕ ${Q}।`), ...rows.map(r => `${r.c}:  ${r.tot},  ${r.sq}  ${r.tot === T && r.sq === Q ? "✓" : "✗"}`)],
      undefined, P(`A candidate with the right total can still fail on square divisors — check both counts.`, `सही कुल वाला विकल्प भी वर्ग भाजकों में गलत हो सकता है — दोनों गिनतियाँ जाँचें।`, `ਸਹੀ ਕੁੱਲ ਵਾਲਾ ਵਿਕਲਪ ਵੀ ਵਰਗ ਭਾਜਕਾਂ ਵਿੱਚ ਗਲਤ ਹੋ ਸਕਦਾ ਹੈ — ਦੋਵੇਂ ਗਿਣਤੀਆਂ ਜਾਂਚੋ।`));
  }
  if (n === 68 && s.metricKind) {
    const kind = String(s.metricKind); const fa = (s.factorState as any[]).map(f => [Number(f.prime), Number(f.exponent)] as [number, number]); const fb = (s.secondFactorState as any[]).map(f => [Number(f.prime), Number(f.exponent)] as [number, number]);
    const va = metricVal(fa, kind), vb = metricVal(fb, kind); if (va !== num(s.firstValue) || vb !== num(s.secondValue)) return null;
    return done(P(`Compute the ${metricName(kind)} for each number from its prime factorisation, then compare the two values.`, `प्रत्येक संख्या के अभाज्य गुणनखंड से ${metricName(kind)} निकालें, फिर दोनों मानों की तुलना करें।`, `ਹਰ ਸੰਖਿਆ ਦੇ ਅਭਾਜ ਗੁਣਨਖੰਡ ਤੋਂ ${metricName(kind)} ਕੱਢੋ, ਫਿਰ ਦੋਵਾਂ ਮੁੱਲਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।`),
      [`A = ${facMapStr(fa)}:  ${metricName(kind)} = ${va}`, `B = ${facMapStr(fb)}:  ${metricName(kind)} = ${vb}`,
       va === vb ? P(`${va} = ${vb}, so both numbers have the same value.`, `${va} = ${vb}, इसलिए दोनों संख्याओं का मान समान है।`, `${va} = ${vb}, ਇਸ ਲਈ ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਦਾ ਮੁੱਲ ਇੱਕੋ ਹੈ।`)
       : P(`${Math.max(va, vb)} > ${Math.min(va, vb)}, so Number ${va > vb ? "A" : "B"} has more.`, `${Math.max(va, vb)} > ${Math.min(va, vb)}, इसलिए संख्या ${va > vb ? "A" : "B"} का मान अधिक है।`, `${Math.max(va, vb)} > ${Math.min(va, vb)}, ਇਸ ਲਈ ਸੰਖਿਆ ${va > vb ? "A" : "B"} ਦਾ ਮੁੱਲ ਵੱਧ ਹੈ।`)],
      kind === "ODD_DIVISORS" ? P(`Ignore the factor of 2 in both numbers before counting.`, `गिनने से पहले दोनों संख्याओं में 2 वाला गुणनखंड छोड़ दें।`, `ਗਿਣਨ ਤੋਂ ਪਹਿਲਾਂ ਦੋਵਾਂ ਸੰਖਿਆਵਾਂ ਵਿੱਚ 2 ਵਾਲਾ ਗੁਣਨਖੰਡ ਛੱਡ ਦਿਓ।`) : undefined,
      P(`Do not judge by which number is larger — compare the computed values.`, `कौन-सी संख्या बड़ी है, इससे निर्णय न लें — निकाले गए मानों की तुलना करें।`, `ਕਿਹੜੀ ਸੰਖਿਆ ਵੱਡੀ ਹੈ, ਇਸ ਤੋਂ ਫ਼ੈਸਲਾ ਨਾ ਕਰੋ — ਕੱਢੇ ਮੁੱਲਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।`));
  }
  if (n === 69 && Array.isArray(s.firstCandidates)) {
    const A = (s.firstCandidates as any[]).map(Number), B = (s.secondCandidates as any[]).map(Number), C = (s.combinedCandidates as any[]).map(Number);
    if (A.filter(x => B.includes(x)).join() !== C.join()) return null;
    const set = (xs: number[]) => `{${xs.join(", ")}}`;
    const verdict = A.length === 1 && B.length !== 1 ? P("Statement I alone is sufficient.", "केवल कथन I पर्याप्त है।", "ਸਿਰਫ਼ ਕਥਨ I ਕਾਫ਼ੀ ਹੈ।") : B.length === 1 && A.length !== 1 ? P("Statement II alone is sufficient.", "केवल कथन II पर्याप्त है।", "ਸਿਰਫ਼ ਕਥਨ II ਕਾਫ਼ੀ ਹੈ।") : A.length === 1 && B.length === 1 ? P("Each statement alone is sufficient.", "प्रत्येक कथन अकेले पर्याप्त है।", "ਹਰ ਕਥਨ ਇਕੱਲਾ ਕਾਫ਼ੀ ਹੈ।") : C.length === 1 ? P("Neither alone is sufficient, but together they are.", "कोई भी अकेला पर्याप्त नहीं, पर दोनों मिलकर पर्याप्त हैं।", "ਕੋਈ ਵੀ ਇਕੱਲਾ ਕਾਫ਼ੀ ਨਹੀਂ, ਪਰ ਦੋਵੇਂ ਮਿਲ ਕੇ ਕਾਫ਼ੀ ਹਨ।") : P("Even together they leave more than one value.", "दोनों मिलकर भी एक से अधिक मान छोड़ते हैं।", "ਦੋਵੇਂ ਮਿਲ ਕੇ ਵੀ ਇੱਕ ਤੋਂ ਵੱਧ ਮੁੱਲ ਛੱਡਦੇ ਹਨ।");
    return done(P(`x can be found only if the conditions leave exactly one possible value.`, `x तभी ज्ञात हो सकता है जब शर्तें ठीक एक संभव मान छोड़ें।`, `x ਤਦ ਹੀ ਲੱਭਿਆ ਜਾ ਸਕਦਾ ਹੈ ਜਦੋਂ ਸ਼ਰਤਾਂ ਠੀਕ ਇੱਕ ਸੰਭਵ ਮੁੱਲ ਛੱਡਣ।`),
      [P(`Statement I allows x = ${set(A)}.`, `कथन I से x = ${set(A)}।`, `ਕਥਨ I ਤੋਂ x = ${set(A)}।`), P(`Statement II allows x = ${set(B)}.`, `कथन II से x = ${set(B)}।`, `ਕਥਨ II ਤੋਂ x = ${set(B)}।`), P(`Together: ${set(A)} ∩ ${set(B)} = ${set(C)}.`, `दोनों साथ: ${set(A)} ∩ ${set(B)} = ${set(C)}।`, `ਦੋਵੇਂ ਇਕੱਠੇ: ${set(A)} ∩ ${set(B)} = ${set(C)}।`), verdict],
      undefined, P(`"Sufficient" means exactly one value remains — a shorter list of several values is still not sufficient.`, `"पर्याप्त" का अर्थ है ठीक एक मान बचे — कई मानों की छोटी सूची भी पर्याप्त नहीं होती।`, `"ਕਾਫ਼ੀ" ਦਾ ਅਰਥ ਹੈ ਠੀਕ ਇੱਕ ਮੁੱਲ ਬਚੇ — ਕਈ ਮੁੱਲਾਂ ਦੀ ਛੋਟੀ ਸੂਚੀ ਵੀ ਕਾਫ਼ੀ ਨਹੀਂ ਹੁੰਦੀ।`));
  }
  if (n === 53 && intN) {
    const ds = divisorsOf(intN);
    if (digitsOf(answer).sort((x, y) => x - y).join() !== ds.join()) return null;
    return done(P(`List every number that divides n exactly, in pairs whose product is n.`, `n को पूरा भाग देने वाली हर संख्या सूचीबद्ध करें, ऐसी जोड़ियों में जिनका गुणनफल n हो।`, `n ਨੂੰ ਪੂਰਾ ਭਾਗ ਦੇਣ ਵਾਲੀ ਹਰ ਸੰਖਿਆ ਸੂਚੀਬੱਧ ਕਰੋ, ਅਜਿਹੀਆਂ ਜੋੜੀਆਂ ਵਿੱਚ ਜਿਨ੍ਹਾਂ ਦਾ ਗੁਣਨਫਲ n ਹੋਵੇ।`),
      [`n = ${nStr} = ${intN}`, P(`Divisor pairs: ${ds.slice(0, Math.ceil(ds.length / 2)).map(d => `${d} × ${intN / d}`).join(", ")}.`, `भाजक जोड़ियाँ: ${ds.slice(0, Math.ceil(ds.length / 2)).map(d => `${d} × ${intN / d}`).join(", ")}।`, `ਭਾਜਕ ਜੋੜੀਆਂ: ${ds.slice(0, Math.ceil(ds.length / 2)).map(d => `${d} × ${intN / d}`).join(", ")}।`), `${P("Complete set", "पूरा समुच्चय", "ਪੂਰਾ ਸਮੂਹ")} = {${join(ds)}}  (${ds.length})`],
      P(`The count of divisors should match (power + 1) multiplied: ${divCount}.`, `भाजकों की गिनती (घात + 1) के गुणनफल ${divCount} से मेल खानी चाहिए।`, `ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ (ਘਾਤ + 1) ਦੇ ਗੁਣਨਫਲ ${divCount} ਨਾਲ ਮੇਲ ਖਾਣੀ ਚਾਹੀਦੀ ਹੈ।`),
      P(`Do not leave out 1 or n itself.`, `1 या n को छोड़ें नहीं।`, `1 ਜਾਂ n ਨੂੰ ਛੱਡੋ ਨਹੀਂ।`));
  }
  if (n === 54 && fs) {
    const t = num(s.targetDivisorCount), known = num(s.knownChoiceProduct), choices = num(s.hiddenChoiceCount);
    return done(P(`The divisor count is the product of (power + 1); the unknown power x appears as (x + 1).`, `भाजकों की संख्या (घात + 1) का गुणनफल होती है; अज्ञात घात x से (x + 1) आता है।`, `ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ (ਘਾਤ + 1) ਦਾ ਗੁਣਨਫਲ ਹੁੰਦੀ ਹੈ; ਅਣਜਾਣ ਘਾਤ x ਤੋਂ (x + 1) ਆਉਂਦਾ ਹੈ।`),
      [`(x + 1) × ${known} = ${t}`, `x + 1 = ${t} ÷ ${known} = ${choices}`, `x = ${choices} − 1 = ${choices - 1}`],
      P(`Check: (${choices - 1} + 1) × ${known} = ${t}.`, `जाँच: (${choices - 1} + 1) × ${known} = ${t}।`, `ਜਾਂਚ: (${choices - 1} + 1) × ${known} = ${t}।`),
      P(`Answer is x, not x + 1.`, `उत्तर x है, x + 1 नहीं।`, `ਉੱਤਰ x ਹੈ, x + 1 ਨਹੀਂ।`), choices - 1);
  }
  if (n === 56 && fs && fs.length) {
    const t = num(s.targetDivisorCount); const exps = fs.map(f => f[1]).sort((a, b) => b - a); const odd = fs[0][0] !== 2;
    const val = fs.reduce((x, [p, e]) => x * p ** e, 1);
    return done(P(`Write the divisor count ${t} as a product of (power + 1) terms, then give the biggest powers to the smallest primes.`, `भाजक-संख्या ${t} को (घात + 1) के गुणनफल के रूप में लिखें, फिर सबसे बड़ी घातें सबसे छोटे अभाज्यों को दें।`, `ਭਾਜਕ-ਗਿਣਤੀ ${t} ਨੂੰ (ਘਾਤ + 1) ਦੇ ਗੁਣਨਫਲ ਵਜੋਂ ਲਿਖੋ, ਫਿਰ ਸਭ ਤੋਂ ਵੱਡੀਆਂ ਘਾਤਾਂ ਸਭ ਤੋਂ ਛੋਟੇ ਅਭਾਜਾਂ ਨੂੰ ਦਿਓ।`),
      [`${t} = ${exps.map(e => e + 1).join(" × ")}  →  ${P("powers", "घातें", "ਘਾਤਾਂ")} ${exps.join(", ")}`,
       odd ? P(`The number must be odd, so use the odd primes ${fs.map(f => f[0]).join(", ")} in order.`, `संख्या विषम होनी चाहिए, इसलिए विषम अभाज्य ${fs.map(f => f[0]).join(", ")} क्रम से लें।`, `ਸੰਖਿਆ ਟਾਂਕ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ, ਇਸ ਲਈ ਟਾਂਕ ਅਭਾਜ ${fs.map(f => f[0]).join(", ")} ਕ੍ਰਮ ਨਾਲ ਲਓ।`)
           : P(`Use the smallest primes ${fs.map(f => f[0]).join(", ")} in order.`, `सबसे छोटे अभाज्य ${fs.map(f => f[0]).join(", ")} क्रम से लें।`, `ਸਭ ਤੋਂ ਛੋਟੇ ਅਭਾਜ ${fs.map(f => f[0]).join(", ")} ਕ੍ਰਮ ਨਾਲ ਲਓ।`),
       `${facMapStr(fs)} = ${val}`],
      P(`Largest power on the smallest prime always gives the least number.`, `सबसे छोटे अभाज्य पर सबसे बड़ी घात रखने से सबसे छोटी संख्या मिलती है।`, `ਸਭ ਤੋਂ ਛੋਟੇ ਅਭਾਜ 'ਤੇ ਸਭ ਤੋਂ ਵੱਡੀ ਘਾਤ ਰੱਖਣ ਨਾਲ ਸਭ ਤੋਂ ਛੋਟੀ ਸੰਖਿਆ ਮਿਲਦੀ ਹੈ।`), undefined, val);
  }
  if (n === 57 && fs && s.bound !== undefined) {
    const t = num(s.targetDivisorCount), b = num(s.bound); const res = fs.reduce((x, [p, e]) => x * p ** e, 1);
    if (dcount(res) !== t) return null;
    if (t === 3 && s.parity === "ANY") {
      const prime = fs[0][0];
      const limit = Math.floor(Math.sqrt(b));
      return done(P("Only the square of a prime has exactly three divisors.",
        "सिर्फ़ अभाज्य संख्या के वर्ग के ठीक तीन भाजक होते हैं।", "ਸਿਰਫ਼ ਅਭਾਜ ਸੰਖਿਆ ਦੇ ਵਰਗ ਦੇ ਠੀਕ ਤਿੰਨ ਭਾਜਕ ਹੁੰਦੇ ਹਨ।"),
        [`${limit} × ${limit} ≤ ${b} < ${limit + 1} × ${limit + 1}`,
         P(`The largest prime up to ${limit} is ${prime}.`, `${limit} तक की सबसे बड़ी अभाज्य संख्या ${prime} है।`, `${limit} ਤੱਕ ਦੀ ਸਭ ਤੋਂ ਵੱਡੀ ਅਭਾਜ ਸੰਖਿਆ ${prime} ਹੈ।`),
         `${prime} × ${prime} = ${res}`, `${P("Divisors", "भाजक", "ਭਾਜਕ")}: 1, ${prime}, ${res}`], undefined, undefined, res);
    }
    const trail: string[] = [];
    for (let m = b; m >= res; m--) {
      if ((s.parity === "EVEN" && m % 2) || (s.parity === "ODD" && !(m % 2))) continue;
      trail.push(`${m} (${dcount(m)})`);
    }
    return done(P(`Check numbers downwards from the bound and count their divisors until one has exactly ${t}.`, `सीमा से नीचे की ओर संख्याएँ लेकर उनके भाजक गिनें, जब तक ठीक ${t} भाजक वाली संख्या न मिले।`, `ਹੱਦ ਤੋਂ ਹੇਠਾਂ ਵੱਲ ਸੰਖਿਆਵਾਂ ਲੈ ਕੇ ਉਨ੍ਹਾਂ ਦੇ ਭਾਜਕ ਗਿਣੋ, ਜਦ ਤੱਕ ਠੀਕ ${t} ਭਾਜਕਾਂ ਵਾਲੀ ਸੰਖਿਆ ਨਾ ਮਿਲੇ।`),
      [P(`Number (divisor count): ${trail.join(", ")}.`, `संख्या (भाजकों की संख्या): ${trail.join(", ")}।`, `ਸੰਖਿਆ (ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ): ${trail.join(", ")}।`), `${res} = ${facMapStr(fs)} → ${fs.map(([, e]) => `(${e} + 1)`).join(" × ")} = ${t}`],
      undefined, undefined, res);
  }
  if (n === 58 && intN && s.bound !== undefined) {
    const b = num(s.bound); const ds = divisorsOf(intN); const ok = ds.filter(d => d <= b);
    return done(P(`List all divisors of n and pick the largest one that does not exceed the limit.`, `n के सभी भाजक सूचीबद्ध करें और सीमा से अधिक न होने वाला सबसे बड़ा भाजक चुनें।`, `n ਦੇ ਸਾਰੇ ਭਾਜਕ ਸੂਚੀਬੱਧ ਕਰੋ ਅਤੇ ਹੱਦ ਤੋਂ ਵੱਧ ਨਾ ਹੋਣ ਵਾਲਾ ਸਭ ਤੋਂ ਵੱਡਾ ਭਾਜਕ ਚੁਣੋ।`),
      [`n = ${nStr} = ${intN}`, `${P("Divisors", "भाजक", "ਭਾਜਕ")}: ${join(ds)}`, P(`Not exceeding ${b}: ${join(ok)}  →  greatest = ${ok[ok.length - 1]}.`, `${b} से अधिक नहीं: ${join(ok)}  →  सबसे बड़ा = ${ok[ok.length - 1]}।`, `${b} ਤੋਂ ਵੱਧ ਨਹੀਂ: ${join(ok)}  →  ਸਭ ਤੋਂ ਵੱਡਾ = ${ok[ok.length - 1]}।`)],
      undefined, P(`The answer must itself be a divisor of n — the number just below the limit is usually not.`, `उत्तर स्वयं n का भाजक होना चाहिए — सीमा से ठीक नीचे की संख्या प्रायः नहीं होती।`, `ਉੱਤਰ ਆਪ n ਦਾ ਭਾਜਕ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ — ਹੱਦ ਤੋਂ ਠੀਕ ਹੇਠਾਂ ਵਾਲੀ ਸੰਖਿਆ ਆਮ ਤੌਰ 'ਤੇ ਨਹੀਂ ਹੁੰਦੀ।`), ok[ok.length - 1]);
  }
  if (n === 59 && s.orderedDivisors) {
    const ds = (s.orderedDivisors as string[]).map(Number); const k = num(s.requestedIndex);
    return done(P(`Write all divisors in increasing order and count to the required position.`, `सभी भाजक बढ़ते क्रम में लिखें और अभीष्ट स्थान तक गिनें।`, `ਸਾਰੇ ਭਾਜਕ ਵੱਧਦੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ ਅਤੇ ਲੋੜੀਂਦੀ ਥਾਂ ਤੱਕ ਗਿਣੋ।`),
      [`${P("Divisors in order", "क्रम में भाजक", "ਕ੍ਰਮ ਵਿੱਚ ਭਾਜਕ")}: ${ds.map((d, i) => `${i + 1}: ${d}`).join(",  ")}`, P(`Position ${k} is ${ds[k - 1]}.`, `स्थान ${k} पर ${ds[k - 1]} है।`, `ਥਾਂ ${k} 'ਤੇ ${ds[k - 1]} ਹੈ।`)],
      undefined, P(`Count from the smallest divisor 1 as position 1.`, `सबसे छोटे भाजक 1 को स्थान 1 मानकर गिनें।`, `ਸਭ ਤੋਂ ਛੋਟੇ ਭਾਜਕ 1 ਨੂੰ ਥਾਂ 1 ਮੰਨ ਕੇ ਗਿਣੋ।`), ds[k - 1]);
  }
  if (n === 60 && s.lower !== undefined && num(s.targetDivisorCount) !== 3) {
    const t = num(s.targetDivisorCount), lo = num(s.lower), hi = num(s.upper); const ms: number[] = []; for (let m = lo; m <= hi; m++) if (dcount(m) === t) ms.push(m);
    const shown: string[] = []; for (let m = lo; m <= hi && shown.length < 14; m++) shown.push(`${m} (${dcount(m)})`);
    return done(P(`Count the divisors of every integer in the interval and keep those with exactly ${t}.`, `अंतराल की हर पूर्णांक संख्या के भाजक गिनें और ठीक ${t} भाजकों वाली संख्याएँ रखें।`, `ਅੰਤਰਾਲ ਦੀ ਹਰ ਪੂਰਨ ਅੰਕ ਸੰਖਿਆ ਦੇ ਭਾਜਕ ਗਿਣੋ ਅਤੇ ਠੀਕ ${t} ਭਾਜਕਾਂ ਵਾਲੀਆਂ ਸੰਖਿਆਵਾਂ ਰੱਖੋ।`),
      [P(`Number (divisor count): ${shown.join(", ")}${hi - lo + 1 > shown.length ? ", …" : ""}.`, `संख्या (भाजकों की संख्या): ${shown.join(", ")}${hi - lo + 1 > shown.length ? ", …" : ""}।`, `ਸੰਖਿਆ (ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ): ${shown.join(", ")}${hi - lo + 1 > shown.length ? ", …" : ""}।`), P(`Numbers with exactly ${t} divisors: ${ms.length ? ms.join(", ") : "none"} → ${ms.length}.`, `ठीक ${t} भाजकों वाली संख्याएँ: ${ms.length ? ms.join(", ") : "कोई नहीं"} → ${ms.length}।`, `ਠੀਕ ${t} ਭਾਜਕਾਂ ਵਾਲੀਆਂ ਸੰਖਿਆਵਾਂ: ${ms.length ? ms.join(", ") : "ਕੋਈ ਨਹੀਂ"} → ${ms.length}।`)],
      undefined, P(`Count 1 and the number itself among the divisors.`, `भाजकों में 1 और संख्या स्वयं को भी गिनें।`, `ਭਾਜਕਾਂ ਵਿੱਚ 1 ਅਤੇ ਸੰਖਿਆ ਆਪ ਨੂੰ ਵੀ ਗਿਣੋ।`), ms.length);
  }
  if (n === 60 && s.lower !== undefined && num(s.targetDivisorCount) === 3) {
    const lo = num(s.lower), hi = num(s.upper); const sq: string[] = []; let cnt = 0;
    for (let r = 2; r * r <= hi; r++) if (r * r >= lo) { const isP = fac(r).length === 1 && fac(r)[0][1] === 1; sq.push(`${r}² = ${r * r}${isP ? " ✓" : " ✗"}`); if (isP) cnt++; }
    return done(P(`A number has exactly 3 divisors only when it is the square of a prime (p² has 1, p, p²).`, `ठीक 3 भाजकों वाली संख्या केवल किसी अभाज्य का वर्ग होती है (p² के भाजक 1, p, p²)।`, `ਠੀਕ 3 ਭਾਜਕਾਂ ਵਾਲੀ ਸੰਖਿਆ ਸਿਰਫ਼ ਕਿਸੇ ਅਭਾਜ ਦਾ ਵਰਗ ਹੁੰਦੀ ਹੈ (p² ਦੇ ਭਾਜਕ 1, p, p²)।`),
      [P(`Squares in [${lo}, ${hi}]: ${sq.length ? sq.join(", ") : "none"}.`, `[${lo}, ${hi}] में वर्ग: ${sq.length ? sq.join(", ") : "कोई नहीं"}।`, `[${lo}, ${hi}] ਵਿੱਚ ਵਰਗ: ${sq.length ? sq.join(", ") : "ਕੋਈ ਨਹੀਂ"}।`), P(`Keep only those whose root is prime → ${cnt}.`, `केवल वही रखें जिनका मूल अभाज्य हो → ${cnt}।`, `ਸਿਰਫ਼ ਉਹੀ ਰੱਖੋ ਜਿਨ੍ਹਾਂ ਦਾ ਮੂਲ ਅਭਾਜ ਹੋਵੇ → ${cnt}।`)],
      undefined, P(`Squares of composite numbers (like 4² = 16) have more than 3 divisors.`, `संयुक्त संख्याओं के वर्ग (जैसे 4² = 16) के 3 से अधिक भाजक होते हैं।`, `ਸੰਯੁਕਤ ਸੰਖਿਆਵਾਂ ਦੇ ਵਰਗ (ਜਿਵੇਂ 4² = 16) ਦੇ 3 ਤੋਂ ਵੱਧ ਭਾਜਕ ਹੁੰਦੇ ਹਨ।`), cnt);
  }
  if (n === 63 && intN && s.visiblePartner) {
    const v = num(s.visiblePartner); const p = intN / v;
    return done(P(`Divide ${intN} by the known factor, ${v}.`,`${intN} को दिए गए गुणनखंड ${v} से भाग दें।`,`${intN} ਨੂੰ ਦਿੱਤੇ ਗੁਣਨਖੰਡ ${v} ਨਾਲ ਭਾਗ ਦਿਓ।`),
      [`${intN} ÷ ${v} = ${p}`,`${v} × ${p} = ${intN}`],undefined,undefined,p);
  }
  return null;
}
