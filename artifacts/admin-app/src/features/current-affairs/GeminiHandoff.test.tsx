import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

import { mergeResults } from './ai-handoff';
import { GeminiHandoff } from './GeminiHandoff';
import { getSourceText } from './quick-desk-api';

vi.mock('./quick-desk-api', async (importOriginal) => ({ ...await importOriginal<typeof import('./quick-desk-api')>(), getSourceText: vi.fn() }));
vi.mock('@/components/shared/toast', () => ({ showToast: { success: vi.fn(), error: vi.fn() } }));

afterEach(() => {
  window.localStorage.clear();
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
  fireEvent.click(screen.getByRole('radio', { name: /Two rounds/ }));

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

const day = [
  { id: 'h1', title: 'Punjab launches Water Renewal scheme', url: 'https://example.test/scheme', sourceName: 'Example Gazette', summary: 'The state announced a water scheme.' },
  { id: 'h2', title: 'RBI holds repo rate at 5.5%', url: 'https://example.test/rbi', sourceName: 'RBI', summary: 'The MPC kept the rate unchanged.' },
];
const story = (id: string, headline: string) => ({ id, headline, summary: 'It happened.', keyPoints: ['A **fact**.'], whyItMatters: '', revision: 'Remember it.', categories: ['national'], mcqs: [] });

function stubDownload() {
  const createObjectURL = vi.fn((_blob: Blob) => 'blob:file');
  vi.stubGlobal('URL', Object.assign(class extends URL {}, { createObjectURL, revokeObjectURL: vi.fn() }));
  const names: string[] = [];
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) { names.push(this.download); });
  return { names, text: (call: number) => readBlob(createObjectURL.mock.calls[call]![0]) };
}

const pasteReply = (label: string, value: unknown) => {
  const box = screen.getByRole('textbox', { name: `${label}: paste here` });
  fireEvent.change(box, { target: { value: JSON.stringify(value) } });
  fireEvent.click(within(box.parentElement!).getByRole('button', { name: 'Read reply' }));
};

it('does the day in one round by default: one file to choose and write, then the replies come straight back', async () => {
  const download = stubDownload();
  const onAdd = vi.fn();
  const { rerender } = render(<GeminiHandoff date="2026-12-30" headlines={day} added={new Set()} disabled={false} onAdd={onAdd} />);
  expect(screen.getByRole('radio', { name: /One round/ })).toBeChecked();
  expect(screen.queryByText('Step 1. Choose the news')).toBeNull();

  fireEvent.click(screen.getByRole('button', { name: 'Download news for Gemini' }));
  expect(download.names).toEqual(['news-for-ai-2026-12-30.txt']);
  const request = await download.text(0);
  expect(request).toContain('PART 1. CHOOSE THE NEWS');
  expect(request).toContain('no more than 3 stories on routine RBI');
  expect(request).toContain('"link":"https://example.test/scheme"');
  expect(request).toContain('Leave "whyItMatters" empty ("") in every language');
  expect(request).toContain('"picks":[');
  expect(request).toContain('MORE STORIES: type next');

  // First reply: all the picks, and the stories it had room for.
  pasteReply("Upload Gemini's reply", { picks: [{ id: 'h1', score: 9, reason: 'State scheme' }, { id: 'h2', score: 7, reason: 'Repo rate' }], stories: [story('h1', 'Punjab launches Water Renewal scheme')] });
  expect(await screen.findByText('1 stories ready to add.')).toBeInTheDocument();
  expect(screen.getByText(/Gemini picked 2\. 1 still to write/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Add 1 stories to the desk' }));
  expect(onAdd.mock.calls[0]![0].map((item: { url: string }) => item.url)).toEqual(['https://example.test/scheme']);
  rerender(<GeminiHandoff date="2026-12-30" headlines={day} added={new Set(['https://example.test/scheme'])} disabled={false} onAdd={onAdd} />);

  // After "next" in Gemini: stories only.
  pasteReply("Upload Gemini's reply", { stories: [story('h2', 'RBI holds repo rate')] });
  expect(await screen.findByText('1 stories ready to add.')).toBeInTheDocument();
  expect(screen.queryByText(/still to write/)).toBeNull();
});

it('remembers the two-round choice', () => {
  render(<GeminiHandoff date="2026-12-30" headlines={day} added={new Set()} disabled={false} onAdd={vi.fn()} />);
  fireEvent.click(screen.getByRole('radio', { name: /Two rounds/ }));
  expect(window.localStorage.getItem('examtree.gemini-handoff-mode.v1')).toBe('two');
  expect(screen.getByText('Step 1. Choose the news')).toBeInTheDocument();
});

it('keeps stories read earlier when the next reply comes in', () => {
  const a = { stories: [{ url: 'u1', title: 'One' }, { url: 'u2', title: 'Two' }], skipped: ['x'], warnings: ['w'] } as never;
  const b = { stories: [{ url: 'u2', title: 'Two again' }, { url: 'u3', title: 'Three' }], skipped: ['x'], warnings: [] } as never;
  const merged = mergeResults(a, b);
  expect(merged.stories.map((item) => item.title)).toEqual(['One', 'Two again', 'Three']);
  expect(merged.skipped).toEqual(['x']);
});
