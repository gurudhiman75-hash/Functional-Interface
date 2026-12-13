import { classroomLines, workedSteps } from "./exam-solutions";
import { examStem } from "./exam-stems";
// Apply after localization. The source parsers and replay keys use unformatted arithmetic.
function formula(raw: string) {
  let math = raw
    .replace(/([{}])/g, "\\$1")
    .replace(/\(([^()]+)\)\s*\/\s*(\d+)(?![\d.])/g, "⟦$1⟧⁄⟦$2⟧")
    .replace(/(?:\d\u0305)+/g, (digits) => "\\overline{" + digits.replaceAll("\u0305", "") + "}")
    .replace(/(\d+)!\s*\/\s*(\d+)!/g, "\\frac{$1!}{$2!}")
    .replace(/(\d+(?:\.\d+)?)\/(\d+\.\d+)/g, "\\frac{$1}{$2}")
    .replace(/(\d+|[?□])\/(\d+|[?□])/g, "\\frac{$1}{$2}")
    .replace(/(\d) (\\frac)/g, "$1\\,$2")
    .replace(/□/g, "\\square ")
    .replace(/²/g, "^{2}")
    .replace(/³/g, "^{3}")
    .replace(/\^(-?\d+)/g, "^{$1}")
    .replace(/−/g, "-")
    .replace(/×/g, "\\times ")
    .replace(/÷/g, "\\div ")
    .replace(/%/g, "\\%")
    .replace(/ of /g, "\\text{ of }")
    .replace(/≈/g, "\\approx ")
    .replace(/≤/g, "\\le ")
    .replace(/≥/g, "\\ge ")
    .replace(/±/g, "\\pm ")
    .replace(/…/g, "\\ldots ");
  const fraction = /⟦([^⟦⟧]+)⟧⁄⟦([^⟦⟧]+)⟧/g;
  while (math.includes("⟦")) {
    const next = math.replace(fraction, "\\frac{$1}{$2}");
    if (next === math) break;
    math = next;
  }
  // Match the whole radicand even when it contains another root.
  for (let i = math.length - 1; i >= 0; i--) {
    if (math[i] !== "√" && math[i] !== "∛") continue;
    const rest = math.slice(i + 1);
    let n = rest.match(/^(?:\d+(?:\.\d+)?|[?xy]|\\square)/)?.[0].length ?? 0;
    if (rest.startsWith("(")) {
      let depth = 0;
      for (let j = 0; j < rest.length; j++) {
        if (rest[j] === "(") depth++;
        if (rest[j] === ")" && --depth === 0) {
          n = j + 1;
          break;
        }
      }
    }
    if (n)
      math =
        math.slice(0, i) +
        (math[i] === "√" ? "\\sqrt" : "\\sqrt[3]") +
        "{" +
        rest.slice(0, n) +
        "}" +
        rest.slice(n);
  }
  return "\\(" + math.trim() + "\\)";
}

export function sapMath(text: string): string {
  return text
    .split(/(\\\(.*?\\\))/gs)
    .map((part, i) =>
      i % 2
        ? part
        : part.replace(
            /(?:\d+(?:\.\d+)?|[ \t!{}⟦⟧⁄²³̅√∛×÷−+%≈≤≥±…=<>^/?□()[\]-]|(?<=\d)n\b|\b(?:of|x|y|n|A|B|C|D|E)\b)+/gu,
            (span) => {
              const raw = span
                .trim()
                .replace(/^(?:of )|(?: of)$/g, "")
                .replace(/(\d)\?$/, "$1");
              if (!/[\d□√∛]/.test(raw) || !/[!⟦²³̅√∛×÷−+%≈≤≥±=<>^/□-]/.test(raw)) return span;
              return span.replace(raw, () => formula(raw));
            },
          ),
    )
    .join("")
    .replace(/\\\) +\\\(/g, " ");
}

type Package = {
  stem: string;
  questionLanguageId: string;
  language: string;
  options: readonly string[];
  answer: string;
  explanation: { lines: readonly string[] };
};
export function presentSapPackage<T extends Package>(pkg: T, english: Package = pkg) {
  const id = Number(pkg.questionLanguageId.slice(-3)),
    lang = pkg.language;
  const lines = workedSteps(id, english.stem, lang, pkg.answer, pkg.explanation.lines);
  const say = (en: string, hi: string, pa: string) => (lang === "hi" ? hi : lang === "pa" ? pa : en);
  if (id === 198) {
    const [low, high, a, b] = (pkg.stem.match(/\d+/g) ?? []).map(Number);
    if (low !== undefined && high !== undefined && a !== undefined && b !== undefined) {
      const mid = (a + b) / 2;
      if (low < mid && mid < high) {
        lines.splice(
          0,
          lines.length,
          say(
            `The midpoint of ${a} and ${b} is ${mid}.`,
            `${a} और ${b} का मध्यबिंदु ${mid} है।`,
            `${a} ਅਤੇ ${b} ਦਾ ਵਿਚਕਾਰਲਾ ਮੁੱਲ ${mid} ਹੈ।`,
          ),
          say(
            `Below ${mid}, ${a} is closer. Above ${mid}, ${b} is closer. The interval allows both, so we cannot pick just one.`,
            `${mid} से कम होने पर ${a} नज़दीक है और अधिक होने पर ${b}। दोनों संभव हैं, इसलिए एक विकल्प तय नहीं कर सकते।`,
            `${mid} ਤੋਂ ਘੱਟ ਹੋਵੇ ਤਾਂ ${a} ਨੇੜੇ ਹੈ ਤੇ ਵੱਧ ਹੋਵੇ ਤਾਂ ${b}। ਦੋਵੇਂ ਸੰਭਵ ਹਨ, ਇਸ ਲਈ ਇੱਕੋ ਜਵਾਬ ਨਹੀਂ ਚੁਣ ਸਕਦੇ।`,
          ),
        );
      }
    }
  }
  if (id === 209) {
    const bounds = /(\d+\.\d+) < \? < (\d+\.\d+)/.exec(pkg.stem);
    if (bounds) {
      const first = Math.floor(Number(bounds[1])) + 1,
        last = Math.ceil(Number(bounds[2])) - 1;
      const values = Array.from({ length: Math.max(0, last - first + 1) }, (_, i) => first + i).join(", ");
      const reason = values
        ? say(
            `The integers in this interval are: ${values}.`,
            `इस अंतराल में आने वाले पूर्णांक: ${values}।`,
            `ਇਸ ਹੱਦ ਵਿਚਲੇ ਪੂਰਨ ਅੰਕ: ${values}।`,
          )
        : say(
            `The first integer above ${bounds[1]} is ${first}, which exceeds ${bounds[2]}.`,
            `${bounds[1]} के बाद पहला पूर्णांक ${first} है, जो ${bounds[2]} से बड़ा है।`,
            `${bounds[1]} ਤੋਂ ਬਾਅਦ ਪਹਿਲਾ ਪੂਰਨ ਅੰਕ ${first} ਹੈ, ਜੋ ${bounds[2]} ਤੋਂ ਵੱਡਾ ਹੈ।`,
          );
      lines.splice(
        0,
        lines.length,
        reason,
        say(`Answer: ${pkg.answer}.`, `उत्तर: ${pkg.answer}।`, `ਉੱਤਰ: ${pkg.answer}।`),
      );
    }
  }
  const lastLine = lines.at(-1)?.replace(/^Therefore, /, "");
  if (lang === "en" && lastLine && lines.at(-2)?.endsWith(lastLine)) lines.pop();
  return {
    ...pkg,
    rawAnswer: pkg.answer,
    stem: sapMath(examStem(id, english.stem, lang)),
    options: pkg.options.map(sapMath),
    answer: sapMath(pkg.answer),
    explanation: { ...pkg.explanation, lines: classroomLines(lines, pkg.answer).map(sapMath) },
  };
}
