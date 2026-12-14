import assert from "node:assert/strict";
import test from "node:test";
import {
  generateNumCp015QuestionStudioBatch,
  NUM_CP015_QL_IDS,
} from "./question-studio-integration";

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
test("NUM-CP-015 answers match brute force in en/hi/pa", async () => {
  for (const ql of NUM_CP015_QL_IDS)
    for (const language of ["en", "hi", "pa"])
      for (let s = 0; s < 40; s++) {
        const r: any = await generateNumCp015QuestionStudioBatch({
          questionLanguageId: ql,
          language,
          seed: `t${s}`,
          count: 1,
        });
        const q = r.questions[0];
        const st = q.proceduralLogic;
        const ans = Number(q.answer);
        assert.equal(new Set(q.options).size, 4);
        assert.equal(q.options[q.correctIndex], q.answer);
        if (ql === "NUM-QL-254") {
          let c = 0;
          for (let x = st.lo; x <= st.hi; x++) {
            const a = x % st.a === 0,
              b = x % st.b === 0;
            if (
              st.mode === "OR"
                ? a || b
                : st.mode === "NEITHER"
                  ? !a && !b
                  : st.mode === "ONE"
                    ? a !== b
                    : a && !b
            )
              c++;
          }
          assert.equal(c, ans);
        }
        if (ql === "NUM-QL-255") {
          let d = 0;
          for (let x = 1; x <= st.pages; x++) d += String(x).length;
          assert.equal(d, st.total);
          assert.equal(ans, st.mode === "DIGITS_FOR_PAGES" ? d : st.pages);
        }
        if (ql === "NUM-QL-256") {
          let sum = 0;
          if (st.mode === "MULTIPLES") {
            for (let x = st.lo; x <= st.hi; x++) if (x % st.k === 0) sum += x;
          } else
            for (let i = 1; i <= st.n; i++)
              sum +=
                st.mode === "ODD" ? 2 * i - 1 : st.mode === "EVEN" ? 2 * i : i;
          assert.equal(sum, ans);
        }
        if (ql === "NUM-QL-257") {
          if (st.mode === "FACTORIAL_SUM") {
            let f = 1,
              a = 0;
            for (let k = 1; k <= st.n; k++) {
              f = (f * k) % st.modulus;
              a = (a + f) % st.modulus;
            }
            assert.equal(a, ans);
          } else {
            let f = 1;
            for (let k = 1; k <= st.factorialOf; k++) f = (f * k) % st.prime;
            assert.equal(f, ans);
          }
        }
        if (ql === "NUM-QL-258") {
          let c = 0;
          for (let x = st.lower; x <= st.upper; x++) {
            let d = 0;
            for (let k = 1; k <= x; k++) if (x % k === 0) d++;
            if (d % 2 === 1) c++;
          }
          assert.equal(c, ans);
        }
        if (ql === "NUM-QL-259") {
          let c = 0;
          for (let x = 1; x <= st.n; x++) if (gcd(x, st.n) === 1) c++;
          assert.equal(c, ans);
        }
      }
});

test("Application options have exactly one correct value in all three languages", async () => {
  for (const ql of NUM_CP015_QL_IDS.slice(6))
    for (let i = 0; i < 100; i++) {
      let reference: unknown;
      for (const language of ["en", "hi", "pa"]) {
        const q = (
          await generateNumCp015QuestionStudioBatch({
            questionLanguageId: ql,
            language,
            seed: "paper:" + i,
            count: 1,
          })
        ).questions[0];
        const s = q.proceduralLogic,
          options = q.options.map(Number),
          answer = Number(q.answer);
        const values = [s, options, q.correctIndex];
        if (language === "en") reference = values;
        else assert.deepEqual(values, reference);
        if (language !== "en")
          assert.match(q.stem, language === "hi" ? /[अ-ॿ]/u : /[ਁ-੿]/u);
        const digits = (x: number) =>
          Math.floor(x / 100) + (Math.floor(x / 10) % 10) + (x % 10);
        let valid: number[] = [];
        switch (ql) {
          case "NUM-QL-260":
            valid = options.filter((n: number) => n % digits(n) !== 0);
            break;
          case "NUM-QL-261":
          case "NUM-QL-262": {
            const pairs: { x: number; y: number }[] = [];
            for (let y = 9; y >= 0; y--)
              for (let x = 9; x >= 0; x--) {
                if (
                  Number(s.template.replace("X", x).replace("Y", y)) %
                    s.divisor ===
                  0
                )
                  pairs.push({ x, y });
              }
            const { x, y } = pairs[0]!;
            valid =
              ql === "NUM-QL-261"
                ? options.filter((n: number) =>
                    pairs.some((p) => p.x + p.y === n),
                  )
                : [s.a * x * x + (s.sign === "+" ? 1 : -1) * s.b * y * y];
            break;
          }
          case "NUM-QL-263": {
            let total = 0n;
            for (let j = 0; j < 3; j++) {
              const k = s.order[j],
                term = BigInt(s.bases[k]) ** BigInt(s.exps[k]);
              total += s.ops[j] === " − " ? -term : term;
            }
            assert.ok(total > 0n);
            valid = [Number(total % 10n)];
            break;
          }
          case "NUM-QL-264": {
            let total = 0n;
            for (let j = 1; j <= s.n; j++) total += BigInt(j) ** BigInt(s.k);
            valid = [Number(total % 10n)];
            break;
          }
          case "NUM-QL-265": {
            for (let n = 10 ** s.width - 1; n >= 10 ** (s.width - 1); n--)
              if (
                s.ds.every(
                  (d: number) => n % d === (s.shortfall ? d - s.rem : s.rem),
                )
              ) {
                valid = [n];
                break;
              }
            break;
          }
          case "NUM-QL-266": {
            for (let n = 10; n < 100; n++)
              if (
                digits(n) * s.k === n &&
                Number(String(n).split("").reverse().join("")) - n ===
                  (s.smaller ? -1 : 1) * s.delta
              )
                valid.push(n);
            break;
          }
          case "NUM-QL-267":
            valid = options.filter(
              (n: number) => (s.numerator * 10 ** 8) % n === 0,
            );
            break;
          case "NUM-QL-268": {
            for (let k = 1; k <= 10000; k++)
              if (s.ds.every((d: number) => (k * k) % d === 0)) {
                valid = [k * k];
                break;
              }
            break;
          }
        }
        assert.deepEqual(valid, [answer], ql + " " + i);
        assert.equal(options[q.correctIndex], answer);
        assert.equal(options.filter((n: number) => n === answer).length, 1);
      }
    }
});
