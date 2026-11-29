// Groups headlines that report the same story, so the desk shows each once.
const STOP_WORDS = new Set(["the", "and", "for", "with", "from", "its", "has", "have", "of", "on", "in", "to", "at", "by", "an", "as"]);
const SIMILARITY_THRESHOLD = 0.65;
const MIN_WORDS = 4;

const wordsOf = (title: string) => title.toLowerCase().normalize("NFKC").split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);

function profile(title: string) {
  const words = wordsOf(title);
  return {
    exact: words.join(" "),
    tokens: new Set(words.filter((word) => word.length >= 2 && !STOP_WORDS.has(word))),
    // Different figures or dates usually mean a different story.
    numbers: words.filter((word) => /\p{N}/u.test(word)).sort().join(" "),
  };
}

function sameStory(a: ReturnType<typeof profile>, b: ReturnType<typeof profile>) {
  if (a.exact && a.exact === b.exact) return true;
  if (a.numbers !== b.numbers || Math.min(a.tokens.size, b.tokens.size) < MIN_WORDS) return false;
  let shared = 0;
  for (const token of a.tokens) if (b.tokens.has(token)) shared += 1;
  return shared / (a.tokens.size + b.tokens.size - shared) >= SIMILARITY_THRESHOLD;
}

/** Keeps input order: the first headline of a story carries the later ones. */
export function groupDuplicateHeadlines<T extends { title: string }>(headlines: T[]): Array<T & { duplicates: T[] }> {
  const groups: Array<{ lead: T & { duplicates: T[] }; profile: ReturnType<typeof profile> }> = [];
  for (const headline of headlines) {
    const current = profile(headline.title);
    const match = groups.find((group) => sameStory(group.profile, current));
    if (match) match.lead.duplicates.push(headline);
    else groups.push({ lead: { ...headline, duplicates: [] }, profile: current });
  }
  return groups.map((group) => group.lead);
}
