import { useEffect, useRef, useState } from 'react';
import { Loader2, Sparkles, Square } from 'lucide-react';

import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { readAiSettings, setupProblem } from '@/features/current-affairs/ai-models';
import { draftWithAi, type LocalDraft } from '@/features/current-affairs/local-ai';
import { listModels } from '@/features/current-affairs/ollama';
import { draftAll, needsDraft, type BatchResult } from '@/features/current-affairs/local-ai-batch';
import { useDraftFormat } from '@/features/current-affairs/local-ai-format';
import { getSourceText, type Story } from '@/features/current-affairs/quick-desk-api';

export function DraftAll({ stories, summaries, disabled, onRunning, apply }: {
  stories: Story[]; summaries: ReadonlySet<string>; disabled: boolean;
  onRunning: (running: boolean) => void; apply: (id: string, draft: LocalDraft) => void;
}) {
  const format = useDraftFormat();
  const [status, setStatus] = useState('');
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<BatchResult[]>([]);
  const stop = useRef(false);
  // Leaving the page ends the run.
  useEffect(() => () => { stop.current = true; }, []);
  const pending = stories.filter((story) => needsDraft(story, summaries));

  const start = async () => {
    stop.current = false;
    setRunning(true);
    onRunning(true);
    setResults([]);
    try {
      const settings = readAiSettings();
      const problem = setupProblem(settings);
      if (problem) throw new Error(problem);
      if (settings.provider === 'ollama') { setStatus('Connecting to Ollama…'); await listModels(); }
      await draftAll(pending, {
        getText: async (url) => (await getSourceText(url)).text,
        draft: (headline, source) => draftWithAi(settings, headline, source, format),
        apply,
        report: (result) => setResults((current) => [...current, result]),
        progress: (position, total) => setStatus(`Drafting ${position} of ${total}…`),
        stopped: () => stop.current,
      });
      setStatus(stop.current ? 'Stopped. Save the draft to keep what was added.' : 'Finished. Check each story, then save the draft.');
    } catch (error) {
      setStatus('');
      showToast.error('Drafting stopped', error instanceof Error ? error.message : 'Unknown error');
    } finally {
      setRunning(false);
      onRunning(false);
    }
  };

  return <div className="space-y-2">
    <div className="flex flex-wrap gap-2">
      <Button size="sm" variant="outline" disabled={disabled || running || pending.length === 0} onClick={() => void start()}>
        {running ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}Draft all with AI ({pending.length})
      </Button>
      {running ? <Button size="sm" variant="ghost" onClick={() => { stop.current = true; setStatus('Stopping after the current step…'); }}><Square className="mr-2 h-4 w-4" />Stop</Button> : null}
    </div>
    {status ? <p role="status" className="text-xs text-muted-foreground">{status}</p> : null}
    {results.length ? <ul className="max-h-48 divide-y overflow-y-auto rounded-md border text-xs">
      {results.map((result) => <li key={result.id} className="p-2">
        <p className="font-medium">{result.title}</p>
        <p className={result.ok ? 'text-muted-foreground' : 'text-amber-700 dark:text-amber-400'}>{result.ok ? result.detail : `Skipped: ${result.detail}`}</p>
      </li>)}
    </ul> : null}
  </div>;
}
