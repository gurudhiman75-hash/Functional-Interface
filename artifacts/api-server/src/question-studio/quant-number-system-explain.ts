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

  // ───────────────────────── CP-006: HCF / LCM ─────────────────────────
  if (n === 70 || n === 72) {
    const xs = nums(); const h = gcdAll(xs);
    const fs = xs.map(x => `${x} = ${facStr(x)}`);
    const common = fac(h);
    return done(P(`${HCF} takes only the primes common to every number, each with its smallest power.`, `${HCF} में केवल वे अभाज्य गुणनखंड आते हैं जो सभी संख्याओं में हों, और घात सबसे छोटी ली जाती है।`, `${HCF} ਵਿੱਚ ਸਿਰਫ਼ ਉਹ ਅਭਾਜ ਗੁਣਨਖੰਡ ਆਉਂਦੇ ਹਨ ਜੋ ਸਾਰੀਆਂ ਸੰਖਿਆਵਾਂ ਵਿੱਚ ਹੋਣ, ਤੇ ਘਾਤ ਸਭ ਤੋਂ ਛੋਟੀ ਲਈ ਜਾਂਦੀ ਹੈ।`),
      [fs.join(";  "),
       P(`Common part with the smallest powers: ${facMapStr(common)} = ${h}.`, `सामान्य भाग (सबसे छोटी घात): ${facMapStr(common)} = ${h}।`, `ਸਾਂਝਾ ਹਿੱਸਾ (ਸਭ ਤੋਂ ਛੋਟੀ ਘਾਤ): ${facMapStr(common)} = ${h}।`)],
      P(`Check: ${xs.map(x => `${x} ÷ ${h} = ${x / h}`).join(", ")} — the quotients have no common factor left.`, `जाँच: ${xs.map(x => `${x} ÷ ${h} = ${x / h}`).join(", ")} — भागफलों में अब कोई उभयनिष्ठ गुणनखंड नहीं बचता।`, `ਜਾਂਚ: ${xs.map(x => `${x} ÷ ${h} = ${x / h}`).join(", ")} — ਭਾਗਫਲਾਂ ਵਿੱਚ ਹੁਣ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ ਬਚਦਾ।`),
      P(`Do not pick the smaller number or a common factor that is not the greatest.`, `छोटी संख्या या कोई ऐसा उभयनिष्ठ गुणनखंड न चुनें जो सबसे बड़ा नहीं है।`, `ਛੋਟੀ ਸੰਖਿਆ ਜਾਂ ਕੋਈ ਅਜਿਹਾ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਾ ਚੁਣੋ ਜੋ ਸਭ ਤੋਂ ਵੱਡਾ ਨਹੀਂ।`), h);
  }
  if (n === 71 || n === 73) {
    const xs = nums(); const L = lcmAll(xs);
    const fs = xs.map(x => `${x} = ${facStr(x)}`);
    const all = new Map<number, number>(); xs.forEach(x => fac(x).forEach(([p, e]) => all.set(p, Math.max(all.get(p) ?? 0, e))));
    const top = [...all.entries()].sort((a, b) => a[0] - b[0]);
    return done(P(`${LCM} takes every prime that appears, each with its highest power.`, `${LCM} में हर आने वाला अभाज्य गुणनखंड उसकी सबसे बड़ी घात के साथ लिया जाता है।`, `${LCM} ਵਿੱਚ ਹਰ ਆਉਣ ਵਾਲਾ ਅਭਾਜ ਗੁਣਨਖੰਡ ਉਸਦੀ ਸਭ ਤੋਂ ਵੱਡੀ ਘਾਤ ਨਾਲ ਲਿਆ ਜਾਂਦਾ ਹੈ।`),
      [fs.join(";  "),
       P(`Highest powers: ${facMapStr(top)} = ${L}.`, `सबसे बड़ी घातें: ${facMapStr(top)} = ${L}।`, `ਸਭ ਤੋਂ ਵੱਡੀਆਂ ਘਾਤਾਂ: ${facMapStr(top)} = ${L}।`)],
      P(`Check: ${L} ÷ ${xs.join(", ")} = ${xs.map(x => L / x).join(", ")} — all exact.`, `जाँच: ${L} ÷ ${xs.join(", ")} = ${xs.map(x => L / x).join(", ")} — सभी पूरे भाग।`, `ਜਾਂਚ: ${L} ÷ ${xs.join(", ")} = ${xs.map(x => L / x).join(", ")} — ਸਾਰੇ ਪੂਰੇ ਭਾਗ।`),
      P(`The LCM must be a multiple of the largest number, so it cannot be smaller than ${Math.max(...xs)}.`, `लघुत्तम समापवर्त्य सबसे बड़ी संख्या का गुणज होता है, इसलिए यह ${Math.max(...xs)} से छोटा नहीं हो सकता।`, `ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ਸਭ ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ ਦਾ ਗੁਣਜ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ${Math.max(...xs)} ਤੋਂ ਛੋਟਾ ਨਹੀਂ ਹੋ ਸਕਦਾ।`), L);
  }
  if (n === 74) {
    const rows = s.rows as any[]; const last = rows[rows.length - 1]; const h = num(last.divisor);
    return done(P(`In Euclid's division ladder the last non-zero remainder is the HCF.`, `यूक्लिड की भाग-सीढ़ी में अंतिम शून्येतर शेष ही महत्तम समापवर्तक होता है।`, `ਯੂਕਲਿਡ ਦੀ ਭਾਗ-ਪੌੜੀ ਵਿੱਚ ਆਖ਼ਰੀ ਗੈਰ-ਸਿਫ਼ਰ ਬਾਕੀ ਹੀ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ਹੁੰਦਾ ਹੈ।`),
      [rows.map((r, i) => `${P("Step", "चरण", "ਪੜਾਅ")} ${i + 1}: ${r.dividend} = ${r.divisor} × ${r.quotient} + ${r.remainder}`).join("\n"),
       P(`The remainder becomes 0 at the last step, and the divisor there is ${h}.`, `अंतिम चरण में शेष 0 हो जाता है और उस चरण का भाजक ${h} है।`, `ਆਖ਼ਰੀ ਪੜਾਅ ਵਿੱਚ ਬਾਕੀ 0 ਹੋ ਜਾਂਦਾ ਹੈ ਅਤੇ ਉਸ ਪੜਾਅ ਦਾ ਭਾਜਕ ${h} ਹੈ।`)],
      P(`Read the last divisor, not the last quotient.`, `अंतिम भाजक पढ़ें, अंतिम भागफल नहीं।`, `ਆਖ਼ਰੀ ਭਾਜਕ ਪੜ੍ਹੋ, ਆਖ਼ਰੀ ਭਾਗਫਲ ਨਹੀਂ।`), undefined, h);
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
    const h = num(s.hcf), L = num(s.lcm); const q = L / h; if (!Number.isInteger(q)) return null;
    const f = fac(q); const count = q === 1 ? 1 : 2 ** (f.length - 1);
    return done(P(`Write the numbers as ${h === 1 ? "" : h}x and ${h === 1 ? "" : h}y with x, y co-prime and xy = LCM ÷ HCF.`, `संख्याओं को ${h === 1 ? "" : h}x और ${h === 1 ? "" : h}y लिखें, जहाँ x, y सह-अभाज्य हों और xy = लघुत्तम समापवर्त्य ÷ महत्तम समापवर्तक।`, `ਸੰਖਿਆਵਾਂ ਨੂੰ ${h === 1 ? "" : h}x ਅਤੇ ${h === 1 ? "" : h}y ਲਿਖੋ, ਜਿੱਥੇ x, y ਆਪਸੀ ਅਭਾਜ ਹੋਣ ਅਤੇ xy = ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ÷ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ।`),
      [`xy = ${L} ÷ ${h} = ${q} = ${facStr(q)}`,
       P(`Co-prime x, y: each prime power of ${q} goes wholly to x or wholly to y. With ${f.length} distinct prime(s), that gives 2^${f.length} ordered splits, so 2^${Math.max(f.length - 1, 0)} = ${count} unordered pairs.`, `सह-अभाज्य x, y के लिए ${q} की हर अभाज्य घात पूरी x में या पूरी y में जाती है। ${f.length} भिन्न अभाज्य होने पर क्रमित विभाजन 2^${f.length} होते हैं, अतः अक्रमित जोड़ियाँ 2^${Math.max(f.length - 1, 0)} = ${count}।`, `ਆਪਸੀ ਅਭਾਜ x, y ਲਈ ${q} ਦੀ ਹਰ ਅਭਾਜ ਘਾਤ ਪੂਰੀ x ਵਿੱਚ ਜਾਂ ਪੂਰੀ y ਵਿੱਚ ਜਾਂਦੀ ਹੈ। ${f.length} ਵੱਖਰੇ ਅਭਾਜ ਹੋਣ 'ਤੇ ਕ੍ਰਮਵਾਰ ਵੰਡ 2^${f.length} ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਬਿਨਾਂ ਕ੍ਰਮ ਜੋੜੀਆਂ 2^${Math.max(f.length - 1, 0)} = ${count}।`)],
      P(`Count distinct primes of the quotient, then use 2^(k−1) for unordered pairs.`, `भागफल के भिन्न अभाज्य गिनें, फिर अक्रमित जोड़ियों के लिए 2^(k−1) लगाएँ।`, `ਭਾਗਫਲ ਦੇ ਵੱਖਰੇ ਅਭਾਜ ਗਿਣੋ, ਫਿਰ ਬਿਨਾਂ ਕ੍ਰਮ ਜੋੜੀਆਂ ਲਈ 2^(k−1) ਵਰਤੋ।`),
      P(`Do not split one prime power between x and y — they would no longer be co-prime.`, `एक अभाज्य घात को x और y में न बाँटें — तब वे सह-अभाज्य नहीं रहेंगी।`, `ਇੱਕ ਅਭਾਜ ਘਾਤ ਨੂੰ x ਅਤੇ y ਵਿੱਚ ਨਾ ਵੰਡੋ — ਫਿਰ ਉਹ ਆਪਸੀ ਅਭਾਜ ਨਹੀਂ ਰਹਿਣਗੇ।`), count);
  }
  if (n === 80 || n === 81) {
    const key = n === 80 ? "values" : "intervals"; const xs = nums(key); const unit = s.unit ?? "";
    const r = n === 80 ? gcdAll(xs) : lcmAll(xs);
    return done(n === 80
      ? P(`"Equal, largest, no waste" means the HCF of the lengths.`, `"बराबर, सबसे बड़े, बिना शेष" का अर्थ है लंबाइयों का महत्तम समापवर्तक।`, `"ਬਰਾਬਰ, ਸਭ ਤੋਂ ਵੱਡੇ, ਬਿਨਾਂ ਬਚਤ" ਦਾ ਅਰਥ ਹੈ ਲੰਬਾਈਆਂ ਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ।`)
      : P(`"Together again" means the LCM of the intervals — the first common multiple.`, `"फिर साथ" का अर्थ है अंतरालों का लघुत्तम समापवर्त्य — पहला उभयनिष्ठ गुणज।`, `"ਮੁੜ ਇਕੱਠੇ" ਦਾ ਅਰਥ ਹੈ ਅੰਤਰਾਲਾਂ ਦਾ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ — ਪਹਿਲਾ ਸਾਂਝਾ ਗੁਣਜ।`),
      [xs.map(x => `${x} = ${facStr(x)}`).join(";  "),
       n === 80 ? P(`${HCF} = ${r}, so each portion is ${r} ${unit}.`, `महत्तम समापवर्तक = ${r}, इसलिए प्रत्येक भाग ${r} ${unit} का है।`, `ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ = ${r}, ਇਸ ਲਈ ਹਰ ਹਿੱਸਾ ${r} ${unit} ਦਾ ਹੈ।`)
               : P(`${LCM} = ${r}, so they next coincide after ${r} ${unit}.`, `लघुत्तम समापवर्त्य = ${r}, इसलिए वे अगली बार ${r} ${unit} बाद साथ होंगी।`, `ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ = ${r}, ਇਸ ਲਈ ਉਹ ਅਗਲੀ ਵਾਰ ${r} ${unit} ਬਾਅਦ ਇਕੱਠੀਆਂ ਹੋਣਗੀਆਂ।`)],
      n === 80 ? P(`Check: ${xs.map(x => `${x} ÷ ${r} = ${x / r}`).join(", ")} pieces — all whole numbers.`, `जाँच: ${xs.map(x => `${x} ÷ ${r} = ${x / r}`).join(", ")} भाग — सभी पूर्ण संख्याएँ।`, `ਜਾਂਚ: ${xs.map(x => `${x} ÷ ${r} = ${x / r}`).join(", ")} ਹਿੱਸੇ — ਸਾਰੇ ਪੂਰਨ ਅੰਕ।`) : undefined,
      n === 80 ? P(`Do not use the LCM here: a piece cannot be longer than the shortest length.`, `यहाँ लघुत्तम समापवर्त्य न लें: कोई भाग सबसे छोटी लंबाई से बड़ा नहीं हो सकता।`, `ਇੱਥੇ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ਨਾ ਲਓ: ਕੋਈ ਹਿੱਸਾ ਸਭ ਤੋਂ ਛੋਟੀ ਲੰਬਾਈ ਤੋਂ ਵੱਡਾ ਨਹੀਂ ਹੋ ਸਕਦਾ।`)
              : P(`Time 0 is the starting moment; the question asks for the next meeting, so take the first positive common multiple.`, `समय 0 शुरुआती क्षण है; प्रश्न अगली बार पूछता है, इसलिए पहला धनात्मक उभयनिष्ठ गुणज लें।`, `ਸਮਾਂ 0 ਸ਼ੁਰੂਆਤੀ ਪਲ ਹੈ; ਸਵਾਲ ਅਗਲੀ ਵਾਰ ਪੁੱਛਦਾ ਹੈ, ਇਸ ਲਈ ਪਹਿਲਾ ਧਨਾਤਮਕ ਸਾਂਝਾ ਗੁਣਜ ਲਓ।`), r);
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
    if (mode === 1) { const t = [num(s.a), num(s.b), num(s.c)]; const g = gcdAll(t), L = lcmAll(t), pr = t[0] * t[1] * t[2]; if (g * L === pr) return null;
      return done(P(`HCF × LCM = product holds only for two numbers. For three numbers, test a case.`, `महत्तम समापवर्तक × लघुत्तम समापवर्त्य = गुणनफल केवल दो संख्याओं के लिए सत्य है। तीन संख्याओं के लिए एक उदाहरण जाँचें।`, `ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ × ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ = ਗੁਣਨਫਲ ਸਿਰਫ਼ ਦੋ ਸੰਖਿਆਵਾਂ ਲਈ ਸੱਚ ਹੈ। ਤਿੰਨ ਸੰਖਿਆਵਾਂ ਲਈ ਇੱਕ ਉਦਾਹਰਣ ਜਾਂਚੋ।`),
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
    return done(P(`The lights flash together at multiples of the LCM of their intervals.`, `बत्तियाँ अपने अंतरालों के लघुत्तम समापवर्त्य के गुणजों पर साथ चमकती हैं।`, `ਬੱਤੀਆਂ ਆਪਣੇ ਅੰਤਰਾਲਾਂ ਦੇ ਲਘੁਤਮ ਸਾਂਝੇ ਗੁਣਜ ਦੇ ਗੁਣਜਾਂ 'ਤੇ ਇਕੱਠੀਆਂ ਚਮਕਦੀਆਂ ਹਨ।`),
      [`${LCM}(${xs.join(", ")}) = ${L}`, P(`Together at ${L}, ${2 * L}, ${3 * L}, … up to ${D}: ${D} ÷ ${L} = ${cnt} (whole part).`, `साथ में ${L}, ${2 * L}, ${3 * L}, … पर, ${D} तक: ${D} ÷ ${L} = ${cnt} (पूर्णांक भाग)।`, `ਇਕੱਠੇ ${L}, ${2 * L}, ${3 * L}, … 'ਤੇ, ${D} ਤੱਕ: ${D} ÷ ${L} = ${cnt} (ਪੂਰਨ ਅੰਕ ਹਿੱਸਾ)।`)],
      P(`Time 0 is not counted because the question says "after time 0"; the next one is at ${L}.`, `समय 0 नहीं गिना जाता क्योंकि प्रश्न में "समय 0 के बाद" है; अगली बार ${L} पर होगी।`, `ਸਮਾਂ 0 ਨਹੀਂ ਗਿਣਿਆ ਜਾਂਦਾ ਕਿਉਂਕਿ ਸਵਾਲ ਵਿੱਚ "ਸਮਾਂ 0 ਤੋਂ ਬਾਅਦ" ਹੈ; ਅਗਲੀ ਵਾਰ ${L} 'ਤੇ ਹੋਵੇਗੀ।`),
      P(`Do not add 1 for time 0 and do not round the quotient up.`, `समय 0 के लिए 1 न जोड़ें और भागफल को ऊपर न पूरा करें।`, `ਸਮਾਂ 0 ਲਈ 1 ਨਾ ਜੋੜੋ ਅਤੇ ਭਾਗਫਲ ਨੂੰ ਉੱਪਰ ਨਾ ਪੂਰਾ ਕਰੋ।`), cnt);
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
    const rv = resolve(divCount, 1); if (!rv) return null;
    return done(P(`Each prime power p^e contributes (e + 1) choices of exponent: 0, 1, …, e.`, `हर अभाज्य घात p^e से घातांक के (e + 1) विकल्प मिलते हैं: 0, 1, …, e।`, `ਹਰ ਅਭਾਜ ਘਾਤ p^e ਤੋਂ ਘਾਤ-ਅੰਕ ਦੇ (e + 1) ਵਿਕਲਪ ਮਿਲਦੇ ਹਨ: 0, 1, …, e।`),
      [`n = ${nStr}`, `${P("Number of divisors", "भाजकों की संख्या", "ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ")} = ${fs.map(([, e]) => `(${e} + 1)`).join(" × ")} = ${fs.map(([, e]) => e + 1).join(" × ")} = ${divCount}`, ...(rv.proper ? [properLine(1, "count"), `${divCount} − 1 = ${rv.v}`] : [])],
      P(`Add 1 to each power and multiply — no need to find n.`, `हर घात में 1 जोड़कर गुणा करें — n निकालने की जरूरत नहीं।`, `ਹਰ ਘਾਤ ਵਿੱਚ 1 ਜੋੜ ਕੇ ਗੁਣਾ ਕਰੋ — n ਕੱਢਣ ਦੀ ਲੋੜ ਨਹੀਂ।`),
      P(`Using the power itself (${fs.map(f => f[1]).join(" × ")}) instead of power + 1 is the usual error.`, `घात + 1 की जगह घात (${fs.map(f => f[1]).join(" × ")}) लेना आम गलती है।`, `ਘਾਤ + 1 ਦੀ ਥਾਂ ਘਾਤ (${fs.map(f => f[1]).join(" × ")}) ਲੈਣਾ ਆਮ ਗਲਤੀ ਹੈ।`), rv.v);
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
    return done(P(`Divisors pair up as (d, n ÷ d), each pair multiplying to n. With d(n) divisors there are d(n) ÷ 2 pairs.`, `भाजक (d, n ÷ d) की जोड़ियों में आते हैं, हर जोड़ी का गुणनफल n है। d(n) भाजकों से d(n) ÷ 2 जोड़ियाँ बनती हैं।`, `ਭਾਜਕ (d, n ÷ d) ਦੀਆਂ ਜੋੜੀਆਂ ਵਿੱਚ ਆਉਂਦੇ ਹਨ, ਹਰ ਜੋੜੀ ਦਾ ਗੁਣਨਫਲ n ਹੈ। d(n) ਭਾਜਕਾਂ ਤੋਂ d(n) ÷ 2 ਜੋੜੀਆਂ ਬਣਦੀਆਂ ਹਨ।`),
      [`n = ${nStr},  d(n) = ${fs.map(([, e]) => `(${e} + 1)`).join(" × ")} = ${d}`,
       sq ? P(`Every exponent is even, so n is a perfect square and √n pairs with itself: ${(d - 1) / 2} full pairs plus the single divisor √n.`, `हर घात सम है, इसलिए n पूर्ण वर्ग है और √n अपने साथ ही जोड़ी बनाता है: ${(d - 1) / 2} पूरी जोड़ियाँ और एक अकेला भाजक √n।`, `ਹਰ ਘਾਤ ਜਿਸਤ ਹੈ, ਇਸ ਲਈ n ਪੂਰਨ ਵਰਗ ਹੈ ਅਤੇ √n ਆਪਣੇ ਨਾਲ ਹੀ ਜੋੜੀ ਬਣਾਉਂਦਾ ਹੈ: ${(d - 1) / 2} ਪੂਰੀਆਂ ਜੋੜੀਆਂ ਅਤੇ ਇੱਕ ਇਕੱਲਾ ਭਾਜਕ √n।`)
          : P(`n is not a perfect square, so all ${d} divisors form ${d / 2} pairs.`, `n पूर्ण वर्ग नहीं है, इसलिए सभी ${d} भाजक ${d / 2} जोड़ियाँ बनाते हैं।`, `n ਪੂਰਨ ਵਰਗ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਸਾਰੇ ${d} ਭਾਜਕ ${d / 2} ਜੋੜੀਆਂ ਬਣਾਉਂਦੇ ਹਨ।`),
       sq ? `${P("Product", "गुणनफल", "ਗੁਣਨਫਲ")} = n^${ex} × √n` : `${P("Product", "गुणनफल", "ਗੁਣਨਫਲ")} = n^${ex}`],
      P(`Check the parity of d(n): even → n^(d/2); odd (perfect square) → n^((d−1)/2) × √n.`, `d(n) की समता देखें: सम → n^(d/2); विषम (पूर्ण वर्ग) → n^((d−1)/2) × √n।`, `d(n) ਦੀ ਸਮਤਾ ਵੇਖੋ: ਜਿਸਤ → n^(d/2); ਟਾਂਕ (ਪੂਰਨ ਵਰਗ) → n^((d−1)/2) × √n।`),
      sq ? P(`Writing n^(${d}/2) is not an option here because ${d} is odd.`, `यहाँ n^(${d}/2) लिखना सही नहीं क्योंकि ${d} विषम है।`, `ਇੱਥੇ n^(${d}/2) ਲਿਖਣਾ ਸਹੀ ਨਹੀਂ ਕਿਉਂਕਿ ${d} ਟਾਂਕ ਹੈ।`) : undefined);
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
      ODD_DIVISORS: [`${odd.map(([, e]) => `(${e} + 1)`).join(" × ") || "1"} (ignore the prime 2)`, "2 को छोड़कर (घात + 1) का गुणनफल", "2 ਨੂੰ ਛੱਡ ਕੇ (ਘਾਤ + 1) ਦਾ ਗੁਣਨਫਲ"],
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
      const per = fl.map(([pp, e]) => `${pp}${sup(e)} = (${pp}${sup(e / k)})${sup(k)}`).join(",  ");
      return done(ruleK, [`${v} = ${fstr(fl)}`, per, `${v} = (${fl.map(([pp, e]) => pp ** BigInt(e / k)).join(" × ")})${sup(k)} = ${kth(root)}`,
        P(`The other options lie just above ${v}, strictly between ${kth(root)} and ${kth(root + 1n)} = ${(root + 1n) ** BigInt(k)}, so they cannot be ${KN}s.`, `अन्य विकल्प ${v} से ठीक ऊपर हैं, ${kth(root)} और ${kth(root + 1n)} = ${(root + 1n) ** BigInt(k)} के बीच, इसलिए वे ${KN} नहीं हो सकते।`, `ਹੋਰ ਵਿਕਲਪ ${v} ਤੋਂ ਠੀਕ ਉੱਪਰ ਹਨ, ${kth(root)} ਅਤੇ ${kth(root + 1n)} = ${(root + 1n) ** BigInt(k)} ਦੇ ਵਿਚਕਾਰ, ਇਸ ਲਈ ਉਹ ${KN} ਨਹੀਂ ਹੋ ਸਕਦੇ।`)],
        P(`Check the last digit and the cube roots of nearby values before factorising everything.`, `सब कुछ गुणनखंड करने से पहले अंतिम अंक और आसपास के घनों की जाँच करें।`, `ਸਭ ਕੁਝ ਗੁਣਨਖੰਡ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਆਖ਼ਰੀ ਅੰਕ ਅਤੇ ਆਸ-ਪਾਸ ਦੇ ਘਣਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।`));
    }
    if (n === 227 && s.value !== undefined) {
      const v = B(s.value); const r = iroot(v, k); const exact = r ** BigInt(k) === v; const a = exact ? String(r) : "NO";
      if (exact ? !sameBig(r) : !/NO_INTEGER_ROOT|No integer|कोई|ਕੋਈ/i.test(String(answer))) return null;
      const absr = r < 0n ? -r : r;
      return done(P(`The k-th root of a negative number exists as an integer only for odd k, and then it is negative.`, `ऋणात्मक संख्या का पूर्णांक मूल केवल विषम k के लिए होता है, और वह ऋणात्मक होता है।`, `ਰਿਣਾਤਮਕ ਸੰਖਿਆ ਦਾ ਪੂਰਨ ਅੰਕ ਮੂਲ ਸਿਰਫ਼ ਟਾਂਕ k ਲਈ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਉਹ ਰਿਣਾਤਮਕ ਹੁੰਦਾ ਹੈ।`),
        exact ? [P(`Ignore the sign first: |${v}| lies between ${absr - 1n}${sup(k)} and ${absr + 1n}${sup(k)}, and ${kth(absr)} = ${absr ** BigInt(k)}.`, `पहले चिह्न छोड़ें: |${v}|, ${absr - 1n}${sup(k)} और ${absr + 1n}${sup(k)} के बीच है, और ${kth(absr)} = ${absr ** BigInt(k)}।`, `ਪਹਿਲਾਂ ਚਿੰਨ੍ਹ ਛੱਡੋ: |${v}|, ${absr - 1n}${sup(k)} ਅਤੇ ${absr + 1n}${sup(k)} ਦੇ ਵਿਚਕਾਰ ਹੈ, ਅਤੇ ${kth(absr)} = ${absr ** BigInt(k)}।`),
                 v < 0n ? P(`Odd root of a negative number is negative: root = −${absr} = ${r}.`, `ऋणात्मक संख्या का विषम मूल ऋणात्मक होता है: मूल = −${absr} = ${r}।`, `ਰਿਣਾਤਮਕ ਸੰਖਿਆ ਦਾ ਟਾਂਕ ਮੂਲ ਰਿਣਾਤਮਕ ਹੁੰਦਾ ਹੈ: ਮੂਲ = −${absr} = ${r}।`) : P(`So the root is ${r}.`, `अतः मूल ${r} है।`, `ਇਸ ਲਈ ਮੂਲ ${r} ਹੈ।`)]
              : [P(`|${v}| lies strictly between ${absr}${sup(k)} = ${absr ** BigInt(k)} and ${absr + 1n}${sup(k)} = ${(absr + 1n) ** BigInt(k)}, so it is not a perfect power of that degree.`, `|${v}|, ${absr}${sup(k)} = ${absr ** BigInt(k)} और ${absr + 1n}${sup(k)} = ${(absr + 1n) ** BigInt(k)} के ठीक बीच है, इसलिए यह उस घात का पूर्ण मान नहीं है।`, `|${v}|, ${absr}${sup(k)} = ${absr ** BigInt(k)} ਅਤੇ ${absr + 1n}${sup(k)} = ${(absr + 1n) ** BigInt(k)} ਦੇ ਠੀਕ ਵਿਚਕਾਰ ਹੈ, ਇਸ ਲਈ ਇਹ ਉਸ ਘਾਤ ਦਾ ਪੂਰਨ ਮੁੱਲ ਨਹੀਂ।`)],
        P(`Use the last digit to guess the root, then confirm by cubing.`, `अंतिम अंक से मूल का अनुमान लगाएँ, फिर घन करके पुष्टि करें।`, `ਆਖ਼ਰੀ ਅੰਕ ਤੋਂ ਮੂਲ ਦਾ ਅੰਦਾਜ਼ਾ ਲਗਾਓ, ਫਿਰ ਘਣ ਕਰਕੇ ਪੁਸ਼ਟੀ ਕਰੋ।`),
        P(`Do not drop the minus sign for an odd root.`, `विषम मूल में ऋण चिह्न न छोड़ें।`, `ਟਾਂਕ ਮੂਲ ਵਿੱਚ ਘਟਾਓ ਦਾ ਚਿੰਨ੍ਹ ਨਾ ਛੱਡੋ।`));
    }
    if ((n === 228 || n === 236) && fl.length) {
      const need = fl.map(([pp, e]) => ({ pp, e, add: (k - (e % k)) % k })); const mult = need.reduce((t, x) => t * bpow(x.pp, x.add), 1n); const val = B(s.value);
      if (prod(fl) !== val) return null; const res = n === 228 ? mult : val * mult;
      if (!sameBig(res)) return null;
      const tab = need.map(x => P(`${x.pp}${sup(x.e)}: exponent ${x.e} → remainder ${x.e % k} on dividing by ${k}; needs ${x.add} more`, `${x.pp}${sup(x.e)}: घात ${x.e} → ${k} से भाग देने पर शेष ${x.e % k}; ${x.add} और चाहिए`, `${x.pp}${sup(x.e)}: ਘਾਤ ${x.e} → ${k} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ${x.e % k}; ${x.add} ਹੋਰ ਚਾਹੀਦੇ`)).join("\n");
      const mfs = need.filter(x => x.add > 0).map(x => `${x.pp}${sup(x.add)}`).join(" × ") || "1";
      return done(P(`Factorise the number; for each prime, raise the exponent to the next multiple of ${k}. The extra primes give the least multiplier.`, `संख्या का गुणनखंड करें; हर अभाज्य की घात को ${k} के अगले गुणज तक बढ़ाएँ। अतिरिक्त अभाज्य ही सबसे छोटा गुणक देते हैं।`, `ਸੰਖਿਆ ਦਾ ਗੁਣਨਖੰਡ ਕਰੋ; ਹਰ ਅਭਾਜ ਦੀ ਘਾਤ ਨੂੰ ${k} ਦੇ ਅਗਲੇ ਗੁਣਜ ਤੱਕ ਵਧਾਓ। ਵਾਧੂ ਅਭਾਜ ਹੀ ਸਭ ਤੋਂ ਛੋਟਾ ਗੁਣਕ ਦਿੰਦੇ ਹਨ।`),
        [`${val} = ${fstr(fl)}`, tab, P(`Least multiplier = ${mfs} = ${mult}.`, `सबसे छोटा गुणक = ${mfs} = ${mult}।`, `ਸਭ ਤੋਂ ਛੋਟਾ ਗੁਣਕ = ${mfs} = ${mult}।`),
         ...(n === 236 ? [P(`Least multiple = ${val} × ${mult} = ${res}.`, `सबसे छोटा गुणज = ${val} × ${mult} = ${res}।`, `ਸਭ ਤੋਂ ਛੋਟਾ ਗੁਣਜ = ${val} × ${mult} = ${res}।`)] : [])],
        P(`Only exponents that are not already multiples of ${k} need extra primes.`, `केवल वही घातें जो पहले से ${k} की गुणज नहीं हैं, अतिरिक्त अभाज्य माँगती हैं।`, `ਸਿਰਫ਼ ਉਹੀ ਘਾਤਾਂ ਜੋ ਪਹਿਲਾਂ ਤੋਂ ${k} ਦੀਆਂ ਗੁਣਜ ਨਹੀਂ, ਵਾਧੂ ਅਭਾਜ ਮੰਗਦੀਆਂ ਹਨ।`),
        P(`Do not multiply by the whole remaining factor — only the missing powers.`, `पूरे शेष गुणनखंड से गुणा न करें — केवल कमी वाली घातों से।`, `ਪੂਰੇ ਬਾਕੀ ਗੁਣਨਖੰਡ ਨਾਲ ਗੁਣਾ ਨਾ ਕਰੋ — ਸਿਰਫ਼ ਘਾਟ ਵਾਲੀਆਂ ਘਾਤਾਂ ਨਾਲ।`));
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
      return done(P(`${KN}s in an interval are the k-th powers of consecutive integers, so find the smallest and largest roots inside it.`, `किसी अंतराल में ${KN} क्रमागत पूर्णांकों की ${k}वीं घातें होती हैं, इसलिए अंतराल के भीतर सबसे छोटा और सबसे बड़ा मूल ढूँढें।`, `ਕਿਸੇ ਅੰਤਰਾਲ ਵਿੱਚ ${kn[2]} ਲਗਾਤਾਰ ਪੂਰਨ ਅੰਕਾਂ ਦੀਆਂ ${k}ਵੀਂ ਘਾਤਾਂ ਹੁੰਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਅੰਤਰਾਲ ਦੇ ਅੰਦਰ ਸਭ ਤੋਂ ਛੋਟਾ ਅਤੇ ਸਭ ਤੋਂ ਵੱਡਾ ਮੂਲ ਲੱਭੋ।`),
        [P(`Smallest: ${a - 1n}${sup(k)} = ${(a - 1n) ** BigInt(k)} < ${lo} ≤ ${kth(a)} = ${a ** BigInt(k)}, so the first root is ${a}.`, `सबसे छोटा: ${a - 1n}${sup(k)} = ${(a - 1n) ** BigInt(k)} < ${lo} ≤ ${kth(a)} = ${a ** BigInt(k)}, अतः पहला मूल ${a}।`, `ਸਭ ਤੋਂ ਛੋਟਾ: ${a - 1n}${sup(k)} = ${(a - 1n) ** BigInt(k)} < ${lo} ≤ ${kth(a)} = ${a ** BigInt(k)}, ਇਸ ਲਈ ਪਹਿਲਾ ਮੂਲ ${a}।`),
         P(`Largest: ${kth(b)} = ${b ** BigInt(k)} ≤ ${hi} < ${b + 1n}${sup(k)} = ${(b + 1n) ** BigInt(k)}, so the last root is ${b}.`, `सबसे बड़ा: ${kth(b)} = ${b ** BigInt(k)} ≤ ${hi} < ${b + 1n}${sup(k)} = ${(b + 1n) ** BigInt(k)}, अतः अंतिम मूल ${b}।`, `ਸਭ ਤੋਂ ਵੱਡਾ: ${kth(b)} = ${b ** BigInt(k)} ≤ ${hi} < ${b + 1n}${sup(k)} = ${(b + 1n) ** BigInt(k)}, ਇਸ ਲਈ ਆਖ਼ਰੀ ਮੂਲ ${b}।`),
         P(`Count = ${b} − ${a} + 1 = ${cnt}.`, `गिनती = ${b} − ${a} + 1 = ${cnt}।`, `ਗਿਣਤੀ = ${b} − ${a} + 1 = ${cnt}।`)],
        P(`Count = (last root − first root) + 1.`, `गिनती = (अंतिम मूल − पहला मूल) + 1।`, `ਗਿਣਤੀ = (ਆਖ਼ਰੀ ਮੂਲ − ਪਹਿਲਾ ਮੂਲ) + 1।`),
        P(`Round the first root UP and the last root DOWN; both ends are included.`, `पहले मूल को ऊपर और अंतिम मूल को नीचे पूर्ण करें; दोनों सिरे शामिल हैं।`, `ਪਹਿਲੇ ਮੂਲ ਨੂੰ ਉੱਪਰ ਅਤੇ ਆਖ਼ਰੀ ਮੂਲ ਨੂੰ ਹੇਠਾਂ ਪੂਰਾ ਕਰੋ; ਦੋਵੇਂ ਸਿਰੇ ਸ਼ਾਮਲ ਹਨ।`));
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





  // ───────────────────────── CP-007: division algorithm and remainders ─────────────────────────
  if (n >= 98 && n <= 123 && s.task !== undefined) {
    const task = String(s.task); const dg = () => (String(answer).match(/\d+/g) ?? []).map(Number); const md = (a: number, m: number) => ((a % m) + m) % m;
    const rule = P(`Division rule: dividend = divisor × quotient + remainder, and the remainder is always less than the divisor.`, `भाग का नियम: भाज्य = भाजक × भागफल + शेष, और शेष सदैव भाजक से छोटा होता है।`, `ਭਾਗ ਦਾ ਨਿਯਮ: ਭਾਜ = ਭਾਜਕ × ਭਾਗਫਲ + ਬਾਕੀ, ਅਤੇ ਬਾਕੀ ਹਮੇਸ਼ਾ ਭਾਜਕ ਤੋਂ ਛੋਟਾ ਹੁੰਦਾ ਹੈ।`);
    const remTrap = P(`The remainder must be smaller than the divisor — a remainder equal to or larger than the divisor means the quotient is too small.`, `शेष भाजक से छोटा होना चाहिए — शेष भाजक के बराबर या अधिक हो तो भागफल बहुत छोटा लिया गया है।`, `ਬਾਕੀ ਭਾਜਕ ਤੋਂ ਛੋਟਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ — ਬਾਕੀ ਭਾਜਕ ਦੇ ਬਰਾਬਰ ਜਾਂ ਵੱਧ ਹੋਵੇ ਤਾਂ ਭਾਗਫਲ ਬਹੁਤ ਛੋਟਾ ਲਿਆ ਗਿਆ ਹੈ।`);
    const setT = (xs: number[]) => xs.length ? `{${xs.join(", ")}}` : "∅";
    if (task === "REMAINDER_FROM_STATE") { const D = num(s.dividend), d = num(s.divisor), q = num(s.quotient); return done(rule, [`${d} × ${q} = ${d * q}`, `${D} − ${d * q} = ${D - d * q}`], P(`Remainder = dividend − divisor × quotient.`, `शेष = भाज्य − भाजक × भागफल।`, `ਬਾਕੀ = ਭਾਜ − ਭਾਜਕ × ਭਾਗਫਲ।`), remTrap, D - d * q); }
    if (task === "DIVIDEND_FROM_STATE") { const d = num(s.divisor), q = num(s.quotient), r = num(s.remainder); return done(rule, [`${d} × ${q} = ${d * q}`, `${d * q} + ${r} = ${d * q + r}`], P(`Multiply first, then add the remainder.`, `पहले गुणा करें, फिर शेष जोड़ें।`, `ਪਹਿਲਾਂ ਗੁਣਾ ਕਰੋ, ਫਿਰ ਬਾਕੀ ਜੋੜੋ।`), P(`Do not forget to add the remainder.`, `शेष जोड़ना न भूलें।`, `ਬਾਕੀ ਜੋੜਨਾ ਨਾ ਭੁੱਲੋ।`), d * q + r); }
    if (task === "DIVISOR_FROM_STATE") { const D = num(s.dividend), q = num(s.quotient), r = num(s.remainder); return done(rule, [`${D} − ${r} = ${D - r}`, `${D - r} ÷ ${q} = ${(D - r) / q}`], P(`Remove the remainder first; what is left is divisor × quotient.`, `पहले शेष हटाएँ; जो बचे वह भाजक × भागफल है।`, `ਪਹਿਲਾਂ ਬਾਕੀ ਹਟਾਓ; ਜੋ ਬਚੇ ਉਹ ਭਾਜਕ × ਭਾਗਫਲ ਹੈ।`), P(`Divide ${D - r}, not ${D}, by the quotient.`, `भागफल से ${D} नहीं, ${D - r} को भाग दें।`, `ਭਾਗਫਲ ਨਾਲ ${D} ਨਹੀਂ, ${D - r} ਨੂੰ ਭਾਗ ਦਿਓ।`), (D - r) / q); }
    if (task === "QUOTIENT_FROM_STATE") { const D = num(s.dividend), d = num(s.divisor), r = num(s.remainder); return done(rule, [`${D} − ${r} = ${D - r}`, `${D - r} ÷ ${d} = ${(D - r) / d}`], P(`Remove the remainder first, then divide exactly.`, `पहले शेष हटाएँ, फिर पूरा भाग दें।`, `ਪਹਿਲਾਂ ਬਾਕੀ ਹਟਾਓ, ਫਿਰ ਪੂਰਾ ਭਾਗ ਦਿਓ।`), undefined, (D - r) / d); }
    if (task === "SELECT_VALID_STATE") { const g = dg(); if (g.length < 4 || g[1] * g[2] + g[3] !== g[0] || g[3] >= g[1]) return null; return done(rule, [`${g[1]} × ${g[2]} + ${g[3]} = ${g[0]}  ✓`, P(`Remainder ${g[3]} < divisor ${g[1]} ✓`, `शेष ${g[3]} < भाजक ${g[1]} ✓`, `ਬਾਕੀ ${g[3]} < ਭਾਜਕ ${g[1]} ✓`)], P(`Check both: the equation must hold AND the remainder must be smaller than the divisor.`, `दोनों जाँचें: समीकरण सही हो और शेष भाजक से छोटा हो।`, `ਦੋਵੇਂ ਜਾਂਚੋ: ਸਮੀਕਰਨ ਠੀਕ ਹੋਵੇ ਅਤੇ ਬਾਕੀ ਭਾਜਕ ਤੋਂ ਛੋਟਾ ਹੋਵੇ।`), remTrap); }
    if (task === "DIFFERENCE_REMAINDER" || task === "SUM_REMAINDER" || task === "PRODUCT_REMAINDER") { const d = num(s.divisor), a = num(s.remainderA), b = num(s.remainderB); const raw = task === "DIFFERENCE_REMAINDER" ? a - b : task === "SUM_REMAINDER" ? a + b : a * b; const r = md(raw, d); const op = task === "DIFFERENCE_REMAINDER" ? "−" : task === "SUM_REMAINDER" ? "+" : "×";
      return done(P(`The remainder of a ${task === "SUM_REMAINDER" ? "sum" : task === "PRODUCT_REMAINDER" ? "product" : "difference"} equals the remainder of the ${task === "SUM_REMAINDER" ? "sum" : task === "PRODUCT_REMAINDER" ? "product" : "difference"} of the remainders.`, `${task === "SUM_REMAINDER" ? "योग" : task === "PRODUCT_REMAINDER" ? "गुणनफल" : "अंतर"} का शेष, शेषों के ${task === "SUM_REMAINDER" ? "योग" : task === "PRODUCT_REMAINDER" ? "गुणनफल" : "अंतर"} के शेष के बराबर होता है।`, `${task === "SUM_REMAINDER" ? "ਜੋੜ" : task === "PRODUCT_REMAINDER" ? "ਗੁਣਨਫਲ" : "ਫ਼ਰਕ"} ਦਾ ਬਾਕੀ, ਬਾਕੀਆਂ ਦੇ ${task === "SUM_REMAINDER" ? "ਜੋੜ" : task === "PRODUCT_REMAINDER" ? "ਗੁਣਨਫਲ" : "ਫ਼ਰਕ"} ਦੇ ਬਾਕੀ ਦੇ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ।`),
        [`${a} ${op} ${b} = ${raw}`, raw < 0 ? P(`${raw} is negative: add ${d} → ${raw + d}.`, `${raw} ऋणात्मक है: ${d} जोड़ें → ${raw + d}।`, `${raw} ਰਿਣਾਤਮਕ ਹੈ: ${d} ਜੋੜੋ → ${raw + d}।`) : raw >= d ? P(`${raw} ÷ ${d} leaves remainder ${r}.`, `${raw} ÷ ${d} का शेष ${r}।`, `${raw} ÷ ${d} ਦਾ ਬਾਕੀ ${r}।`) : P(`${raw} is already less than ${d}.`, `${raw}, ${d} से पहले ही छोटा है।`, `${raw}, ${d} ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਛੋਟਾ ਹੈ।`)], P(`Work only with the small remainders — never with the actual numbers.`, `केवल छोटे शेषों से काम करें — वास्तविक संख्याओं से नहीं।`, `ਸਿਰਫ਼ ਛੋਟੇ ਬਾਕੀਆਂ ਨਾਲ ਕੰਮ ਕਰੋ — ਅਸਲ ਸੰਖਿਆਵਾਂ ਨਾਲ ਨਹੀਂ।`), task === "DIFFERENCE_REMAINDER" ? P(`A negative remainder is not allowed; add the divisor once.`, `ऋणात्मक शेष मान्य नहीं; भाजक एक बार जोड़ें।`, `ਰਿਣਾਤਮਕ ਬਾਕੀ ਮਨਜ਼ੂਰ ਨਹੀਂ; ਭਾਜਕ ਇੱਕ ਵਾਰ ਜੋੜੋ।`) : P(`If the result is ${d} or more, reduce it again by ${d}.`, `यदि परिणाम ${d} या अधिक हो तो उसे फिर ${d} से घटाएँ।`, `ਜੇ ਨਤੀਜਾ ${d} ਜਾਂ ਵੱਧ ਹੋਵੇ ਤਾਂ ਉਸਨੂੰ ਫਿਰ ${d} ਨਾਲ ਘਟਾਓ।`), r); }
    if (task === "EXACT_DIVISIBILITY_ADJUSTMENT") { const D = num(s.dividend), d = num(s.divisor), r = num(s.remainder); const add = String(s.operation) === "ADD"; const v = add ? (r === 0 ? 0 : d - r) : r;
      return done(P(`Find the remainder first; ${add ? "adding" : "subtracting"} the right amount makes the number a multiple of ${d}.`, `पहले शेष निकालें; सही मात्रा ${add ? "जोड़ने" : "घटाने"} से संख्या ${d} का गुणज बन जाती है।`, `ਪਹਿਲਾਂ ਬਾਕੀ ਕੱਢੋ; ਸਹੀ ਮਾਤਰਾ ${add ? "ਜੋੜਨ" : "ਘਟਾਉਣ"} ਨਾਲ ਸੰਖਿਆ ${d} ਦਾ ਗੁਣਜ ਬਣ ਜਾਂਦੀ ਹੈ।`), [`${D} ÷ ${d}: ${P("remainder", "शेष", "ਬਾਕੀ")} ${r}`, add ? `${d} − ${r} = ${v}` : `${P("Subtract", "घटाएँ", "ਘਟਾਓ")} ${r}`, `${D} ${add ? "+" : "−"} ${v} = ${add ? D + v : D - v} = ${d} × ${(add ? D + v : D - v) / d}`], undefined, add ? P(`To ADD you need ${d} − remainder, not the remainder itself.`, `जोड़ने के लिए ${d} − शेष चाहिए, शेष स्वयं नहीं।`, `ਜੋੜਨ ਲਈ ${d} − ਬਾਕੀ ਚਾਹੀਦਾ ਹੈ, ਬਾਕੀ ਆਪ ਨਹੀਂ।`) : P(`To SUBTRACT you need exactly the remainder.`, `घटाने के लिए ठीक शेष ही चाहिए।`, `ਘਟਾਉਣ ਲਈ ਠੀਕ ਬਾਕੀ ਹੀ ਚਾਹੀਦਾ ਹੈ।`), v); }
    if (task === "POLYNOMIAL_REMAINDER" || task === "SCALED_REMAINDER") { const d = num(s.divisor), r = num(s.remainder); let val: number, expr: string, calc: string; if (task === "SCALED_REMAINDER") { const m = num(s.multiplier); val = m * r; expr = `${m}N`; calc = `${m} × ${r} = ${val}`; } else { const c = num(s.coefficient), k = num(s.constant); const quad = s.quadratic === true; val = quad ? r * r + c * r + k : c * r + k; expr = quad ? `N² + ${c}N + ${k}` : `${c}N + ${k}`; calc = quad ? `${r}² + ${c}×${r} + ${k} = ${val}` : `${c}×${r} + ${k} = ${val}`; }
      const res = md(val, d); return done(P(`Replace N by its remainder ${r} and reduce the result modulo ${d}.`, `N के स्थान पर उसका शेष ${r} रखें और परिणाम को ${d} से घटाकर शेष निकालें।`, `N ਦੀ ਥਾਂ ਉਸਦਾ ਬਾਕੀ ${r} ਰੱਖੋ ਅਤੇ ਨਤੀਜੇ ਨੂੰ ${d} ਨਾਲ ਘਟਾ ਕੇ ਬਾਕੀ ਕੱਢੋ।`), [`${expr}  →  ${calc}`, `${val} ÷ ${d}: ${P("remainder", "शेष", "ਬਾਕੀ")} ${res}`], undefined, P(`Reduce at the end (or after each step) — the final remainder must be below ${d}.`, `अंत में (या हर चरण पर) शेष घटाएँ — अंतिम शेष ${d} से कम होना चाहिए।`, `ਅੰਤ ਵਿੱਚ (ਜਾਂ ਹਰ ਪੜਾਅ 'ਤੇ) ਬਾਕੀ ਘਟਾਓ — ਆਖ਼ਰੀ ਬਾਕੀ ${d} ਤੋਂ ਘੱਟ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`), res); }
    if (task === "COMPATIBLE_NESTED_REMAINDER") { const sm = num(s.smallDivisor), lg = num(s.largeDivisor), r = num(s.knownRemainder); return done(P(`Since ${sm} divides ${lg}, the remainder on division by ${sm} equals the remainder of the known remainder ${r} divided by ${sm}.`, `चूँकि ${sm}, ${lg} को विभाजित करता है, इसलिए ${sm} से भाग का शेष = ज्ञात शेष ${r} को ${sm} से भाग देने का शेष।`, `ਕਿਉਂਕਿ ${sm}, ${lg} ਨੂੰ ਵੰਡਦਾ ਹੈ, ਇਸ ਲਈ ${sm} ਨਾਲ ਭਾਗ ਦਾ ਬਾਕੀ = ਗਿਆਤ ਬਾਕੀ ${r} ਨੂੰ ${sm} ਨਾਲ ਭਾਗ ਦੇਣ ਦਾ ਬਾਕੀ।`), [`N = ${lg}k + ${r}`, `${lg}k ${P("is a multiple of", "का गुणज है", "ਦਾ ਗੁਣਜ ਹੈ")} ${sm}`, `${r} ÷ ${sm}: ${P("remainder", "शेष", "ਬਾਕੀ")} ${r % sm}`], undefined, P(`This works only because the new divisor divides the old one.`, `यह तभी चलता है जब नया भाजक पुराने भाजक को विभाजित करे।`, `ਇਹ ਤਦ ਹੀ ਚੱਲਦਾ ਹੈ ਜਦੋਂ ਨਵਾਂ ਭਾਜਕ ਪੁਰਾਣੇ ਭਾਜਕ ਨੂੰ ਵੰਡੇ।`), r % sm); }
    if (task === "LINKED_DIVISOR_QUOTIENT" || task === "LINKED_STATE_MINI_CASELET") { const D = num(s.dividend), r = num(s.remainder), g = num(s.gap); const rest = D - r; let q = -1, d = -1; for (let x = 1; x * (x + g) <= rest; x++) if (x * (x + g) === rest) { q = x; d = x + g; break; } if (q < 0) return null; const want = task === "LINKED_DIVISOR_QUOTIENT" ? d : q; if (!sameNumber(answer, want)) return null;
      return done(P(`Remove the remainder, then use divisor = quotient + ${g}: quotient × (quotient + ${g}) must equal ${rest}.`, `शेष हटाएँ, फिर भाजक = भागफल + ${g} लें: भागफल × (भागफल + ${g}) = ${rest} होना चाहिए।`, `ਬਾਕੀ ਹਟਾਓ, ਫਿਰ ਭਾਜਕ = ਭਾਗਫਲ + ${g} ਲਓ: ਭਾਗਫਲ × (ਭਾਗਫਲ + ${g}) = ${rest} ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`), [`${D} − ${r} = ${rest}`, P(`Find two numbers ${g} apart whose product is ${rest}: ${q} × ${d} = ${rest}.`, `${g} के अंतर वाली दो संख्याएँ जिनका गुणनफल ${rest} हो: ${q} × ${d} = ${rest}।`, `${g} ਦੇ ਫ਼ਰਕ ਵਾਲੀਆਂ ਦੋ ਸੰਖਿਆਵਾਂ ਜਿਨ੍ਹਾਂ ਦਾ ਗੁਣਨਫਲ ${rest} ਹੋਵੇ: ${q} × ${d} = ${rest}।`), P(`Quotient = ${q}, divisor = ${d}.`, `भागफल = ${q}, भाजक = ${d}।`, `ਭਾਗਫਲ = ${q}, ਭਾਜਕ = ${d}।`)], P(`Estimate √${rest} ≈ ${Math.round(Math.sqrt(rest))} and adjust to the factor pair with the given gap.`, `√${rest} ≈ ${Math.round(Math.sqrt(rest))} का अनुमान लगाकर दिए अंतर वाली गुणनखंड-जोड़ी खोजें।`, `√${rest} ≈ ${Math.round(Math.sqrt(rest))} ਦਾ ਅੰਦਾਜ਼ਾ ਲਗਾ ਕੇ ਦਿੱਤੇ ਫ਼ਰਕ ਵਾਲੀ ਗੁਣਨਖੰਡ-ਜੋੜੀ ਲੱਭੋ।`), P(`Check the remainder is less than the divisor (${r} < ${d}).`, `जाँचें कि शेष भाजक से छोटा है (${r} < ${d})।`, `ਜਾਂਚੋ ਕਿ ਬਾਕੀ ਭਾਜਕ ਤੋਂ ਛੋਟਾ ਹੈ (${r} < ${d})।`), want); }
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
      if (task === "SUCCESSIVE_DIVISION_CHAIN") { if (!sameNumber(answer, N)) return null; return done(P(`Work backwards: rebuild the first quotient from the last step, then rebuild the original number.`, `उल्टा चलें: अंतिम चरण से पहला भागफल बनाएँ, फिर मूल संख्या बनाएँ।`, `ਉਲਟਾ ਚੱਲੋ: ਆਖ਼ਰੀ ਪੜਾਅ ਤੋਂ ਪਹਿਲਾ ਭਾਗਫਲ ਬਣਾਓ, ਫਿਰ ਮੂਲ ਸੰਖਿਆ ਬਣਾਓ।`), [`${d2} × ${fq} + ${r2} = ${q1}`, `${d1} × ${q1} + ${r1} = ${N}`], undefined, P(`Add each remainder at its own step, not at the end.`, `हर शेष को उसी चरण पर जोड़ें, अंत में नहीं।`, `ਹਰ ਬਾਕੀ ਨੂੰ ਉਸੇ ਪੜਾਅ 'ਤੇ ਜੋੜੋ, ਅੰਤ ਵਿੱਚ ਨਹੀਂ।`), N); }
      const a1 = N % d2, qq = Math.floor(N / d2), a2 = qq % d1; if (dg().join() !== [a1, a2].join()) return null;
      return done(P(`First rebuild the original number from the given successive divisions, then divide it in the new order.`, `पहले दिए गए क्रमिक भागों से मूल संख्या बनाएँ, फिर उसे नए क्रम में भाग दें।`, `ਪਹਿਲਾਂ ਦਿੱਤੇ ਕ੍ਰਮਵਾਰ ਭਾਗਾਂ ਤੋਂ ਮੂਲ ਸੰਖਿਆ ਬਣਾਓ, ਫਿਰ ਉਸਨੂੰ ਨਵੇਂ ਕ੍ਰਮ ਵਿੱਚ ਭਾਗ ਦਿਓ।`), [`${d2} × ${fq} + ${r2} = ${q1};  ${d1} × ${q1} + ${r1} = ${N}`, `${N} ÷ ${d2}: ${P("quotient", "भागफल", "ਭਾਗਫਲ")} ${qq}, ${P("remainder", "शेष", "ਬਾਕੀ")} ${a1}`, `${qq} ÷ ${d1}: ${P("remainder", "शेष", "ਬਾਕੀ")} ${a2}`], undefined, P(`Remainders change when the order of divisors changes — do not reuse the old ones.`, `भाजकों का क्रम बदलने पर शेष बदल जाते हैं — पुराने शेष दोबारा न लें।`, `ਭਾਜਕਾਂ ਦਾ ਕ੍ਰਮ ਬਦਲਣ 'ਤੇ ਬਾਕੀ ਬਦਲ ਜਾਂਦੇ ਹਨ — ਪੁਰਾਣੇ ਬਾਕੀ ਦੁਬਾਰਾ ਨਾ ਲਓ।`)); }
    if (task === "WRONG_DIVISOR_CORRECTION") { const wd = num(s.wrongDivisor), wq = num(s.wrongQuotient), wr = num(s.wrongRemainder), cd = num(s.correctDivisor); const N = wd * wq + wr; const q = Math.floor(N / cd), r = N % cd; if (dg().join() !== [q, r].join()) return null;
      return done(P(`Find the actual number from the wrong division, then divide it by the correct divisor.`, `गलत भाग से वास्तविक संख्या निकालें, फिर उसे सही भाजक से भाग दें।`, `ਗਲਤ ਭਾਗ ਤੋਂ ਅਸਲ ਸੰਖਿਆ ਕੱਢੋ, ਫਿਰ ਉਸਨੂੰ ਸਹੀ ਭਾਜਕ ਨਾਲ ਭਾਗ ਦਿਓ।`), [`${wd} × ${wq} + ${wr} = ${N}`, `${N} ÷ ${cd}: ${P("quotient", "भागफल", "ਭਾਗਫਲ")} ${q}, ${P("remainder", "शेष", "ਬਾਕੀ")} ${r}`], undefined, P(`The number stays the same — only the divisor changes.`, `संख्या वही रहती है — केवल भाजक बदलता है।`, `ਸੰਖਿਆ ਉਹੀ ਰਹਿੰਦੀ ਹੈ — ਸਿਰਫ਼ ਭਾਜਕ ਬਦਲਦਾ ਹੈ।`)); }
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
      const comp: string[] = []; for (let x = lo; x <= hi && comp.length < 6; x++) if (!isP(x)) comp.push(`${x} = ${x % 2 === 0 ? `2 × ${x / 2}` : `${spf(x)} × ${x / spf(x)}`}`);
      return done(P(`Go through each number in the range and discard the composites; the ones left are the primes.`, `सीमा की हर संख्या देखें और संयोज्य छोड़ते जाएँ; जो बचें वे अभाज्य हैं।`, `ਹੱਦ ਦੀ ਹਰ ਸੰਖਿਆ ਵੇਖੋ ਅਤੇ ਸੰਯੁਕਤ ਛੱਡਦੇ ਜਾਓ; ਜੋ ਬਚਣ ਉਹ ਅਭਾਜ ਹਨ।`), [`${lo} … ${hi}`, ...(hi - lo <= 14 ? [comp.join(",  ")] : []), P(`Primes in the range: ${ps.length ? `{${ps.join(", ")}}` : "none"}${mode === "INTERVAL_COUNT" ? ` → ${ps.length}` : ""}.`, `सीमा में अभाज्य: ${ps.length ? `{${ps.join(", ")}}` : "कोई नहीं"}${mode === "INTERVAL_COUNT" ? ` → ${ps.length}` : ""}।`, `ਹੱਦ ਵਿੱਚ ਅਭਾਜ: ${ps.length ? `{${ps.join(", ")}}` : "ਕੋਈ ਨਹੀਂ"}${mode === "INTERVAL_COUNT" ? ` → ${ps.length}` : ""}।`)], P(`Skip all even numbers and multiples of 5 straight away.`, `सभी सम संख्याएँ और 5 के गुणज तुरंत छोड़ दें।`, `ਸਾਰੀਆਂ ਜਿਸਤ ਸੰਖਿਆਵਾਂ ਅਤੇ 5 ਦੇ ਗੁਣਜ ਤੁਰੰਤ ਛੱਡ ਦਿਓ।`), P(`Both end values count when they are prime.`, `यदि सिरे की संख्याएँ अभाज्य हों तो वे भी गिनी जाती हैं।`, `ਜੇ ਸਿਰੇ ਦੀਆਂ ਸੰਖਿਆਵਾਂ ਅਭਾਜ ਹੋਣ ਤਾਂ ਉਹ ਵੀ ਗਿਣੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।`)); }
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
      return done(P(`Multiply the prime powers one at a time, keeping the running product.`, `अभाज्य घातों को एक-एक करके गुणा करें और गुणनफल आगे बढ़ाते जाएँ।`, `ਅਭਾਜ ਘਾਤਾਂ ਨੂੰ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਗੁਣਾ ਕਰੋ ਅਤੇ ਗੁਣਨਫਲ ਅੱਗੇ ਵਧਾਉਂਦੇ ਜਾਓ।`), [f.map(([p, e]) => `${p}${sup(e)} = ${p ** e}`).join(",  "), f.reduce((acc, [p, e], i) => { const prev = acc.v; const nv = prev * p ** e; acc.lines.push(`${prev} × ${p ** e} = ${nv}`); acc.v = nv; void i; return acc; }, { v: 1, lines: [] as string[] }).lines.slice(1).join(",  ") || `${v}`, `= ${v}`], undefined, P(`Expand each exponent fully (e.g. 19² = 361, not 38).`, `हर घात को पूरा खोलें (जैसे 19² = 361, 38 नहीं)।`, `ਹਰ ਘਾਤ ਨੂੰ ਪੂਰਾ ਖੋਲ੍ਹੋ (ਜਿਵੇਂ 19² = 361, 38 ਨਹੀਂ)।`)); }
    if (mode === "COMPARE_STRUCTURES") { const A = fac2(s.factorsA as any[]), B = fac2(s.factorsB as any[]); const val = (f: Array<[number, number]>) => f.reduce((a, [p, e]) => a * BigInt(p) ** BigInt(e), 1n); const byValue = String(s.target) === "VALUE"; const a = String(answer).trim();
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
      const parts = [...new Set(divs.flatMap(d => ruleOf(d).parts))];
      const known = tpl.replace("X", "").split("").reduce((a, c) => a + Number(c), 0);
      lines.push(rl(divs.length === 1 ? divs[0] : lcmD));
      if (parts.some(m => m === 3 || m === 9)) { const m = parts.includes(9) ? 9 : 3; lines.push(P(`Digit sum = ${known} + X, which must be a multiple of ${m}.`, `अंकों का योग = ${known} + X, जो ${m} का गुणज होना चाहिए।`, `ਅੰਕਾਂ ਦਾ ਜੋੜ = ${known} + X, ਜੋ ${m} ਦਾ ਗੁਣਜ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।`)); }
      for (const m of parts) { const vm = dom.filter(x => divBy(tpl.replace("X", String(x)), m)); lines.push(P(`Rule for ${m}: X ∈ ${setT(vm)}.`, `${m} का नियम: X ∈ ${setT(vm)}।`, `${m} ਦਾ ਨਿਯਮ: X ∈ ${setT(vm)}।`)); }
      lines.push(P(`Digits satisfying all rules: ${setT(valid)}.`, `सभी नियम पूरे करने वाले अंक: ${setT(valid)}।`, `ਸਾਰੇ ਨਿਯਮ ਪੂਰੇ ਕਰਨ ਵਾਲੇ ਅੰਕ: ${setT(valid)}।`));
      let ok = false;
      if (proj === "UNIQUE_VALID_DIGIT") { ok = valid.length === 1 && sameNumber(answer, valid[0]); }
      else if (proj === "EXTREMUM_VALID_DIGIT") { const v = dir.startsWith("SMALLEST") ? Math.min(...valid) : Math.max(...valid); ok = sameNumber(answer, v); lines.push(P(`The ${dir.startsWith("SMALLEST") ? "smallest" : "greatest"} is ${v}.`, `${dir.startsWith("SMALLEST") ? "सबसे छोटा" : "सबसे बड़ा"} ${v} है।`, `${dir.startsWith("SMALLEST") ? "ਸਭ ਤੋਂ ਛੋਟਾ" : "ਸਭ ਤੋਂ ਵੱਡਾ"} ${v} ਹੈ।`)); }
      else if (proj === "VALID_DIGIT_COUNT") { ok = sameNumber(answer, valid.length); lines.push(P(`Count = ${valid.length}.`, `गिनती = ${valid.length}।`, `ਗਿਣਤੀ = ${valid.length}।`)); }
      else if (proj === "VALID_DIGIT_SUM") { const t = valid.reduce((a, b) => a + b, 0); ok = sameNumber(answer, t); lines.push(`${valid.join(" + ")} = ${t}`); }
      else if (proj === "COMPLETE_VALID_DIGIT_SET") { ok = ansDigits().join() === valid.join(); }
      else if (proj === "EXTREMUM_COMPLETED_NUMBER") { const v = dir.startsWith("SMALLEST") ? Math.min(...valid) : Math.max(...valid); const full = tpl.replace("X", String(v)); ok = sameNumber(answer, full); lines.push(P(`Put X = ${v}: the ${dir.startsWith("SMALLEST") ? "smallest" : "greatest"} number is ${full}.`, `X = ${v} रखने पर ${dir.startsWith("SMALLEST") ? "सबसे छोटी" : "सबसे बड़ी"} संख्या ${full} है।`, `X = ${v} ਰੱਖਣ 'ਤੇ ${dir.startsWith("SMALLEST") ? "ਸਭ ਤੋਂ ਛੋਟੀ" : "ਸਭ ਤੋਂ ਵੱਡੀ"} ਸੰਖਿਆ ${full} ਹੈ।`)); }
      if (!ok) return null;
      return done(P(`Replace X by each possible digit and keep only those for which the number follows every divisibility rule.`, `X के स्थान पर हर संभव अंक रखें और केवल वही रखें जिनसे संख्या हर विभाज्यता नियम पूरा करे।`, `X ਦੀ ਥਾਂ ਹਰ ਸੰਭਵ ਅੰਕ ਰੱਖੋ ਅਤੇ ਸਿਰਫ਼ ਉਹੀ ਰੱਖੋ ਜਿਨ੍ਹਾਂ ਨਾਲ ਸੰਖਿਆ ਹਰ ਭਾਜਯਤਾ ਨਿਯਮ ਪੂਰਾ ਕਰੇ।`), lines,
        P(`Apply the rule that involves the last digits first — it usually leaves very few digits to test.`, `पहले अंतिम अंकों वाला नियम लगाएँ — इससे प्रायः बहुत कम अंक जाँचने रह जाते हैं।`, `ਪਹਿਲਾਂ ਆਖ਼ਰੀ ਅੰਕਾਂ ਵਾਲਾ ਨਿਯਮ ਲਾਓ — ਇਸ ਨਾਲ ਆਮ ਤੌਰ 'ਤੇ ਬਹੁਤ ਘੱਟ ਅੰਕ ਜਾਂਚਣ ਲਈ ਬਚਦੇ ਹਨ।`), trapDigits);
    }
    if (kind === "ORDERED_PAIR_CANDIDATE_SET" && s.template) {
      const tpl = String(s.template); const divs = (s.divisors as any[]).map(num); const lcmD = lcmAll(divs); const rel = s.relation as any;
      const lead = tpl[0]; let pairs: number[][] = []; for (let x = 0; x <= 9; x++) for (let y = 0; y <= 9; y++) { if ((lead === "X" && x === 0) || (lead === "Y" && y === 0)) continue; if (rel && rel.kind === "DIGIT_SUM" && x + y !== num(rel.value)) continue; if (divBy(tpl.replace("X", String(x)).replace("Y", String(y)), lcmD)) pairs.push([x, y]); }
      const given = (s.validPairs as any[]).map(p => [Number(p[0]), Number(p[1])]); if (JSON.stringify(pairs) !== JSON.stringify(given)) return null;
      const pt = (ps: number[][]) => ps.map(q => `(${q[0]}, ${q[1]})`); const parts = [...new Set(divs.flatMap(d => ruleOf(d).parts))];
      const lines: string[] = [rl(divs.length === 1 ? divs[0] : lcmD)];
      if (rel) lines.push(P(`Given X + Y = ${num(rel.value)}.`, `दिया है X + Y = ${num(rel.value)}।`, `ਦਿੱਤਾ ਹੈ X + Y = ${num(rel.value)}।`));
      let cur: number[][] = []; for (let x = 0; x <= 9; x++) for (let y = 0; y <= 9; y++) { if ((lead === "X" && x === 0) || (lead === "Y" && y === 0)) continue; if (rel && x + y !== num(rel.value)) continue; cur.push([x, y]); }
      for (const m of parts) { cur = cur.filter(q => divBy(tpl.replace("X", String(q[0])).replace("Y", String(q[1])), m)); lines.push(P(`After the rule for ${m}: ${cur.length <= 8 ? setT(pt(cur)) : `${cur.length} pairs remain`}.`, `${m} के नियम के बाद: ${cur.length <= 8 ? setT(pt(cur)) : `${cur.length} युग्म बचते हैं`}।`, `${m} ਦੇ ਨਿਯਮ ਤੋਂ ਬਾਅਦ: ${cur.length <= 8 ? setT(pt(cur)) : `${cur.length} ਜੋੜੇ ਬਚਦੇ ਹਨ`}।`)); }
      const proj = String(s.projection); let ok = false;
      if (proj === "UNIQUE_VALID_ORDERED_PAIR") { ok = pairs.length === 1 && ansDigits().join() === pairs[0].join(); lines.push(P(`So (X, Y) = ${pt(pairs)[0]}.`, `अतः (X, Y) = ${pt(pairs)[0]}।`, `ਇਸ ਲਈ (X, Y) = ${pt(pairs)[0]}।`)); }
      else if (proj === "VALID_ORDERED_PAIR_COUNT") { ok = sameNumber(answer, pairs.length); lines.push(P(`Valid pairs: ${setT(pt(pairs))} → ${pairs.length}.`, `मान्य युग्म: ${setT(pt(pairs))} → ${pairs.length}।`, `ਠੀਕ ਜੋੜੇ: ${setT(pt(pairs))} → ${pairs.length}।`)); }
      else if (proj === "COMPLETE_VALID_ORDERED_PAIR_SET") { ok = ansDigits().join() === pairs.flat().join(); lines.push(P(`Valid pairs: ${setT(pt(pairs))}.`, `मान्य युग्म: ${setT(pt(pairs))}।`, `ਠੀਕ ਜੋੜੇ: ${setT(pt(pairs))}।`)); }
      else if (proj === "PAIR_SOLUTION_CLASS") { const a = String(answer); ok = pairs.length === 0 ? /No solution|कोई हल नहीं|ਕੋਈ ਹੱਲ ਨਹੀਂ/i.test(a) : pairs.length === 1 ? /Exactly one|ठीक एक|एक ही|ਠੀਕ ਇੱਕ|ਇੱਕ ਹੀ/i.test(a) : /More than one|एक से अधिक|ਇੱਕ ਤੋਂ ਵੱਧ/i.test(a); lines.push(P(`Valid pairs: ${setT(pt(pairs))} → ${pairs.length === 0 ? "no solution" : pairs.length === 1 ? "exactly one solution" : "more than one solution"}.`, `मान्य युग्म: ${setT(pt(pairs))} → ${pairs.length === 0 ? "कोई हल नहीं" : pairs.length === 1 ? "ठीक एक हल" : "एक से अधिक हल"}।`, `ਠੀਕ ਜੋੜੇ: ${setT(pt(pairs))} → ${pairs.length === 0 ? "ਕੋਈ ਹੱਲ ਨਹੀਂ" : pairs.length === 1 ? "ਠੀਕ ਇੱਕ ਹੱਲ" : "ਇੱਕ ਤੋਂ ਵੱਧ ਹੱਲ"}।`)); }
      if (!ok) return null;
      return done(P(`Apply each divisibility rule to the digits X and Y, narrowing the possible pairs step by step.`, `अंकों X और Y पर हर विभाज्यता नियम लगाएँ और संभावित युग्मों को चरण-दर-चरण घटाते जाएँ।`, `ਅੰਕਾਂ X ਅਤੇ Y 'ਤੇ ਹਰ ਭਾਜਯਤਾ ਨਿਯਮ ਲਾਓ ਅਤੇ ਸੰਭਵ ਜੋੜਿਆਂ ਨੂੰ ਪੜਾਅ-ਦਰ-ਪੜਾਅ ਘਟਾਉਂਦੇ ਜਾਓ।`), lines,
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
      return done(P(`The number of multiples of ${dv} up to N is ⌊N/${dv}⌋; subtract the multiples below the lower limit.`, `${dv} के गुणजों की संख्या N तक ⌊N/${dv}⌋ होती है; निचली सीमा से पहले वाले गुणज घटाएँ।`, `${dv} ਦੇ ਗੁਣਜਾਂ ਦੀ ਗਿਣਤੀ N ਤੱਕ ⌊N/${dv}⌋ ਹੁੰਦੀ ਹੈ; ਹੇਠਲੀ ਹੱਦ ਤੋਂ ਪਹਿਲਾਂ ਵਾਲੇ ਗੁਣਜ ਘਟਾਓ।`),
        [`⌊${hi}/${dv}⌋ = ${Math.floor(hi / dv)}`, `⌊${lo - 1}/${dv}⌋ = ${Math.floor((lo - 1) / dv)}`, `${Math.floor(hi / dv)} − ${Math.floor((lo - 1) / dv)} = ${c}`], P(`Subtract using ${lo - 1} (one less than the lower limit) because ${lo} itself is included.`, `निचली सीमा से एक कम ${lo - 1} प्रयोग करें क्योंकि ${lo} स्वयं शामिल है।`, `ਹੇਠਲੀ ਹੱਦ ਤੋਂ ਇੱਕ ਘੱਟ ${lo - 1} ਵਰਤੋ ਕਿਉਂਕਿ ${lo} ਆਪ ਸ਼ਾਮਲ ਹੈ।`), P(`Both ends are included — using ${lo} instead of ${lo - 1} would lose a multiple.`, `दोनों सिरे शामिल हैं — ${lo - 1} की जगह ${lo} लेने पर एक गुणज छूट सकता है।`, `ਦੋਵੇਂ ਸਿਰੇ ਸ਼ਾਮਲ ਹਨ — ${lo - 1} ਦੀ ਥਾਂ ${lo} ਲੈਣ 'ਤੇ ਇੱਕ ਗੁਣਜ ਛੁੱਟ ਸਕਦਾ ਹੈ।`), c);
    }
    if (kind === "DIRECT_DIVISIBILITY" || kind === "IMPLICIT_REPEATED_NUMERAL") {
      const N = String(s.number); const opts = (s.divisorOptions as any[]).map(num); const pol = String(s.requestedPolarity ?? "DIVISIBLE"); const want = pol !== "NOT_DIVISIBLE"; const a = num(answer);
      if (!opts.includes(a) || divBy(N, a) !== want) return null; const rep = kind === "IMPLICIT_REPEATED_NUMERAL";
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
    const udOf = (b: number, e: number) => { const c = cycleOf(b); return c[(e - 1) % c.length]; };
    const cyc = (b: number) => cycleOf(b).join(", ");
    const cycLine = (b: number) => { const c = cycleOf(b); return P(`Powers of ${b} end in ${c.join(", ")} and then repeat — a cycle of length ${c.length}.`, `${b} की घातों का इकाई अंक ${c.join(", ")} है और फिर दोहराता है — चक्र की लंबाई ${c.length}।`, `${b} ਦੀਆਂ ਘਾਤਾਂ ਦਾ ਇਕਾਈ ਅੰਕ ${c.join(", ")} ਹੈ ਅਤੇ ਫਿਰ ਦੁਹਰਾਉਂਦਾ ਹੈ — ਚੱਕਰ ਦੀ ਲੰਬਾਈ ${c.length}।`); };
    const cyRule = P(`Only the last digit of the base matters, and the last digits of its powers repeat in a short cycle.`, `केवल आधार का अंतिम अंक मायने रखता है, और उसकी घातों के अंतिम अंक एक छोटे चक्र में दोहराते हैं।`, `ਸਿਰਫ਼ ਆਧਾਰ ਦਾ ਆਖ਼ਰੀ ਅੰਕ ਮਾਇਨੇ ਰੱਖਦਾ ਹੈ, ਅਤੇ ਉਸਦੀਆਂ ਘਾਤਾਂ ਦੇ ਆਖ਼ਰੀ ਅੰਕ ਇੱਕ ਛੋਟੇ ਚੱਕਰ ਵਿੱਚ ਦੁਹਰਾਉਂਦੇ ਹਨ।`);
    const posLine = (b: number, e: number) => { const L = cycleOf(b).length; const r = e % L; const pos = r === 0 ? L : r; const d = udOf(b, e); return P(`Exponent ${e} ÷ ${L} leaves remainder ${r}${r === 0 ? ` (use the last position, ${L})` : ""} → position ${pos} in the cycle → ${d}.`, `घात ${e} ÷ ${L} का शेष ${r}${r === 0 ? ` (अंतिम स्थान ${L} लें)` : ""} → चक्र में स्थान ${pos} → ${d}।`, `ਘਾਤ ${e} ÷ ${L} ਦਾ ਬਾਕੀ ${r}${r === 0 ? ` (ਆਖ਼ਰੀ ਥਾਂ ${L} ਲਓ)` : ""} → ਚੱਕਰ ਵਿੱਚ ਥਾਂ ${pos} → ${d}।`); };
    const zeroTrap = P(`If the remainder is 0, take the LAST digit of the cycle, not the first.`, `यदि शेष 0 हो तो चक्र का अंतिम अंक लें, पहला नहीं।`, `ਜੇ ਬਾਕੀ 0 ਹੋਵੇ ਤਾਂ ਚੱਕਰ ਦਾ ਆਖ਼ਰੀ ਅੰਕ ਲਓ, ਪਹਿਲਾ ਨਹੀਂ।`);
    const fast = P(`Write the cycle once, divide the exponent by its length, and read off the position.`, `चक्र एक बार लिखें, घात को उसकी लंबाई से भाग दें और स्थान पढ़ लें।`, `ਚੱਕਰ ਇੱਕ ਵਾਰ ਲਿਖੋ, ਘਾਤ ਨੂੰ ਉਸਦੀ ਲੰਬਾਈ ਨਾਲ ਭਾਗ ਦਿਓ ਅਤੇ ਥਾਂ ਪੜ੍ਹ ਲਓ।`);
    const strOK = (v: string) => String(answer).trim() === v;
    const setTxt = (xs: number[]) => xs.length ? `{${xs.join(", ")}}` : "∅";
    if (n === 185 && s.base !== undefined) {
      const b = num(s.base), e = num(s.exponent); const d = udOf(b, e);
      return done(cyRule, [`${b} → ${P("last digit", "अंतिम अंक", "ਆਖ਼ਰੀ ਅੰਕ")} ${b % 10}`, cycLine(b), posLine(b, e)], fast, zeroTrap, d);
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
      return done(P(`First turn the exponent into a single number with the sum formula, then use the unit-digit cycle of ${b}.`, `पहले योग-सूत्र से घात को एक संख्या में बदलें, फिर ${b} के इकाई-अंक चक्र का उपयोग करें।`, `ਪਹਿਲਾਂ ਜੋੜ-ਸੂਤਰ ਨਾਲ ਘਾਤ ਨੂੰ ਇੱਕ ਸੰਖਿਆ ਵਿੱਚ ਬਦਲੋ, ਫਿਰ ${b} ਦੇ ਇਕਾਈ-ਅੰਕ ਚੱਕਰ ਦੀ ਵਰਤੋਂ ਕਰੋ।`),
        [fl, cycLine(b), P(`${ex} ÷ ${L} leaves remainder ${r}${r === 0 ? ` (use position ${L})` : ""} → position ${pos} → ${d}.`, `${ex} ÷ ${L} का शेष ${r}${r === 0 ? ` (स्थान ${L} लें)` : ""} → स्थान ${pos} → ${d}।`, `${ex} ÷ ${L} ਦਾ ਬਾਕੀ ${r}${r === 0 ? ` (ਥਾਂ ${L} ਲਓ)` : ""} → ਥਾਂ ${pos} → ${d}।`)], undefined,
        P(`Use the sum formula — adding all the terms one by one wastes time and invites errors.`, `योग-सूत्र का उपयोग करें — सभी पद एक-एक करके जोड़ने में समय जाता है और गलती होती है।`, `ਜੋੜ-ਸੂਤਰ ਵਰਤੋ — ਸਾਰੇ ਪਦ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਜੋੜਨ ਵਿੱਚ ਸਮਾਂ ਲੱਗਦਾ ਹੈ ਅਤੇ ਗਲਤੀ ਹੁੰਦੀ ਹੈ।`), d);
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
      return done(legRule, [stepsOf(nn, pp),
        ...(n === 217 ? [P(`Each trailing zero needs one 2 and one 5. There are far more 2s (${vpFact(nn, 2)}) than 5s (${v}), so the 5s decide: ${v} zeroes.`, `हर अंतिम शून्य के लिए एक 2 और एक 5 चाहिए। 2 (${vpFact(nn, 2)}) की संख्या 5 (${v}) से कहीं अधिक है, इसलिए 5 तय करते हैं: ${v} शून्य।`, `ਹਰ ਅੰਤਲੇ ਸਿਫ਼ਰ ਲਈ ਇੱਕ 2 ਅਤੇ ਇੱਕ 5 ਚਾਹੀਦਾ ਹੈ। 2 (${vpFact(nn, 2)}) ਦੀ ਗਿਣਤੀ 5 (${v}) ਤੋਂ ਕਿਤੇ ਵੱਧ ਹੈ, ਇਸ ਲਈ 5 ਫ਼ੈਸਲਾ ਕਰਦੇ ਹਨ: ${v} ਸਿਫ਼ਰ।`)] : [P(`So the greatest k is ${v}.`, `अतः सबसे बड़ा k = ${v}।`, `ਇਸ ਲਈ ਸਭ ਤੋਂ ਵੱਡਾ k = ${v}।`)])],
        P(`Quick method: keep dividing by ${pp} and add the quotients — no need to compute ${nn}!.`, `शीघ्र विधि: ${pp} से भाग देते जाएँ और भागफल जोड़ें — ${nn}! निकालने की जरूरत नहीं।`, `ਤੇਜ਼ ਤਰੀਕਾ: ${pp} ਨਾਲ ਭਾਗ ਦਿੰਦੇ ਜਾਓ ਅਤੇ ਭਾਗਫਲ ਜੋੜੋ — ${nn}! ਕੱਢਣ ਦੀ ਲੋੜ ਨਹੀਂ।`),
        P(`Stop at the first quotient that is 0; do not use only ⌊${nn}/${pp}⌋.`, `पहला भागफल 0 आने पर रुकें; केवल ⌊${nn}/${pp}⌋ पर न रुकें।`, `ਪਹਿਲਾ ਭਾਗਫਲ 0 ਆਉਣ 'ਤੇ ਰੁਕੋ; ਸਿਰਫ਼ ⌊${nn}/${pp}⌋ 'ਤੇ ਨਾ ਰੁਕੋ।`), v);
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
  if (n >= 248 && n <= 253 && (s.lo !== undefined || s.fullPairs) && (s.cubeCandidates || s.squareCandidates || s.squareSet || s.cubeSet || s.hcfSet || s.primeSet || s.powerSet || s.divisorCountSet || s.remainderSet || s.fullPairs)) {
    const lo0 = s.lo !== undefined ? num(s.lo) : 0, hi0 = s.hi !== undefined ? num(s.hi) : 0; const set = (xs: Array<number | string>) => `{${xs.join(", ")}}`; const nm = P("Condition", "शर्त", "ਸ਼ਰਤ"); const conds: Array<{ t: string; l: Array<number | string> }> = []; const num2 = (xs: any[]) => xs.map(Number);
    const kindName = String(s.powerKind ?? "") === "CUBE" ? ["perfect cube", "पूर्ण घन", "ਪੂਰਨ ਘਣ"] : ["perfect square", "पूर्ण वर्ग", "ਪੂਰਨ ਵਰਗ"];
    if (s.fullPairs) {
      const dv = num(s.divisor), md = num(s.modulus), rm = num(s.remainder);
      conds.push({ t: P(`5xy divisible by ${dv}`, `5xy, ${dv} से विभाज्य`, `5xy, ${dv} ਨਾਲ ਭਾਜਯ`), l: (s.divisibilityPairs as any[]).map(String).map(z => `(${z[0]},${z[1]})`) });
      conds.push({ t: P(`5xy leaves remainder ${rm} on division by ${md}`, `5xy को ${md} से भाग देने पर शेष ${rm}`, `5xy ਨੂੰ ${md} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ${rm}`), l: (s.remainderPairs as any[]).map(String).map(z => `(${z[0]},${z[1]})`) });
      const full = (s.fullPairs as any[]).map(String).map(z => `(${z[0]},${z[1]})`); const a0 = conds[0].l.filter(x => conds[1].l.includes(x)); if (a0.join() !== full.join() || !sameNumber(answer, full.length)) return null;
      return done(P(`Write the number as 500 + 10x + y. Find the digit pairs for each condition separately, then keep the common ones.`, `संख्या को 500 + 10x + y लिखें। हर शर्त के अंक-युग्म अलग-अलग निकालें, फिर उभयनिष्ठ रखें।`, `ਸੰਖਿਆ ਨੂੰ 500 + 10x + y ਲਿਖੋ। ਹਰ ਸ਼ਰਤ ਦੇ ਅੰਕ-ਜੋੜੇ ਵੱਖ-ਵੱਖ ਕੱਢੋ, ਫਿਰ ਸਾਂਝੇ ਰੱਖੋ।`),
        [...conds.map((c, i) => `${nm} ${i + 1}: ${c.t}  →  ${set(c.l)}`), P(`Common pairs: ${set(full)} → ${full.length}.`, `उभयनिष्ठ युग्म: ${set(full)} → ${full.length}।`, `ਸਾਂਝੇ ਜੋੜੇ: ${set(full)} → ${full.length}।`)],
        P(`Use the divisibility rule for 8 on the last three digits to list pairs quickly.`, `जोड़ियाँ जल्दी लिखने के लिए अंतिम तीन अंकों पर 8 की विभाज्यता का नियम लगाएँ।`, `ਜੋੜੇ ਜਲਦੀ ਲਿਖਣ ਲਈ ਆਖ਼ਰੀ ਤਿੰਨ ਅੰਕਾਂ 'ਤੇ 8 ਦੀ ਭਾਜਯਤਾ ਦਾ ਨਿਯਮ ਲਗਾਓ।`),
        P(`(x, y) are ordered digits — (7, 6) and (6, 7) are different pairs.`, `(x, y) क्रमित अंक हैं — (7, 6) और (6, 7) भिन्न युग्म हैं।`, `(x, y) ਕ੍ਰਮਵਾਰ ਅੰਕ ਹਨ — (7, 6) ਅਤੇ (6, 7) ਵੱਖਰੇ ਜੋੜੇ ਹਨ।`));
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
        body.push(P(`Common to both: ${set(full)} → ${full.length === 0 ? "no solution" : full.length === 1 ? "exactly one solution" : "more than one solution"}.`, `दोनों में उभयनिष्ठ: ${set(full)} → ${full.length === 0 ? "कोई हल नहीं" : full.length === 1 ? "ठीक एक हल" : "एक से अधिक हल"}।`, `ਦੋਵਾਂ ਵਿੱਚ ਸਾਂਝੇ: ${set(full)} → ${full.length === 0 ? "ਕੋਈ ਹੱਲ ਨਹੀਂ" : full.length === 1 ? "ਠੀਕ ਇੱਕ ਹੱਲ" : "ਇੱਕ ਤੋਂ ਵੱਧ ਹੱਲ"}।`)); }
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
    const ways = divisorsOf(t).map(d => [d, t / d]).filter(([a]) => a - 1 <= M && t / a - 1 <= M);
    return done(P(`For n = p^x q^y the divisor count is (x + 1)(y + 1), so we need (x + 1)(y + 1) = ${t} with 0 ≤ x, y ≤ ${M}.`, `n = p^x q^y के लिए भाजकों की संख्या (x + 1)(y + 1) होती है, इसलिए 0 ≤ x, y ≤ ${M} में (x + 1)(y + 1) = ${t} चाहिए।`, `n = p^x q^y ਲਈ ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ (x + 1)(y + 1) ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ 0 ≤ x, y ≤ ${M} ਵਿੱਚ (x + 1)(y + 1) = ${t} ਚਾਹੀਦਾ ਹੈ।`),
      [P(`Factor pairs of ${t}: ${divisorsOf(t).map(d => `${d} × ${t / d}`).join(", ")}.`, `${t} के गुणनखंड-युग्म: ${divisorsOf(t).map(d => `${d} × ${t / d}`).join(", ")}।`, `${t} ਦੇ ਗੁਣਨਖੰਡ-ਜੋੜੇ: ${divisorsOf(t).map(d => `${d} × ${t / d}`).join(", ")}।`),
       P(`Keep those where each factor − 1 is at most ${M}: ${ways.map(([a, b]) => `${a} × ${b}`).join(", ") || "none"}.`, `जिनमें प्रत्येक गुणनखंड − 1, ${M} से अधिक न हो उन्हें रखें: ${ways.map(([a, b]) => `${a} × ${b}`).join(", ") || "कोई नहीं"}।`, `ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਹਰ ਗੁਣਨਖੰਡ − 1, ${M} ਤੋਂ ਵੱਧ ਨਾ ਹੋਵੇ ਉਨ੍ਹਾਂ ਨੂੰ ਰੱਖੋ: ${ways.map(([a, b]) => `${a} × ${b}`).join(", ") || "ਕੋਈ ਨਹੀਂ"}।`),
       P(`Ordered pairs (x, y) = (factor − 1, other factor − 1): ${fmt(prs)} → ${prs.length}.`, `क्रमित युग्म (x, y) = (गुणनखंड − 1, दूसरा गुणनखंड − 1): ${fmt(prs)} → ${prs.length}।`, `ਕ੍ਰਮਵਾਰ ਜੋੜੇ (x, y) = (ਗੁਣਨਖੰਡ − 1, ਦੂਜਾ ਗੁਣਨਖੰਡ − 1): ${fmt(prs)} → ${prs.length}।`)],
      P(`Subtract 1 from each factor of ${t} to get the exponents.`, `${t} के हर गुणनखंड में से 1 घटाकर घातांक पाएँ।`, `${t} ਦੇ ਹਰ ਗੁਣਨਖੰਡ ਵਿੱਚੋਂ 1 ਘਟਾ ਕੇ ਘਾਤ-ਅੰਕ ਪਾਓ।`),
      P(`(x, y) and (y, x) are different ordered pairs unless x = y; do not forget the reverse pair.`, `(x, y) और (y, x) तब तक भिन्न क्रमित युग्म हैं जब तक x = y न हो; उलटा युग्म न भूलें।`, `(x, y) ਅਤੇ (y, x) ਉਦੋਂ ਤੱਕ ਵੱਖਰੇ ਕ੍ਰਮਵਾਰ ਜੋੜੇ ਹਨ ਜਦ ਤੱਕ x = y ਨਾ ਹੋਵੇ; ਉਲਟਾ ਜੋੜਾ ਨਾ ਭੁੱਲੋ।`));
  }
  if (n === 66 && s.totalDivisors !== undefined) {
    const T = num(s.totalDivisors), O = num(s.oddDivisors); if (T % O !== 0) return null; const a = T / O - 1, b = O - 1; const ps = (s.oddPrimes as any[]).map(Number);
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
    const trail: string[] = []; for (let m = b; m >= res && trail.length < 9; m--) trail.push(`${m} (${dcount(m)})`);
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
    return done(P(`Divisors of n come in pairs whose product is n.`, `n के भाजक ऐसी जोड़ियों में आते हैं जिनका गुणनफल n होता है।`, `n ਦੇ ਭਾਜਕ ਅਜਿਹੀਆਂ ਜੋੜੀਆਂ ਵਿੱਚ ਆਉਂਦੇ ਹਨ ਜਿਨ੍ਹਾਂ ਦਾ ਗੁਣਨਫਲ n ਹੁੰਦਾ ਹੈ।`),
      [`${v} × ? = ${intN}`, `? = ${intN} ÷ ${v} = ${p}`], undefined, undefined, p);
  }
  return null;
}
