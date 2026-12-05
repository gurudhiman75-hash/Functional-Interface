import { describe, expect, it } from 'vitest';

import { commonsSearchUrl, creditFor, parseCommons } from './commons';

const page = (index: number, title: string, license: string, mime = 'image/jpeg', artist = '<a href="x">Jane Doe</a>') => ({
  pageid: index, index, title: `File:${title}`,
  imageinfo: [{ thumburl: `https://upload.wikimedia.org/${index}.jpg`, mime, descriptionurl: `https://commons.wikimedia.org/wiki/File:${title}`, extmetadata: { LicenseShortName: { value: license }, Artist: { value: artist } } }],
});

describe('commons search', () => {
  it('asks Commons for images only', () => {
    const url = commonsSearchUrl('Ezhimala Naval Academy');
    expect(url).toContain('commons.wikimedia.org/w/api.php');
    expect(url).toContain('origin=*');
    expect(new URL(url).searchParams.get('gsrsearch')).toBe('Ezhimala Naval Academy filetype:bitmap');
  });

  it('keeps only licences that allow reuse with credit, in search order', () => {
    const data = { query: { pages: {
      a: page(3, 'Third.jpg', 'CC BY-SA 4.0'), b: page(1, 'First.jpg', 'CC BY 2.0'), c: page(2, 'Second.jpg', 'Public domain'),
      d: page(4, 'NonCommercial.jpg', 'CC BY-NC 4.0'), e: page(5, 'NoDerivs.jpg', 'CC BY-ND 2.0'), f: page(6, 'Map.svg', 'CC0', 'image/svg+xml'), g: page(7, 'Fair use.jpg', 'Fair use'), h: page(8, 'Zero.jpg', 'CC0'),
    } } };
    expect(parseCommons(data).map((picture) => picture.title)).toEqual(['First', 'Second', 'Third', 'Zero']);
  });

  it('cleans the author and builds the credit', () => {
    const [picture] = parseCommons({ query: { pages: { a: page(1, 'Photo.jpg', 'CC BY 2.0', 'image/jpeg', '<a href="x">Jane &amp; Co</a>') } } });
    expect(picture).toMatchObject({ author: 'Jane & Co', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Photo.jpg' });
    expect(creditFor(picture!)).toBe('Jane & Co / Wikimedia Commons / CC BY 2.0');
    expect(creditFor({ author: '', license: 'CC0' })).toBe('Wikimedia Commons / CC0');
  });

  it('returns nothing for an empty answer', () => {
    expect(parseCommons({})).toEqual([]);
    expect(parseCommons({ query: {} })).toEqual([]);
  });
});

import { rankByRelevance } from './commons';
describe('rankByRelevance', () => {
  const pic = (id: string, title: string, description = '') => ({ id, title, thumb: 't', page: 'p', license: 'CC BY 4.0', author: '', description });
  it('drops loose matches and puts title matches first', () => {
    const list = [pic('1', 'Mumbai street food'), pic('2', 'Beach', 'Reserve Bank of India office'), pic('3', 'Reserve Bank of India building Mumbai')];
    expect(rankByRelevance(list, 'Reserve Bank of India').map((p) => p.id)).toEqual(['3', '2']);
    expect(rankByRelevance([pic('1', 'Sunset over sea')], 'Kovalam port')).toEqual([]);
  });
});
