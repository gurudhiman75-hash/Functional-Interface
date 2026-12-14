import { lesson, prefix, type Lang } from "./lesson";
import { simple } from "./simple";
import { compound } from "./compound";
import { compare } from "./compare";
import { payments } from "./payments";
import { extensions } from "./extensions";

export { prefix };
export function renderInterest(ql: string, seed: string, language: Lang) {
  const id = Number(ql.slice(-3));
  if (!seed.startsWith(prefix) || id < 1 || id === 94 || id > 146)
    throw Error("Invalid Interest item");
  const c = lesson(id, seed, language);
  if (id <= 52) return simple(c);
  if (id <= 95 || [105, 106, 137, 138, 145].includes(id)) return compound(c);
  if (id <= 115) return compare(c);
  if (id <= 133) return payments(c);
  return extensions(c);
}
