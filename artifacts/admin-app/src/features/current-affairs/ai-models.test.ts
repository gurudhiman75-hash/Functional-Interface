import { beforeEach, describe, expect, it } from 'vitest';

import { chooseModel, chooseProvider, maskKey, readAiSettings, resetAiSettingsForTests, saveKey, setupProblem } from './ai-models';

describe('AI model settings', () => {
  beforeEach(() => { window.localStorage.clear(); resetAiSettingsForTests(); });

  it('defaults to the local model and needs no key', () => {
    const settings = readAiSettings();
    expect(settings).toMatchObject({ provider: 'ollama', model: 'qwen3.5:9b' });
    expect(setupProblem(settings)).toBe('');
  });
  it('keeps a model and key per provider', () => {
    chooseProvider('gemini');
    expect(setupProblem(readAiSettings())).toMatch(/API key/);
    saveKey('gemini', '  abc-1234567890  ');
    chooseModel('gemini-3.5-flash-lite');
    chooseProvider('groq');
    expect(readAiSettings().apiKey).toBe('');
    chooseProvider('gemini');
    expect(readAiSettings()).toMatchObject({ model: 'gemini-3.5-flash-lite', apiKey: 'abc-1234567890' });
    expect(setupProblem(readAiSettings())).toBe('');
  });
  it('removes a key and masks it for display', () => {
    chooseProvider('openai');
    saveKey('openai', 'sk-test-abcdef123456');
    expect(maskKey(readAiSettings().apiKey)).toBe('…3456');
    saveKey('openai', '');
    expect(readAiSettings().apiKey).toBe('');
    expect(window.localStorage.getItem('examtree.ai-keys')).not.toContain('sk-test');
  });
});
