import { describe, expect, it, vi } from 'vitest';

import { draftAll, needsDraft, type BatchResult } from './local-ai-batch';
import { emptyStory } from './quick-desk-api';

const story = (id: string, extra = {}) => ({ ...emptyStory({ title: id, url: `https://example.com/${id}` }), id, ...extra });
const draft = { note: 'n', keyFacts: ['f'], background: '', why: 'w', mcqs: [] };
const tools = () => ({
  getText: vi.fn(async (url: string) => { if (url.endsWith('/b')) throw new Error('no text'); return 'source'; }),
  draft: vi.fn(async () => ({ draft, invented: [] as string[] })),
  apply: vi.fn(), progress: vi.fn(), stopped: () => false,
  report: vi.fn<(result: BatchResult) => void>(),
});

describe('draft all', () => {
  it('never picks stories the editor has worked on', () => {
    const summaries = new Set(['copied summary']);
    expect(needsDraft(story('a'), summaries)).toBe(true);
    expect(needsDraft(story('a', { note: 'copied summary' }), summaries)).toBe(true);
    expect(needsDraft(story('a', { note: 'my own note' }), summaries)).toBe(false);
    expect(needsDraft(story('a', { why: 'x' }), summaries)).toBe(false);
    expect(needsDraft(story('a', { url: '' }), summaries)).toBe(false);
  });
  it('skips unreadable stories and carries on', async () => {
    const t = tools();
    await draftAll([story('a'), story('b'), story('c')], t);
    expect(t.apply.mock.calls.map((call) => call[0])).toEqual(['a', 'c']);
    expect(t.report.mock.calls[1]![0]).toMatchObject({ ok: false, detail: 'no text' });
  });
  it('stops when the model keeps failing', async () => {
    const t = { ...tools(), draft: vi.fn(async () => { throw new Error('offline'); }) };
    await expect(draftAll([story('a'), story('c'), story('d')], t)).rejects.toThrow(/repeated/);
    expect(t.draft).toHaveBeenCalledTimes(2);
  });
});
