/** Person names used across DS lanes, written natively in each script. */

import type { Rng } from "./core.ts";

export interface Person {
  readonly en: string;
  readonly hi: string;
  readonly pa: string;
  /** Grammatical gender for Hindi and Punjabi agreement. Letters use the masculine default, as exam papers do. */
  readonly g: "m" | "f";
}

const p = (en: string, hi: string, pa: string, g: "m" | "f"): Person => Object.freeze({ en, hi, pa, g });

export const MALE_NAMES: readonly Person[] = [
  p("Aman", "अमन", "ਅਮਨ", "m"),
  p("Rohit", "रोहित", "ਰੋਹਿਤ", "m"),
  p("Karan", "करण", "ਕਰਨ", "m"),
  p("Vikas", "विकास", "ਵਿਕਾਸ", "m"),
  p("Sahil", "साहिल", "ਸਾਹਿਲ", "m"),
  p("Deepak", "दीपक", "ਦੀਪਕ", "m"),
  p("Jaspal", "जसपाल", "ਜਸਪਾਲ", "m"),
  p("Arjun", "अर्जुन", "ਅਰਜੁਨ", "m"),
  p("Tarun", "तरुण", "ਤਰੁਣ", "m"),
  p("Nikhil", "निखिल", "ਨਿਖਿਲ", "m"),
  p("Mohan", "मोहन", "ਮੋਹਨ", "m"),
  p("Ravi", "रवि", "ਰਵੀ", "m"),
];

export const FEMALE_NAMES: readonly Person[] = [
  p("Neha", "नेहा", "ਨੇਹਾ", "f"),
  p("Pooja", "पूजा", "ਪੂਜਾ", "f"),
  p("Simran", "सिमरन", "ਸਿਮਰਨ", "f"),
  p("Kavya", "काव्या", "ਕਾਵਿਆ", "f"),
  p("Ritu", "रितु", "ਰਿਤੂ", "f"),
  p("Meena", "मीना", "ਮੀਨਾ", "f"),
  p("Anjali", "अंजलि", "ਅੰਜਲੀ", "f"),
  p("Isha", "ईशा", "ਈਸ਼ਾ", "f"),
  p("Tanvi", "तन्वी", "ਤਨਵੀ", "f"),
  p("Jasleen", "जसलीन", "ਜਸਲੀਨ", "f"),
  p("Sonia", "सोनिया", "ਸੋਨੀਆ", "f"),
  p("Geeta", "गीता", "ਗੀਤਾ", "f"),
];

/** Letter sets used in exam papers. Letters stay in Latin script in Hindi and Punjabi papers. */
export const LETTER_SETS: readonly (readonly string[])[] = [
  ["P", "Q", "R", "S", "T", "U", "V"],
  ["A", "B", "C", "D", "E", "F", "G"],
  ["J", "K", "L", "M", "N", "X", "W"],
  ["D", "F", "H", "K", "M", "R", "V"],
];

export function letterPeople(letters: readonly string[]): Person[] {
  return letters.map((letter) => p(letter, letter, letter, "m"));
}

/** Pick `count` distinct names, mixing genders. */
export function pickNames(rng: Rng, count: number): Person[] {
  const pool = rng.shuffle([...MALE_NAMES, ...FEMALE_NAMES]);
  const first = pool[0]!;
  // Make sure both genders appear when count >= 3 so agreement is exercised.
  const picked = [first];
  for (const person of pool.slice(1)) {
    if (picked.length >= count) break;
    picked.push(person);
  }
  if (count >= 3 && picked.every((entry) => entry.g === first.g)) {
    const other = pool.find((entry) => entry.g !== first.g)!;
    picked[picked.length - 1] = other;
  }
  return rng.shuffle(picked);
}

/** Either letters (as in many papers) or names. */
export function pickGroup(rng: Rng, count: number, letterChance = 0.5): Person[] {
  if (rng.chance(letterChance)) {
    const set = rng.pick(LETTER_SETS);
    return letterPeople(set.slice(0, count));
  }
  return pickNames(rng, count);
}

export function listNames(people: readonly Person[], lang: "en" | "hi" | "pa"): string {
  const names = people.map((person) => person[lang]);
  const and = lang === "en" ? "and" : lang === "hi" ? "और" : "ਅਤੇ";
  return names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} ${and} ${names.at(-1)}`;
}
