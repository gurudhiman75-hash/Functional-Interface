import assert from "node:assert/strict";
import test from "node:test";
import { PNL002_CP_QLS, PNL002_LANGUAGES, PNL002_QL_IDS, generatePnl002Case } from "./pnl002-generator";
import { runPnl002Pipeline } from "./pnl002-runtime";

/** Independent recomputation: works from the generated variables with different arithmetic (floats, simulated per-item prices). */
function independent(qlId: string, v: Record<string, number | string>): number {
  const n = (k: string) => Number(v[k]);
  switch (qlId) {
    case "PNL2-QL-001": case "PNL2-QL-002": {
      const L = n("costArticles") * n("sellArticles") * 7;
      const c = L / n("costArticles"), s = L / n("sellArticles");
      return (Math.abs(s - c) / c) * 100;
    }
    case "PNL2-QL-003": { const x = n("soldArticles"), k = n("gainArticles"); const s = 1; const gain = k * s; const cost = x * s - gain; return (gain / cost) * 100; }
    case "PNL2-QL-004": { const x = n("soldArticles"), k = n("lossArticles"); const s = 1; const cost = x * s + k * s; return ((k * s) / cost) * 100; }
    case "PNL2-QL-005": return n("priceBeforeTax") * (1 + n("gstPercent") / 100);
    case "PNL2-QL-006": return n("billAmount") / (1 + n("gstPercent") / 100);
    case "PNL2-QL-007": return n("billAmount") - n("billAmount") / (1 + n("gstPercent") / 100);
    case "PNL2-QL-008": return n("costPrice") * (1 + n("profitPercent") / 100) * (1 + n("gstPercent") / 100);
    case "PNL2-QL-009": return ((n("billAmount") / (1 + n("gstPercent") / 100) - n("costPrice")) / n("costPrice")) * 100;
    case "PNL2-QL-010": return n("markedPrice") * (1 - n("discountPercent") / 100) * (1 + n("gstPercent") / 100);
    case "PNL2-QL-011": { const c = n("ratePerDozen") / 12, s = n("pieceSellingPrice"); return (Math.abs(s - c) / c) * 100; }
    case "PNL2-QL-012": { const c = n("boughtAmount") / n("boughtCount"), s = n("soldAmount") / n("soldCount"); return (Math.abs(s - c) / c) * 100; }
    case "PNL2-QL-013": {
      const x = n("boughtCount"), R = n("amount"), p = n("targetPercent"), gain = v.targetDirection === "profit";
      const targetPerPiece = (R / x) * (gain ? 1 + p / 100 : 1 - p / 100);
      return Math.round(R / targetPerPiece);
    }
    case "PNL2-QL-014": {
      const pieces = n("dozens") * 12, cost = n("dozens") * n("ratePerDozen"), rev = (pieces - n("spoiledPieces")) * n("pieceSellingPrice");
      return (Math.abs(rev - cost) / cost) * 100;
    }
  }
  throw new Error(qlId);
}

test("PNL-002 has 14 QLs across 3 CPs", () => {
  assert.equal(PNL002_QL_IDS.length, 14);
  assert.equal(Object.values(PNL002_CP_QLS).flat().length, 14);
});

test("every QL x language x seed: answer matches independent recomputation and options are clean", () => {
  for (const qlId of PNL002_QL_IDS) {
    for (let i = 0; i < 60; i += 1) {
      const seed = `t${i}`;
      const c = generatePnl002Case(qlId, seed);
      const expected = independent(qlId, c.variables as Record<string, number | string>);
      assert.ok(Math.abs(expected - c.numeric) < 1e-6, `${qlId}/${seed}: ${expected} vs ${c.numeric}`);
      for (const language of PNL002_LANGUAGES) {
        const pkg = runPnl002Pipeline({ canonicalProblemId: c.cpId, questionLanguageId: qlId, language, seed });
        assert.equal(pkg.options[pkg.correctIndex], pkg.answer);
        assert.equal(new Set(pkg.options).size, 4, `${qlId}/${seed}/${language}: duplicate options`);
        const nums = [...pkg.answer.matchAll(/\d+(?:\.\d+)?/g)].map((m) => Number(m[0]));
        assert.ok(nums.some((x) => Math.abs(x - c.numeric) < 0.01), `${qlId}/${seed}/${language}: answer ${pkg.answer} != ${c.numeric}`);
        const text = [pkg.stem, ...pkg.explanation.lines].join("\n");
        assert.ok(!/NaN|undefined|Infinity|\[object/.test(text), `${qlId}/${language}: bad token`);
        assert.ok(pkg.explanation.lines.some((l) => l.startsWith("$$")), `${qlId}/${language}: no working`);
        assert.ok(!/\{[a-z]+\}/.test(text), `${qlId}/${language}: unresolved placeholder`);
        if (language === "hi") assert.ok(/[\u0900-\u097F]/.test(pkg.stem) && !/[\u0A00-\u0A7F]/.test(pkg.stem));
        if (language === "pa") assert.ok(/[\u0A00-\u0A7F]/.test(pkg.stem) && !/[\u0900-\u0963\u0966-\u097F]/.test(pkg.stem));
      }
    }
  }
});

test("explanations are specific to the question's numbers", () => {
  const a = runPnl002Pipeline({ questionLanguageId: "PNL2-QL-008", canonicalProblemId: "PNL2-CP-002", seed: "a" });
  const b = runPnl002Pipeline({ questionLanguageId: "PNL2-QL-008", canonicalProblemId: "PNL2-CP-002", seed: "zz9" });
  assert.notEqual(a.explanation.lines.join("|"), b.explanation.lines.join("|"));
});
