// Talks to Ollama on this computer.
const BASE = 'http://localhost:11434';
const UNREACHABLE = 'Cannot reach Ollama. Use the computer that runs it, start Ollama, set OLLAMA_ORIGINS for this site, and allow the browser to connect if asked.';

export async function call<T>(path: string, init: RequestInit, timeout: number): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${BASE}${path}`, { ...init, signal: AbortSignal.timeout(timeout) });
  } catch (error) {
    throw new Error(error instanceof Error && error.name === 'TimeoutError' ? 'The model took too long. Try a smaller model.' : UNREACHABLE);
  }
  if (!response.ok) {
    const detail = ((await response.json().catch(() => null)) as { error?: string } | null)?.error;
    throw new Error(detail ? `Ollama: ${detail}` : response.status === 403 ? UNREACHABLE : `Ollama returned HTTP ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export const listModels = async () =>
  (await call<{ models?: { name: string }[] }>('/api/tags', {}, 10_000)).models?.map((model) => model.name) ?? [];

