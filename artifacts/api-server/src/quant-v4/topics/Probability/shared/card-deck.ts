import type { EventExpression, GeneratedParameters } from "./types";
import { pickRandom } from "./random";

// Keep each published ID stable. Related questions use separate examples.
const cases = [
  "rank",
  "suit",
  "colour",
  "namedFaces",
  "either",
  "outside",
  "exact",
  "countRank",
  "rank",
  "suit",
  "colour",
  "faces",
  "either",
  "outside",
  "exact",
  "countSuit",
  "rank",
  "suit",
  "numbered",
  "remainingFaces",
  "onlyOne",
  "neither",
  "colourRank",
  "countFaces",
] as const;
type CardCase = (typeof cases)[number];
export function cardCase(id: string): CardCase {
  const key = cases[Number(id.slice(-3)) - 301];
  if (!key) throw new Error("Unknown deck question " + id);
  return key;
}
export function cardParameters(id: string, random: () => number): GeneratedParameters {
  const cardCaseId = cardCase(id);
  const suits = ["hearts", "diamonds", "clubs", "spades"];
  const ranks = ["ace", "jack", "queen", "king"];
  const n = Number(id.slice(-3));
  const rank = pickRandom(
    random,
    n === 301
      ? ["ace", "jack"]
      : n === 309
        ? ["king", "queen"]
        : n === 317
          ? ["5", "6", "7", "9"]
          : n === 320
            ? ranks.slice(1)
            : [305, 307].includes(n)
              ? ranks.slice(0, 2)
              : [313, 315].includes(n)
                ? ranks.slice(2)
                : ranks,
  );
  const suit = pickRandom(
    random,
    n === 302
      ? suits.slice(0, 2)
      : n === 310
        ? ["clubs"]
        : n === 318
          ? ["spades"]
          : n === 306
            ? suits.slice(0, 2)
            : n === 314
              ? suits.slice(2)
              : suits,
  );
  return {
    rank,
    suit,
    deckSize: 52,
    cardCase: cardCaseId,
    colour: n === 303 ? "red" : n === 311 ? "black" : pickRandom(random, ["red", "black"]),
  };
}

// Counts for likely mistakes, in priority order for four- and five-option exams.
const counts: Record<CardCase, [number, number, number, number, number]> = {
  rank: [4, 13, 1, 12, 48],
  suit: [13, 4, 26, 39, 12],
  colour: [26, 13, 39, 4, 12],
  faces: [12, 3, 4, 16, 40],
  namedFaces: [12, 3, 4, 16, 40],
  either: [16, 17, 15, 13, 4],
  outside: [39, 13, 26, 38, 40],
  exact: [1, 4, 13, 16, 2],
  countRank: [4, 13, 1, 3, 12],
  countSuit: [13, 4, 12, 26, 39],
  countFaces: [12, 3, 4, 13, 16],
  numbered: [2 * 9, 26, 20, 9, 36],
  remainingFaces: [2 * 3, 8, 9, 5, 12],
  onlyOne: [4 + 13 - 2, 16, 17, 1, 12],
  neither: [52 - 13 - 3, 35, 39, 16, 48],
  colourRank: [2, 4, 1, 26, 13],
};
export function cardCounts(p: Readonly<Record<string, unknown>>) {
  return counts[p.cardCase as CardCase];
}

export function cardEvent(id: string, p: GeneratedParameters): EventExpression {
  const property = (property: string, label: string, rank = String(p.rank)): EventExpression => ({
    type: "ATOMIC",
    eventId: id + "-" + label,
    label,
    predicate: "CARD_PROPERTY",
    args: { property, rank, suit: String(p.suit), colour: String(p.colour) },
  });
  const both = (...events: EventExpression[]): EventExpression => ({
    type: "INTERSECTION",
    eventId: id + "-both",
    label: events.map((e) => e.label).join(" and "),
    events,
  });
  const exclude = (event: EventExpression): EventExpression => ({
    type: "COMPLEMENT",
    eventId: id + "-exclude-" + event.eventId,
    label: "excluding " + event.label,
    universeLabel: "standard deck",
    event,
  });
  const r = property("RANK", String(p.rank)),
    s = property("SUIT", String(p.suit));
  const c = property("COLOUR", String(p.colour)),
    f = property("FACE", "face cards");
  const either: EventExpression = {
    type: "UNION",
    eventId: id + "-either",
    label: r.label + " or " + s.label,
    events: [r, s],
  };
  switch (cardCase(id)) {
    case "rank":
    case "countRank":
      return r;
    case "suit":
    case "countSuit":
      return s;
    case "colour":
      return c;
    case "faces":
    case "namedFaces":
    case "countFaces":
      return f;
    case "either":
      return either;
    case "outside":
      return exclude(s);
    case "exact":
      return both(r, s);
    case "numbered":
      return both(c, exclude(f), exclude(property("RANK", "ace", "ace")));
    case "remainingFaces":
      return both(f, exclude(r), exclude(s));
    case "onlyOne":
      return both(either, exclude(both(r, s)));
    case "neither":
      return exclude(either);
    case "colourRank":
      return both(c, r);
  }
}
