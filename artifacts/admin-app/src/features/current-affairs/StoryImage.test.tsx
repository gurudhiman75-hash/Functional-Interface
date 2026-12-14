import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { StoryImage } from './StoryImage';
import { searchCommons } from './commons';
import { uploadMediaAsset } from '@/lib/media-assets';
import type { Story } from './quick-desk-api';

vi.mock('./commons', async (importOriginal) => ({
  ...await importOriginal<typeof import('./commons')>(),
  searchCommons: vi.fn(),
}));
vi.mock('@/lib/media-assets', () => ({ listMediaAssets: vi.fn(), uploadMediaAsset: vi.fn() }));
vi.mock('@/components/shared/toast', () => ({ showToast: { error: vi.fn() } }));

type Image = NonNullable<Story['image']>;
const commonsPicture = {
  id: 'commons-1', title: 'Parliament House', thumb: 'https://example.test/commons.jpg',
  page: 'https://commons.wikimedia.org/wiki/File:Parliament.jpg', author: 'Photo author', license: 'CC BY 4.0',
};
const storedUrl = 'https://example.test/stored.jpg';

function Editor({ initial }: { initial?: Image }) {
  const [image, setImage] = useState<Image | undefined>(initial);
  return <StoryImage idea="Parliament House" disabled={false} image={image} onChange={setImage} />;
}

async function selectCommonsPicture() {
  vi.mocked(searchCommons).mockResolvedValueOnce([commonsPicture]);
  vi.mocked(uploadMediaAsset).mockResolvedValueOnce({ url: storedUrl } as Awaited<ReturnType<typeof uploadMediaAsset>>);
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    blob: async () => new Blob(['picture'], { type: 'image/jpeg' }),
  }));
  fireEvent.click(screen.getByRole('button', { name: 'Find free picture' }));
  fireEvent.click(await screen.findByRole('button', { name: /Parliament House/ }));
  expect(await screen.findByText(/Commons attribution: Photo author/)).toBeVisible();
  expect(screen.getByRole('textbox', { name: 'Picture link' })).toHaveValue(storedUrl);
}

afterEach(() => vi.unstubAllGlobals());

describe('Stories Desk picture metadata', () => {
  it('keeps caption and credit blank when selecting a Commons picture, but lets editors type both', async () => {
    render(<Editor />);
    await selectCommonsPicture();

    const caption = screen.getByRole('textbox', { name: 'Picture caption' });
    const credit = screen.getByRole('textbox', { name: 'Picture credit' });
    expect(caption).toHaveValue('');
    expect(credit).toHaveValue('');

    fireEvent.change(caption, { target: { value: 'The Parliament building' } });
    fireEvent.change(credit, { target: { value: 'Manual attribution' } });
    expect(caption).toHaveValue('The Parliament building');
    expect(credit).toHaveValue('Manual attribution');
  });

  it('does not replace existing manual text when selecting another picture', async () => {
    render(<Editor initial={{ url: 'https://example.test/old.jpg', caption: 'Editor caption', credit: 'Editor credit' }} />);
    await selectCommonsPicture();

    expect(screen.getByRole('textbox', { name: 'Picture caption' })).toHaveValue('Editor caption');
    expect(screen.getByRole('textbox', { name: 'Picture credit' })).toHaveValue('Editor credit');
  });
});
