import { describe, expect, it } from 'vitest';
import { emptyStory } from '@/features/current-affairs/quick-desk-api';
import { checkPictures } from '@/features/current-affairs/picture-check';

describe('checkPictures', () => {
  it('keeps pictures that load and drops ones that do not', async () => {
    const good = emptyStory({ title: 'A', image: { url: 'https://x.test/good.jpg', caption: '', credit: '' } });
    const bad = emptyStory({ title: 'B', image: { url: 'https://x.test/bad.jpg', caption: '', credit: '' } });
    const none = emptyStory({ title: 'C' });
    const result = await checkPictures([good, bad, none], async (url) => url.includes('good'));
    expect(result.stories[0]!.image?.url).toBe('https://x.test/good.jpg');
    expect(result.stories[1]!.image).toBeUndefined();
    expect(result.stories[2]!.image).toBeUndefined();
    expect(result.warnings).toHaveLength(1);
    expect(result.warnings[0]).toContain('B');
  });
});
