import assert from "node:assert/strict";
import { runTmwCp015Pipeline, TMW_CP015_QL_IDS } from "./tmw-cp015-exam-gaps";

/** answer recomputed with plain rate algebra (1/x), independent of the units method used in the generator */
function recompute(ql: string, p: any): number {
  switch (ql) {
    case "TMW-QL-229": return 1 / (1 / p.together - 1 / p.aloneA);
    case "TMW-QL-230": { // solve 1/(T+a) + 1/(T+b) = 1/T by search
      for (let T = 1; T <= 200; T += 1) if (Math.abs(1 / (T + p.extraA) + 1 / (T + p.extraB) - 1 / T) < 1e-12) return T;
      return NaN;
    }
    case "TMW-QL-231": {
      const [fa, fb, g] = [p.fractionA, p.fractionB, p.goal].map((s: string) => { const [n, d] = s.split("/").map(Number); return n! / d!; });
      return g! / (fa! / p.daysA + fb! / p.daysB);
    }
    case "TMW-QL-232": {
      const k = 1 + p.percentMore / 100; // rA = k·rB, (k+1)·rB = 1/T
      const rB = 1 / (p.together * (k + 1));
      return p.asked === "A" ? 1 / (k * rB) : 1 / rB;
    }
    case "TMW-QL-233": { // rB = (1 − k/T)/r, rA = 1/T − rB
      const rB = (1 - p.togetherDays / p.together) / p.bFinishes;
      return 1 / (1 / p.together - rB);
    }
    case "TMW-QL-234": { // x1 a + y1 b = 1, x2 a + y2 b = 1
      const det = p.x1 * p.y2 - p.x2 * p.y1;
      const a = (p.y2 - p.y1) / det;
      return 1 / a;
    }
    case "TMW-QL-235": {
      const c = 1 - p.withC / p.aloneA - p.withC / p.aloneB;
      return p.wage * c;
    }
  }
  return NaN;
}

const seen = new Set<string>();
for (const ql of TMW_CP015_QL_IDS) {
  for (let i = 0; i < 200; i += 1) {
    const en: any = runTmwCp015Pipeline({ questionLanguageId: ql, language: "en", seed: `gap:${i}` });
    const expected = recompute(ql, en.parameters);
    const got = en.answerValue.n / en.answerValue.d;
    assert.ok(Number.isFinite(expected) && expected > 0, `${ql}/${i}: bad recomputation`);
    assert.ok(Math.abs(expected - got) < 1e-9, `${ql}/${i}: answer ${got} but rate algebra gives ${expected}`);
    for (const language of ["en", "hi", "pa"] as const) {
      const q: any = language === "en" ? en : runTmwCp015Pipeline({ questionLanguageId: ql, language, seed: `gap:${i}` });
      assert.deepEqual(q.parameters, en.parameters, `${ql}/${i}: ${language} has different numbers`);
      assert.equal(q.options.length, 4, `${ql}: four options`);
      assert.equal(new Set(q.options).size, 4, `${ql}/${i}: duplicate options ${q.options}`);
      assert.equal(q.options[q.correctIndex], q.answer, `${ql}: correct option`);
      const lines: string[] = [...q.explanation.lines];
      assert.ok(lines.at(-1)!.includes(q.answer), `${ql}: last line lacks the answer`);
      assert.equal(new Set(lines).size, lines.length, `${ql}: repeated line`);
      for (const text of [q.stem, ...lines, ...q.options]) assert.doesNotMatch(text, /NaN|undefined|Infinity|\[object/u, `${ql}: broken value in ${text}`);
      if (language !== "en") {
        const prose = [q.stem, ...lines, ...q.options].join(" ").replace(/\\\(.*?\\\)/gu, "");
        assert.doesNotMatch(prose, /[A-Za-z]{2,}/u, `${language}/${ql}: English word: ${prose.match(/[A-Za-z]{2,}/u)?.[0]}`);
      }
    }
    seen.add(ql);
  }
}
assert.equal(seen.size, TMW_CP015_QL_IDS.length);
console.log("tmw-cp015-exam-gaps ok", seen.size, "QLs x 200 seeds x 3 languages, answers re-derived by rate algebra");
