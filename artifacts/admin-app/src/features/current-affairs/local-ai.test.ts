import { afterEach, describe, expect, it, vi } from 'vitest';

import { buildPrompt, draftWithAi, inventedFigures, parseDraft } from './local-ai';
import { listModels } from './ollama';

const mcq = { question: 'Q?', options: ['a', 'b', 'c', 'd'], answer: 1, explanation: 'e' };
const reply = JSON.stringify({ whyInNews: 'News of 2026.', keyPoints: ['Rate is 6.5 per cent', ''], background: '', examRelevance: 'Economy.', mcqs: [mcq, { ...mcq, answer: 7 }, { ...mcq, options: ['a', 'a', 'b', 'c'] }] });

describe('local AI drafting', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('keeps only complete questions', () => {
    const draft = parseDraft(`<think></think>${reply}`);
    expect(draft.keyFacts).toEqual(['Rate is 6.5 per cent']);
    expect(draft.mcqs).toHaveLength(1);
    expect(() => parseDraft('sorry')).toThrow(/unreadable/);
  });
  it('follows the chosen format', () => {
    const format = { instructions: 'Use short bullets.', points: 3, questions: 0 };
    expect(buildPrompt('H', 'S', format)).toContain('Use short bullets.');
    expect(parseDraft(reply, format).mcqs).toEqual([]);
  });
  it('flags figures missing from the source', () => {
    expect(inventedFigures('In 2026 the total was 1,200.', { ...parseDraft(reply), note: 'Total 1200 in 2026.' })).toEqual(['6.5']);
  });
  it('calls the model on this computer', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ message: { content: reply } })));
    vi.stubGlobal('fetch', fetchMock);
    const result = await draftWithAi({ provider: 'ollama', model: 'm', apiKey: '', punjabiModel: '' }, 'Head', 'In 2026 the rate is 6.5 per cent.');
    expect(fetchMock.mock.calls[0]![0]).toBe('http://localhost:11434/api/chat');
    expect(result.invented).toEqual([]);
  });
  it('explains an unreachable server', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    await expect(listModels()).rejects.toThrow(/Cannot reach Ollama/);
  });
});
