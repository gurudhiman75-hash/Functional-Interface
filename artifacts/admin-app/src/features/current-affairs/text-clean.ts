// Small clean-ups for text that comes from web pages or from AI models.

const NAMED: Record<string, string> = {
  amp: '&', quot: '"', apos: "'", nbsp: ' ', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', ndash: '–', mdash: '—', hellip: '…', lt: '<', gt: '>',
};

/** Turns HTML codes such as &rsquo; or &#8217; into the characters they stand for. */
export function decodeEntities(value: string) {
  return value.replace(/&(?:#(\d{1,6})|#x([0-9a-f]{1,6})|([a-z]+));/gi, (match, dec: string | undefined, hex: string | undefined, name: string | undefined) => {
    if (name) return NAMED[name.toLowerCase()] ?? match;
    const code = dec ? Number(dec) : parseInt(hex!, 16);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match;
  });
}

/**
 * Removes English words that a translation put in brackets after a translated term,
 * such as "(Banking Awareness)", unless the English text itself has that bracket.
 */
export function stripEnglishBrackets(value: string, english: string) {
  return value
    .replace(/\s*[(（]\s*([A-Za-z][A-Za-z0-9 ,.'’&/-]*?)\s*[)）]/g, (match, inner: string) => (english.includes(`(${inner})`) ? match : ''))
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}
