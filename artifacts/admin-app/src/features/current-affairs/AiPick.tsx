import { useState } from 'react';
import { Loader2, Plus, Sparkles } from 'lucide-react';

import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { readAiSettings, setupProblem } from '@/features/current-affairs/ai-models';
import { pickWithAi, type Pick } from '@/features/current-affairs/ai-pick';
import { listModels } from '@/features/current-affairs/ollama';

type Item = { id: string; title: string; url: string; sourceName: string };

/** Lets the chosen AI model shortlist the day's most exam-relevant headlines. */
export function AiPick({ items, added, disabled, onAdd }: {
  items: Item[]; added: ReadonlySet<string>; disabled: boolean; onAdd: (items: Item[]) => void;
}) {
  const [count, setCount] = useState(15);
  const [status, setStatus] = useState('');
  const [picks, setPicks] = useState<Pick[] | null>(null);
  const running = Boolean(status);
  const byId = new Map(items.map((item) => [item.id, item]));
  const shown = (picks ?? []).filter((pick) => byId.has(pick.id));
  const open = shown.filter((pick) => !added.has(byId.get(pick.id)!.url));

  const run = async () => {
    setPicks(null);
    try {
      const settings = readAiSettings();
      const problem = setupProblem(settings);
      if (problem) throw new Error(problem);
      if (settings.provider === 'ollama') { setStatus('Connecting to Ollama…'); await listModels(); }
      setStatus('Reading headlines…');
      const result = await pickWithAi(settings, items, count, (done, total) => setStatus(`Choosing… ${Math.min(done + 1, total)} of ${total}`));
      setPicks(result);
      if (result.length === 0) showToast.error('Nothing picked', 'The model found no exam-relevant headlines. Try again or choose another model.');
    } catch (error) {
      showToast.error('AI pick stopped', error instanceof Error ? error.message : 'Unknown error');
    } finally { setStatus(''); }
  };

  return <div className="space-y-2 rounded-md border p-3">
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm" variant="outline" disabled={disabled || running || items.length === 0} onClick={() => void run()}>
        {running ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}AI pick the day's news
      </Button>
      <select aria-label="How many to pick" className="h-8 rounded-md border bg-background px-2 text-sm" value={count} onChange={(event) => setCount(Number(event.target.value))} disabled={running}>
        {[10, 15, 20, 30].map((value) => <option key={value} value={value}>Top {value}</option>)}
      </select>
      <span className="text-xs text-muted-foreground">{status || `Chooses from ${items.length} headlines. Check each pick before adding.`}</span>
    </div>
    {picks && shown.length > 0 ? <>
      <ul className="divide-y">
        {shown.map((pick) => {
          const item = byId.get(pick.id)!;
          const isAdded = added.has(item.url);
          return <li key={pick.id} className="flex items-start gap-3 py-2">
            <span className="mt-0.5 w-8 shrink-0 rounded bg-muted text-center text-xs font-semibold" title="Likelihood of being asked, 1 to 10">{pick.score}</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{item.title}</p>
              <p className="text-xs text-muted-foreground">{pick.reason} · {item.sourceName}</p>
            </div>
            <Button size="sm" variant={isAdded ? 'ghost' : 'outline'} disabled={disabled || isAdded} aria-label={`Add pick: ${item.title}`} onClick={() => onAdd([item])}>
              <Plus className="h-4 w-4" />
            </Button>
          </li>;
        })}
      </ul>
      <Button size="sm" disabled={disabled || open.length === 0} onClick={() => onAdd(open.map((pick) => byId.get(pick.id)!))}>Add all {open.length} picks</Button>
    </> : null}
  </div>;
}
