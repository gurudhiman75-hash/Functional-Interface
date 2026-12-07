import type { Story } from '@/features/current-affairs/quick-desk-api';

/** Resolves true when the browser can load the picture at this address. */
export function pictureLoads(url: string, timeoutMs = 8000): Promise<boolean> {
  return new Promise((resolve) => {
    const image = new Image();
    const timer = window.setTimeout(() => { image.src = ''; resolve(false); }, timeoutMs);
    image.onload = () => { window.clearTimeout(timer); resolve(image.naturalWidth > 0); };
    image.onerror = () => { window.clearTimeout(timer); resolve(false); };
    image.referrerPolicy = 'no-referrer';
    image.src = url;
  });
}

/** Keeps a picture link only if it loads; a link the AI made up is dropped and reported. */
export async function checkPictures(
  stories: Story[],
  loads: (url: string) => Promise<boolean> = pictureLoads,
): Promise<{ stories: Story[]; warnings: string[] }> {
  const warnings: string[] = [];
  const checked = await Promise.all(stories.map(async (story) => {
    if (!story.image?.url) return story;
    if (await loads(story.image.url)) return story;
    warnings.push(`${story.title.slice(0, 60)}: the picture link did not load, so it was dropped. Use "Find free picture".`);
    const { image: _dropped, ...rest } = story;
    return rest as Story;
  }));
  return { stories: checked, warnings };
}
