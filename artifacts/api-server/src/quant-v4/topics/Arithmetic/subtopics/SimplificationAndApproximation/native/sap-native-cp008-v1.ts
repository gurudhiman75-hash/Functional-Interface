/**
 * SAP-CP-008 (estimating sums and differences by rounding terms first,
 * QL-129..146): worked steps in en/hi/pa from the stem's own numbers. Each
 * builder recomputes the estimate exactly and returns undefined on any
 * mismatch with the frozen answer.
 */
import { answerLine, emptyLines, parseRationalText, eq, pushTri, tri, type Tri, type TriLines } from "./sap-exact-stepper-v1";
import { evaluateMixed } from "./sap-mixed-stepper-v1";
import { TEN, dec, decidingDigit, placeDp, placeName, roundAbs, show } from "./sap-native-cp007-v1";

function build(parts: Array<Tri | TriLines>, answer: string): TriLines {
  const out = emptyLines();
  for (const p of parts) {
    if (Array.isArray((p as TriLines).en)) {
      const t = p as TriLines;
      t.en.forEach((_, i) => pushTri(out, tri(t.en[i]!, t.hi[i]!, t.pa[i]!)));
    } else pushTri(out, p as Tri);
  }
  pushTri(out, answerLine(answer));
  return out;
}

function same(text: string, answer: string) {
  const a = parseRationalText(text);
  const b = parseRationalText(answer);
  return Boolean(a && b && eq(a, b));
}

/** round a displayed term; returns the rounded text (unchanged when already at that place) */
function roundTerm(text: string, dp: number): string | undefined {
  const x = dec(text);
  if (!x) return undefined;
  if (dp >= x.k) {
    // already whole at this place? (e.g. 4752350 to the nearest ten)
    if (dp >= 0) return text;
  }
  const r = roundAbs(x, dp);
  return r ? (x.neg ? `-${r.result}` : r.result) : undefined;
}

function rule(stem: string): number | undefined {
  const m = /to the nearest (ten|hundred|thousand|integer)\b/u.exec(stem);
  return m ? placeDp(`nearest ${m[1]}`) : undefined;
}

function roundingRow(pairs: Array<[string, string]>): Tri {
  const list = pairs.map(([a, b]) => `${a} → ${b}`).join(", ");
  return tri(`Round each term: ${list}.`, `हर पद को पूर्णांकित कीजिए: ${list}।`, `ਹਰ ਪਦ ਨੂੰ ਰਾਊਂਡ ਕਰੋ: ${list}।`);
}

const NUM = /(?<![\d.])\d+(?:\.\d+)?(?![\d.])/gu;

/* ------------------------------------------------------------------ */
/* QL-129..134, 136, 138, 141: round every term, then evaluate         */
/* ------------------------------------------------------------------ */

function termsFirst(n: number, stem: string, answer: string): TriLines | undefined {
  const dp = rule(stem);
  const m = n === 141
    ? /before evaluating (.+?)\. Which option/u.exec(stem.trim())
    : /Estimate (.+?)\.$/u.exec(stem.trim());
  if (dp === undefined || !m) return undefined;
  const expr = m[1]!;
  const pairs: Array<[string, string]> = [];
  const kept: string[] = [];
  let bad = false;
  const rounded = expr.replace(NUM, (tok, offset: number) => {
    const before = expr.slice(Math.max(0, offset - 2), offset);
    const after = expr.slice(offset + tok.length, offset + tok.length + 2);
    if (tok.length <= 2 && (after === " ×" || before === "× ")) {
      kept.push(tok);
      return tok;
    }
    const r = roundTerm(tok, dp);
    if (!r) bad = true;
    pairs.push([tok, r ?? tok]);
    return r ?? tok;
  });
  if (bad || pairs.length < 2) return undefined;
  const worked = evaluateMixed(rounded);
  if (!worked || !same(worked.value.text, answer)) return undefined;
  const parts: Array<Tri | TriLines> = [roundingRow(pairs)];
  if (kept.length) {
    const k = kept.join(", ");
    parts.push(tri(
      `Keep the multiplier ${k} as it is: it counts how many times, so it is not rounded.`,
      `गुणक ${k} को वैसा ही रखिए: यह बताता है कितनी बार, इसलिए इसे पूर्णांकित नहीं करते।`,
      `ਗੁਣਕ ${k} ਨੂੰ ਉਵੇਂ ਹੀ ਰੱਖੋ: ਇਹ ਦੱਸਦਾ ਹੈ ਕਿੰਨੀ ਵਾਰ, ਇਸ ਲਈ ਇਸ ਨੂੰ ਰਾਊਂਡ ਨਹੀਂ ਕਰਦੇ।`,
    ));
  }
  if (/[()]/u.test(expr)) {
    parts.push(tri(
      `The brackets stay where they are: ${rounded}.`,
      `कोष्ठक अपनी जगह रहते हैं: ${rounded}।`,
      `ਬਰੈਕਟ ਆਪਣੀ ਥਾਂ ਰਹਿੰਦੇ ਹਨ: ${rounded}।`,
    ));
  }
  parts.push(worked.lines);
  if (n === 141) {
    parts.push(tri(
      `The option equal to ${worked.value.text} is the estimate.`,
      `${worked.value.text} वाला विकल्प ही अनुमान है।`,
      `${worked.value.text} ਵਾਲਾ ਵਿਕਲਪ ਹੀ ਅੰਦਾਜ਼ਾ ਹੈ।`,
    ));
  }
  return build(parts, answer);
}

/* ------------------------------------------------------------------ */
/* QL-135: the rounded pair                                            */
/* ------------------------------------------------------------------ */

function roundedPair(stem: string, answer: string): TriLines | undefined {
  const m = /round (\d+) and (\d+) to (the nearest \w+) before adding/u.exec(stem);
  if (!m) return undefined;
  const dp = placeDp(m[3]!);
  if (dp === undefined) return undefined;
  const a = roundAbs(dec(m[1]!)!, dp);
  const b = roundAbs(dec(m[2]!)!, dp);
  const digit = decidingDigit(dp);
  if (!a || !b || !digit || answer.trim() !== `${a.result} and ${b.result}`) return undefined;
  const row = (x: string, r: NonNullable<typeof a>) => tri(
    `${x}: the ${digit.en} is ${r.next}, so ${x} → ${r.result}.`,
    `${x}: ${digit.hi} ${r.next} है, इसलिए ${x} → ${r.result}।`,
    `${x}: ${digit.pa} ${r.next} ਹੈ, ਇਸ ਲਈ ${x} → ${r.result}।`,
  );
  const lines = build([row(m[1]!, a), row(m[2]!, b)], answer);
  // the answer is "p and q": say it in the reader's language
  lines.hi[lines.hi.length - 1] = `अतः जोड़ी ${a.result} और ${b.result} है।`;
  lines.pa[lines.pa.length - 1] = `ਇਸ ਲਈ ਜੋੜੀ ${a.result} ਅਤੇ ${b.result} ਹੈ।`;
  return lines;
}

/* ------------------------------------------------------------------ */
/* QL-137: nearest multiple, then evaluate                             */
/* ------------------------------------------------------------------ */

function nearestMultiple(stem: string, answer: string): TriLines | undefined {
  const m = /replace (\d+) by its nearest multiple of (\d+) and round (\d+) to (the nearest \w+)\. Then estimate (.+?)\.$/u.exec(stem.trim());
  if (!m) return undefined;
  const N = BigInt(m[1]!);
  const k = BigInt(m[2]!);
  const lo = (N / k) * k;
  const hi = lo + k;
  const near = N - lo < hi - N ? lo : hi;
  if (N - lo === hi - N) return undefined;
  const dp = placeDp(m[4]!);
  if (dp === undefined) return undefined;
  const r2 = roundAbs(dec(m[3]!)!, dp);
  if (!r2) return undefined;
  const rounded = m[5]!.replace(m[1]!, near.toString()).replace(m[3]!, r2.result);
  const worked = evaluateMixed(rounded);
  if (!worked || !same(worked.value.text, answer)) return undefined;
  return build([
    tri(
      `Multiples of ${k} next to ${N} are ${lo} and ${hi}; ${near} is closer, so ${N} → ${near}.`,
      `${N} के पास ${k} के गुणज ${lo} और ${hi} हैं; ${near} अधिक निकट है, इसलिए ${N} → ${near}।`,
      `${N} ਦੇ ਨੇੜੇ ${k} ਦੇ ਗੁਣਜ ${lo} ਅਤੇ ${hi} ਹਨ; ${near} ਵੱਧ ਨੇੜੇ ਹੈ, ਇਸ ਲਈ ${N} → ${near}।`,
    ),
    tri(`${m[3]} → ${r2.result}.`, `${m[3]} → ${r2.result}।`, `${m[3]} → ${r2.result}।`),
    tri(
      `${near} divides exactly, which is why a multiple of ${k} was chosen.`,
      `${near} पूरा-पूरा बँट जाता है, इसीलिए ${k} का गुणज चुना गया।`,
      `${near} ਪੂਰਾ-ਪੂਰਾ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ, ਇਸੇ ਲਈ ${k} ਦਾ ਗੁਣਜ ਚੁਣਿਆ ਗਿਆ।`,
    ),
    worked.lines,
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-139, 140: missing rounded term                                   */
/* ------------------------------------------------------------------ */

function missingTerm(n: number, stem: string, answer: string): TriLines | undefined {
  const m = /^To estimate (\d+) ([+−]) □, round both terms to (the nearest \w+) first\. If the estimated (?:sum|difference) is (\d+),/u.exec(stem.trim());
  if (!m) return undefined;
  const dp = placeDp(m[3]!);
  if (dp === undefined) return undefined;
  const r = roundAbs(dec(m[1]!)!, dp);
  if (!r) return undefined;
  const a = BigInt(r.result);
  const total = BigInt(m[4]!);
  const box = m[2] === "+" ? total - a : a - total;
  if (box.toString() !== answer.trim() || box < 0n) return undefined;
  const solve = m[2] === "+"
    ? tri(`□ = ${total} − ${a} = ${box}.`, `□ = ${total} − ${a} = ${box}।`, `□ = ${total} − ${a} = ${box}।`)
    : tri(`□ = ${a} − ${total} = ${box}.`, `□ = ${a} − ${total} = ${box}।`, `□ = ${a} − ${total} = ${box}।`);
  return build([
    tri(`Round the known term: ${m[1]} → ${r.result}.`, `ज्ञात पद को पूर्णांकित कीजिए: ${m[1]} → ${r.result}।`, `ਜਾਣੇ ਪਦ ਨੂੰ ਰਾਊਂਡ ਕਰੋ: ${m[1]} → ${r.result}।`),
    tri(`${r.result} ${m[2]} □ = ${total}.`, `${r.result} ${m[2]} □ = ${total}।`, `${r.result} ${m[2]} □ = ${total}।`),
    solve,
    tri(`Check: ${r.result} ${m[2]} ${box} = ${total}.`, `जाँच: ${r.result} ${m[2]} ${box} = ${total}।`, `ਜਾਂਚ: ${r.result} ${m[2]} ${box} = ${total}।`),
  ], answer);
  void n;
}

/* ------------------------------------------------------------------ */
/* QL-142, 143: interval for the exact sum / difference                */
/* ------------------------------------------------------------------ */

function exactInterval(n: number, stem: string, answer: string): TriLines | undefined {
  const m = /^Two positive numbers, when rounded to (the nearest \w+), become (\d+) and (\d+)\./u.exec(stem.trim());
  if (!m) return undefined;
  const dp = placeDp(m[1]!);
  if (dp === undefined || dp >= 0) return undefined;
  const half = TEN(-dp) / 2n;
  const p = BigInt(m[2]!);
  const q = BigInt(m[3]!);
  const [pl, ph, ql, qh] = [p - half, p + half, q - half, q + half];
  const ranges = tri(
    `${p} can come from ${pl} up to ${ph} (${ph} itself would round up). ${q} can come from ${ql} up to ${qh}.`,
    `${p} मूल रूप से ${pl} से ${ph} तक हो सकता है (${ph} स्वयं ऊपर चला जाएगा)। ${q} मूल रूप से ${ql} से ${qh} तक हो सकता है।`,
    `${p} ਮੂਲ ਰੂਪ ਵਿੱਚ ${pl} ਤੋਂ ${ph} ਤੱਕ ਹੋ ਸਕਦਾ ਹੈ (${ph} ਖ਼ੁਦ ਉੱਪਰ ਚਲਾ ਜਾਵੇਗਾ)। ${q} ਮੂਲ ਰੂਪ ਵਿੱਚ ${ql} ਤੋਂ ${qh} ਤੱਕ ਹੋ ਸਕਦਾ ਹੈ।`,
  );
  if (n === 142) {
    const lo = pl + ql;
    const hi = ph + qh;
    if (answer.trim() !== `${lo} ≤ exact value < ${hi}`) return undefined;
    return build([
      ranges,
      tri(
        `Smallest sum: ${pl} + ${ql} = ${lo}. Both ends are possible, so ${lo} is included.`,
        `सबसे छोटा योग: ${pl} + ${ql} = ${lo}। दोनों सिरे संभव हैं, इसलिए ${lo} शामिल है।`,
        `ਸਭ ਤੋਂ ਛੋਟਾ ਜੋੜ: ${pl} + ${ql} = ${lo}। ਦੋਵੇਂ ਸਿਰੇ ਸੰਭਵ ਹਨ, ਇਸ ਲਈ ${lo} ਸ਼ਾਮਲ ਹੈ।`,
      ),
      tri(
        `Upper limit: ${ph} + ${qh} = ${hi}. Neither upper end is allowed, so the sum stays below ${hi}.`,
        `ऊपरी सीमा: ${ph} + ${qh} = ${hi}। कोई भी ऊपरी सिरा संभव नहीं, इसलिए योग ${hi} से कम रहता है।`,
        `ਉੱਪਰਲੀ ਸੀਮਾ: ${ph} + ${qh} = ${hi}। ਕੋਈ ਵੀ ਉੱਪਰਲਾ ਸਿਰਾ ਸੰਭਵ ਨਹੀਂ, ਇਸ ਲਈ ਜੋੜ ${hi} ਤੋਂ ਘੱਟ ਰਹਿੰਦਾ ਹੈ।`,
      ),
    ], answer);
  }
  const lo = pl - qh;
  const hi = ph - ql;
  if (answer.trim() !== `${lo} < exact value < ${hi}`) return undefined;
  return build([
    ranges,
    tri(
      `Smallest difference: smallest first − largest second → ${pl} − ${qh} = ${lo}. ${qh} is not allowed, so the difference stays above ${lo}.`,
      `सबसे छोटा अंतर: पहली सबसे छोटी − दूसरी सबसे बड़ी → ${pl} − ${qh} = ${lo}। ${qh} संभव नहीं, इसलिए अंतर ${lo} से अधिक रहता है।`,
      `ਸਭ ਤੋਂ ਛੋਟਾ ਅੰਤਰ: ਪਹਿਲੀ ਸਭ ਤੋਂ ਛੋਟੀ − ਦੂਜੀ ਸਭ ਤੋਂ ਵੱਡੀ → ${pl} − ${qh} = ${lo}। ${qh} ਸੰਭਵ ਨਹੀਂ, ਇਸ ਲਈ ਅੰਤਰ ${lo} ਤੋਂ ਵੱਧ ਰਹਿੰਦਾ ਹੈ।`,
    ),
    tri(
      `Largest difference: largest first − smallest second → ${ph} − ${ql} = ${hi}. ${ph} is not allowed, so the difference stays below ${hi}.`,
      `सबसे बड़ा अंतर: पहली सबसे बड़ी − दूसरी सबसे छोटी → ${ph} − ${ql} = ${hi}। ${ph} संभव नहीं, इसलिए अंतर ${hi} से कम रहता है।`,
      `ਸਭ ਤੋਂ ਵੱਡਾ ਅੰਤਰ: ਪਹਿਲੀ ਸਭ ਤੋਂ ਵੱਡੀ − ਦੂਜੀ ਸਭ ਤੋਂ ਛੋਟੀ → ${ph} − ${ql} = ${hi}। ${ph} ਸੰਭਵ ਨਹੀਂ, ਇਸ ਲਈ ਅੰਤਰ ${hi} ਤੋਂ ਘੱਟ ਰਹਿੰਦਾ ਹੈ।`,
    ),
    tri(
      `Both ends are left out, so both signs are <.`,
      `दोनों सिरे शामिल नहीं हैं, इसलिए दोनों चिह्न < हैं।`,
      `ਦੋਵੇਂ ਸਿਰੇ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ, ਇਸ ਲਈ ਦੋਵੇਂ ਚਿੰਨ੍ਹ < ਹਨ।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-144: over or under                                               */
/* ------------------------------------------------------------------ */

function signed(d: bigint) {
  return d > 0n ? `+${d}` : d < 0n ? `−${-d}` : "0";
}

function overUnder(stem: string, answer: string): TriLines | undefined {
  const m = /^Estimate (\d+) \+ (\d+) by rounding each addend to (the nearest \w+) before adding\./u.exec(stem.trim());
  if (!m) return undefined;
  const dp = placeDp(m[3]!);
  if (dp === undefined) return undefined;
  const a = roundAbs(dec(m[1]!)!, dp);
  const b = roundAbs(dec(m[2]!)!, dp);
  if (!a || !b) return undefined;
  const x = BigInt(m[1]!);
  const y = BigInt(m[2]!);
  const ra = BigInt(a.result);
  const rb = BigInt(b.result);
  const est = ra + rb;
  const exact = x + y;
  const d = est - exact;
  const kind = d > 0n ? "Overestimate" : d < 0n ? "Underestimate" : "Exact after rounding";
  if (answer.trim() !== kind) return undefined;
  const verdict = d > 0n
    ? tri(`The estimate is larger by ${d}, so it is an overestimate.`, `अनुमान ${d} अधिक है, इसलिए यह अधिक अनुमान है।`, `ਅੰਦਾਜ਼ਾ ${d} ਵੱਧ ਹੈ, ਇਸ ਲਈ ਇਹ ਵੱਧ ਅੰਦਾਜ਼ਾ ਹੈ।`)
    : d < 0n
      ? tri(`The estimate is smaller by ${-d}, so it is an underestimate.`, `अनुमान ${-d} कम है, इसलिए यह कम अनुमान है।`, `ਅੰਦਾਜ਼ਾ ${-d} ਘੱਟ ਹੈ, ਇਸ ਲਈ ਇਹ ਘੱਟ ਅੰਦਾਜ਼ਾ ਹੈ।`)
      : tri("The two are equal.", "दोनों बराबर हैं।", "ਦੋਵੇਂ ਬਰਾਬਰ ਹਨ।");
  return build([
    tri(`Estimate: ${ra} + ${rb} = ${est}.`, `अनुमान: ${ra} + ${rb} = ${est}।`, `ਅੰਦਾਜ਼ਾ: ${ra} + ${rb} = ${est}।`),
    tri(`Exact: ${x} + ${y} = ${exact}.`, `सटीक योग: ${x} + ${y} = ${exact}।`, `ਸਟੀਕ ਜੋੜ: ${x} + ${y} = ${exact}।`),
    tri(
      `Quick way: rounding changed the terms by ${signed(ra - x)} and ${signed(rb - y)}, net ${signed(d)}.`,
      `छोटा तरीका: पूर्णांकन से पद ${signed(ra - x)} और ${signed(rb - y)} बदले, कुल ${signed(d)}।`,
      `ਛੋਟਾ ਤਰੀਕਾ: ਰਾਊਂਡ ਕਰਨ ਨਾਲ ਪਦ ${signed(ra - x)} ਅਤੇ ${signed(rb - y)} ਬਦਲੇ, ਕੁੱਲ ${signed(d)}।`,
    ),
    verdict,
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-145: compare two estimates                                       */
/* ------------------------------------------------------------------ */

function compareEstimates(stem: string, answer: string): TriLines | undefined {
  const m = /to (the nearest \w+) before adding\. Let A be the estimate of (\d+) \+ (\d+), and B the estimate of (\d+) \+ (\d+)\./u.exec(stem.trim());
  if (!m) return undefined;
  const dp = placeDp(m[1]!);
  if (dp === undefined) return undefined;
  const r = [2, 3, 4, 5].map((i) => roundAbs(dec(m[i]!)!, dp));
  if (r.some((x) => !x)) return undefined;
  const [a1, a2, b1, b2] = r.map((x) => BigInt(x!.result));
  const A = a1! + a2!;
  const B = b1! + b2!;
  const rel = A < B ? "<" : A > B ? ">" : "=";
  if (answer.trim() !== `A ${rel} B`) return undefined;
  return build([
    tri(`A = ${a1} + ${a2} = ${A}.`, `A = ${a1} + ${a2} = ${A}।`, `A = ${a1} + ${a2} = ${A}।`),
    tri(`B = ${b1} + ${b2} = ${B}.`, `B = ${b1} + ${b2} = ${B}।`, `B = ${b1} + ${b2} = ${B}।`),
    tri(
      `Compare the estimates, not the exact sums: ${A} ${rel} ${B}, so A ${rel} B.`,
      `सटीक योग नहीं, अनुमानों की तुलना कीजिए: ${A} ${rel} ${B}, इसलिए A ${rel} B।`,
      `ਸਟੀਕ ਜੋੜ ਨਹੀਂ, ਅੰਦਾਜ਼ਿਆਂ ਦੀ ਤੁਲਨਾ ਕਰੋ: ${A} ${rel} ${B}, ਇਸ ਲਈ A ${rel} B।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* QL-146: wrong rounding direction                                    */
/* ------------------------------------------------------------------ */

function wrongDirection(stem: string, answer: string): TriLines | undefined {
  const m = /^A student estimates (\d+) \+ (\d+) by first rounding each addend to (the nearest \w+), but writes (\d+) \+ (\d+) = (\d+)\./u.exec(stem.trim());
  const a = /^The first term was rounded in the wrong direction; the approved estimate is (\d+)$/u.exec(answer.trim());
  if (!m || !a) return undefined;
  const dp = placeDp(m[3]!);
  const digit = dp === undefined ? undefined : decidingDigit(dp);
  if (dp === undefined || !digit) return undefined;
  const r1 = roundAbs(dec(m[1]!)!, dp);
  const r2 = roundAbs(dec(m[2]!)!, dp);
  if (!r1 || !r2) return undefined;
  if (r1.result === m[4] || r2.result !== m[5]) return undefined;
  const est = BigInt(r1.result) + BigInt(r2.result);
  if (est.toString() !== a[1] || BigInt(m[4]!) + BigInt(m[5]!) !== BigInt(m[6]!)) return undefined;
  return build([
    tri(
      `Check the rounding first. In ${m[1]} the ${digit.en} is ${r1.next}, so it rounds ${r1.up ? "up" : "down"} to ${r1.result}, not ${m[4]}.`,
      `पहले पूर्णांकन जाँचिए। ${m[1]} में ${digit.hi} ${r1.next} है, इसलिए यह ${r1.up ? "ऊपर" : "नीचे"} ${r1.result} बनता है, ${m[4]} नहीं।`,
      `ਪਹਿਲਾਂ ਰਾਊਂਡਿੰਗ ਜਾਂਚੋ। ${m[1]} ਵਿੱਚ ${digit.pa} ${r1.next} ਹੈ, ਇਸ ਲਈ ਇਹ ${r1.up ? "ਉੱਪਰ" : "ਹੇਠਾਂ"} ${r1.result} ਬਣਦਾ ਹੈ, ${m[4]} ਨਹੀਂ।`,
    ),
    tri(
      `${m[2]} → ${m[5]} is correct, and the student's addition is also correct.`,
      `${m[2]} → ${m[5]} सही है, और विद्यार्थी का जोड़ भी सही है।`,
      `${m[2]} → ${m[5]} ਸਹੀ ਹੈ, ਅਤੇ ਵਿਦਿਆਰਥੀ ਦਾ ਜੋੜ ਵੀ ਸਹੀ ਹੈ।`,
    ),
    tri(
      `Correct estimate: ${r1.result} + ${r2.result} = ${est}.`,
      `सही अनुमान: ${r1.result} + ${r2.result} = ${est}।`,
      `ਸਹੀ ਅੰਦਾਜ਼ਾ: ${r1.result} + ${r2.result} = ${est}।`,
    ),
  ], answer);
}

/* ------------------------------------------------------------------ */
/* Dispatch                                                            */
/* ------------------------------------------------------------------ */

export function buildSapCp008NativeLines(qlId: string, stem: string, answer: string): TriLines | undefined {
  const n = Number(qlId.slice(-3));
  switch (n) {
    case 129: case 130: case 131: case 132: case 133: case 134: case 136: case 138: case 141:
      return termsFirst(n, stem, answer);
    case 135: return roundedPair(stem, answer);
    case 137: return nearestMultiple(stem, answer);
    case 139: case 140: return missingTerm(n, stem, answer);
    case 142: case 143: return exactInterval(n, stem, answer);
    case 144: return overUnder(stem, answer);
    case 145: return compareEstimates(stem, answer);
    case 146: return wrongDirection(stem, answer);
    default: return undefined;
  }
}

void show;
void placeName;

/* ------------------------------------------------------------------ */
/* Distractor support: what common slips give for QL-129..134, 136, 138 */
/* ------------------------------------------------------------------ */

function truncTerm(text: string, dp: number): string | undefined {
  if (dp === 0) return /^\d+(?:\.\d+)?$/u.test(text) ? text.split(".")[0]! : undefined;
  if (dp < 0 && /^\d+$/u.test(text) && text.length > -dp) return text.slice(0, text.length + dp) + "0".repeat(-dp);
  return undefined;
}

/**
 * Values a student gets from typical slips on a "round every term first"
 * estimate: cutting the digits off instead of rounding, rounding to the
 * next coarser place, not rounding at all, and rounding only at the end.
 * Returns plain number texts (possibly equal to the answer; callers filter).
 */
export function sapCp008SlipValues(qlId: string, stem: string): string[] {
  const n = Number(qlId.slice(-3));
  if (![129, 130, 131, 132, 133, 134, 136, 138].includes(n)) return [];
  const dp = rule(stem);
  const m = /Estimate (.+?)\.$/u.exec(stem.trim());
  if (dp === undefined || !m) return [];
  const expr = m[1]!;
  const mapTerms = (f: (tok: string) => string | undefined): string | undefined => {
    let bad = false;
    const out = expr.replace(NUM, (tok, offset: number) => {
      const before = expr.slice(Math.max(0, offset - 2), offset);
      const after = expr.slice(offset + tok.length, offset + tok.length + 2);
      if (tok.length <= 2 && (after === " ×" || before === "× ")) return tok;
      const r = f(tok);
      if (r === undefined) bad = true;
      return r ?? tok;
    });
    return bad ? undefined : out;
  };
  const values: string[] = [];
  const push = (source: string | undefined) => {
    const v = source ? evaluateMixed(source) : undefined;
    if (v) values.push(v.value.text);
  };
  push(mapTerms((t) => truncTerm(t, dp)));
  push(mapTerms((t) => roundTerm(t, dp - 1)));
  const exact = evaluateMixed(expr);
  if (exact) {
    const x = dec(exact.value.text);
    const r = x && !x.neg ? roundAbs(x, dp) : undefined;
    if (r) values.push(r.result);
    values.push(exact.value.text);
  }
  return values;
}
