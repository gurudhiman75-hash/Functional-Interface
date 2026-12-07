import { RAP003_MIXTURE_RULES, RAP003_REPLACEMENT_RULES, RAP003_DENOMINATION_RULES } from "./rap003-translations-mixtures";
import { RAP003_ELECTION_RULES } from "./rap003-translations-election";
import { RAP003_GEOMETRY_RULES, RAP003_POPULATION_RULES, RAP003_RATE_RULES } from "./rap003-translations-motion-data";
import { RAP003_AGE_INCOME_RULES, RAP003_PARTNERSHIP_RULES } from "./rap003-translations-people";
import type { Rap003Parameters } from "./types";

/**
 * One rule per English explanation sentence shape. `{N}` is a person or group name, `{#}` a number,
 * `{W}` is free text (such as a mixture name) that the translation does not repeat.
 * Translations refer to captures as {1}, {2}, … so each language can reorder them freely and be edited on its own.
 */
export type Rap003LineRule = readonly [pattern: string, hi: string, pa: string];

const RULES: readonly Rap003LineRule[] = [
  ...RAP003_PARTNERSHIP_RULES,
  ...RAP003_AGE_INCOME_RULES,
  ...RAP003_MIXTURE_RULES,
  ...RAP003_REPLACEMENT_RULES,
  ...RAP003_DENOMINATION_RULES,
  ...RAP003_RATE_RULES,
  ...RAP003_POPULATION_RULES,
  ...RAP003_GEOMETRY_RULES,
  ...RAP003_ELECTION_RULES,
];

const NAME = "((?:[A-Z][A-Za-z]*)(?: [A-D])?)";
const NUMBER = "(-?\\d[\\d,]*(?:\\.\\d+)?)";

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const COMPILED = RULES.map(([pattern, hi, pa]) => {
  const source = pattern
    .split(/(\{N\}|\{#\}|\{W\})/)
    .map((part) => (part === "{N}" ? NAME : part === "{#}" ? NUMBER : part === "{W}" ? "(?:.+?)" : escapeRegExp(part)))
    .join("");
  const kinds = [...pattern.matchAll(/\{N\}|\{#\}/g)].map((match) => (match[0] === "{N}" ? "name" : "number"));
  return { regex: new RegExp(`^${source}$`), kinds, hi, pa };
});

function nameLetters(parameters: Rap003Parameters) {
  const letters = new Map<string, string>();
  // Variables such as personA, objectB, groupA, candidateB: the trailing letter is the label used in the stem.
  for (const [key, value] of Object.entries(parameters.variables)) {
    const trailing = key.match(/[a-z]([A-D])$/);
    const raw = typeof value === "string" ? value.trim() : "";
    if (trailing && raw && raw.length <= 24 && !letters.has(raw)) letters.set(raw, trailing[1] as string);
  }
  return letters;
}

function letterFor(raw: string, letters: Map<string, string>) {
  const known = letters.get(raw);
  if (known) return known;
  const trailing = raw.match(/\s([A-D])$/);
  return trailing ? trailing[1] : null;
}

/** Returns the translated sentence, or null when the sentence has no rule yet (caller then keeps the older output). */
export function translateRap003Sentence(sentence: string, language: "hi" | "pa", parameters: Rap003Parameters): string | null {
  const letters = nameLetters(parameters);
  for (const rule of COMPILED) {
    const match = rule.regex.exec(sentence.trim());
    if (!match) continue;
    const values: string[] = [];
    for (const [index, kind] of rule.kinds.entries()) {
      const raw = match[index + 1] ?? "";
      if (kind === "name") {
        const letter = letterFor(raw, letters);
        if (!letter) return null;
        values.push(letter);
      } else {
        values.push(raw);
      }
    }
    return (language === "hi" ? rule.hi : rule.pa)
      .replace(/\{(\d+)\}/g, (_, n: string) => values[Number(n) - 1] ?? "")
      .replace(/(\d) : (\d)/g, "$1:$2");
  }
  return null;
}
