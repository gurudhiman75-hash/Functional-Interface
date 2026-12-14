// Preserve the requested template and count. A fixed template may have only
// one valid question, so stop after a bounded number of deterministic retries.
export function preferFreshStem<T>(
  used: Set<string>,
  seed: string,
  generate: (seed: string) => T,
  stem: (item: T) => string,
): T {
  const first = generate(seed);
  for (let attempt = 0; attempt <= 8; attempt++) {
    const item = attempt === 0 ? first : generate(`${seed}:variant:${attempt}`);
    const key = stem(item).normalize("NFC").replace(/\s+/g, " ").trim();
    if (!used.has(key)) {
      used.add(key);
      return item;
    }
  }
  return first;
}
