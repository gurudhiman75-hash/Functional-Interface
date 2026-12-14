import { guide } from "./guide";
import { createHash } from "node:crypto";
export type Lang = "en" | "hi" | "pa";
export const prefix = "int-teacher-v1:";
export const round = (n: number) => Math.round(n * 100) / 100;
export const cash = (n: number) =>
  "₹" +
  round(n).toLocaleString("en-IN", {
    minimumFractionDigits: Number.isInteger(round(n)) ? 0 : 2,
    maximumFractionDigits: 2,
  });
export const pct = (n: number) => round(n) + "%";
export const math = (s: string) =>
  "$" +
  s
    .replaceAll("×", "\\times ")
    .replaceAll("÷", "\\div ")
    .replaceAll("%", "\\%")
    .replaceAll("−", "-") +
  "$";
export function lesson(id: number, seed: string, lang: Lang) {
  const hash = createHash("sha256")
    .update(id + ":" + seed)
    .digest();
  const t = (s: string) => {
    const parts = s.split("|");
    if (parts.length === 1) return s;
    if (parts.length !== 3)
      throw Error("Incomplete Interest translation " + id);
    return parts[{ en: 0, hi: 1, pa: 2 }[lang]]!;
  };
  const years = (n: number) =>
    n + t(n === 1 ? " year| वर्ष| ਸਾਲ" : " years| वर्ष| ਸਾਲ");
  const months = (n: number) => n + t(" months| महीने| ਮਹੀਨੇ");
  const days = (n: number) => n + t(" days| दिन| ਦਿਨ");
  const ratio = (a: number, b: number) => {
    const gcd = (x: number, y: number): number => (y ? gcd(y, x % y) : x);
    const g = gcd(a, b);
    return a / g + ":" + b / g;
  };
  const k = 4 + (hash[0]! % 17),
    r = [5, 8, 10, 12][hash[1]! % 4]!,
    y = 2 + (hash[2]! % 3);
  const p = k * 2000;
  const index = hash[3]! % 4;
  function ask(
    stem: string,
    value: number | string,
    why: string,
    steps: string[],
    unit: (v: number) => string = cash,
    choices: (number | string)[] = [],
  ) {
    const format = (v: number | string) =>
      typeof v === "number" ? unit(v) : v;
    const answer = format(value);
    const pool = new Set(
      choices.filter((x) => typeof x === "string" || x > 0).map(format),
    );
    pool.delete(answer);
    if (typeof value === "number") {
      const delta =
        unit === cash
          ? 10 ** Math.max(0, Math.floor(Math.log10(value)) - 1)
          : 1;
      // Vary the position of the answer even when the options are sorted by value.
      const offsets = [
        [-1, -2, -3],
        [-1, 1, -2],
        [1, -1, 2],
        [1, 2, 3],
      ][hash[8]! % 4]!;
      for (const i of [...offsets, 1, 2, 3, 4, 5])
        if (value + i * delta > 0) pool.add(format(value + i * delta));
      pool.delete(answer);
    }
    const options = [...pool].filter((x) => x !== answer).slice(0, 3);
    if (options.length !== 3) throw Error("Interest choices " + id);
    options.splice(index, 0, answer);
    const explanationLines = guide(
      id,
      t,
      t(why),
      steps.filter(Boolean).map(t),
      answer,
      p,
      r,
      y,
      cash,
      math,
    );
    return {
      stem: t(stem),
      answer,
      options,
      correctIndex: index,
      explanationLines,
    };
  }
  return { id, t, k, r, y, p, years, months, days, ratio, ask, hash };
}
export type Lesson = ReturnType<typeof lesson>;
