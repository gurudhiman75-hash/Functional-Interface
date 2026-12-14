import { explainClassical } from "./classical-reasons";
import type { GeneratedParameters } from "./types";
import { pickRandom, randomInt } from "./random";

// Start with a reduced final ratio. Removing the added winners gives the
// original box. The other way round, students see only one of the three givens.
export function reverseParameters(id: string, random: () => number): GeneratedParameters {
  if (!["PRB-QL-006", "PRB-QL-012", "PRB-QL-018"].includes(id)) throw new Error(`Unknown reverse question ${id}`);
  const variant = id === "PRB-QL-006" ? "gap" : id === "PRB-QL-012" ? "losers" : "total";
  const [a, b] = pickRandom(random, [[2, 7], [3, 8], [3, 10], [4, 11], [5, 12], [5, 13], [4, 13]] as const);
  const unit = randomInt(random, 4, 14);
  const added = variant === "losers" ? 0 : randomInt(random, 2, Math.floor((a * unit - 1) / 2));
  const total = b * unit - added;
  const favourable = a * unit - added;
  const given = variant === "total" ? total : total - (variant === "gap" ? 2 : 1) * favourable;
  return { variant, added, given, total, favourable, context: "winning tickets",
    probabilityNumerator: a, probabilityDenominator: b };
}

export function reverseCounts(p: Record<string, unknown>) {
  const a = Number(p.probabilityNumerator), b = Number(p.probabilityDenominator);
  const added = Number(p.added), given = Number(p.given);
  const gap = p.variant === "gap", losers = p.variant === "losers";
  const parts = gap ? b - 2 * a : losers ? b - a : b;
  const known = gap ? given - added : given + added;
  const unit = known / parts;
  const winners = a * unit - added;
  if (!Number.isInteger(unit) || unit <= 0 || winners <= 0) throw new Error("Invalid ticket counts");
  return { a, b, given, added, parts, known, unit, winners, total: b * unit - added, gap, losers };
}

export function reverseStem(p: Record<string, unknown>, language: "en" | "hi" | "pa") {
  const { given, added, a, b, gap, losers } = reverseCounts(p);
  const ratio = `${a}/${b}`;
  if (language === "hi") {
    if (losers) return `एक बॉक्स में ${given} टिकट ऐसे हैं जिन पर कोई इनाम नहीं है। बॉक्स से यादृच्छिक रूप से एक टिकट निकालने पर इनाम मिलने की प्रायिकता ${ratio} है। कितने टिकटों पर इनाम है?`;
    const start = gap ? `एक बॉक्स में बिना इनाम वाले टिकटों की संख्या इनाम वाले टिकटों से ${given} अधिक है।` : `एक बॉक्स में कुल ${given} टिकट हैं।`;
    return `${start} इसमें ${added} इनाम वाले टिकट और डालने के बाद यादृच्छिक रूप से एक टिकट निकालने पर इनाम मिलने की प्रायिकता ${ratio} है। शुरू में कितने टिकटों पर इनाम था?`;
  }
  if (language === "pa") {
    if (losers) return `ਇੱਕ ਬਾਕਸ ਵਿੱਚ ${given} ਟਿਕਟਾਂ ਅਜਿਹੀਆਂ ਹਨ ਜਿਨ੍ਹਾਂ ਉੱਤੇ ਕੋਈ ਇਨਾਮ ਨਹੀਂ ਹੈ। ਬਾਕਸ ਵਿੱਚੋਂ ਇੱਕ ਟਿਕਟ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਕੱਢਣ ਉੱਤੇ ਇਨਾਮ ਮਿਲਣ ਦੀ ਸੰਭਾਵਨਾ ${ratio} ਹੈ। ਕਿੰਨੀਆਂ ਟਿਕਟਾਂ ਉੱਤੇ ਇਨਾਮ ਹੈ?`;
    const start = gap ? `ਇੱਕ ਬਾਕਸ ਵਿੱਚ ਬਿਨਾਂ ਇਨਾਮ ਵਾਲੀਆਂ ਟਿਕਟਾਂ ਦੀ ਗਿਣਤੀ ਇਨਾਮ ਵਾਲੀਆਂ ਟਿਕਟਾਂ ਨਾਲੋਂ ${given} ਵੱਧ ਹੈ।` : `ਇੱਕ ਬਾਕਸ ਵਿੱਚ ਕੁੱਲ ${given} ਟਿਕਟਾਂ ਹਨ।`;
    return `${start} ਇਸ ਵਿੱਚ ${added} ਹੋਰ ਇਨਾਮ ਵਾਲੀਆਂ ਟਿਕਟਾਂ ਪਾਉਣ ਤੋਂ ਬਾਅਦ ਇੱਕ ਟਿਕਟ ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ ਕੱਢਣ ਉੱਤੇ ਇਨਾਮ ਮਿਲਣ ਦੀ ਸੰਭਾਵਨਾ ${ratio} ਹੈ। ਸ਼ੁਰੂ ਵਿੱਚ ਕਿੰਨੀਆਂ ਟਿਕਟਾਂ ਉੱਤੇ ਇਨਾਮ ਸੀ?`;
  }
  if (losers) return `A box contains winning tickets and ${given} losing tickets. The probability of drawing a winning ticket at random is ${ratio}. How many winning tickets are in the box?`;
  const start = gap ? `A box contains ${given} more losing tickets than winning tickets.` : `A box contains ${given} tickets, some of which are winning tickets.`;
  return `${start} After ${added} more winning tickets are added, the probability of drawing a winning ticket at random is ${ratio}. How many winning tickets were originally in the box?`;
}

// Share arithmetic across languages. Only the descriptions are translated.
export const reverseLabels = {
  "The losing tickets tell us how many tickets make up one part. Use that number to count the winning tickets.": ["बिना इनाम वाले टिकटों से पता चलता है कि एक हिस्से में कितने टिकट हैं। इससे इनाम वाले टिकटों की संख्या निकालें।", "ਬਿਨਾਂ ਇਨਾਮ ਵਾਲੀਆਂ ਟਿਕਟਾਂ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਇੱਕ ਹਿੱਸੇ ਵਿੱਚ ਕਿੰਨੀਆਂ ਟਿਕਟਾਂ ਹਨ। ਇਸ ਤੋਂ ਇਨਾਮ ਵਾਲੀਆਂ ਟਿਕਟਾਂ ਦੀ ਗਿਣਤੀ ਕੱਢੋ।"],
  "Adding winning tickets reduces the difference between the two counts. Use the new difference to find one part.": ["इनाम वाले टिकट जोड़ने से दोनों संख्याओं का अंतर घटता है। नए अंतर से एक भाग का मान निकालें।", "ਇਨਾਮ ਵਾਲੀਆਂ ਟਿਕਟਾਂ ਪਾਉਣ ਨਾਲ ਦੋਵਾਂ ਗਿਣਤੀਆਂ ਦਾ ਫ਼ਰਕ ਘਟਦਾ ਹੈ। ਨਵੇਂ ਫ਼ਰਕ ਤੋਂ ਇੱਕ ਹਿੱਸੇ ਦਾ ਮੁੱਲ ਕੱਢੋ।"],
  "Find the new total and use the given probability to count the winning tickets. Then subtract the tickets added.": ["नए कुल और दी गई प्रायिकता से इनाम वाले टिकटों की संख्या निकालें। फिर जोड़े गए टिकट घटाएँ।", "ਨਵੀਂ ਕੁੱਲ ਗਿਣਤੀ ਅਤੇ ਦਿੱਤੀ ਸੰਭਾਵਨਾ ਤੋਂ ਇਨਾਮ ਵਾਲੀਆਂ ਟਿਕਟਾਂ ਦੀ ਗਿਣਤੀ ਕੱਢੋ। ਫਿਰ ਪਾਈਆਂ ਗਈਆਂ ਟਿਕਟਾਂ ਘਟਾਓ।"],
  "Parts for losing tickets": ["बिना इनाम वाले टिकटों के भाग", "ਬਿਨਾਂ ਇਨਾਮ ਵਾਲੀਆਂ ਟਿਕਟਾਂ ਦੇ ਹਿੱਸੇ"],
  "Difference in parts": ["भागों का अंतर", "ਹਿੱਸਿਆਂ ਦਾ ਫ਼ਰਕ"],
  "New difference in ticket counts": ["टिकटों की संख्या का नया अंतर", "ਟਿਕਟਾਂ ਦੀ ਗਿਣਤੀ ਦਾ ਨਵਾਂ ਫ਼ਰਕ"],
  "New total of tickets": ["टिकटों की नई कुल संख्या", "ਟਿਕਟਾਂ ਦੀ ਨਵੀਂ ਕੁੱਲ ਗਿਣਤੀ"],
  "Tickets per part": ["प्रति भाग टिकट", "ਹਰ ਹਿੱਸੇ ਵਿੱਚ ਟਿਕਟਾਂ"],
  "Winning tickets": ["इनाम वाले टिकट", "ਇਨਾਮ ਵਾਲੀਆਂ ਟਿਕਟਾਂ"],
  "Original winning tickets": ["शुरू में इनाम वाले टिकट", "ਸ਼ੁਰੂ ਵਿੱਚ ਇਨਾਮ ਵਾਲੀਆਂ ਟਿਕਟਾਂ"],
} as const;

export function reverseSolution(p: GeneratedParameters): string[] {
  const { a, b, given, added, parts, known, unit, winners, gap, losers } = reverseCounts(p);
  const method = gap ? "Adding winning tickets reduces the difference between the two counts. Use the new difference to find one part."
    : losers ? "The losing tickets tell us how many tickets make up one part. Use that number to count the winning tickets."
    : "Find the new total and use the given probability to count the winning tickets. Then subtract the tickets added.";
  const steps: string[] = [];
  if (gap || losers) steps.push(explainClassical("losing", `Parts for losing tickets = ${b} - ${a} = ${b - a}.`));
  if (gap) {
    steps.push(`Difference in parts = ${b - a} - ${a} = ${parts}.`);
    steps.push(`New difference in ticket counts = ${given} - ${added} = ${known}.`);
  } else if (!losers) steps.push(`New total of tickets = ${given} + ${added} = ${known}.`);
  steps.push(`Tickets per part = ${known} ÷ ${parts} = ${unit}.`);
  steps.push(explainClassical("numerator", `Winning tickets = ${unit} × ${a} = ${unit * a}.`));
  if (added) steps.push(explainClassical("undo", `Original winning tickets = ${unit * a} - ${added} = ${winners}.`));
  return [`Method — ${method}`, ...steps.map((line, i) => `Step ${i + 1} — ${line}`), `Answer — The required number is ${winners}.`];
}
