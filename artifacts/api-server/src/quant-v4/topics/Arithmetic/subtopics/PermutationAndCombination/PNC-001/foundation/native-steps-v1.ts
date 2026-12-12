/**
 * Native step-by-step explanations for PNC-001 (QL-001..106) in English, Hindi and Punjabi,
 * built from each question's own numbers and rendered as LaTeX (\( ... \)).
 *
 * Policy (same as TSD / SAP / PRT): every builder re-derives the answer from the solver's evidence
 * and returns null if it disagrees with the frozen answer, so the old explanation is kept.
 * Stems, options, answers and parameter generation are untouched.
 */
import type { Pnc001QuestionPackage } from "./types";

export type PncLang = "en" | "hi" | "pa";

const M = (s: string) => `\\(${s}\\)`;
const TIMES = " \\times ";
const fact = (k: number): number => (k <= 1 ? 1 : k * fact(k - 1));
const prod = (a: readonly number[]) => a.reduce((x, y) => x * y, 1);
const sum = (a: readonly number[]) => a.reduce((x, y) => x + y, 0);
const join = (a: readonly number[]) => a.join(TIMES);
/** 5! = 5 × 4 × 3 × 2 × 1 = 120 */
function factLine(k: number): string {
  if (k <= 1) return `${k}! = 1`;
  const parts = Array.from({ length: k }, (_, i) => k - i);
  const shown = k <= 8 ? parts.join(TIMES) : `${k}${TIMES}${k - 1}${TIMES}\\cdots${TIMES}1`;
  return `${k}! = ${shown} = ${fact(k)}`;
}
const descending = (n: number, r: number) => Array.from({ length: r }, (_, i) => n - i);
const bin = (n: number, r: number) => `\\binom{${n}}{${r}}`;
const perm = (n: number, r: number) => `{}^{${n}}P_{${r}}`;
const binValue = (n: number, r: number) => { let v = 1; for (let i = 0; i < r; i++) v = (v * (n - i)) / (i + 1); return Math.round(v); };
const permValue = (n: number, r: number) => prod(descending(n, r));

interface Out { en: string[]; hi: string[]; pa: string[]; value: number }

function lines(lang: PncLang, parts: Array<[string, string, string]>): string[] {
  const i = lang === "en" ? 0 : lang === "hi" ? 1 : 2;
  return parts.map((p) => p[i]);
}
const ans = (v: number): [string, string, string] => [`So the answer is ${v}.`, `अतः उत्तर ${v} है।`, `ਇਸ ਲਈ ਉੱਤਰ ${v} ਹੈ।`];

type Parts = Array<[string, string, string]>;

function build(q: Pnc001QuestionPackage): { parts: Parts; value: number } | null {
  const e = q.solver.evidence;
  const v = q.parameters.values;
  const fam = q.parameters.scenarioFamily;
  switch (e.operation) {
    case "PRODUCT": {
      const s = e.stageCounts!;
      const value = prod(s);
      return { value, parts: [
        ["Every stage is its own choice and each choice at one stage can go with every choice at the next, so multiply the stage counts (\"and\" means ×).",
          "हर चरण में एक अलग चुनाव है और एक चरण का हर विकल्प अगले चरण के हर विकल्प के साथ जुड़ सकता है, इसलिए चरणों की संख्याएँ गुणा करें (‘और’ का मतलब ×)।",
          "ਹਰ ਪੜਾਅ ਵਿੱਚ ਵੱਖਰੀ ਚੋਣ ਹੈ ਅਤੇ ਇੱਕ ਪੜਾਅ ਦੀ ਹਰ ਚੋਣ ਅਗਲੇ ਪੜਾਅ ਦੀ ਹਰ ਚੋਣ ਨਾਲ ਜੁੜ ਸਕਦੀ ਹੈ, ਇਸ ਲਈ ਪੜਾਵਾਂ ਦੀਆਂ ਗਿਣਤੀਆਂ ਗੁਣਾ ਕਰੋ (‘ਅਤੇ’ ਦਾ ਮਤਲਬ ×)।"],
        [`Stage counts: ${s.join(", ")}. Total = ${M(`${join(s)} = ${value}`)}.`,
          `चरणों के विकल्प: ${s.join(", ")}। कुल = ${M(`${join(s)} = ${value}`)}।`,
          `ਪੜਾਵਾਂ ਦੀਆਂ ਚੋਣਾਂ: ${s.join(", ")}। ਕੁੱਲ = ${M(`${join(s)} = ${value}`)}।`],
        ans(value),
      ] };
    }
    case "SUM": {
      const s = e.stageCounts!;
      const value = sum(s);
      return { value, parts: [
        ["Only one item is picked, from one group or another, and no item is in two groups, so add the group sizes (\"or\" means +).",
          "केवल एक ही चुनना है, किसी एक समूह से, और कोई विकल्प दो समूहों में नहीं है, इसलिए समूहों की संख्याएँ जोड़ें (‘या’ का मतलब +)।",
          "ਸਿਰਫ਼ ਇੱਕ ਹੀ ਚੁਣਨਾ ਹੈ, ਕਿਸੇ ਇੱਕ ਸਮੂਹ ਵਿੱਚੋਂ, ਅਤੇ ਕੋਈ ਚੋਣ ਦੋ ਸਮੂਹਾਂ ਵਿੱਚ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਸਮੂਹਾਂ ਦੀਆਂ ਗਿਣਤੀਆਂ ਜੋੜੋ (‘ਜਾਂ’ ਦਾ ਮਤਲਬ +)।"],
        [`Total = ${M(`${s.join(" + ")} = ${value}`)}.`, `कुल = ${M(`${s.join(" + ")} = ${value}`)}।`, `ਕੁੱਲ = ${M(`${s.join(" + ")} = ${value}`)}।`],
        ans(value),
      ] };
    }
    case "SUM_OF_PRODUCTS": {
      const c = e.caseCounts!;
      const value = sum(c.map((x) => prod(x.factors)));
      const w = c.map((x) => `(${join(x.factors)})`).join(" + ");
      const w2 = c.map((x) => prod(x.factors)).join(" + ");
      return { value, parts: [
        ["The two cases cannot happen together, so find the count inside each case by multiplying, then add the cases.",
          "दोनों स्थितियाँ एक साथ नहीं हो सकतीं, इसलिए हर स्थिति के भीतर गुणा करके गिनती निकालें, फिर स्थितियों को जोड़ें।",
          "ਦੋਵੇਂ ਸਥਿਤੀਆਂ ਇਕੱਠੀਆਂ ਨਹੀਂ ਹੋ ਸਕਦੀਆਂ, ਇਸ ਲਈ ਹਰ ਸਥਿਤੀ ਦੇ ਅੰਦਰ ਗੁਣਾ ਕਰਕੇ ਗਿਣਤੀ ਕੱਢੋ, ਫਿਰ ਸਥਿਤੀਆਂ ਨੂੰ ਜੋੜੋ।"],
        [`Total = ${M(`${w} = ${w2} = ${value}`)}.`, `कुल = ${M(`${w} = ${w2} = ${value}`)}।`, `ਕੁੱਲ = ${M(`${w} = ${w2} = ${value}`)}।`],
        ans(value),
      ] };
    }
    case "COMPLEMENT": {
      const s = e.stageCounts!;
      const all = prod(s);
      const value = all - e.invalidCount!;
      return { value, parts: [
        ["First count every pairing as if nothing were blocked, then subtract the pairings that are not allowed.",
          "पहले यह मानकर सभी जोड़े गिनें कि कोई रोक नहीं है, फिर जो जोड़े मान्य नहीं हैं उन्हें घटा दें।",
          "ਪਹਿਲਾਂ ਇਹ ਮੰਨ ਕੇ ਸਾਰੇ ਜੋੜੇ ਗਿਣੋ ਕਿ ਕੋਈ ਰੋਕ ਨਹੀਂ ਹੈ, ਫਿਰ ਜੋ ਜੋੜੇ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹਨ ਉਹ ਘਟਾ ਦਿਓ।"],
        [`All pairings = ${M(`${join(s)} = ${all}`)}; not allowed = ${e.invalidCount}.`,
          `सभी जोड़े = ${M(`${join(s)} = ${all}`)}; अमान्य जोड़े = ${e.invalidCount}।`,
          `ਸਾਰੇ ਜੋੜੇ = ${M(`${join(s)} = ${all}`)}; ਨਾ-ਮਨਜ਼ੂਰ ਜੋੜੇ = ${e.invalidCount}।`],
        [`Valid = ${M(`${all} - ${e.invalidCount} = ${value}`)}.`, `मान्य = ${M(`${all} - ${e.invalidCount} = ${value}`)}।`, `ਮਨਜ਼ੂਰ = ${M(`${all} - ${e.invalidCount} = ${value}`)}।`],
        ans(value),
      ] };
    }
    case "EXACT_DIVISION": {
      const value = e.totalChoices! / e.knownChoices!;
      if (!Number.isInteger(value)) return null;
      return { value, parts: [
        ["Total pairs = (choices in the known stage) × (choices in the missing stage), so divide the total by the known stage.",
          "कुल जोड़े = (ज्ञात चरण के विकल्प) × (अज्ञात चरण के विकल्प), इसलिए कुल को ज्ञात चरण के विकल्पों से भाग दें।",
          "ਕੁੱਲ ਜੋੜੇ = (ਜਾਣੇ ਪੜਾਅ ਦੀਆਂ ਚੋਣਾਂ) × (ਅਣਜਾਣ ਪੜਾਅ ਦੀਆਂ ਚੋਣਾਂ), ਇਸ ਲਈ ਕੁੱਲ ਨੂੰ ਜਾਣੇ ਪੜਾਅ ਦੀਆਂ ਚੋਣਾਂ ਨਾਲ ਭਾਗ ਦਿਓ।"],
        [`Missing stage = ${M(`${e.totalChoices} \\div ${e.knownChoices} = ${value}`)}.`, `अज्ञात चरण = ${M(`${e.totalChoices} \\div ${e.knownChoices} = ${value}`)}।`, `ਅਣਜਾਣ ਪੜਾਅ = ${M(`${e.totalChoices} \\div ${e.knownChoices} = ${value}`)}।`],
        ans(value),
      ] };
    }
    case "FACTORIAL": {
      const k = e.factorialArgument!;
      const value = fact(k);
      const shift: Parts = v.n !== undefined ? [[
        `Put n = ${v.n}: ${M(`(n - 1)! = ${k}!`)}.`, `n = ${v.n} रखने पर ${M(`(n - 1)! = ${k}!`)}।`, `n = ${v.n} ਰੱਖਣ ਉੱਤੇ ${M(`(n - 1)! = ${k}!`)}।`]] : [];
      return { value, parts: [
        ["A factorial multiplies the number by every smaller whole number down to 1.",
          "क्रमगुणित (फैक्टोरियल) में संख्या को उससे छोटी हर पूर्ण संख्या से 1 तक गुणा किया जाता है।",
          "ਫੈਕਟੋਰੀਅਲ ਵਿੱਚ ਸੰਖਿਆ ਨੂੰ ਉਸ ਤੋਂ ਛੋਟੀ ਹਰ ਪੂਰਨ ਸੰਖਿਆ ਨਾਲ 1 ਤੱਕ ਗੁਣਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।"],
        ...shift,
        [M(factLine(k)), M(factLine(k)), M(factLine(k))],
        ans(value),
      ] };
    }
    case "FACTORIAL_UNIT_EXPRESSION": {
      const k = e.factorialArgument!;
      const f = fact(k);
      const add = e.unitOperation === "ADD";
      const value = add ? 1 + f : f - 1;
      const expr = add ? `0! + ${k}! = 1 + ${f} = ${value}` : `${k}! - 1! = ${f} - 1 = ${value}`;
      return { value, parts: [
        ["Remember that 0! = 1 and 1! = 1. Work out the bigger factorial first, then add or subtract this 1.",
          "याद रखें 0! = 1 और 1! = 1। पहले बड़े क्रमगुणित का मान निकालें, फिर इस 1 को जोड़ें या घटाएँ।",
          "ਯਾਦ ਰੱਖੋ 0! = 1 ਅਤੇ 1! = 1। ਪਹਿਲਾਂ ਵੱਡੇ ਫੈਕਟੋਰੀਅਲ ਦਾ ਮੁੱਲ ਕੱਢੋ, ਫਿਰ ਇਸ 1 ਨੂੰ ਜੋੜੋ ਜਾਂ ਘਟਾਓ।"],
        [M(factLine(k)), M(factLine(k)), M(factLine(k))],
        [M(expr), M(expr), M(expr)],
        ans(value),
      ] };
    }
    case "FACTORIAL_QUOTIENT": {
      const u = e.factorialUpper!, l = e.factorialLower!;
      const fs = e.factorialFactors!;
      const value = prod(fs);
      if (fact(u) / fact(l) !== value) return null;
      const general = fam === "successorFactorialQuotient" ? `\\frac{(n+1)!}{n!} = n + 1`
        : fam === "doubleSuccessorFactorialQuotient" ? `\\frac{(n+2)!}{n!} = (n+2)(n+1)` : "";
      const nVal = v.n !== undefined ? ` n = ${v.n}` : "";
      const working = fs.length > 1 ? `\\frac{${u}!}{${l}!} = ${fs.join(TIMES)} = ${value}` : `\\frac{${u}!}{${l}!} = ${value}`;
      const first: [string, string, string] = general
        ? [`Write the bigger factorial only as far as the smaller one, then cancel: ${M(general)} (put${nVal}).`,
           `बड़े क्रमगुणित को छोटे क्रमगुणित तक लिखकर काट दें: ${M(general)} (${nVal.trim()} रखें)।`,
           `ਵੱਡੇ ਫੈਕਟੋਰੀਅਲ ਨੂੰ ਛੋਟੇ ਫੈਕਟੋਰੀਅਲ ਤੱਕ ਲਿਖ ਕੇ ਕੱਟੋ: ${M(general)} (${nVal.trim()} ਰੱਖੋ)।`]
        : ["Do not work out both factorials. Expand the bigger one only down to the smaller one and cancel the common part.",
           "दोनों क्रमगुणित अलग-अलग न निकालें। बड़े को छोटे तक फैलाएँ और समान भाग काट दें।",
           "ਦੋਵੇਂ ਫੈਕਟੋਰੀਅਲ ਵੱਖਰੇ ਨਾ ਕੱਢੋ। ਵੱਡੇ ਨੂੰ ਛੋਟੇ ਤੱਕ ਫੈਲਾਓ ਅਤੇ ਸਾਂਝਾ ਹਿੱਸਾ ਕੱਟ ਦਿਓ।"];
      return { value, parts: [first, [M(working), M(working), M(working)], ans(value)] };
    }
    case "FACTORIAL_INVERSE": {
      const m = e.matchedFactorialArgument!;
      const shiftBy = e.displayedShift ?? 0;
      const value = m - shiftBy;
      if (fact(m) !== e.factorialTarget) return null;
      const table = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((k) => k <= m).map((k) => `${k}! = ${fact(k)}`).join(",\\; ");
      const expr = shiftBy ? `(n + ${shiftBy})! = ${e.factorialTarget} \\Rightarrow n + ${shiftBy} = ${m} \\Rightarrow n = ${value}` : `n! = ${e.factorialTarget} \\Rightarrow n = ${value}`;
      return { value, parts: [
        ["Write the factorials one after another until you reach the given number.",
          "क्रमगुणित एक-एक करके तब तक लिखें जब तक दी गई संख्या न मिल जाए।",
          "ਫੈਕਟੋਰੀਅਲ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਉਦੋਂ ਤੱਕ ਲਿਖੋ ਜਦੋਂ ਤੱਕ ਦਿੱਤੀ ਸੰਖਿਆ ਨਾ ਮਿਲ ਜਾਵੇ।"],
        [M(table), M(table), M(table)],
        [M(expr), M(expr), M(expr)],
        ans(value),
      ] };
    }
    case "FACTORIAL_QUOTIENT_INVERSE": {
      const n = e.factorialUpper!;
      const t = e.factorialTarget!;
      if ((n * (n - 1) !== t) || n !== q.parameters.values.solutionN) return null;
      const expr = `\\frac{n!}{(n-2)!} = n(n-1) = ${t} = ${n}${TIMES}${n - 1} \\Rightarrow n = ${n}`;
      return { value: n, parts: [
        ["Cancel (n − 2)! from n! first. What is left is n(n − 1), a product of two consecutive numbers.",
          "पहले n! में से (n − 2)! को काट दें। शेष n(n − 1) बचता है, जो दो क्रमागत संख्याओं का गुणनफल है।",
          "ਪਹਿਲਾਂ n! ਵਿੱਚੋਂ (n − 2)! ਕੱਟ ਦਿਓ। ਬਾਕੀ n(n − 1) ਬਚਦਾ ਹੈ, ਜੋ ਦੋ ਲਗਾਤਾਰ ਸੰਖਿਆਵਾਂ ਦਾ ਗੁਣਨਫਲ ਹੈ।"],
        [`Split ${t} into two consecutive numbers: ${M(expr)}.`, `${t} को दो क्रमागत संख्याओं में बाँटें: ${M(expr)}।`, `${t} ਨੂੰ ਦੋ ਲਗਾਤਾਰ ਸੰਖਿਆਵਾਂ ਵਿੱਚ ਵੰਡੋ: ${M(expr)}।`],
        ans(n),
      ] };
    }
    case "PERMUTATION_ALL": {
      const n = e.permutationTotalObjects!;
      const value = fact(n);
      const expr = `${perm(n, n)} = ${factLine(n)}`;
      return { value, parts: [
        ["All the objects are different and every one is used, so each new order is a new arrangement. The count is n!.",
          "सभी वस्तुएँ अलग हैं और सभी का उपयोग होता है, इसलिए हर नया क्रम एक नई व्यवस्था है। गिनती n! होती है।",
          "ਸਾਰੀਆਂ ਵਸਤੂਆਂ ਵੱਖਰੀਆਂ ਹਨ ਅਤੇ ਸਾਰੀਆਂ ਵਰਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਹਰ ਨਵਾਂ ਕ੍ਰਮ ਨਵੀਂ ਵਿਵਸਥਾ ਹੈ। ਗਿਣਤੀ n! ਹੁੰਦੀ ਹੈ।"],
        [M(expr), M(expr), M(expr)],
        ans(value),
      ] };
    }
    case "PERMUTATION_PARTIAL": {
      const n = e.permutationTotalObjects!, r = e.permutationSelectedObjects!;
      const fs = e.permutationFactors!;
      const value = permValue(n, r);
      if (join(fs) !== join(descending(n, r))) return null;
      const expr = `${perm(n, r)} = ${join(fs)} = ${value}`;
      return { value, parts: [
        ["The places are different (order matters) and nothing is repeated, so fill the places one by one with one fewer choice each time.",
          "स्थान अलग-अलग हैं (क्रम मायने रखता है) और कुछ दोहराया नहीं जाता, इसलिए स्थान एक-एक करके भरें, हर बार एक विकल्प कम होता जाता है।",
          "ਥਾਵਾਂ ਵੱਖਰੀਆਂ ਹਨ (ਕ੍ਰਮ ਮਾਇਨੇ ਰੱਖਦਾ ਹੈ) ਅਤੇ ਕੁਝ ਦੁਹਰਾਇਆ ਨਹੀਂ ਜਾਂਦਾ, ਇਸ ਲਈ ਥਾਵਾਂ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਭਰੋ, ਹਰ ਵਾਰ ਇੱਕ ਚੋਣ ਘਟਦੀ ਜਾਂਦੀ ਹੈ।"],
        [`${r} places, starting from ${n} choices: ${M(expr)}.`, `${r} स्थान, ${n} विकल्पों से शुरू करके: ${M(expr)}।`, `${r} ਥਾਵਾਂ, ${n} ਚੋਣਾਂ ਤੋਂ ਸ਼ੁਰੂ ਕਰਕੇ: ${M(expr)}।`],
        ans(value),
      ] };
    }
    case "PERMUTATION_INVERSE": {
      const n = e.permutationTotalObjects!, r = e.permutationSelectedObjects!;
      const t = e.permutationTarget!;
      const fs = descending(n, r);
      if (prod(fs) !== t) return null;
      const isN = e.recoveredPermutationParameter === "n";
      const value = isN ? n : r;
      const expr = `${perm(n, r)} = ${join(fs)} = ${t}`;
      return { value, parts: isN ? [
        [`${M(`{}^{n}P_{${r}}`)} is the product of ${r} numbers going down from n. Split ${t} into ${r} consecutive numbers.`,
          `${M(`{}^{n}P_{${r}}`)} में n से नीचे की ओर ${r} संख्याओं का गुणनफल होता है। ${t} को ${r} क्रमागत संख्याओं में बाँटें।`,
          `${M(`{}^{n}P_{${r}}`)} ਵਿੱਚ n ਤੋਂ ਹੇਠਾਂ ਵੱਲ ${r} ਸੰਖਿਆਵਾਂ ਦਾ ਗੁਣਨਫਲ ਹੁੰਦਾ ਹੈ। ${t} ਨੂੰ ${r} ਲਗਾਤਾਰ ਸੰਖਿਆਵਾਂ ਵਿੱਚ ਵੰਡੋ।`],
        [`${M(expr)}, and the largest number is n, so n = ${n}.`, `${M(expr)}, और सबसे बड़ी संख्या n है, इसलिए n = ${n}।`, `${M(expr)}, ਅਤੇ ਸਭ ਤੋਂ ਵੱਡੀ ਸੰਖਿਆ n ਹੈ, ਇਸ ਲਈ n = ${n}।`],
        ans(value),
      ] : [
        [`${M(`{}^{${n}}P_{r}`)}: keep multiplying ${n}, ${n - 1}, ${n - 2}, … until the product becomes ${t}.`,
          `${M(`{}^{${n}}P_{r}`)}: ${n}, ${n - 1}, ${n - 2}, … को तब तक गुणा करते जाएँ जब तक गुणनफल ${t} न हो जाए।`,
          `${M(`{}^{${n}}P_{r}`)}: ${n}, ${n - 1}, ${n - 2}, … ਨੂੰ ਉਦੋਂ ਤੱਕ ਗੁਣਾ ਕਰਦੇ ਜਾਓ ਜਦੋਂ ਤੱਕ ਗੁਣਨਫਲ ${t} ਨਾ ਹੋ ਜਾਵੇ।`],
        [`${M(expr)} uses ${r} factors, so r = ${r}.`, `${M(expr)} में ${r} गुणक हैं, इसलिए r = ${r}।`, `${M(expr)} ਵਿੱਚ ${r} ਗੁਣਕ ਹਨ, ਇਸ ਲਈ r = ${r}।`],
        ans(value),
      ] };
    }
    case "COMBINATION_DIRECT": {
      const n = e.combinationTotalObjects!, r = e.combinationSelectedObjects!;
      const value = binValue(n, r);
      const o = permValue(n, r);
      if (o !== e.combinationOrderedCount || o / fact(r) !== value) return null;
      const expr = `${bin(n, r)} = \\frac{${join(descending(n, r))}}{${r}!} = \\frac{${o}}{${fact(r)}} = ${value}`;
      return { value, parts: [
        ["Only the chosen group matters, not the order in which it is picked. Count the ordered picks, then divide by r! to remove the repeats.",
          "केवल चुना गया समूह मायने रखता है, चुनने का क्रम नहीं। पहले क्रम सहित चयन गिनें, फिर दोहराव हटाने के लिए r! से भाग दें।",
          "ਸਿਰਫ਼ ਚੁਣਿਆ ਸਮੂਹ ਮਾਇਨੇ ਰੱਖਦਾ ਹੈ, ਚੁਣਨ ਦਾ ਕ੍ਰਮ ਨਹੀਂ। ਪਹਿਲਾਂ ਕ੍ਰਮ ਸਹਿਤ ਚੋਣਾਂ ਗਿਣੋ, ਫਿਰ ਦੁਹਰਾਓ ਹਟਾਉਣ ਲਈ r! ਨਾਲ ਭਾਗ ਦਿਓ।"],
        [M(expr), M(expr), M(expr)],
        ans(value),
      ] };
    }
    case "COMBINATION_INVERSE": {
      const n = e.combinationTotalObjects!, r = e.combinationSelectedObjects!;
      const t = e.combinationTarget!;
      if (binValue(n, r) !== t) return null;
      const isN = e.recoveredCombinationParameter === "n";
      const value = isN ? n : r;
      const expr = `${bin(n, r)} = \\frac{${join(descending(n, r))}}{${r}!} = ${t}`;
      return { value, parts: isN ? [
        [`${M(`\\binom{n}{${r}} = ${t}`)}: try values of n until the combination equals ${t}.`,
          `${M(`\\binom{n}{${r}} = ${t}`)}: n के मान आज़माएँ जब तक संयोजन ${t} न हो जाए।`,
          `${M(`\\binom{n}{${r}} = ${t}`)}: n ਦੇ ਮੁੱਲ ਅਜ਼ਮਾਓ ਜਦੋਂ ਤੱਕ ਸੰਯੋਜਨ ${t} ਨਾ ਹੋ ਜਾਵੇ।`],
        [`${M(expr)}, so n = ${n}.`, `${M(expr)}, इसलिए n = ${n}।`, `${M(expr)}, ਇਸ ਲਈ n = ${n}।`],
        ans(value),
      ] : [
        [`${M(`\\binom{${n}}{r} = ${t}`)}: r is limited to the lower half, so try r = 1, 2, 3, … in that range.`,
          `${M(`\\binom{${n}}{r} = ${t}`)}: r निचले आधे भाग तक सीमित है, इसलिए उस सीमा में r = 1, 2, 3, … आज़माएँ।`,
          `${M(`\\binom{${n}}{r} = ${t}`)}: r ਹੇਠਲੇ ਅੱਧ ਤੱਕ ਸੀਮਿਤ ਹੈ, ਇਸ ਲਈ ਉਸ ਸੀਮਾ ਵਿੱਚ r = 1, 2, 3, … ਅਜ਼ਮਾਓ।`],
        [`${M(expr)}, so r = ${r}.`, `${M(expr)}, इसलिए r = ${r}।`, `${M(expr)}, ਇਸ ਲਈ r = ${r}।`],
        ans(value),
      ] };
    }
    case "COMBINATION_SYMMETRY": {
      const n = e.combinationTotalObjects!, k = e.combinationKnownSelection!, r = e.combinationSelectedObjects!;
      if (n - k !== r) return null;
      const expr = `${bin(n, k)} = ${bin(n, n - k)} \\Rightarrow r = ${n} - ${k} = ${r}`;
      return { value: r, parts: [
        ["Choosing k things is the same as leaving out the other n − k things, so the two combinations are equal: C(n, r) = C(n, n − r).",
          "k वस्तुएँ चुनना वही है जो बाकी n − k वस्तुएँ छोड़ना है, इसलिए दोनों संयोजन बराबर हैं: C(n, r) = C(n, n − r)।",
          "k ਵਸਤੂਆਂ ਚੁਣਨਾ ਉਹੀ ਹੈ ਜੋ ਬਾਕੀ n − k ਵਸਤੂਆਂ ਛੱਡਣਾ ਹੈ, ਇਸ ਲਈ ਦੋਵੇਂ ਸੰਯੋਜਨ ਬਰਾਬਰ ਹਨ: C(n, r) = C(n, n − r)।"],
        [`The other index is ${M(expr)}; it is above the middle, as the question asks.`, `दूसरा सूचकांक ${M(expr)} है; यह प्रश्न की शर्त के अनुसार मध्य से ऊपर है।`, `ਦੂਜਾ ਸੂਚਕ ${M(expr)} ਹੈ; ਇਹ ਪ੍ਰਸ਼ਨ ਦੀ ਸ਼ਰਤ ਅਨੁਸਾਰ ਵਿਚਕਾਰੋਂ ਉੱਪਰ ਹੈ।`],
        ans(r),
      ] };
    }
    case "NUMBER_NO_ZERO_NO_REPEAT":
    case "NUMBER_WITH_ZERO_NO_REPEAT":
    case "NUMBER_REPETITION": {
      const pc = e.positionChoices!;
      const value = prod(pc);
      const withZero = e.operation !== "NUMBER_NO_ZERO_NO_REPEAT";
      const rep = e.operation === "NUMBER_REPETITION";
      const cue: [string, string, string] = rep
        ? ["Fill the places from the left. The first digit cannot be 0, but later places can use every digit again, since repeats are allowed.",
          "स्थान बाईं ओर से भरें। पहला अंक 0 नहीं हो सकता, पर दोहराव मान्य है, इसलिए बाद के स्थानों पर सभी अंक फिर से उपलब्ध हैं।",
          "ਥਾਵਾਂ ਖੱਬੇ ਪਾਸਿਓਂ ਭਰੋ। ਪਹਿਲਾ ਅੰਕ 0 ਨਹੀਂ ਹੋ ਸਕਦਾ, ਪਰ ਦੁਹਰਾਓ ਮਨਜ਼ੂਰ ਹੈ, ਇਸ ਲਈ ਬਾਅਦ ਦੀਆਂ ਥਾਵਾਂ ਉੱਤੇ ਸਾਰੇ ਅੰਕ ਫਿਰ ਉਪਲਬਧ ਹਨ।"]
        : withZero
          ? ["Fill the places from the left. The first digit cannot be 0, so it has one choice fewer; after that each place has one fewer digit than the place before (no repeats), and 0 is allowed.",
            "स्थान बाईं ओर से भरें। पहला अंक 0 नहीं हो सकता, इसलिए उसके विकल्प एक कम हैं; आगे हर स्थान पर पिछले से एक अंक कम बचता है (दोहराव नहीं), और 0 मान्य है।",
            "ਥਾਵਾਂ ਖੱਬੇ ਪਾਸਿਓਂ ਭਰੋ। ਪਹਿਲਾ ਅੰਕ 0 ਨਹੀਂ ਹੋ ਸਕਦਾ, ਇਸ ਲਈ ਉਸ ਦੀਆਂ ਚੋਣਾਂ ਇੱਕ ਘੱਟ ਹਨ; ਅੱਗੇ ਹਰ ਥਾਂ ਉੱਤੇ ਪਿਛਲੀ ਤੋਂ ਇੱਕ ਅੰਕ ਘੱਟ ਬਚਦਾ ਹੈ (ਦੁਹਰਾਓ ਨਹੀਂ), ਅਤੇ 0 ਮਨਜ਼ੂਰ ਹੈ।"]
          : ["Fill the places from the left. There is no 0, and digits are not repeated, so each place has one fewer digit than the place before.",
            "स्थान बाईं ओर से भरें। 0 नहीं है और अंक दोहराए नहीं जाते, इसलिए हर स्थान पर पिछले से एक अंक कम बचता है।",
            "ਥਾਵਾਂ ਖੱਬੇ ਪਾਸਿਓਂ ਭਰੋ। 0 ਨਹੀਂ ਹੈ ਅਤੇ ਅੰਕ ਦੁਹਰਾਏ ਨਹੀਂ ਜਾਂਦੇ, ਇਸ ਲਈ ਹਰ ਥਾਂ ਉੱਤੇ ਪਿਛਲੀ ਤੋਂ ਇੱਕ ਅੰਕ ਘੱਟ ਬਚਦਾ ਹੈ।"];
      return { value, parts: [
        cue,
        [`Choices place by place: ${M(`${join(pc)} = ${value}`)}.`, `स्थान-दर-स्थान विकल्प: ${M(`${join(pc)} = ${value}`)}।`, `ਥਾਂ-ਦਰ-ਥਾਂ ਚੋਣਾਂ: ${M(`${join(pc)} = ${value}`)}।`],
        ans(value),
      ] };
    }
    case "CODE_REPETITION": {
      const pc = e.positionChoices!;
      const value = prod(pc);
      const expr = `${pc[0]}^{${pc.length}} = ${value}`;
      return { value, parts: [
        ["It is a code, not a number, so 0 may come first, and repeats are allowed: every place has the same number of choices.",
          "यह कोड है, संख्या नहीं, इसलिए 0 शुरू में आ सकता है और दोहराव मान्य है: हर स्थान पर विकल्पों की संख्या समान है।",
          "ਇਹ ਕੋਡ ਹੈ, ਸੰਖਿਆ ਨਹੀਂ, ਇਸ ਲਈ 0 ਸ਼ੁਰੂ ਵਿੱਚ ਆ ਸਕਦਾ ਹੈ ਅਤੇ ਦੁਹਰਾਓ ਮਨਜ਼ੂਰ ਹੈ: ਹਰ ਥਾਂ ਉੱਤੇ ਚੋਣਾਂ ਦੀ ਗਿਣਤੀ ਬਰਾਬਰ ਹੈ।"],
        [`${pc.length} places with ${pc[0]} choices each: ${M(expr)}.`, `${pc.length} स्थान, हर एक पर ${pc[0]} विकल्प: ${M(expr)}।`, `${pc.length} ਥਾਵਾਂ, ਹਰ ਇੱਕ ਉੱਤੇ ${pc[0]} ਚੋਣਾਂ: ${M(expr)}।`],
        ans(value),
      ] };
    }
    case "PARITY_NUMBER":
    case "DIVISIBLE_BY_FIVE": {
      const cases = e.caseCounts!;
      const value = sum(cases.map((c) => prod(c.factors)));
      const ends = e.eligibleLastDigits!;
      const five = e.operation === "DIVISIBLE_BY_FIVE";
      const odd = !five && ends.every((d) => d % 2 === 1);
      const kind: [string, string, string] = five ? ["divisible by 5 the last digit must be 0 or 5", "5 से विभाज्य होने के लिए अंतिम अंक 0 या 5 होना चाहिए", "5 ਨਾਲ ਭਾਗਯੋਗ ਹੋਣ ਲਈ ਆਖ਼ਰੀ ਅੰਕ 0 ਜਾਂ 5 ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ"]
        : odd ? ["odd the last digit must be one of " + ends.join(", "), "विषम होने के लिए अंतिम अंक " + ends.join(", ") + " में से कोई एक होना चाहिए", "ਟਾਂਕ ਹੋਣ ਲਈ ਆਖ਼ਰੀ ਅੰਕ " + ends.join(", ") + " ਵਿੱਚੋਂ ਕੋਈ ਇੱਕ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ"]
        : ["even the last digit must be one of " + ends.join(", "), "सम होने के लिए अंतिम अंक " + ends.join(", ") + " में से कोई एक होना चाहिए", "ਜਿਸਤ ਹੋਣ ਲਈ ਆਖ਼ਰੀ ਅੰਕ " + ends.join(", ") + " ਵਿੱਚੋਂ ਕੋਈ ਇੱਕ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ"];
      const hasZeroSplit = cases.length > 1;
      const label = (idx: number): [string, string, string] => {
        const l = cases[idx].label;
        if (l === "ends in 0") return ["Ends in 0", "अंत में 0", "ਅੰਤ ਵਿੱਚ 0"];
        if (l === "ends in 5") return ["Ends in 5", "अंत में 5", "ਅੰਤ ਵਿੱਚ 5"];
        if (l === "ends in non-zero even digit") return ["Ends in a non-zero even digit", "अंत में शून्य के अलावा कोई सम अंक", "ਅੰਤ ਵਿੱਚ ਸਿਫ਼ਰ ਤੋਂ ਇਲਾਵਾ ਕੋਈ ਜਿਸਤ ਅੰਕ"];
        return ["Ending digits allowed", "अंतिम अंक के विकल्प", "ਆਖ਼ਰੀ ਅੰਕ ਦੇ ਵਿਕਲਪ"];
      };
      const caseParts: Parts = cases.map((c, i) => {
        const w = `${join(c.factors)} = ${prod(c.factors)}`;
        const [a, b, d] = label(i);
        return [`${a}: ${M(w)}.`, `${b}: ${M(w)}।`, `${d}: ${M(w)}।`];
      });
      const total = hasZeroSplit ? cases.map((c) => prod(c.factors)).join(" + ") + ` = ${value}` : `${value}`;
      return { value, parts: [
        [`Fix the last digit first, because for the number to be ${kind[0]}. Then fill the other places from the left, taking care of 0 in the first place and of digits already used.`,
          `पहले अंतिम अंक तय करें, क्योंकि ${kind[1]}। फिर बाकी स्थान बाईं ओर से भरें; पहले स्थान पर 0 और पहले से प्रयुक्त अंकों का ध्यान रखें।`,
          `ਪਹਿਲਾਂ ਆਖ਼ਰੀ ਅੰਕ ਤੈਅ ਕਰੋ, ਕਿਉਂਕਿ ${kind[2]}। ਫਿਰ ਬਾਕੀ ਥਾਵਾਂ ਖੱਬੇ ਪਾਸਿਓਂ ਭਰੋ; ਪਹਿਲੀ ਥਾਂ ਉੱਤੇ 0 ਅਤੇ ਪਹਿਲਾਂ ਵਰਤੇ ਅੰਕਾਂ ਦਾ ਧਿਆਨ ਰੱਖੋ।`],
        ...caseParts,
        ...(hasZeroSplit ? [[`Total = ${M(total)}.`, `कुल = ${M(total)}।`, `ਕੁੱਲ = ${M(total)}।`] as [string, string, string]] : []),
        ans(value),
      ] };
    }
    case "THRESHOLD_NUMBER": {
      const firsts = e.qualifyingFirstDigits!;
      const rest = e.suffixArrangementCount!;
      const value = firsts.length * rest;
      const nn = e.symbolCount! - 1;
      const expr = `${firsts.length}${TIMES}${perm(nn, 3)} = ${firsts.length}${TIMES}${rest} = ${value}`;
      return { value, parts: [
        [`The first digit must be one of ${firsts.join(", ")} to be above the threshold. The other three places can then be filled in any order from the remaining digits (0 is allowed there).`,
          `सीमा से बड़ा होने के लिए पहला अंक ${firsts.join(", ")} में से कोई एक होना चाहिए। शेष तीन स्थान बचे अंकों से किसी भी क्रम में भरे जा सकते हैं (वहाँ 0 मान्य है)।`,
          `ਸੀਮਾ ਤੋਂ ਵੱਡਾ ਹੋਣ ਲਈ ਪਹਿਲਾ ਅੰਕ ${firsts.join(", ")} ਵਿੱਚੋਂ ਕੋਈ ਇੱਕ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ। ਬਾਕੀ ਤਿੰਨ ਥਾਵਾਂ ਬਚੇ ਅੰਕਾਂ ਤੋਂ ਕਿਸੇ ਵੀ ਕ੍ਰਮ ਵਿੱਚ ਭਰੀਆਂ ਜਾ ਸਕਦੀਆਂ ਹਨ (ਉੱਥੇ 0 ਮਨਜ਼ੂਰ ਹੈ)।`],
        [`${firsts.length} choices for the first place, then ${nn} digits left for 3 places: ${M(expr)}.`, `पहले स्थान के ${firsts.length} विकल्प, फिर 3 स्थानों के लिए ${nn} अंक बचे: ${M(expr)}।`, `ਪਹਿਲੀ ਥਾਂ ਦੀਆਂ ${firsts.length} ਚੋਣਾਂ, ਫਿਰ 3 ਥਾਵਾਂ ਲਈ ${nn} ਅੰਕ ਬਚੇ: ${M(expr)}।`],
        ans(value),
      ] };
    }
    case "ALPHANUMERIC_CODE": {
      const value = e.letterChoices! ** e.letterSlots! * e.digitChoices! ** e.digitSlots!;
      const expr = `${e.letterChoices}^{${e.letterSlots}}${TIMES}${e.digitChoices}^{${e.digitSlots}} = ${e.letterStageCount}${TIMES}${e.digitStageCount} = ${value}`;
      return { value, parts: [
        ["The pattern is fixed (letters first, then digits) and repeats are allowed, so every place keeps all its choices. Multiply the letter places by the digit places.",
          "ढाँचा तय है (पहले अक्षर, फिर अंक) और दोहराव मान्य है, इसलिए हर स्थान पर सभी विकल्प बने रहते हैं। अक्षर वाले स्थानों और अंक वाले स्थानों की गिनतियाँ गुणा करें।",
          "ਢਾਂਚਾ ਤੈਅ ਹੈ (ਪਹਿਲਾਂ ਅੱਖਰ, ਫਿਰ ਅੰਕ) ਅਤੇ ਦੁਹਰਾਓ ਮਨਜ਼ੂਰ ਹੈ, ਇਸ ਲਈ ਹਰ ਥਾਂ ਉੱਤੇ ਸਾਰੀਆਂ ਚੋਣਾਂ ਬਣੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ। ਅੱਖਰ ਵਾਲੀਆਂ ਅਤੇ ਅੰਕ ਵਾਲੀਆਂ ਥਾਵਾਂ ਦੀਆਂ ਗਿਣਤੀਆਂ ਗੁਣਾ ਕਰੋ।"],
        [M(expr), M(expr), M(expr)],
        ans(value),
      ] };
    }
    case "CODE_REPETITION_INVERSE": {
      const L = e.digitLength!, n = e.recoveredCodeSymbolCount!;
      if (n ** L !== e.codeTarget) return null;
      const expr = `n^{${L}} = ${e.codeTarget} \\Rightarrow ${n}^{${L}} = ${e.codeTarget} \\Rightarrow n = ${n}`;
      return { value: n, parts: [
        [`With repeats allowed each of the ${L} places has n choices, so the total is ${M(`n^{${L}}`)}.`, `दोहराव मान्य होने पर ${L} में से हर स्थान पर n विकल्प हैं, इसलिए कुल ${M(`n^{${L}}`)} होता है।`, `ਦੁਹਰਾਓ ਮਨਜ਼ੂਰ ਹੋਣ ਉੱਤੇ ${L} ਵਿੱਚੋਂ ਹਰ ਥਾਂ ਉੱਤੇ n ਚੋਣਾਂ ਹਨ, ਇਸ ਲਈ ਕੁੱਲ ${M(`n^{${L}}`)} ਹੁੰਦਾ ਹੈ।`],
        [`Find the number whose power is ${e.codeTarget}: ${M(expr)}.`, `वह संख्या खोजें जिसकी घात ${e.codeTarget} हो: ${M(expr)}।`, `ਉਹ ਸੰਖਿਆ ਲੱਭੋ ਜਿਸ ਦੀ ਘਾਤ ${e.codeTarget} ਹੋਵੇ: ${M(expr)}।`],
        ans(n),
      ] };
    }
    case "CODE_EXACTLY_ONE_PAIR": {
      const n = e.symbolCount!;
      const a = e.repeatedSymbolChoices!, b = e.otherSymbolSelectionCount!, c = e.patternArrangementCount!;
      const value = a * b * c;
      if (b !== binValue(n - 1, 2) || c !== 12) return null;
      const expr = `${n}${TIMES}${bin(n - 1, 2)}${TIMES}\\frac{4!}{2!} = ${a}${TIMES}${b}${TIMES}${c} = ${value}`;
      return { value, parts: [
        ["Do it in three steps: pick the symbol that appears twice, pick the two other (different) symbols, then arrange the four symbols where two are the same.",
          "तीन चरणों में करें: दो बार आने वाला चिह्न चुनें, दो अन्य (अलग) चिह्न चुनें, फिर चार चिह्नों को क्रम में रखें जिनमें दो समान हैं।",
          "ਤਿੰਨ ਪੜਾਵਾਂ ਵਿੱਚ ਕਰੋ: ਦੋ ਵਾਰ ਆਉਣ ਵਾਲਾ ਚਿੰਨ੍ਹ ਚੁਣੋ, ਦੋ ਹੋਰ (ਵੱਖਰੇ) ਚਿੰਨ੍ਹ ਚੁਣੋ, ਫਿਰ ਚਾਰ ਚਿੰਨ੍ਹਾਂ ਨੂੰ ਕ੍ਰਮ ਵਿੱਚ ਰੱਖੋ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਦੋ ਇੱਕੋ ਜਿਹੇ ਹਨ।"],
        [M(expr), M(expr), M(expr)],
        ans(value),
      ] };
    }
    case "MULTISET_DIRECT": {
      const n = e.multisetTotalObjects!;
      const ms = e.multisetMultiplicities!;
      const den = prod(ms.map(fact));
      const value = fact(n) / den;
      if (!Number.isInteger(value)) return null;
      const bottom = ms.map((m) => `${m}!`).join(TIMES);
      const expr = `\\frac{${n}!}{${bottom}} = \\frac{${fact(n)}}{${den}} = ${value}`;
      return { value, parts: [
        ["Identical letters or objects can swap places without making a new arrangement. Start with n! as if all were different, then divide by the factorial of each repeated group.",
          "समान अक्षर या वस्तुएँ आपस में जगह बदलें तो नई व्यवस्था नहीं बनती। पहले ऐसे n! लें मानो सब अलग हों, फिर हर दोहराए समूह के क्रमगुणित से भाग दें।",
          "ਇੱਕੋ ਜਿਹੇ ਅੱਖਰ ਜਾਂ ਵਸਤੂਆਂ ਆਪਸ ਵਿੱਚ ਥਾਂ ਬਦਲਣ ਤਾਂ ਨਵੀਂ ਵਿਵਸਥਾ ਨਹੀਂ ਬਣਦੀ। ਪਹਿਲਾਂ ਇਉਂ n! ਲਓ ਜਿਵੇਂ ਸਭ ਵੱਖਰੇ ਹੋਣ, ਫਿਰ ਹਰ ਦੁਹਰਾਏ ਸਮੂਹ ਦੇ ਫੈਕਟੋਰੀਅਲ ਨਾਲ ਭਾਗ ਦਿਓ।"],
        [`${n} objects; repeated groups of size ${ms.join(", ")}: ${M(expr)}.`, `कुल ${n} वस्तुएँ; दोहराए समूहों के आकार ${ms.join(", ")}: ${M(expr)}।`, `ਕੁੱਲ ${n} ਵਸਤੂਆਂ; ਦੁਹਰਾਏ ਸਮੂਹਾਂ ਦੇ ਆਕਾਰ ${ms.join(", ")}: ${M(expr)}।`],
        ans(value),
      ] };
    }
    case "MULTISET_FIXED": {
      const n = e.multisetRemainingObjects!;
      const ms = e.multisetRemainingMultiplicities!;
      const den = prod(ms.map(fact));
      const value = fact(n) / den;
      const bottom = ms.length ? ms.map((m) => `${m}!`).join(TIMES) : "1";
      const expr = `\\frac{${n}!}{${bottom}} = \\frac{${fact(n)}}{${den}} = ${value}`;
      return { value, parts: [
        ["Put the required letter in the first place, then arrange only the letters that are left. Check which letters are still repeated.",
          "पहले स्थान पर माँगा गया अक्षर रखें, फिर केवल बचे हुए अक्षरों को सजाएँ। देखें कि अब कौन-से अक्षर दोहराए हुए बचे हैं।",
          "ਪਹਿਲੀ ਥਾਂ ਉੱਤੇ ਮੰਗਿਆ ਅੱਖਰ ਰੱਖੋ, ਫਿਰ ਸਿਰਫ਼ ਬਚੇ ਅੱਖਰਾਂ ਨੂੰ ਸਜਾਓ। ਵੇਖੋ ਕਿ ਹੁਣ ਕਿਹੜੇ ਅੱਖਰ ਦੁਹਰਾਏ ਹੋਏ ਬਚੇ ਹਨ।"],
        [`${n} letters remain: ${M(expr)}.`, `${n} अक्षर बचे: ${M(expr)}।`, `${n} ਅੱਖਰ ਬਚੇ: ${M(expr)}।`],
        ans(value),
      ] };
    }
    case "MULTISET_OVERCOUNT": {
      const ms = e.multisetMultiplicities!;
      const value = prod(ms.map(fact));
      const expr = `${ms.map((m) => `${m}!`).join(TIMES)} = ${ms.map((m) => fact(m)).join(TIMES)} = ${value}`;
      return { value, parts: [
        ["n! counts identical objects as different. Each repeated group of size m is counted m! times too often, so the overcount is the product of those factorials.",
          "n! समान वस्तुओं को भी अलग गिन लेता है। m आकार का हर दोहराया समूह m! बार अधिक गिना जाता है, इसलिए अधिक-गणना इन क्रमगुणितों का गुणनफल है।",
          "n! ਇੱਕੋ ਜਿਹੀਆਂ ਵਸਤੂਆਂ ਨੂੰ ਵੀ ਵੱਖਰਾ ਗਿਣ ਲੈਂਦਾ ਹੈ। m ਆਕਾਰ ਦਾ ਹਰ ਦੁਹਰਾਇਆ ਸਮੂਹ m! ਵਾਰ ਵੱਧ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਵੱਧ-ਗਿਣਤੀ ਇਨ੍ਹਾਂ ਫੈਕਟੋਰੀਅਲਾਂ ਦਾ ਗੁਣਨਫਲ ਹੈ।"],
        [`Repeated groups of size ${ms.join(" and ")}: ${M(expr)}.`, `दोहराए समूहों के आकार ${ms.join(" और ")}: ${M(expr)}।`, `ਦੁਹਰਾਏ ਸਮੂਹਾਂ ਦੇ ਆਕਾਰ ${ms.join(" ਅਤੇ ")}: ${M(expr)}।`],
        ans(value),
      ] };
    }
    case "MULTISET_INVERSE": {
      const n = e.multisetTotalObjects!;
      const x = e.recoveredMultisetMultiplicity!;
      if (fact(n) / fact(x) !== e.multisetTarget) return null;
      const expr = `\\frac{${n}!}{x!} = ${e.multisetTarget} \\Rightarrow \\frac{${n}!}{${x}!} = \\frac{${fact(n)}}{${fact(x)}} = ${e.multisetTarget} \\Rightarrow x = ${x}`;
      return { value: x, parts: [
        [`With x identical objects, arrangements = ${M(`\\frac{${n}!}{x!}`)}. Try each allowed x and compare with ${e.multisetTarget}.`,
          `x समान वस्तुएँ हों तो व्यवस्थाएँ = ${M(`\\frac{${n}!}{x!}`)}। अनुमत x आज़माकर ${e.multisetTarget} से मिलाएँ।`,
          `x ਇੱਕੋ ਜਿਹੀਆਂ ਵਸਤੂਆਂ ਹੋਣ ਤਾਂ ਵਿਵਸਥਾਵਾਂ = ${M(`\\frac{${n}!}{x!}`)}। ਮਨਜ਼ੂਰ x ਅਜ਼ਮਾ ਕੇ ${e.multisetTarget} ਨਾਲ ਮਿਲਾਓ।`],
        [M(expr), M(expr), M(expr)],
        ans(x),
      ] };
    }
    case "DICTIONARY_RANK": {
      const contribs = e.dictionaryRankContributions!;
      const total = sum(contribs.map((c) => c.remainingArrangementCount));
      const value = total + 1;
      const wordLen = e.dictionaryTargetWord!.length;
      const how = (c: { position: number; remainingArrangementCount: number }) => {
        const k = wordLen - c.position;
        if (c.remainingArrangementCount === fact(k)) return `${k}! = ${c.remainingArrangementCount}`;
        const d = fact(k) / c.remainingArrangementCount;
        return Number.isInteger(d) ? `\\frac{${k}!}{${d === 2 ? "2!" : d}} = ${c.remainingArrangementCount}` : `${c.remainingArrangementCount}`;
      };
      const per: Parts = contribs.map((c) => [
        `Place ${c.smallerLetter} in position ${c.position} (smaller than ${c.currentLetter}): ${M(how(c))} words.`,
        `स्थान ${c.position} पर ${c.currentLetter} से छोटा ${c.smallerLetter} रखने पर: ${M(how(c))} शब्द।`,
        `ਸਥਾਨ ${c.position} ਉੱਤੇ ${c.currentLetter} ਤੋਂ ਛੋਟਾ ${c.smallerLetter} ਰੱਖਣ ਉੱਤੇ: ${M(how(c))} ਸ਼ਬਦ।`]);
      const tot = `${contribs.map((c) => c.remainingArrangementCount).join(" + ")} = ${total}`;
      return { value, parts: [
        [`Dictionary order: first sort the letters (${e.dictionarySortedLetters!.split("").join(", ")}). Then, position by position from the left, count the words that start with a smaller letter than the target's letter.`,
          `शब्दकोश क्रम: पहले अक्षरों को क्रम में रखें (${e.dictionarySortedLetters!.split("").join(", ")})। फिर बाईं ओर से स्थान-दर-स्थान उन शब्दों को गिनें जिनमें लक्ष्य शब्द के अक्षर से छोटा अक्षर आता है।`,
          `ਸ਼ਬਦਕੋਸ਼ ਕ੍ਰਮ: ਪਹਿਲਾਂ ਅੱਖਰਾਂ ਨੂੰ ਕ੍ਰਮ ਵਿੱਚ ਰੱਖੋ (${e.dictionarySortedLetters!.split("").join(", ")})। ਫਿਰ ਖੱਬੇ ਪਾਸਿਓਂ ਥਾਂ-ਦਰ-ਥਾਂ ਉਨ੍ਹਾਂ ਸ਼ਬਦਾਂ ਨੂੰ ਗਿਣੋ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਨਿਸ਼ਾਨੇ ਦੇ ਅੱਖਰ ਤੋਂ ਛੋਟਾ ਅੱਖਰ ਆਉਂਦਾ ਹੈ।`],
        ...per,
        [`Words before ${e.dictionaryTargetWord}: ${M(tot)}. Rank = ${M(`${total} + 1 = ${value}`)}.`, `${e.dictionaryTargetWord} से पहले के शब्द: ${M(tot)}। स्थान = ${M(`${total} + 1 = ${value}`)}।`, `${e.dictionaryTargetWord} ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਸ਼ਬਦ: ${M(tot)}। ਸਥਾਨ = ${M(`${total} + 1 = ${value}`)}।`],
        ans(value),
      ] };
    }
    case "MIXED_SELECT_ASSIGN": {
      const n = e.mixedTotalObjects!, s = e.mixedSelectedObjects!, r = e.mixedRoleCount!;
      const a = binValue(n, s), b = permValue(s, r);
      if (a !== e.mixedSelectionCount || b !== e.mixedRoleAssignmentCount) return null;
      const value = a * b;
      const expr = `${bin(n, s)}${TIMES}${perm(s, r)} = ${a}${TIMES}${b} = ${value}`;
      return { value, parts: [
        ["Two stages: first choose the group (order does not matter, so use C), then give the different posts to members of that group (order matters, so use P). Multiply the stages.",
          "दो चरण: पहले समूह चुनें (क्रम मायने नहीं रखता, इसलिए C), फिर उस समूह के सदस्यों को अलग-अलग पद दें (क्रम मायने रखता है, इसलिए P)। दोनों चरणों को गुणा करें।",
          "ਦੋ ਪੜਾਅ: ਪਹਿਲਾਂ ਸਮੂਹ ਚੁਣੋ (ਕ੍ਰਮ ਮਾਇਨੇ ਨਹੀਂ ਰੱਖਦਾ, ਇਸ ਲਈ C), ਫਿਰ ਉਸ ਸਮੂਹ ਦੇ ਮੈਂਬਰਾਂ ਨੂੰ ਵੱਖਰੇ ਅਹੁਦੇ ਦਿਓ (ਕ੍ਰਮ ਮਾਇਨੇ ਰੱਖਦਾ ਹੈ, ਇਸ ਲਈ P)। ਦੋਵੇਂ ਪੜਾਅ ਗੁਣਾ ਕਰੋ।"],
        [M(expr), M(expr), M(expr)],
        ans(value),
      ] };
    }
    case "MIXED_SELECT_ARRANGE_ALL": {
      const n = e.mixedTotalObjects!, s = e.mixedSelectedObjects!;
      const value = binValue(n, s) * fact(s);
      if (value !== e.mixedEquivalentPermutationCount) return null;
      const expr = `${bin(n, s)}${TIMES}${s}! = ${binValue(n, s)}${TIMES}${fact(s)} = ${value} = ${perm(n, s)}`;
      return { value, parts: [
        ["Choose the group first, then arrange all of its members in order. Choosing and then arranging is the same as picking directly in order, so the answer is also nPr.",
          `पहले समूह चुनें, फिर उसके सभी सदस्यों को क्रम में रखें। चुनकर सजाना सीधे क्रम से चुनने के बराबर है, इसलिए उत्तर ${M("{}^{n}P_{r}")} भी होता है।`,
          `ਪਹਿਲਾਂ ਸਮੂਹ ਚੁਣੋ, ਫਿਰ ਉਸ ਦੇ ਸਾਰੇ ਮੈਂਬਰਾਂ ਨੂੰ ਕ੍ਰਮ ਵਿੱਚ ਰੱਖੋ। ਚੁਣ ਕੇ ਸਜਾਉਣਾ ਸਿੱਧਾ ਕ੍ਰਮ ਨਾਲ ਚੁਣਨ ਦੇ ਬਰਾਬਰ ਹੈ, ਇਸ ਲਈ ਉੱਤਰ ${M("{}^{n}P_{r}")} ਵੀ ਹੁੰਦਾ ਹੈ।`],
        [M(expr), M(expr), M(expr)],
        ans(value),
      ] };
    }
    case "MIXED_ROLE_MULTIPLIER": {
      const s = e.mixedSelectedObjects!, r = e.mixedRoleCount!;
      const value = permValue(s, r);
      const expr = `${perm(s, r)} = ${join(descending(s, r))} = ${value}`;
      return { value, parts: [
        ["The group is already chosen. Giving different posts to its members can be done in P ways, and that is the number by which the selection count is multiplied.",
          "समूह पहले ही चुना जा चुका है। उसके सदस्यों को अलग-अलग पद P तरीकों से दिए जा सकते हैं, और चयन की संख्या इसी संख्या से गुणा होती है।",
          "ਸਮੂਹ ਪਹਿਲਾਂ ਹੀ ਚੁਣਿਆ ਜਾ ਚੁੱਕਾ ਹੈ। ਉਸ ਦੇ ਮੈਂਬਰਾਂ ਨੂੰ ਵੱਖਰੇ ਅਹੁਦੇ P ਤਰੀਕਿਆਂ ਨਾਲ ਦਿੱਤੇ ਜਾ ਸਕਦੇ ਹਨ, ਅਤੇ ਚੋਣ ਦੀ ਗਿਣਤੀ ਇਸੇ ਸੰਖਿਆ ਨਾਲ ਗੁਣਾ ਹੁੰਦੀ ਹੈ।"],
        [M(expr), M(expr), M(expr)],
        ans(value),
      ] };
    }
    case "MIXED_INVERSE": {
      const n = e.mixedTotalObjects!, s = e.mixedSelectedObjects!, r = e.mixedRoleCount!;
      const a = binValue(n, s), b = permValue(s, r);
      if (a * b !== e.mixedTarget) return null;
      const kind = e.recoveredMixedParameter;
      const value = kind === "n" ? n : kind === "selected" ? s : r;
      const sym = kind === "n" ? "n" : kind === "selected" ? "s" : "k";
      const expr = `${bin(n, s)}${TIMES}${perm(s, r)} = ${a}${TIMES}${b} = ${e.mixedTarget}`;
      return { value, parts: [
        [`Total = (ways to choose the group) × (ways to give the posts). Only ${sym} is unknown, so try each allowed value of ${sym} and keep the one that gives ${e.mixedTarget}.`,
          `कुल = (समूह चुनने के तरीके) × (पद देने के तरीके)। केवल ${sym} अज्ञात है, इसलिए ${sym} के हर अनुमत मान को आज़माएँ और जो ${e.mixedTarget} दे उसे चुनें।`,
          `ਕੁੱਲ = (ਸਮੂਹ ਚੁਣਨ ਦੇ ਤਰੀਕੇ) × (ਅਹੁਦੇ ਦੇਣ ਦੇ ਤਰੀਕੇ)। ਸਿਰਫ਼ ${sym} ਅਣਜਾਣ ਹੈ, ਇਸ ਲਈ ${sym} ਦੇ ਹਰ ਮਨਜ਼ੂਰ ਮੁੱਲ ਨੂੰ ਅਜ਼ਮਾਓ ਅਤੇ ਜੋ ${e.mixedTarget} ਦੇਵੇ ਉਹ ਚੁਣੋ।`],
        [`${M(expr)}, so ${sym} = ${value}.`, `${M(expr)}, इसलिए ${sym} = ${value}।`, `${M(expr)}, ਇਸ ਲਈ ${sym} = ${value}।`],
        ans(value),
      ] };
    }
    default:
      return null;
  }
}

/** Wraps the few plain-text maths tokens used in the prose lines (n!, 0! = 1, C(n, r) ...) as LaTeX. */
function mathInProse(line: string): string {
  return line.split(/(\\\(.*?\\\))/u).map((seg, i) => {
    if (i % 2 === 1) return seg;
    return seg
      .replace(/C\(n, r\) = C\(n, n − r\)/gu, "\\(\\binom{n}{r} = \\binom{n}{n-r}\\)")
      .replace(/\b([01]!) = 1/gu, "\\($1 = 1\\)")
      .replace(/\(n − 2\)!/gu, "\\((n-2)!\\)")
      .replace(/\bn\(n − 1\)/gu, "\\(n(n-1)\\)")
      .replace(/\b([nrmx])!/gu, "\\($1!\\)");
  }).join("");
}

/** Returns the native explanation lines, or null (keep the existing explanation) when the self-check fails. */
export function buildPnc001NativeSteps(q: Pnc001QuestionPackage, lang: PncLang): string[] | null {
  let built: ReturnType<typeof build>;
  try { built = build(q); } catch { return null; }
  if (!built) return null;
  if (String(built.value) !== q.answer.replace(/,/g, "")) return null;
  const out = lines(lang, built.parts).map(mathInProse);
  if (out.some((l) => !l || /\{[A-Za-z0-9_]+\}(?![\^_{}])/.test(l.replace(/\\\(.*?\\\)/g, "")))) return null;
  return out;
}
