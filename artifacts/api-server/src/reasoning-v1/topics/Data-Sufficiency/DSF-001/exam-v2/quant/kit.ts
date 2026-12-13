/** Small helpers shared by the quant templates. */

import { tri, inr, type Lang, type Tri } from "../core.ts";
import type { Form, QuantFact, QuantVar } from "./engine.ts";

export function F(id: string, form: Form, text: Tri, eq: string | Tri, derived = false): QuantFact {
  return { id, form, text, eq: typeof eq === "string" ? tri(eq, eq, eq) : eq, derived };
}

export function T(en: string, hi: string, pa: string): Tri { return tri(en, hi, pa); }

export function V(key: string, sym: string, integer: boolean, min: number, max: number): QuantVar {
  return { key, sym, integer, min, max };
}

export function gcdN(a: number, b: number): number {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}

/** p : q in lowest terms. */
export function ratio(a: number, b: number): [number, number] {
  const g = gcdN(a, b);
  return [a / g, b / g];
}

export function rupees(value: number): string { return `₹${inr(Math.round(value * 100) / 100)}`; }

export const isWhole = (value: number) => Math.abs(value - Math.round(value)) < 1e-9;

/** 12.5 -> "12.5", 20 -> "20". */
export function num(value: number): string {
  const rounded = Math.round(value * 1e4) / 1e4;
  return String(rounded);
}

export const UNIT = {
  years: (n: number, lang: Lang) => (lang === "en" ? `${n} years` : lang === "hi" ? `${n} वर्ष` : `${n} ਸਾਲ`),
  days: (n: number, lang: Lang) => (lang === "en" ? `${n} days` : lang === "hi" ? `${n} दिन` : `${n} ਦਿਨ`),
  hours: (n: number, lang: Lang) => (lang === "en" ? `${n} hours` : lang === "hi" ? `${n} घंटे` : `${n} ਘੰਟੇ`),
  metres: (n: number, lang: Lang) => (lang === "en" ? `${n} m` : lang === "hi" ? `${n} मीटर` : `${n} ਮੀਟਰ`),
  kmh: (n: number, lang: Lang) => (lang === "en" ? `${n} km/h` : lang === "hi" ? `${n} किमी/घंटा` : `${n} ਕਿ.ਮੀ./ਘੰਟਾ`),
  kg: (n: number, lang: Lang) => (lang === "en" ? `${n} kg` : lang === "hi" ? `${n} किग्रा` : `${n} ਕਿ.ਗ੍ਰਾ.`),
  litres: (n: number, lang: Lang) => (lang === "en" ? `${n} litres` : lang === "hi" ? `${n} लीटर` : `${n} ਲੀਟਰ`),
  marks: (n: number, lang: Lang) => (lang === "en" ? `${n} marks` : lang === "hi" ? `${n} अंक` : `${n} ਅੰਕ`),
  sqm: (n: number, lang: Lang) => (lang === "en" ? `${n} sq m` : lang === "hi" ? `${n} वर्ग मीटर` : `${n} ਵਰਗ ਮੀਟਰ`),
  percent: (n: number) => `${num(n)}%`,
  rupees: (n: number) => rupees(n),
  plain: (n: number) => num(n),
};
