/**
 * Presentation tidy-up for the frozen CP-001/CP-002 English stems: capital first
 * letter, a/an agreement and one subject per question (an earlier remodel layer
 * could introduce "a minibus ... the motorcyclist's speed"). Numbers and units
 * are never touched.
 */
const ACTORS = [
  "commuter cyclist", "student runner", "trainee runner", "courier van", "delivery van", "staff bus", "shuttle bus",
  "airport shuttle", "utility vehicle", "patrol car", "minibus", "motorcyclist", "cyclist", "scooter", "taxi", "jeep",
  "truck", "lorry", "coach", "van", "bus", "car", "vehicle", "rider", "courier", "traveller", "runner", "jogger",
  "athlete", "commuter", "shuttle", "cab", "walker", "sprinter", "motorist",
].sort((a, b) => b.length - a.length);
const ACTOR_RE = ACTORS.map((a) => a.replace(/ /gu, "\\s+")).join("|");

function fixArticles(text: string): string {
  return text.replace(/\b([Aa]) (?=([A-Za-z]+))/gu, (match, article: string, word: string) => {
    const w = word.toLowerCase();
    const vowel = /^[aeio]/u.test(w) || (/^u/u.test(w) && !/^(?:uni|uti|use|usu|uro|ubi)/u.test(w));
    const silentH = /^(?:hour|honest|heir)/u.test(w);
    const needsAn = (vowel && !/^(?:one|once|eu|ewe)/u.test(w)) || silentH;
    if (needsAn && /^a$/iu.test(article)) return `${article}n `;
    return match;
  });
}

export function tidyCp001Cp002Stem(stem: string): string {
  let out = stem.trim();
  // one subject: the actor named first stays; later "the <other actor>" follows it
  const first = new RegExp(`^(?:[Aa]n?\\s+)?(${ACTOR_RE})(?:'s)?\\b`, "u").exec(out);
  if (first) {
    const actor = first[1]!.replace(/\s+/gu, " ").toLowerCase();
    out = out.replace(new RegExp(`\\b[Tt]he (${ACTOR_RE})(?='s|\\b)`, "gu"), (match, other: string) =>
      other.replace(/\s+/gu, " ").toLowerCase() === actor || actor.includes(other.toLowerCase()) || other.toLowerCase().includes(actor)
        ? match
        : `the ${actor}`);
  }
  out = fixArticles(out);
  return out.charAt(0).toUpperCase() + out.slice(1);
}
