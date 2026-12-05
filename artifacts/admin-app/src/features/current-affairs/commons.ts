// Finds freely licensed pictures on Wikimedia Commons. Only licences that allow reuse with credit are shown.
export type CommonsPicture = { id: string; title: string; thumb: string; page: string; license: string; author: string; description?: string };

const ALLOWED_LICENCE = /^(cc[ -]?by(?![ -]?(nc|nd))|cc[ -]?0|public domain|pd[ -]|attribution)/i;
const BLOCKED_LICENCE = /(\bnc\b|-nc|non-?commercial|\bnd\b|-nd|no[- ]derivs)/i;
const IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

export const commonsSearchUrl = (query: string) => {
  const params = new URLSearchParams({
    action: 'query', format: 'json', origin: '*', generator: 'search', gsrnamespace: '6', gsrlimit: '30',
    gsrsearch: `${query.trim()} filetype:bitmap`, prop: 'imageinfo', iiprop: 'url|mime|extmetadata', iiurlwidth: '640',
  });
  return `https://commons.wikimedia.org/w/api.php?${params}`;
};

const plain = (html: unknown) => String(html ?? '')
  .replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'")
  .replace(/\s+/g, ' ').trim();

type Page = { pageid?: number; title?: string; index?: number; imageinfo?: Array<{ thumburl?: string; url?: string; mime?: string; descriptionurl?: string; extmetadata?: Record<string, { value?: unknown }> }> };

export function parseCommons(data: unknown): CommonsPicture[] {
  const pages = Object.values((data as { query?: { pages?: Record<string, Page> } })?.query?.pages ?? {}) as Page[];
  return pages.sort((a, b) => (a.index ?? 0) - (b.index ?? 0)).flatMap((page) => {
    const info = page.imageinfo?.[0];
    if (!info?.thumburl || !IMAGE_TYPES.has(info.mime ?? '')) return [];
    const meta = info.extmetadata ?? {};
    const license = plain(meta.LicenseShortName?.value);
    if (!license || !ALLOWED_LICENCE.test(license) || BLOCKED_LICENCE.test(license)) return [];
    return [{
      id: String(page.pageid ?? page.title), title: plain(page.title).replace(/^File:/, '').replace(/\.[a-z]+$/i, ''),
      thumb: info.thumburl, page: info.descriptionurl ?? '', license, author: plain(meta.Artist?.value).slice(0, 80),
      description: `${plain(meta.ImageDescription?.value)} ${plain(meta.Categories?.value).replace(/\|/g, ' ')}`.slice(0, 600),
    }];
  });
}

/** The credit line to show readers: author, source and licence. */
export const creditFor = (picture: Pick<CommonsPicture, 'author' | 'license'>) =>
  [picture.author, 'Wikimedia Commons', picture.license].filter(Boolean).join(' / ');

const STOP = new Set(['the', 'and', 'for', 'of', 'in', 'on', 'at', 'to', 'a', 'an', 'new', 'india', 'indian']);
const words = (text: string) => text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((word) => word.length > 2 && !STOP.has(word));

/**
 * Keeps only pictures whose title, description or categories mention the searched words,
 * best matches first (a word in the title counts double). Commons search alone returns loose matches.
 */
export function rankByRelevance(pictures: CommonsPicture[], query: string, limit = 9): CommonsPicture[] {
  const wanted = [...new Set(words(query))];
  if (wanted.length === 0) return pictures.slice(0, limit);
  const need = Math.max(1, Math.ceil(wanted.length / 2));
  return pictures
    .map((picture, index) => {
      const title = new Set(words(picture.title));
      const body = new Set(words(picture.description ?? ''));
      const inTitle = wanted.filter((word) => title.has(word)).length;
      const inBody = wanted.filter((word) => !title.has(word) && body.has(word)).length;
      return { picture, index, hits: inTitle + inBody, score: inTitle * 2 + inBody };
    })
    .filter((entry) => entry.hits >= need)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map((entry) => entry.picture);
}

async function fetchCommons(query: string) {
  const response = await fetch(commonsSearchUrl(query), { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error('Wikimedia Commons did not answer. Try again in a moment.');
  return parseCommons(await response.json());
}

export async function searchCommons(query: string): Promise<CommonsPicture[]> {
  const text = query.trim();
  // The exact phrase first ("Reserve Bank of India"), then the loose words if that finds too little.
  const exact = rankByRelevance(await fetchCommons(`"${text.replace(/"/g, '')}"`), text);
  if (exact.length >= 4 || !text.includes(' ')) return exact;
  const loose = rankByRelevance(await fetchCommons(text), text);
  const seen = new Set(exact.map((picture) => picture.id));
  return [...exact, ...loose.filter((picture) => !seen.has(picture.id))].slice(0, 9);
}
