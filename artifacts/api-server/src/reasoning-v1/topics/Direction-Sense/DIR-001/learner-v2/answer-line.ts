import { t, type Lang } from "./core";

export function answerLine(lang: Lang, label: string): string {
  return t(lang, `So the answer is: ${label}.`, `अतः सही विकल्प: ${label}`, `ਇਸ ਲਈ ਸਹੀ ਵਿਕਲਪ: ${label}`).replace(/\.\.$/, ".");
}
