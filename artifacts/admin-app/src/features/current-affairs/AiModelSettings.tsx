import { useState } from 'react';
import { Cpu, ExternalLink, Loader2 } from 'lucide-react';

import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { testAi } from '@/features/current-affairs/ai-client';
import { PROVIDERS, chooseModel, choosePunjabiModel, chooseProvider, maskKey, providerOf, saveKey, setupProblem, useAiSettings, type ProviderId } from '@/features/current-affairs/ai-models';
import { listModels } from '@/features/current-affairs/ollama';

const selectClass = 'h-9 rounded-md border bg-background px-2 text-sm';

/** Picks the model used for drafting and translation. Keys stay in this browser. */
export function AiModelSettings() {
  const ai = useAiSettings();
  const provider = providerOf(ai.provider);
  const [draftKey, setDraftKey] = useState('');
  const [installed, setInstalled] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState('');
  const problem = setupProblem(ai);

  const test = () => {
    setBusy(true);
    setResult('');
    (async () => {
      if (provider.id === 'ollama') {
        const found = await listModels();
        setInstalled(found);
        setResult(found.length ? `Connected. Installed: ${found.join(', ')}` : 'Connected, but no models are installed.');
      } else {
        await testAi(ai);
        setResult(`${provider.label} replied. The key and model work.`);
      }
    })().catch((error) => showToast.error('Test failed', error instanceof Error ? error.message : 'Unknown error')).finally(() => setBusy(false));
  };
  const options = [...new Set([...provider.models, ...(provider.id === 'ollama' ? installed : [])])];

  return <details className="rounded-md border px-3 py-2">
    <summary className="flex cursor-pointer flex-wrap items-center gap-2 text-sm"><Cpu className="h-4 w-4" />AI model settings
      <span className="text-xs text-muted-foreground">{provider.label} · {ai.model}{problem ? ' · not ready' : ''}</span></summary>
    <div className="space-y-3 pt-3">
      <div className="flex flex-wrap gap-2">
        <select aria-label="AI provider" value={provider.id} onChange={(event) => { chooseProvider(event.target.value as ProviderId); setDraftKey(''); setResult(''); }} className={selectClass}>
          {PROVIDERS.map((entry) => <option key={entry.id} value={entry.id}>{entry.label}</option>)}
        </select>
        <Input aria-label="Model name" list="ai-models" value={ai.model} onChange={(event) => chooseModel(event.target.value)} className="min-w-[200px] flex-1" />
        <datalist id="ai-models">{options.map((name) => <option key={name} value={name} />)}</datalist>
      </div>
      <p className="text-xs text-muted-foreground">{provider.note}</p>
      {provider.hosted ? <div className="space-y-1">
        {ai.apiKey ? <p className="flex flex-wrap items-center gap-2 text-sm">API key saved <span className="text-muted-foreground">{maskKey(ai.apiKey)}</span>
          <Button size="sm" variant="ghost" onClick={() => { saveKey(provider.id, ''); setResult(''); }}>Remove key</Button></p> : null}
        <div className="flex flex-wrap gap-2">
          <Input aria-label={`${provider.label} API key`} type="password" autoComplete="off" spellCheck={false} placeholder={ai.apiKey ? 'Paste a new key to replace it' : 'Paste API key'}
            value={draftKey} onChange={(event) => setDraftKey(event.target.value)} className="min-w-[200px] flex-1" />
          <Button size="sm" variant="outline" disabled={!draftKey.trim()} onClick={() => { saveKey(provider.id, draftKey); setDraftKey(''); setResult(''); }}>Save key</Button>
        </div>
        <a href={provider.keyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs underline">Get a {provider.label} key<ExternalLink className="h-3 w-3" /></a>
      </div> : <label className="block text-xs text-muted-foreground">Punjabi translation model (leave empty to use the model above)
        <Input aria-label="Punjabi model" value={ai.punjabiModel} onChange={(event) => choosePunjabiModel(event.target.value)} />
      </label>}
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" disabled={busy || Boolean(problem)} onClick={test}>{busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}Test</Button>
        {problem ? <span className="text-xs text-amber-700 dark:text-amber-400">{problem}</span> : null}
        {result ? <span role="status" className="text-xs text-muted-foreground">{result}</span> : null}
      </div>
      {provider.hosted ? <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
        <li>The key is saved in this browser only and is never sent to ExamTree. Use a key made just for this, with a low spending limit, and only on your own devices.</li>
        <li>Articles and notes you draft or translate are sent to {provider.label}. Check its terms and your source permissions first.</li>
        <li>Paid models charge per use. Draft all and Translate all make one request per story or language.</li>
      </ul> : null}
    </div>
  </details>;
}
