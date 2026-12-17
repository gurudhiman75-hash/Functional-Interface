import assert from "node:assert/strict";
import test from "node:test";
import { RAP004_CP_QLS, RAP004_LANGUAGES, RAP004_QL_IDS, generateRap004Case } from "./rap004-generator";
import { runRap004Pipeline } from "./rap004-runtime";

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const red = (xs: number[]) => { const d = xs.reduce((g, v) => gcd(g, v), 0); return xs.map((x) => x / d).join(":"); };

/** Independent recomputation by brute-force search, using none of the generator's formulas. */
function independent(qlId: string, v: Record<string, number | string>): number | string {
  const n = (k: string) => Number(v[k]);
  switch (qlId) {
    case "RAP4-QL-001": return red([n("a") * n("a"), n("b") * n("b")]);
    case "RAP4-QL-002": return red([n("a") ** 3, n("b") ** 3]);
    case "RAP4-QL-003": {
      for (let p = 1; p < 50; p += 1) for (let q = 1; q < 50; q += 1) if (p * p === n("first") && q * q === n("second")) return red([p, q]);
      throw new Error("no root");
    }
    case "RAP4-QL-004": {
      const rs = String(v.ratios).split(" | ").map((r) => r.split(" : ").map(Number) as [number, number]);
      return red([rs.reduce((m, r) => m * r[0], 1), rs.reduce((m, r) => m * r[1], 1)]);
    }
    case "RAP4-QL-005": { const x = n("a") * n("hcf"), y = n("b") * n("hcf"); for (let m = Math.max(x, y); ; m += 1) if (m % x === 0 && m % y === 0) return m; }
    case "RAP4-QL-006": {
      for (let h = 1; h <= n("lcm"); h += 1) {
        const x = n("a") * h, y = n("b") * h;
        let m = Math.max(x, y); while (m % x !== 0 || m % y !== 0) m += 1;
        if (m === n("lcm")) return Math.max(x, y);
      }
      throw new Error("no hcf");
    }
    case "RAP4-QL-007": { for (let h = 1; h < 500; h += 1) if (n("a") * h * n("b") * h === n("product")) return h; throw new Error("none"); }
    case "RAP4-QL-008": { for (let k = 1; k < 500; k += 1) if ((n("a") * k) ** 2 + (n("b") * k) ** 2 === n("sumOfSquares")) return Math.max(n("a"), n("b")) * k; throw new Error("none"); }
    case "RAP4-QL-009": { for (let k = 1; k < 500; k += 1) if (n("a") * k * n("b") * k === n("product")) return Math.min(n("a"), n("b")) * k; throw new Error("none"); }
    case "RAP4-QL-010": { for (let k = 1; k < 500; k += 1) if ((n("b") * k) ** 2 - (n("a") * k) ** 2 === n("differenceOfSquares")) return (n("a") + n("b")) * k; throw new Error("none"); }
    case "RAP4-QL-011": {
      const x = n("a"), y = n("b"), s = n("denominatorSign");
      const num = n("p") * x + n("q") * y, den = n("r") * x + s * n("s") * y;
      const g = gcd(num, den);
      return den / g === 1 ? String(num / g) : `${num / g}/${den / g}`;
    }
    case "RAP4-QL-012": {
      for (let y = 1; y <= 120; y += 1) for (let x = 1; x <= 120; x += 1) {
        if (gcd(x, y) === 1 && (x + y) * n("b") === (x - y) * n("a")) return `${x}:${y}`;
      }
      throw new Error("none");
    }
    case "RAP4-QL-013": {
      for (let t = 1; t < 5000; t += 1) {
        if (t % n("p") === 0 && t % n("q") === 0 && t % n("r") === 0) {
          const x = t / n("p"), y = t / n("q"), z = t / n("r");
          return red([x, y, z]);
        }
      }
      throw new Error("none");
    }
    case "RAP4-QL-014": {
      const f = n("ratioFirst"), s = n("ratioSecond"), known = n("known");
      for (let x = 1; x < 2000; x += 1) {
        if (n("xFirst") === 1 ? x * s === known * f : known * s === x * f) return x;
      }
      throw new Error("none");
    }
    case "RAP4-QL-015": {
      const ds = String(v.denominators).split(",").map(Number);
      const L = ds.reduce((m, d) => m * d, 1);
      return red(ds.map((d) => L / d));
    }
    case "RAP4-QL-016": {
      const ds = String(v.denominators).split(",").map(Number);
      const L = ds.reduce((m, d) => m * d, 1);
      const parts = ds.map((d) => L / d);
      const sum = parts.reduce((s, x) => s + x, 0);
      return (Math.max(...parts) * n("total")) / sum;
    }
    case "RAP4-QL-019": {
      const first=n("sum")*n("c")/(n("c")+n("d")), second=n("sum")-first;
      for (let x=1;x<first;x++) if ((first-x)*n("b")===(second-x)*n("a")) return x;
      break;
    }
    case "RAP4-QL-020": {
      for (let a=1;a<=5;a++) for (let b=a+1;b<=8;b++) for (let c=b+1;c<=12;c++)
        if (a*a+b*b===n("u") && b*b+c*c===n("v") && c*c+a*a===n("w")) return red([a+b,b+c,c+a]);
      break;
    }
    case "RAP4-QL-021": {
      for (let x=1;x<n("a");x++)
        if (red([n("a")-x,n("b")-x])===red([n("c")-x,n("d")-x])) return x;
      break;
    }
    case "RAP4-QL-022": return red(["a","b","c"].map((k,i) => {
      const before = 1000*n(k);
      return before + before*n(["p","q","r"][i]!)/100;
    }));
    case "RAP4-QL-023": {
      const solutions: number[] = [];
      for (let failed=1;failed<=200;failed++) {
        const passed=failed*n("a")/n("b");
        if (!Number.isInteger(passed) || failed<=n("fewer")) continue;
        const left=failed-n("fewer");
        if ((passed+failed+n("more")-left)*n("d")===left*n("c")) solutions.push(passed+failed);
      }
      assert.equal(solutions.length,1);
      return solutions[0]!;
    }
    case "RAP4-QL-024": {
      const expenseUnit = n("b")*(100-n("q"))/n("e");
      return red([100*n("a")-expenseUnit*n("d"),n("b")*n("q"),100*n("c")-expenseUnit*n("f")]);
    }
    case "RAP4-QL-025": return red([10000,10000+100*n("p")-100*n("q")-n("p")*n("q")]);
    case "RAP4-QL-026": {
      const a=n("a"), b=n("b"), c=n("c");
      const expected=n("total")*b*c/(a*b+b*c+c*a);
      return expected-n("total")*a/(a+b+c);
    }
    case "RAP4-QL-017": case "RAP4-QL-018": {
      const rs = String(v.ratios).split(" | ").map((r) => r.split(" : ").map(Number) as [number, number]);
      let best = rs[0]!;
      for (const r of rs) {
        const bigger = r[0] * best[1] > best[0] * r[1];
        if (qlId === "RAP4-QL-017" ? bigger : !bigger && r[0] * best[1] !== best[0] * r[1]) best = r;
      }
      return `${best[0]}:${best[1]}`;
    }
  }
  throw new Error(qlId);
}

test("RAP-004 has 26 QLs across 6 CPs", () => {
  assert.equal(RAP004_QL_IDS.length, 26);
  assert.equal(Object.values(RAP004_CP_QLS).flat().length, 26);
});

test("every QL x seed: answer matches independent brute-force recomputation", () => {
  for (const qlId of RAP004_QL_IDS) {
    for (let i = 0; i < 120; i += 1) {
      const c = generateRap004Case(qlId, `t${i}`);
      const expected = independent(qlId, c.variables as Record<string, number | string>);
      assert.equal(String(expected).replace(/ /g, ""), String(c.numeric).replace(/ /g, ""), `${qlId}/t${i}`);
    }
  }
});

test("every QL x language x seed: clean options, working shown, correct script", () => {
  for (const qlId of RAP004_QL_IDS) {
    for (let i = 0; i < 40; i += 1) {
      const seed = `s${i}`;
      const c = generateRap004Case(qlId, seed);
      const positions = new Set<number>();
      for (const language of RAP004_LANGUAGES) {
        const pkg = runRap004Pipeline({ canonicalProblemId: c.cpId, questionLanguageId: qlId, language, seed });
        assert.equal(pkg.options[pkg.correctIndex], pkg.answer);
        positions.add(pkg.correctIndex);
        assert.equal(positions.size, 1, `${qlId}/${seed}: answer position changed with language`);
        const keys = pkg.options.map(option => {
          const compact = option.replace(/\s/g, "");
          return /^\d+(:\d+)+$|^\d+\/\d+$/.test(compact) ? red(compact.split(/[:/]/).map(Number)) : compact;
        });
        assert.equal(new Set(keys).size, 4, `${qlId}/${seed}: equivalent choices`);
        assert.equal(new Set(pkg.options).size, 4, `${qlId}/${seed}/${language}: duplicate options`);
        assert.equal(new Set(pkg.options.map((o) => o.replace(/ /g, ""))).size, 4, `${qlId}/${seed}/${language}: options equal after spacing`);
        const text = [pkg.stem, ...pkg.explanation.lines].join("\n");
        assert.ok(!/NaN|undefined|Infinity|\[object|\{[a-zA-Z]{2,}\}/.test(text), `${qlId}/${language}: bad token`);
        assert.ok(pkg.explanation.lines.some((l) => l.startsWith("$$")), `${qlId}/${language}: no working`);
        if (language !== "en") assert.ok(!/\\text\{/.test(text), `${qlId}/${language}: \\text label in non-English`);
        if (language === "hi") assert.ok(/[ऀ-ॿ]/.test(pkg.stem) && !/[਀-੿]/.test(text));
        if (language === "pa") assert.ok(/[਀-੿]/.test(pkg.stem) && !/[ऀ-ॣ०-ॿ]/.test(text));
      }
    }
  }
});

test("explanations are specific to the question's numbers", () => {
  const a = runRap004Pipeline({ questionLanguageId: "RAP4-QL-008", canonicalProblemId: "RAP4-CP-003", seed: "a" });
  const b = runRap004Pipeline({ questionLanguageId: "RAP4-QL-008", canonicalProblemId: "RAP4-CP-003", seed: "zz9" });
  assert.notEqual(a.explanation.lines.join("|"), b.explanation.lines.join("|"));
});
