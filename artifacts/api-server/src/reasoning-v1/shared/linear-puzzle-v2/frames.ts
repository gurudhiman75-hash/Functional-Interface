import { FLAT_LETTERS, MONTHS, Rng, SESSIONS, WEEKDAYS, type Frame, type L3 } from "./model.ts";

// Frame builders for the puzzle families exams use.

const plain = (s: string): L3 => ({ en: s, hi: s, pa: s });

/** Floors 1..floors from the bottom. persons < floors leaves vacant floors; capacity 2 puts two persons on one floor. */
export function floorFrame(floors: number, persons = floors, capacity: 1 | 2 = 1): Frame {
  return { kind: "FLOOR", size: floors, perGroup: 1, persons, capacity };
}

/** Boxes stacked one above another. */
export function boxFrame(boxes: number, positions = boxes): Frame {
  return { kind: "BOX", size: positions, perGroup: 1, persons: boxes, capacity: 1 };
}

/** A building with `floors` floors and `flats` flats on each floor (flats named P, Q, R from west to east). */
export function flatFrame(floors: number, flats: number, persons = floors * flats, capacity: 1 | 2 = 1): Frame {
  return {
    kind: "FLAT",
    size: floors * flats,
    perGroup: flats,
    subNames: FLAT_LETTERS.slice(0, flats).map(plain),
    persons,
    capacity,
  };
}

/** Meetings on consecutive days of one week, starting Monday. */
export function dayFrame(days: number, persons = days): Frame {
  return { kind: "DAY", size: days, perGroup: 1, groupNames: WEEKDAYS.slice(0, days), persons, capacity: 1 };
}

/** Meetings in a morning and an evening session on consecutive days. */
export function daySlotFrame(days: number, persons = days * 2): Frame {
  return {
    kind: "DAY_SLOT",
    size: days * 2,
    perGroup: 2,
    groupNames: WEEKDAYS.slice(0, days),
    subNames: SESSIONS,
    persons,
    capacity: 1,
  };
}

/** Birthdays in listed months of one year (months chosen in calendar order). */
export function monthFrame(rng: Rng, months: number, persons = months): Frame {
  const start = rng.int(12 - months + 1);
  const idx = Array.from({ length: months }, (_, i) => start + i);
  return { kind: "MONTH", size: months, perGroup: 1, groupNames: idx.map((i) => MONTHS[i]!), values: idx.map((i) => i + 1), persons, capacity: 1 };
}

/** Birthdays on two dates in each of several months (for example 8 and 19). */
export function monthDateFrame(rng: Rng, months: number, persons = months * 2): Frame {
  const pool = [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]; // no February
  const picked = rng.shuffle([...pool]).slice(0, months).sort((a, b) => a - b);
  const d1 = 5 + rng.int(8);
  const d2 = 17 + rng.int(10);
  return {
    kind: "MONTH_DATE",
    size: months * 2,
    perGroup: 2,
    groupNames: picked.map((i) => MONTHS[i]!),
    subNames: [plain(String(d1)), plain(String(d2))],
    values: picked.map((i) => i + 1),
    persons,
    capacity: 1,
  };
}

/** Persons born in different years; ages are counted in the reference year. */
export function yearFrame(rng: Rng, persons: number, referenceYear = 2025): Frame {
  const years = new Set<number>();
  while (years.size < persons) years.add(1968 + rng.int(38));
  const values = [...years].sort((a, b) => a - b);
  return { kind: "YEAR", size: persons, perGroup: 1, values, persons, capacity: 1, referenceYear };
}
