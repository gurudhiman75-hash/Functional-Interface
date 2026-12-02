// One call that asks the chosen model for JSON, whether it runs locally or is hosted.
import { call } from './ollama';
import { providerOf, setupProblem, type AiSettings, type ProviderId } from './ai-models';

type Hosted = Exclude<ProviderId, 'ollama'>;

const CHAT_URL: Record<'openai' | 'groq' | 'openrouter', string> = {
  openai: 'https://api.openai.com/v1/chat/completions',
  groq: 'https://api.groq.com/openai/v1/chat/completions',
  openrouter: 'https://openrouter.ai/api/v1/chat/completions',
};
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models';

export type JsonRequest = { prompt: string; schema: object; timeout: number; contextTokens?: number };

/** Explains a failed hosted call without ever repeating the key. */
export function hostedMessage(provider: Hosted, status: number, detail: string) {
  const name = providerOf(provider).label;
  if (status === 401 || status === 403) return `${name} rejected the API key. Check it under AI model settings.`;
  if (status === 404) return `${name} does not know that model. Check the model name.`;
  if (status === 429) return `${name} says the rate limit or quota is used up. Wait, or check your plan.`;
  return `${name} error${status ? ` ${status}` : ''}${detail ? `: ${detail.slice(0, 200)}` : ''}`;
}

async function hostedFetch(provider: Hosted, url: string, init: RequestInit, timeout: number) {
  let response: Response;
  try {
    response = await fetch(url, { ...init, signal: AbortSignal.timeout(timeout) });
  } catch (error) {
    throw new Error(error instanceof Error && error.name === 'TimeoutError'
      ? 'The model took too long. Try a faster model.'
      : `Could not reach ${providerOf(provider).label}. Check your connection.`);
  }
  if (response.ok) return response.json() as Promise<unknown>;
  const body = await response.json().catch(() => null) as { error?: { message?: string } | string; message?: string } | null;
  const detail = typeof body?.error === 'string' ? body.error : body?.error?.message ?? body?.message ?? '';
  throw Object.assign(new Error(hostedMessage(provider, response.status, detail)), { status: response.status, detail });
}

async function chatCompletion(provider: 'openai' | 'groq' | 'openrouter', settings: AiSettings, request: JsonRequest) {
  const send = (json: boolean) => hostedFetch(provider, CHAT_URL[provider], {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${settings.apiKey}` },
    body: JSON.stringify({
      model: settings.model,
      messages: [{ role: 'user', content: request.prompt }],
      ...(json ? { response_format: { type: 'json_object' } } : {}),
      // Some newer OpenAI models accept only their default temperature.
      ...(provider === 'openai' ? {} : { temperature: 0 }),
    }),
  }, request.timeout) as Promise<{ choices?: { message?: { content?: string } }[] }>;
  let result;
  try {
    result = await send(true);
  } catch (error) {
    // A model without JSON mode is asked again without it; the prompt already demands JSON.
    if ((error as { status?: number }).status === 400 && /response_format|json/i.test(String((error as { detail?: string }).detail))) result = await send(false);
    else throw error;
  }
  return result.choices?.[0]?.message?.content ?? '';
}

async function gemini(settings: AiSettings, request: JsonRequest) {
  // The key travels in a header, not the address, so it stays out of logs.
  const result = await hostedFetch('gemini', `${GEMINI_URL}/${encodeURIComponent(settings.model)}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': settings.apiKey },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: request.prompt }] }],
      generationConfig: { temperature: 0, responseMimeType: 'application/json' },
    }),
  }, request.timeout) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
  return (result.candidates?.[0]?.content?.parts ?? []).map((part) => part.text ?? '').join('');
}

/** Raw text of the model's JSON reply. */
export async function generateJson(settings: AiSettings, request: JsonRequest): Promise<string> {
  const problem = setupProblem(settings);
  if (problem) throw new Error(problem);
  if (settings.provider === 'ollama') {
    const result = await call<{ message?: { content?: string } }>('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: settings.model, stream: false, think: false, format: request.schema,
        options: { temperature: 0, num_ctx: request.contextTokens ?? 8192 },
        messages: [{ role: 'user', content: request.prompt }],
      }),
    }, request.timeout);
    return result.message?.content ?? '';
  }
  const content = settings.provider === 'gemini' ? await gemini(settings, request) : await chatCompletion(settings.provider, settings, request);
  if (!content.trim()) throw new Error('The model returned nothing. Try again or choose another model.');
  return content;
}

/** A tiny request that shows whether the model and key work. */
export async function testAi(settings: AiSettings) {
  const reply = await generateJson(settings, { prompt: 'Return only this JSON: {"ok": true}', schema: { type: 'object', properties: { ok: { type: 'boolean' } }, required: ['ok'] }, timeout: 60_000, contextTokens: 512 });
  if (!/ok/i.test(reply)) throw new Error('The model replied, but not as expected.');
}
