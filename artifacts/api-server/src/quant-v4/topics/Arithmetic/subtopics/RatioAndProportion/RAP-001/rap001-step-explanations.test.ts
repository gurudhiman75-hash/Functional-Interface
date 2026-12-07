import assert from "node:assert/strict";
import test from "node:test";
import { runRap001Pipeline } from "./pipeline";

const CPS = ["RAP-CP-001", "RAP-CP-002", "RAP-CP-003", "RAP-CP-004", "RAP-CP-005", "RAP-CP-006"] as const;
const quiet = <T,>(fn: () => T): T => {
  const { log, info } = console;
  console.log = () => {};
  console.info = () => {};
  try { return fn(); } finally { console.log = log; console.info = info; }
};

for (const language of ["hi", "pa"] as const) {
  test(`RAP-001 ${language} step explanations are specific, plain and in-language`, () => {
    const seen = new Set<string>();
    for (const cp of CPS) {
      for (let i = 0; i < 60; i += 1) {
        const pkg: any = quiet(() => runRap001Pipeline(cp as never, { language, seed: `step${i}` } as never));
        seen.add(pkg.parameters.questionLanguageId);
        const lines: string[] = pkg.explanation.lines.filter(Boolean);
        const id = pkg.parameters.questionLanguageId;
        assert.ok(lines.length >= 3, `${id}: too few lines`);
        assert.ok(lines.some((l) => /\\Rightarrow/.test(l)), `${id}: no worked arithmetic`);
        for (const l of lines) {
          const prose = l.replace(/\$\$[^$]*\$\$/g, "");
          assert.ok(!/[A-Za-z]{2,}/.test(prose), `${id}: English in prose: ${l}`);
        }
        assert.equal(new Set(lines).size, lines.length, `${id}: repeated lines`);
      }
    }
    assert.ok(seen.size >= 25, `expected broad coverage, saw ${seen.size}`);
  });
}
