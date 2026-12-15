import { variant } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/more-stems";
import type { NumLang } from "./quant-number-system-explain";

const math = (body: string) => `\\(${body}\\)`;
const power = (base: number, exponent: number | string) => `${base}^{${exponent}}`;

// Leave previously delimited maths intact, including nested braces in fractions.
export function numberSystemMath(line: string) {
  return line
    .replace(/\$(\d+)\$\^\$(\d+)\$/g, (_, b, e) => math(power(b, e)))
    .split(/(\\\([\s\S]*?\\\)|\$[^$\n]+\$)/g)
    .map((part, i) =>
      i % 2
        ? part
        : part
            .replace(/\(([0-9A-Fa-fxX]+)\)_([0-9]+|b)\b/g, (_, digits, base) => math(`(${digits})_{${base}}`))
            .replace(/\(√n\)²/g, () => math("(\\sqrt{n})^{2}"))
            .replace(/\\sqrt\{\d+\}|\\frac\{-?\d+\}\{\d+\}|\d+\.\d*\\overline\{\d+\}|[a-z]\^\{\d+\}/gi, math)
            .replace(/(\d+|[a-z])\^\(([\w−+/-]+)\)/gi, (_, b, e) => math(power(b, e)))
            .replace(/(\d+|[a-z])\^(\d+|[a-z])\b/gi, (_, b, e) => math(power(b, e)))
            .replace(/(\d+|[a-z])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/gi, (_, b, e) =>
              math(power(b, Array.from(e as string, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(d)).join(""))),
            ),
    )
    .join("");
}

function paperStem(n: number, s: Record<string, any>, original: string, l: NumLang) {
  const t = (en: string, hi: string, pa: string) => (l === "hi" ? hi : l === "pa" ? pa : en);
  const list = (values: string[]) =>
    values.length === 1
      ? values[0]
      : values.slice(0, -1).join(", ") + t(" and ", " और ", " ਅਤੇ ") + values.at(-1);
  const unitDigit = (expr: string) =>
    t(`What is the units digit of ${expr}?`, `${expr} का इकाई अंक क्या है?`, `${expr} ਦਾ ਇਕਾਈ ਅੰਕ ਕੀ ਹੈ?`);
  switch (n) {
    case 2:
    case 3:
    case 4:
    case 5:
    case 6:
    case 7: {
      const number = math(s.template);
      const by = list(s.divisors.map(String));
      const small = String(s.extremumDirection).startsWith("SMALLEST");
      if (n === 7)
        return t(
          `What is the ${small ? "smallest" : "largest"} number divisible by ${by} that can be formed by replacing X in ${number} with a digit?`,
          `${number} में X की जगह एक अंक रखने पर ${by} से विभाज्य सबसे ${small ? "छोटी" : "बड़ी"} संख्या कौन-सी बनेगी?`,
          `${number} ਵਿੱਚ X ਦੀ ਥਾਂ ਇੱਕ ਅੰਕ ਰੱਖਣ ਨਾਲ ${by} ਨਾਲ ਪੂਰੀ ਵੰਡੀ ਜਾਣ ਵਾਲੀ ਸਭ ਤੋਂ ${small ? "ਛੋਟੀ" : "ਵੱਡੀ"} ਸੰਖਿਆ ਕਿਹੜੀ ਬਣੇਗੀ?`,
        );
      const ask = {
        2: t("Which digit replaces X?", "X की जगह कौन-सा अंक आएगा?", "X ਦੀ ਥਾਂ ਕਿਹੜਾ ਅੰਕ ਆਵੇਗਾ?"),
        3: t(
          `What is the ${small ? "smallest" : "largest"} possible value of X?`,
          `X का सबसे ${small ? "छोटा" : "बड़ा"} संभव मान कितना है?`,
          `X ਦਾ ਸਭ ਤੋਂ ${small ? "ਛੋਟਾ" : "ਵੱਡਾ"} ਸੰਭਵ ਮੁੱਲ ਕਿੰਨਾ ਹੈ?`,
        ),
        4: t(
          "How many different digits can replace X?",
          "X की जगह कितने अलग-अलग अंक आ सकते हैं?",
          "X ਦੀ ਥਾਂ ਕਿੰਨੇ ਵੱਖ-ਵੱਖ ਅੰਕ ਆ ਸਕਦੇ ਹਨ?",
        ),
        5: t(
          "What is the sum of all possible values of X?",
          "X के सभी संभव मानों का योग कितना है?",
          "X ਦੇ ਸਾਰੇ ਸੰਭਵ ਮੁੱਲਾਂ ਦਾ ਜੋੜ ਕਿੰਨਾ ਹੈ?",
        ),
        6: t(
          "Which option lists all possible values of X?",
          "किस विकल्प में X के सभी संभव मान हैं?",
          "ਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ X ਦੇ ਸਾਰੇ ਸੰਭਵ ਮੁੱਲ ਹਨ?",
        ),
      }[n as 2 | 3 | 4 | 5 | 6];
      return t(
        `The number ${number} is divisible by ${by}. ${ask}`,
        `संख्या ${number}, ${by} से विभाज्य है। ${ask}`,
        `ਸੰਖਿਆ ${number}, ${by} ਨਾਲ ਪੂਰੀ ਵੰਡੀ ਜਾਂਦੀ ਹੈ। ${ask}`,
      );
    }
    case 8:
    case 9:
    case 10:
    case 11: {
      const by = list(s.divisors.map(String));
      const number = math(s.template);
      const given = t(`In ${number}, X and Y are digits.`, `${number} में X और Y अंक हैं।`, `${number} ਵਿੱਚ X ਅਤੇ Y ਅੰਕ ਹਨ।`);
      const sum = s.relation ? ` X + Y = ${s.relation.value}` + t(".", "।", "।") : "";
      const ask = n === 8 ? t(
        `For which ordered pair (X, Y) is the number divisible by ${by}?`,
        `किस क्रमित युग्म (X, Y) के लिए यह संख्या ${by} से विभाज्य है?`,
        `ਕਿਹੜੇ ਕ੍ਰਮਵਾਰ ਜੋੜੇ (X, Y) ਲਈ ਇਹ ਸੰਖਿਆ ${by} ਨਾਲ ਪੂਰੀ ਵੰਡੀ ਜਾਂਦੀ ਹੈ?`)
        : n === 9 ? t(
          `How many ordered pairs (X, Y) make the number divisible by ${by}?`,
          `कितने क्रमित युग्मों (X, Y) के लिए यह संख्या ${by} से विभाज्य है?`,
          `ਕਿੰਨੇ ਕ੍ਰਮਵਾਰ ਜੋੜਿਆਂ (X, Y) ਲਈ ਇਹ ਸੰਖਿਆ ${by} ਨਾਲ ਪੂਰੀ ਵੰਡੀ ਜਾਂਦੀ ਹੈ?`)
        : n === 10 ? t(
          `Which option lists all ordered pairs (X, Y) for which the number is divisible by ${by}?`,
          `किस विकल्प में वे सभी क्रमित युग्म (X, Y) हैं जिनके लिए यह संख्या ${by} से विभाज्य है?`,
          `ਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ ਉਹ ਸਾਰੇ ਕ੍ਰਮਵਾਰ ਜੋੜੇ (X, Y) ਹਨ ਜਿਨ੍ਹਾਂ ਲਈ ਇਹ ਸੰਖਿਆ ${by} ਨਾਲ ਪੂਰੀ ਵੰਡੀ ਜਾਂਦੀ ਹੈ?`)
        : t(`If the number must be divisible by ${by}, which statement about the possible pairs (X, Y) is correct?`,
          `संख्या ${by} से विभाज्य होनी चाहिए। संभव जोड़ों (X, Y) के बारे में कौन-सा कथन सही है?`,
          `ਸੰਖਿਆ ${by} ਨਾਲ ਪੂਰੀ ਵੰਡੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ। ਸੰਭਵ ਜੋੜਿਆਂ (X, Y) ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?`);
      return given + sum + " " + ask;
    }
    case 44: {
      if (l === "en") break;
      const values: number[] = s.candidates;
      const condition = (subset: number[]) => {
        const start = values.indexOf(subset[0]!);
        const end = start + subset.length;
        if (start < 0 || !subset.length || subset.length === values.length ||
            subset.some((v, i) => v !== values[start + i])) return null;
        return math(start === 0 ? `p < ${values[end]}` : end === values.length
          ? `p > ${values[start - 1]}` : `${values[start - 1]} < p < ${values[end]}`);
      };
      const first = condition(s.statementI), second = condition(s.statementII);
      if (!first || !second) return original;
      const choices = values.join(", ");
      return t(original,
        `अभाज्य संख्या p, ${choices} में से एक है। क्या p का मान निश्चित किया जा सकता है?\nकथन I: ${first}\nकथन II: ${second}`,
        `ਅਭਾਜ ਸੰਖਿਆ p, ${choices} ਵਿੱਚੋਂ ਇੱਕ ਹੈ। ਕੀ p ਦਾ ਮੁੱਲ ਪੱਕਾ ਦੱਸਿਆ ਜਾ ਸਕਦਾ ਹੈ?\nਕਥਨ I: ${first}\nਕਥਨ II: ${second}`);
    }
    case 52: {
      if (l === "en") break;
      const given = math("n=" + s.factorState.map((f: {prime:number, exponent:number}) =>
        f.exponent === 1 ? String(f.prime) : `${f.prime}^{${f.exponent}}`).join(" \\times "));
      return t(original,
        `${given} के ठीक ${s.divisorCount} धनात्मक भाजक हैं। इन सभी भाजकों का गुणनफल क्या है?`,
        `${given} ਦੇ ਕੁੱਲ ${s.divisorCount} ਧਨਾਤਮਕ ਭਾਜਕ ਹਨ। ਇਨ੍ਹਾਂ ਸਾਰੇ ਭਾਜਕਾਂ ਦਾ ਗੁਣਨਫਲ ਕੀ ਹੈ?`);
    }
    case 13:
      return t(
        `How many multiples of ${s.divisor} are there from ${s.lower} to ${s.upper}, inclusive?`,
        `${s.lower} से ${s.upper} तक ${s.divisor} के कितने गुणज हैं?`,
        `${s.lower} ਤੋਂ ${s.upper} ਤੱਕ ${s.divisor} ਦੇ ਕਿੰਨੇ ਗੁਣਜ ਹਨ?`,
      );
    case 36: {
      const xs = list(s.values);
      return t(
        `Which statement about the common factors of ${xs} is correct?`,
        `${xs} के साझा गुणनखंडों के बारे में कौन-सा कथन सही है?`,
        `${xs} ਦੇ ਸਾਂਝੇ ਗੁਣਨਖੰਡਾਂ ਬਾਰੇ ਕਿਹੜਾ ਕਥਨ ਸਹੀ ਹੈ?`,
      );
    }
    case 74: {
      const rows = s.rows.map(
        (r: Record<string, string>) => `${r.dividend} = ${r.divisor} × ${r.quotient} + ${r.remainder}`,
      );
      const pair = list(s.numbers);
      return [
        t(
          `Use the divisions below to find the HCF of ${pair}.`,
          `नीचे दिए गए भागों से ${pair} का महत्तम समापवर्तक ज्ञात कीजिए।`,
          `ਹੇਠਾਂ ਦਿੱਤੇ ਭਾਗਾਂ ਤੋਂ ${pair} ਦਾ ਮਹਾਨਤਮ ਸਾਂਝਾ ਭਾਜਕ ਪਤਾ ਕਰੋ।`,
        ),
        ...rows,
      ].join("\n");
    }
    case 122: {
      const remainders = s.remainders.join(", ");
      return t(
        `In the long division of ${s.dividend}, the remainders after each digit, starting from the left, are ${remainders}. Which integer from 2 to ${s.maxDivisor} is the divisor?`,
        `${s.dividend} को बाईं ओर से एक-एक अंक लेकर भाग देने पर क्रमशः ${remainders} शेष मिलते हैं। भाजक 2 से ${s.maxDivisor} के बीच है। वह कौन-सा है?`,
        `${s.dividend} ਨੂੰ ਖੱਬੇ ਪਾਸਿਓਂ ਇੱਕ-ਇੱਕ ਅੰਕ ਲੈ ਕੇ ਭਾਗ ਦੇਣ ’ਤੇ ਕ੍ਰਮਵਾਰ ${remainders} ਬਾਕੀ ਬਚਦੇ ਹਨ। ਭਾਜਕ 2 ਤੋਂ ${s.maxDivisor} ਤੱਕ ਦੀ ਕਿਹੜੀ ਸੰਖਿਆ ਹੈ?`,
      );
    }
    case 200:
    case 201:
    case 202: {
      // The unknowns are digits, not algebraic factors. Display as a single
      // numeral so collapsing whitespace in the review card cannot move a carry.
      const top = String(n === 202 ? s.minuend : s.first);
      const i = top.length === 2 ? 1 : top.length - 2;
      const masked = top.slice(0, i) + "x" + top.slice(i + 1);
      const right = n === 201 ? "y" + s.fixedUnits : n === 202 ? s.subtrahend : s.addend;
      const sum = math(`\\mathrm{${masked}} ${n === 202 ? "-" : "+"} \\mathrm{${right}} = ${s.result}`);
      return n === 201
        ? t(
            `In ${sum}, x and y are digits. Find (x, y).`,
            `${sum} में x और y अंक हैं। (x, y) ज्ञात कीजिए।`,
            `${sum} ਵਿੱਚ x ਤੇ y ਅੰਕ ਹਨ। (x, y) ਪਤਾ ਕਰੋ।`,
          )
        : t(
            `Which digit replaces x in ${sum}?`,
            `${sum} में x की जगह कौन-सा अंक आएगा?`,
            `${sum} ਵਿੱਚ x ਦੀ ਥਾਂ ਕਿਹੜਾ ਅੰਕ ਆਵੇਗਾ?`,
          );
    }
    case 232: {
      const powers =
        s.k === 2
          ? t("perfect squares", "पूर्ण वर्ग", "ਪੂਰਨ ਵਰਗ")
          : s.k === 3
            ? t("perfect cubes", "पूर्ण घन", "ਪੂਰਨ ਘਣ")
            : t("perfect fourth powers", "पूर्ण चौथी घातें", "ਪੂਰਨ ਚੌਥੀਆਂ ਘਾਤਾਂ");
      return t(
        `How many ${powers} are there from ${s.low} to ${s.high}, inclusive?`,
        `${s.low} से ${s.high} तक कितने पूर्णांक ${powers} हैं?`,
        `${s.low} ਤੋਂ ${s.high} ਤੱਕ ਕਿੰਨੇ ਪੂਰਨ ਅੰਕ ${powers} ਹਨ?`,
      );
    }
    case 246: {
      const x = math(`(${s.text})_{${s.base}}`);
      return t(
        `What is the remainder when ${x} is divided by ${s.divisor}?`,
        `${x} को ${s.divisor} से भाग देने पर कितना शेष बचेगा?`,
        `${x} ਨੂੰ ${s.divisor} ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਕਿੰਨਾ ਬਾਕੀ ਬਚੇਗਾ?`,
      );
    }
    case 19:
    case 20: {
      const { lower: a, upper: b } = s;
      return n === 19
        ? t(
            `Which option lists all the primes from ${a} to ${b}, inclusive?`,
            `${a} से ${b} तक की सभी अभाज्य संख्याएँ किस विकल्प में हैं?`,
            `${a} ਤੋਂ ${b} ਤੱਕ ਦੀਆਂ ਸਾਰੀਆਂ ਅਭਾਜ ਸੰਖਿਆਵਾਂ ਕਿਹੜੇ ਵਿਕਲਪ ਵਿੱਚ ਹਨ?`,
          )
        : t(
            `How many primes are there from ${a} to ${b}, inclusive?`,
            `${a} से ${b} तक कितनी अभाज्य संख्याएँ हैं?`,
            `${a} ਤੋਂ ${b} ਤੱਕ ਕਿੰਨੀਆਂ ਅਭਾਜ ਸੰਖਿਆਵਾਂ ਹਨ?`,
          );
    }
    case 63: {
      const row = math(s.pairTable[0].replace("×", "\\times").replace("?", "\\square"));
      return t(
        `Which number fills the box in ${row}?`,
        `${row} में खाली खाने में कौन-सी संख्या आएगी?`,
        `${row} ਵਿੱਚ ਖਾਲੀ ਖਾਨੇ ਵਿੱਚ ਕਿਹੜੀ ਸੰਖਿਆ ਆਵੇਗੀ?`,
      );
    }
    case 80: {
      const lengths = list(s.values);
      if (s.unit === "kg")
        return t(
          `A grocer has ${lengths} kg of different grains. Each grain is packed separately in bags of equal weight. What is the greatest possible weight per bag if no grain is left over?`,
          `एक दुकानदार के पास अलग-अलग अनाज की मात्रा क्रमशः ${lengths} किग्रा है। बिना अनाज मिलाए बराबर वजन के थैले बनाने हैं। यदि कुछ भी न बचे, तो हर थैले में अधिकतम कितना अनाज आएगा?`,
          `ਇੱਕ ਦੁਕਾਨਦਾਰ ਕੋਲ ਵੱਖ-ਵੱਖ ਅਨਾਜਾਂ ਦੀ ਮਾਤਰਾ ਕ੍ਰਮਵਾਰ ${lengths} ਕਿਲੋ ਹੈ। ਅਨਾਜਾਂ ਨੂੰ ਰਲਾਏ ਬਿਨਾਂ ਬਰਾਬਰ ਭਾਰ ਦੇ ਥੈਲੇ ਭਰਨੇ ਹਨ। ਜੇ ਕੁਝ ਵੀ ਨਾ ਬਚੇ ਤਾਂ ਇੱਕ ਥੈਲੇ ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ ਕਿੰਨਾ ਅਨਾਜ ਆਵੇਗਾ?`,
        );
      return s.unit === "cm"
        ? t(
            `Ribbons of lengths ${lengths} cm are cut into equal pieces without any waste. How long can each piece be at most?`,
            `${lengths} सेमी लंबे रिबनों को बराबर लंबाई के टुकड़ों में काटना है। यदि कुछ भी न बचे, तो हर टुकड़े की अधिकतम लंबाई कितनी होगी?`,
            `${lengths} ਸੈਮੀ ਲੰਬੇ ਰਿਬਨਾਂ ਨੂੰ ਬਰਾਬਰ ਲੰਬਾਈ ਦੇ ਟੁਕੜਿਆਂ ਵਿੱਚ ਕੱਟਣਾ ਹੈ। ਜੇ ਕੁਝ ਵੀ ਨਾ ਬਚੇ ਤਾਂ ਹਰ ਟੁਕੜੇ ਦੀ ਵੱਧ ਤੋਂ ਵੱਧ ਲੰਬਾਈ ਕਿੰਨੀ ਹੋਵੇਗੀ?`,
          )
        : t(
            `Ropes of lengths ${lengths} m are cut into equal pieces without any waste. What is the greatest possible length of each piece?`,
            `${lengths} मीटर लंबी रस्सियों को बराबर लंबाई के टुकड़ों में काटना है। यदि कुछ भी न बचे, तो हर टुकड़े की अधिकतम लंबाई कितनी होगी?`,
            `${lengths} ਮੀਟਰ ਲੰਬੀਆਂ ਰੱਸੀਆਂ ਨੂੰ ਬਰਾਬਰ ਲੰਬਾਈ ਦੇ ਟੁਕੜਿਆਂ ਵਿੱਚ ਕੱਟਣਾ ਹੈ। ਜੇ ਕੁਝ ਵੀ ਨਾ ਬਚੇ ਤਾਂ ਹਰ ਟੁਕੜੇ ਦੀ ਵੱਧ ਤੋਂ ਵੱਧ ਲੰਬਾਈ ਕਿੰਨੀ ਹੋਵੇਗੀ?`,
          );
    }
    case 81: {
      const times =
        list(s.intervals) +
        " " +
        (s.unit === "seconds" ? t("seconds", "सेकंड", "ਸਕਿੰਟ") : t("minutes", "मिनट", "ਮਿੰਟ"));
      return t(
        `Bells ring at intervals of ${times}. If they ring together now, how long will it be before they next ring together?`,
        `घंटियाँ ${times} के अंतराल पर बजती हैं। यदि वे अभी एक साथ बजी हैं, तो अगली बार कितनी देर बाद एक साथ बजेंगी?`,
        `ਘੰਟੀਆਂ ${times} ਦੇ ਵਕਫ਼ੇ ਨਾਲ ਵੱਜਦੀਆਂ ਹਨ। ਜੇ ਉਹ ਹੁਣ ਇਕੱਠੀਆਂ ਵੱਜੀਆਂ ਹਨ ਤਾਂ ਅਗਲੀ ਵਾਰ ਕਿੰਨੀ ਦੇਰ ਬਾਅਦ ਇਕੱਠੀਆਂ ਵੱਜਣਗੀਆਂ?`,
      );
    }
    case 131: {
      const k = s.length ?? s.len;
      const kind =
        s.odd === undefined
          ? t("integers", "पूर्णांकों", "ਪੂਰਨ ਅੰਕਾਂ")
          : s.odd
            ? t("positive odd integers", "धनात्मक विषम पूर्णांकों", "ਧਨਾਤਮਕ ਟਾਂਕ ਪੂਰਨ ਅੰਕਾਂ")
            : t("positive even integers", "धनात्मक सम पूर्णांकों", "ਧਨਾਤਮਕ ਜਿਸਤ ਪੂਰਨ ਅੰਕਾਂ");
      return t(
        `The sum of ${k} consecutive ${kind} is ${s.sum}. Which are these numbers in increasing order?`,
        `${k} क्रमागत ${kind} का योग ${s.sum} है। बढ़ते क्रम में ये संख्याएँ कौन-सी हैं?`,
        `${k} ਲਗਾਤਾਰ ${kind} ਦਾ ਜੋੜ ${s.sum} ਹੈ। ਵਧਦੇ ਕ੍ਰਮ ਵਿੱਚ ਇਹ ਸੰਖਿਆਵਾਂ ਕਿਹੜੀਆਂ ਹਨ?`,
      );
    }
    case 140: {
      const which =
        s.target === "middle"
          ? t("middle", "बीच की", "ਵਿਚਕਾਰਲੀ")
          : s.target === "first"
            ? t("smallest", "सबसे छोटी", "ਸਭ ਤੋਂ ਛੋਟੀ")
            : t("largest", "सबसे बड़ी", "ਸਭ ਤੋਂ ਵੱਡੀ");
      return t(
        `The sum of ${s.len} consecutive integers is ${s.sum}. Find the ${which} integer.`,
        `${s.len} क्रमागत पूर्णांकों का योग ${s.sum} है। इनमें ${which} संख्या कौन-सी है?`,
        `${s.len} ਲਗਾਤਾਰ ਪੂਰਨ ਅੰਕਾਂ ਦਾ ਜੋੜ ${s.sum} ਹੈ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${which} ਸੰਖਿਆ ਕਿਹੜੀ ਹੈ?`,
      );
    }
    case 185:
      return unitDigit(math(power(s.base, s.exponent)));
    case 186: {
      const bases = s.bases ?? [s.firstBase, s.secondBase];
      const exps = s.exponents ?? [s.firstExponent, s.secondExponent];
      const op =
        s.operator === "+" || s.operator === "SUM" ? "+" : ["−", "-"].includes(s.operator) ? "-" : "\\times";
      return unitDigit(math(bases.map((b: number, i: number) => power(b, exps[i])).join(` ${op} `)));
    }
    case 187:
      return unitDigit(math(power(s.outerBase, power(s.innerBase, s.innerExponent))));
    case 188:
      return t(
        `The units digits of successive positive powers of ${s.base} repeat. How many digits are in the shortest repeating pattern?`,
        `${s.base} की क्रमागत धनात्मक घातों के इकाई अंक कितनी घातों के बाद पहली बार दोहराने लगते हैं?`,
        `${s.base} ਦੀਆਂ ਲਗਾਤਾਰ ਧਨਾਤਮਕ ਘਾਤਾਂ ਦੇ ਇਕਾਈ ਅੰਕ ਕਿੰਨੀਆਂ ਘਾਤਾਂ ਮਗਰੋਂ ਪਹਿਲੀ ਵਾਰ ਦੁਹਰਾਉਣ ਲੱਗਦੇ ਹਨ?`,
      );
    case 189: {
      const expr = math(power(s.base, "n"));
      const digits = (s.allowedDigits ?? [s.targetDigit]).join(t(" or ", " या ", " ਜਾਂ "));
      return t(
        `For which positive integers n does ${expr} end in ${digits}?`,
        `n के किन धनात्मक पूर्णांक मानों के लिए ${expr} का इकाई अंक ${digits} होगा?`,
        `n ਦੇ ਕਿਹੜੇ ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ ਮੁੱਲਾਂ ਲਈ ${expr} ਦਾ ਇਕਾਈ ਅੰਕ ${digits} ਹੋਵੇਗਾ?`,
      );
    }
    case 190:
    case 193: {
      const expr = math(power(s.base, "n"));
      const range = math(`${s.lower} \\le n \\le ${s.upper}`);
      return n === 190
        ? t(
            `For how many integers n in the range ${range} does ${expr} end in ${s.targetDigit}?`,
            `${range} में n के कितने पूर्णांक मानों के लिए ${expr} का इकाई अंक ${s.targetDigit} होगा?`,
            `${range} ਵਿੱਚ n ਦੇ ਕਿੰਨੇ ਪੂਰਨ ਅੰਕ ਮੁੱਲਾਂ ਲਈ ${expr} ਦਾ ਇਕਾਈ ਅੰਕ ${s.targetDigit} ਹੋਵੇਗਾ?`,
          )
        : t(
            `If ${range} and ${expr} ends in ${s.targetDigit}, what are all the possible integer values of n?`,
            `यदि ${range} है और ${expr} का इकाई अंक ${s.targetDigit} है, तो n के सभी संभव पूर्णांक मान कौन-से हैं?`,
            `ਜੇ ${range} ਹੈ ਅਤੇ ${expr} ਦਾ ਇਕਾਈ ਅੰਕ ${s.targetDigit} ਹੈ ਤਾਂ n ਦੇ ਸਾਰੇ ਸੰਭਵ ਪੂਰਨ ਅੰਕ ਮੁੱਲ ਕਿਹੜੇ ਹਨ?`,
          );
    }
    case 191:
    case 192: {
      const expr = math(
        (s.terms ?? [s])
          .map((term: { base: number; exponent: number }) => power(term.base, term.exponent))
          .join(s.operator === "SUM" ? " + " : " \\times "),
      );
      const width = n === 191 ? t("two", "दो", "ਦੋ") : t("three", "तीन", "ਤਿੰਨ");
      return t(
        `What are the last ${width} digits of ${expr}?`,
        `${expr} के अंतिम ${width} अंक क्या हैं?`,
        `${expr} ਦੇ ਆਖ਼ਰੀ ${width} ਅੰਕ ਕੀ ਹਨ?`,
      );
    }
    case 194: {
      const expr = math(power(s.base, "n"));
      return s.asksImpossible
        ? t(
            `If n is a positive integer, which digit cannot be the units digit of ${expr}?`,
            `यदि n धनात्मक पूर्णांक है, तो कौन-सा अंक ${expr} का इकाई अंक नहीं हो सकता?`,
            `ਜੇ n ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ ਹੈ ਤਾਂ ਕਿਹੜਾ ਅੰਕ ${expr} ਦਾ ਇਕਾਈ ਅੰਕ ਨਹੀਂ ਹੋ ਸਕਦਾ?`,
          )
        : t(
            `If n is a positive integer, which digit can be the units digit of ${expr}?`,
            `यदि n धनात्मक पूर्णांक है, तो कौन-सा अंक ${expr} का इकाई अंक हो सकता है?`,
            `ਜੇ n ਧਨਾਤਮਕ ਪੂਰਨ ਅੰਕ ਹੈ ਤਾਂ ਕਿਹੜਾ ਅੰਕ ${expr} ਦਾ ਇਕਾਈ ਅੰਕ ਹੋ ਸਕਦਾ ਹੈ?`,
          );
    }
    case 195: {
      const term = (x: number) =>
        s.exponentKind === "SUM_OF_SQUARES"
          ? power(x, 2)
          : s.exponentKind === "SUM_OF_CUBES"
            ? power(x, 3)
            : String(x);
      return unitDigit(math(power(s.base, `${term(1)}+${term(2)}+\\cdots+${term(s.n)}`)));
    }
    case 196:
      return unitDigit(math(`${s.base}+${power(s.base, 2)}+\\cdots+${power(s.base, s.termCount)}`));
    case 212: {
      const value = Number(s.number).toLocaleString("en-IN");
      return t(
        `The digits of ${value} are added repeatedly until only one digit remains. What is that digit?`,
        `${value} के अंकों को बार-बार जोड़ा जाता है जब तक एक अंक न बचे। वह अंक क्या है?`,
        `${value} ਦੇ ਅੰਕਾਂ ਨੂੰ ਵਾਰ-ਵਾਰ ਜੋੜਦੇ ਹਾਂ ਜਦੋਂ ਤੱਕ ਇੱਕੋ ਅੰਕ ਨਾ ਰਹਿ ਜਾਵੇ। ਉਹ ਅੰਕ ਕਿਹੜਾ ਹੈ?`,
      );
    }
    case 217:
      return t(
        `How many zeros are there at the end of ${math(s.n + "!")}?`,
        `${math(s.n + "!")} के अंत में कितने शून्य हैं?`,
        `${math(s.n + "!")} ਦੇ ਅਖੀਰ ਵਿੱਚ ਕਿੰਨੇ ਸਿਫ਼ਰ ਹਨ?`,
      );
    case 241:
      if (s.numeral !== undefined && s.decimal !== undefined) {
        const value = math(`(${s.numeral})_{b}`);
        return t(
          `If ${value} equals ${s.decimal} in base 10, find b.`,
          `यदि आधार 10 में ${value} का मान ${s.decimal} है, तो b ज्ञात कीजिए।`,
          `ਜੇ ਆਧਾਰ 10 ਵਿੱਚ ${value} ਦਾ ਮੁੱਲ ${s.decimal} ਹੈ ਤਾਂ b ਕਿੰਨਾ ਹੈ?`,
        );
      }
      break;
    case 251:
      return t(
        `How many perfect cubes from ${s.lo} to ${s.hi}, inclusive, leave a remainder of ${s.remainder} when divided by ${s.modulus}?`,
        `${s.lo} से ${s.hi} तक कितने पूर्ण घनों को ${s.modulus} से भाग देने पर ${s.remainder} शेष बचता है?`,
        `${s.lo} ਤੋਂ ${s.hi} ਤੱਕ ਕਿੰਨੇ ਪੂਰਨ ਘਣਾਂ ਨੂੰ ${s.modulus} ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ${s.remainder} ਬਾਕੀ ਬਚਦਾ ਹੈ?`,
      );
    case 255:
      if (s.mode === "DIGITS_FOR_PAGES")
        return t(
          `How many digits are needed to number the pages of a book from 1 to ${s.pages}?`,
          `किसी किताब के पन्नों पर 1 से ${s.pages} तक पृष्ठ संख्या लिखने के लिए कुल कितने अंक चाहिए?`,
          `ਇੱਕ ਕਿਤਾਬ ਦੇ ਪੰਨਿਆਂ ’ਤੇ 1 ਤੋਂ ${s.pages} ਤੱਕ ਨੰਬਰ ਲਿਖਣ ਲਈ ਕੁੱਲ ਕਿੰਨੇ ਅੰਕ ਚਾਹੀਦੇ ਹਨ?`,
        );
  }
  if (l !== "en") return original;
  return original
    .replace(
      /^(?:Using standard number-system rules, |By applying place-value and divisibility rules, |Based on the properties of the given numbers, |Looking at the numbers involved, |Solve the following: )([a-z])/,
      (_, first) => first.toUpperCase(),
    )
    .replace(/^In the constraint table below, the four-digit number /, "The four-digit number ")
    .replace(/\blies from (\d+) to (\d+),? ?(?:inclusive)?\./g, "is between $1 and $2, inclusive.")
    .replace("Find the integer endpoint", "Find the integer")
    .replace(
      "Which option does NOT represent a three-digit integer numeral",
      "Which of these is not a valid three-digit number",
    )
    .replace(
      "What is the decimal place value contributed by the digit",
      "What is the place value in base 10 of the digit",
    )
    .replace("Find the exact integer cube root of", "Find the integer cube root of")
    .replace("Find the exact integer square root of", "Find the integer square root of")
    .replace("How should this record be classified?", "Which statement about this calculation is correct?")
    .replace(
      "The sum of the two stated remainders crosses the divisor exactly once.",
      "The sum of the two remainders is at least the divisor but less than twice the divisor.",
    )
    .replace("Which option correctly evaluates the claim?", "Is the student correct?")
    .replace("square-divisor count", "number of divisors that are perfect squares")
    .replace("odd-divisor count", "number of odd divisors")
    .replace("terminating after reduction?", "a fraction with a terminating decimal expansion?")
    .replace(/^Count how many /, "How many ")
    .replace(/^Choose the set that contains (.*)\?$/, "Which set contains $1?")
    .replace(/^Choose the option that (.*)\?$/, "Which option $1?")
    .replace(/^Find (.*)\?$/, "Find $1.")
    .replace("about one division state", "about the following division")
    .replace("in the inclusive interval", "in the interval")
    .replace(" Choose the option that describes the solutions.", "");
}


// Equivalent paper forms. Keep the two-stage verifier and show explicitly
// how the last two divisions combine into its second step.
function paperProblem(n: number, s: Record<string, any>, language: NumLang, answer: string) {
  const t = (en: string, hi: string, pa: string) => language === "hi" ? hi : language === "pa" ? pa : en;
  if (n === 46 && Number(s.integerValue) <= 9999 && Number(answer) === s.divisorCount) {
    const x = s.integerValue;
    return {
      stem: t(`How many positive factors does ${x} have?`, `${x} के कितने धनात्मक गुणनखंड हैं?`, `${x} ਦੇ ਕਿੰਨੇ ਧਨਾਤਮਕ ਗੁਣਨਖੰਡ ਹਨ?`),
      steps: Number(x) === 1 ? [] : [`${x} = ${s.factorisation}`],
    };
  }
  if (n !== 120 || s.task !== "SUCCESSIVE_DIVISION_CHAIN") return;
  const {d1, d2, r1, r2, finalQ, target} = s;
  const b = [2, 3, 5, 7].find(f => f * f <= d2 && d2 % f === 0);
  if (!b) return;
  const c = d2 / b, u = r2 % b, v = Math.floor(r2 / b);
  const intro = t(
    `A number is divided successively by ${d1}, ${b} and ${c}. The respective remainders are ${r1}, ${u} and ${v}.`,
    `एक संख्या को क्रमशः ${d1}, ${b} और ${c} से भाग देने पर शेषफल क्रमशः ${r1}, ${u} और ${v} हैं।`,
    `ਇੱਕ ਸੰਖਿਆ ਨੂੰ ਵਾਰੀ-ਵਾਰੀ ${d1}, ${b} ਅਤੇ ${c} ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਬਾਕੀ ਕ੍ਰਮਵਾਰ ${r1}, ${u} ਅਤੇ ${v} ਹਨ।`);
  const original = target === "ORIGINAL_NUMBER";
  const ask = original
    ? t(`If the final quotient is ${finalQ}, find the number.`, `यदि अंतिम भागफल ${finalQ} है तो संख्या ज्ञात कीजिए।`, `ਜੇ ਅਖੀਰਲਾ ਭਾਗਫਲ ${finalQ} ਹੈ ਤਾਂ ਸੰਖਿਆ ਪਤਾ ਕਰੋ।`)
    : t(`What remainder will the original number leave when divided by ${d1*d2}?`, `मूल संख्या को ${d1*d2} से भाग देने पर शेषफल क्या होगा?`, `ਅਸਲ ਸੰਖਿਆ ਨੂੰ ${d1*d2} ਨਾਲ ਭਾਗ ਦੇਣ ’ਤੇ ਬਾਕੀ ਕਿੰਨਾ ਹੋਵੇਗਾ?`);
  const q = original ? finalQ : "q";
  return {
    stem: intro + " " + ask,
    steps: [t("Combine the last two divisions to find the first quotient.", "पहला भागफल निकालने के लिए आखिरी दो भागों को साथ लिखें।", "ਪਹਿਲਾ ਭਾਗਫਲ ਕੱਢਣ ਲਈ ਅਖੀਰਲੇ ਦੋ ਭਾਗ ਇਕੱਠੇ ਲਿਖੋ।"),
      `${b} × (${c} × ${q} + ${v}) + ${u} = ${d2} × ${q} + ${r2}`],
  };
}

// CP-003 uses commas both for Indian digit grouping and for separate values.
// Preserve lists, sets and ordered pairs, including ones with no spaces.
export function divisibilityDigits(line: string): string {
  return line.replace(
    /\\\{[^{}]*\\\}|(?<!\\)\(\d+,\s*\d+\)|\d+(?:,\d+)*/g,
    token => {
      if (!/^\d/.test(token)) return token;
      return token.replace(/^(\d{1,3}(?:,\d{2})*,\d{3})$/, (_, digits) =>
        digits.replaceAll(",", ""));
    },
  );
}

export function editNumberSystemQuestion(q: Record<string, any>, language: NumLang) {
  const display = (line: string) => numberSystemMath(
    (q.canonicalProblemId ?? q.checkpointId) === "NUM-CP-003" ? divisibilityDigits(line) : line,
  );
  const n = Number(q.qlId.slice(-3));
  const direct = paperStem(n, q.sourceMathematicalState, q.stem ?? q.text, language);
  const problem = paperProblem(n, q.sourceMathematicalState, language, q.answer);
  const stem = display(problem?.stem ?? variant(n, q.sourceMathematicalState, language, direct) ?? direct);
  const rich = q.richExplanation;
  // Keep tips in their dedicated rich fields. Reading the worked solution
  // should not require reading a second method or a list of common errors.
  const steps = rich?.stepByStep && [...(problem?.steps ?? []), ...rich.stepByStep].map(display);
  const concept = rich?.coreConcept && display(rich.coreConcept);
  const last = rich?.finalAnswer && display(rich.finalAnswer);
  const explanation =
    concept && steps?.length && last
      ? [concept, ...steps, last].join("\n")
      : q.explanation.split("\n").map(display).join("\n");
  const options = q.options.map(display);
  const answer = display(q.answer);
  if (options[q.correctIndex] !== answer || new Set(options).size !== options.length) {
    throw new Error(`${q.qlId}: inconsistent answer after math formatting`);
  }
  const canonicalAnswer =
    typeof q.canonicalAnswer === "string" ? display(q.canonicalAnswer) : q.canonicalAnswer;
  return {
    ...q,
    options,
    answer,
    canonicalAnswer,
    text: stem,
    stem,
    explanation,
    richExplanation: rich && {
      ...rich,
      finalAnswer: last,
      coreConcept: concept,
      stepByStep: steps,
      examSpeedMethod: rich.examSpeedMethod && display(rich.examSpeedMethod),
      commonTraps: rich.commonTraps?.map(display),
    },
  };
}
