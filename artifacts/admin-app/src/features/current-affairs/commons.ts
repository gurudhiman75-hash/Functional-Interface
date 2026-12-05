// Finds freely licensed pictures on Wikimedia Commons. Only licences that allow reuse with credit are shown.
export type CommonsPicture = { id: string; title: string; thumb: string; page: string; license: string; author: string };

const ALLOWED_LICENCE = /^(cc[ -]?by(?![ -]?(nc|nd))|cc[ -]?0|public domain|pd[ -]|attribution)/i;
const BLOCKED_LICENCE = /(\bnc\b|-nc|non-?commercial|\bnd\b|-nd|no[- ]derivs)/i;
const IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

export const commonsSearchUrl = (query: string) => {
  const params = new URLSearchParams({
    action: 'query', format: 'json', origin: '*', generator: 'search', gsrnamespace: '6', gsrlimit: '16',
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
    }];
  });
}

/** The credit line to show readers: author, source and licence. */
export const creditFor = (picture: Pick<CommonsPicture, 'author' | 'license'>) =>
  [picture.author, 'Wikimedia Commons', picture.license].filter(Boolean).join(' / ');

export async function searchCommons(query: string): Promise<CommonsPicture[]> {
  const response = await fetch(commonsSearchUrl(query), { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error('Wikimedia Commons did not answer. Try again in a moment.');
  return parseCommons(await response.json());
}
