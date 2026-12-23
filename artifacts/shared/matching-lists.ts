// A saved stem may have been flattened by an editor. Require both headings
// and the complete ordered labels before replacing any plain-text layout.
const headings = [
  ['List I', 'List II'], ['सूची-1', 'सूची-2'], ['ਸੂਚੀ-1', 'ਸੂਚੀ-2'],
] as const;
const letters = ['A', 'B', 'C', 'D'];
const numbers = ['1', '2', '3', '4'];

function entries(body: string, labels: string[]) {
  const parts = body.split(/(?:^|\s+)([A-Z]|\d+)\.\s+/u);
  if (parts.length !== 9 || parts[0].trim() ||
      labels.some((label, i) => parts[2*i+1] !== label || !parts[2*i+2].trim())) return null;
  return labels.map((label, i) => ({ label, text: parts[2*i+2].trim() }));
}

export function matchingLists(stem: string) {
  if (!stem || !stem.includes('A.')) return null;
  const text = stem.replace(/\s+/gu, ' ').trim();
  for (const [left, right] of headings) {
    const start = text.indexOf(' ' + left + ' A. ');
    const middle = text.indexOf(' ' + right + ' 1. ', start + 1);
    if (start <= 0 || middle <= start) continue;
    const first = entries(text.slice(start + left.length + 2, middle), letters);
    const second = entries(text.slice(middle + right.length + 2), numbers);
    if (!first || !second) return null;
    return {
      instruction: text.slice(0, start),
      headings: [left, right],
      rows: first.map((entry, i) => [entry, second[i]]),
    };
  }
  return null;
}
