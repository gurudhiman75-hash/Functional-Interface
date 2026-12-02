import { afterEach, describe, expect, it, vi } from 'vitest';

import { generateJson, hostedMessage } from './ai-client';
import type { AiSettings } from './ai-models';

const settings = (provider: AiSettings['provider'], model = 'm'): AiSettings => ({ provider, model, apiKey: 'SECRET-KEY-1234', punjabiModel: '' });
const request = { prompt: 'Return JSON', schema: {}, timeout: 1000 };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

describe('hosted AI calls', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('sends the Gemini key in a header, never in the address', async () => {
    const fetchMock = vi.fn().mockResolvedValue(json({ candidates: [{ content: { parts: [{ text: '{"a":' }, { text: '1}' }] } }] }));
    vi.stubGlobal('fetch', fetchMock);
    expect(await generateJson(settings('gemini', 'gemini-3.8-flash'), request)).toBe('{"a":1}');
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toContain('/models/gemini-3.8-flash:generateContent');
    expect(url).not.toContain('SECRET');
    expect((init.headers as Record<string, string>)['x-goog-api-key']).toBe('SECRET-KEY-1234');
  });
  it('uses the chat format for OpenAI without forcing a temperature', async () => {
    const fetchMock = vi.fn().mockResolvedValue(json({ choices: [{ message: { content: '{"a":1}' } }] }));
    vi.stubGlobal('fetch', fetchMock);
    await generateJson(settings('openai'), request);
    const body = JSON.parse(String((fetchMock.mock.calls[0]![1] as RequestInit).body)) as Record<string, unknown>;
    expect(body.temperature).toBeUndefined();
    expect(body.response_format).toEqual({ type: 'json_object' });
    expect((fetchMock.mock.calls[0]![1] as RequestInit).headers).toMatchObject({ Authorization: 'Bearer SECRET-KEY-1234' });
  });
  it('asks again without JSON mode when the model lacks it', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(json({ error: { message: 'response_format is not supported' } }, 400))
      .mockResolvedValueOnce(json({ choices: [{ message: { content: '{"a":1}' } }] }));
    vi.stubGlobal('fetch', fetchMock);
    expect(await generateJson(settings('openrouter'), request)).toBe('{"a":1}');
    expect(JSON.parse(String((fetchMock.mock.calls[1]![1] as RequestInit).body))).not.toHaveProperty('response_format');
  });
  it('explains a rejected key without repeating it', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(json({ error: { message: 'Incorrect API key SECRET-KEY-1234' } }, 401)));
    const error = await generateJson(settings('groq'), request).catch((caught: Error) => caught);
    expect((error as Error).message).toMatch(/rejected the API key/);
    expect((error as Error).message).not.toContain('SECRET');
    expect(hostedMessage('openai', 429, '')).toMatch(/quota/);
  });
  it('needs a key before calling a hosted model', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    await expect(generateJson({ ...settings('gemini'), apiKey: '' }, request)).rejects.toThrow(/Add your Google Gemini API key/);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
