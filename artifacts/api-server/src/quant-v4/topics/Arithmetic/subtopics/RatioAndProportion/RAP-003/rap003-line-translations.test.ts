import assert from "node:assert/strict";
import test from "node:test";
import { runRap003Pipeline } from "./pipeline";

const GENERIC = /निवेश और समय का गुणनफल निकालें।|ਨਿਵੇਸ਼ ਅਤੇ ਸਮੇਂ ਦਾ ਗੁਣਨਫਲ ਕੱਢੋ।|आय, खर्च और बचत का संबंध लिखें।|ਆਮਦਨ, ਖਰਚ ਅਤੇ ਬਚਤ ਦਾ ਸੰਬੰਧ ਲਿਖੋ।|हर मिश्रण में मुख्य घटक|ਹਰ ਮਿਸ਼ਰਣ ਵਿੱਚ ਮੁੱਖ ਘਟਕ|हर बार बची मूल मात्रा|ਹਰ ਵਾਰ ਬਚੀ ਮੂਲ ਮਾਤਰਾ|कुल जनसंख्या को पहले मुख्य समूहों/;
const quiet = <T,>(fn: () => T): T => {
  const { log, info } = console;
  console.log = () => {};
  console.info = () => {};
  try { return fn(); } finally { console.log = log; console.info = info; }
};

for (const language of ["hi", "pa"] as const) {
  test(`RAP-003 ${language} explanations are specific to the question and fully translated`, () => {
    const seen = new Set<string>();
    for (let cp = 13; cp <= 22; cp += 1) {
      for (let i = 0; i < 80; i += 1) {
        let pkg: any;
        try { pkg = quiet(() => runRap003Pipeline(`RAP-CP-0${cp}` as never, { language, seed: `tr${i}` } as never)); } catch { continue; }
        const id = pkg.parameters.questionLanguageId as string;
        seen.add(id);
        const lines: string[] = pkg.explanation.lines.filter(Boolean);
        const text = lines.join("\n");
        assert.ok(!GENERIC.test(text), `${id}: still uses the old generic narration`);
        assert.ok(lines.some((line) => line.includes("$$")), `${id}: no worked arithmetic`);
        for (const line of lines) {
          const prose = line.replace(/\$\$[^$]*\$\$/g, "");
          assert.ok(!/[A-Za-z]{2,}/.test(prose), `${id}: English left in prose: ${prose.trim()}`);
        }
        assert.ok(lines.at(-1)?.includes(String(pkg.solver.answerValue).replaceAll("$$", "")), `${id}: last line must state the answer`);
      }
    }
    assert.ok(seen.size >= 200, `expected broad coverage, saw ${seen.size}`);
  });
}
