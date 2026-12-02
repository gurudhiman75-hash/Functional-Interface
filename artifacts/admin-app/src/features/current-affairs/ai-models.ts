// Which AI model drafts and translates, and the API keys for hosted ones.
// Everything is kept in this browser only; nothing here is sent to ExamTree's server.
import { useSyncExternalStore } from 'react';

export type ProviderId = 'ollama' | 'gemini' | 'openai' | 'groq' | 'openrouter';
export type Provider = { id: ProviderId; label: string; hosted: boolean; models: string[]; keyUrl: string; note: string };

/** Model names change often, so each list is only a starting point; any name can be typed in. */
export const PROVIDERS: Provider[] = [
  { id: 'ollama', label: 'Local (Ollama, this PC)', hosted: false, models: ['qwen3.5:9b'], keyUrl: '', note: 'Free. Works only on the computer that runs Ollama.' },
  { id: 'gemini', label: 'Google Gemini', hosted: true, models: ['gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'], keyUrl: 'https://aistudio.google.com/apikey', note: 'Free-tier terms can limit commercial use or let Google use inputs. Read them first.' },
  { id: 'openai', label: 'OpenAI', hosted: true, models: ['gpt-4.1-mini', 'gpt-4o-mini'], keyUrl: 'https://platform.openai.com/api-keys', note: 'Paid per use. Type a newer model name if you prefer one.' },
  { id: 'groq', label: 'Groq', hosted: true, models: ['llama-3.3-70b-versatile', 'openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'llama-3.1-8b-instant'], keyUrl: 'https://console.groq.com/keys', note: 'Fast hosted open models. Free-tier limits and terms apply.' },
  { id: 'openrouter', label: 'OpenRouter', hosted: true, models: ['openai/gpt-oss-120b', 'meta-llama/llama-3.3-70b-instruct'], keyUrl: 'https://openrouter.ai/keys', note: 'One key for many models, each with its own terms and price. Type any model name.' },
];

export const providerOf = (id: ProviderId) => PROVIDERS.find((provider) => provider.id === id) ?? PROVIDERS[0]!;

export const DEFAULT_PUNJABI_MODEL = 'hf.co/Savyasaachin/sarvam-translate-Q8_0-GGUF';
const SETTINGS_KEY = 'examtree.ai-settings';
const KEYS_KEY = 'examtree.ai-keys';
const LEGACY_MODEL_KEY = 'examtree.local-model';
const LEGACY_PUNJABI_KEY = 'examtree.local-punjabi-model';

type Saved = { provider: ProviderId; models: Partial<Record<ProviderId, string>>; punjabiModel: string };
export type AiSettings = { provider: ProviderId; model: string; apiKey: string; punjabiModel: string };
type View = AiSettings & { keys: Partial<Record<ProviderId, string>> };

const parse = <T,>(raw: string | null, fallback: T): T => { try { return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; } };
const read = (key: string) => { try { return window.localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string) => { try { window.localStorage.setItem(key, value); } catch { /* Kept for this visit only. */ } };

let saved: Saved | null = null;
let keys: Partial<Record<ProviderId, string>> | null = null;
let view: View | null = null;
const listeners = new Set<() => void>();

function load() {
  if (!saved) {
    const found = parse<Partial<Saved>>(read(SETTINGS_KEY), {});
    saved = {
      provider: PROVIDERS.some((provider) => provider.id === found.provider) ? found.provider! : 'ollama',
      models: { ollama: read(LEGACY_MODEL_KEY) || undefined, ...found.models },
      punjabiModel: found.punjabiModel ?? read(LEGACY_PUNJABI_KEY) ?? DEFAULT_PUNJABI_MODEL,
    };
  }
  keys ??= parse<Partial<Record<ProviderId, string>>>(read(KEYS_KEY), {});
}

export function readAiView(): View {
  if (view) return view;
  load();
  const provider = providerOf(saved!.provider);
  view = {
    provider: provider.id, model: saved!.models[provider.id]?.trim() || provider.models[0]!, apiKey: keys![provider.id] ?? '',
    punjabiModel: saved!.punjabiModel, keys: { ...keys },
  };
  return view;
}

export const readAiSettings = (): AiSettings => { const { keys: _keys, ...settings } = readAiView(); return settings; };

function changed() {
  view = null;
  listeners.forEach((listener) => listener());
}

export function chooseProvider(provider: ProviderId) {
  load();
  saved = { ...saved!, provider };
  write(SETTINGS_KEY, JSON.stringify(saved));
  changed();
}

export function chooseModel(model: string) {
  load();
  saved = { ...saved!, models: { ...saved!.models, [saved!.provider]: model } };
  write(SETTINGS_KEY, JSON.stringify(saved));
  if (saved.provider === 'ollama') write(LEGACY_MODEL_KEY, model);
  changed();
}

export function choosePunjabiModel(model: string) {
  load();
  saved = { ...saved!, punjabiModel: model };
  write(SETTINGS_KEY, JSON.stringify(saved));
  changed();
}

export function saveKey(provider: ProviderId, key: string) {
  load();
  const next = { ...keys! };
  if (key.trim()) next[provider] = key.trim(); else delete next[provider];
  keys = next;
  write(KEYS_KEY, JSON.stringify(next));
  changed();
}

export const maskKey = (key: string) => (key.length > 8 ? `…${key.slice(-4)}` : '…saved');

export const useAiSettings = () => useSyncExternalStore((listener) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}, readAiView);

/** Why this setup cannot run yet, or nothing if it can. */
export function setupProblem(settings: AiSettings) {
  const provider = providerOf(settings.provider);
  if (!settings.model.trim()) return 'Choose a model first.';
  if (provider.hosted && !settings.apiKey) return `Add your ${provider.label} API key under AI model settings first.`;
  return '';
}

/** Test helper: forget cached state. */
export function resetAiSettingsForTests() { saved = null; keys = null; view = null; }
