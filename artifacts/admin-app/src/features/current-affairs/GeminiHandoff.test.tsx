import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

import { GeminiHandoff } from './GeminiHandoff';
import { getSourceText } from './quick-desk-api';

vi.mock('./quick-desk-api', () => ({ getSourceText: vi.fn() }));
vi.mock('@/components/shared/toast', () => ({ showToast: { success: vi.fn(), error: vi.fn() } }));

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const readBlob = (blob: Blob) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(String(reader.result));
  reader.onerror = reject;
  reader.readAsText(blob);
});

it.each([true, false])('includes the student format and recall rules in the Stories download (translations=%s)', async (withTranslations) => {
  const createObjectURL = vi.fn((_blob: Blob) => 'blob:stories');
  vi.stubGlobal('URL', Object.assign(class extends URL {}, { createObjectURL, revokeObjectURL: vi.fn() }));
  let filename: string | undefined;
  const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
    filename = this.download;
  });
  const headline = {
    id: 'h1', title: 'Punjab launches Water Renewal scheme', url: 'https://example.test/scheme',
    sourceName: 'Example Gazette', summary: 'The state announced a water scheme.',
  };
  vi.mocked(getSourceText).mockResolvedValue({ text: 'Punjab launched the Water Renewal scheme.' });
  render(<GeminiHandoff date="2026-12-14" headlines={[headline]} added={new Set()} disabled={false} onAdd={vi.fn()} />);

  const paste = screen.getByRole('textbox', { name: "Upload Gemini's picks: paste here" });
  fireEvent.change(paste, { target: { value: JSON.stringify({ picks: [{ id: 'h1', score: 9, reason: 'State scheme' }] }) } });
  fireEvent.click(within(paste.parentElement!).getByRole('button', { name: 'Read reply' }));
  if (!withTranslations) fireEvent.click(screen.getByRole('checkbox', { name: /Ask Gemini for Hindi and Punjabi/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Download 1 stories for Gemini to write' }));

  await waitFor(() => expect(click).toHaveBeenCalledOnce());
  expect(filename).toBe('stories-for-ai-2026-12-14.txt');
  const download = await readBlob(createObjectURL.mock.calls[0]![0]);
  expect(download).toContain('Leave "whyItMatters" empty ("") in every language');
  expect(download).toContain('single most exam-worthy verified takeaway');
  expect(download).toContain('**paired asterisks**');
  expect(download).toContain('separate box at the bottom');
  expect(download).toContain('capital, currency');
  expect(download).not.toContain('one specific sentence, or ""');
  expect(download).toContain('A fact is eligible even if it appears in the headline.');
  expect(download).toContain('without giving the answer away in the question itself');
  expect(download).toContain('Punjab launched the Water Renewal scheme.');
  expect(download).toContain(withTranslations ? 'in English, Hindi and Punjabi' : 'in English only');
});
