import { useState, type ReactNode } from 'react';
import { FileText, Loader2, Sparkles } from 'lucide-react';

import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DEFAULT_MODEL, MAX_SOURCE, MIN_SOURCE, draftWithLocalModel, listModels } from '@/features/current-affairs/local-ai';
import { allowsReuse, getSourceText, type Story } from '@/features/current-affairs/quick-desk-api';

const MODEL_KEY = 'examtree.local-model';
const readModel = () => { try { return window.localStorage.getItem(MODEL_KEY) || DEFAULT_MODEL; } catch { return DEFAULT_MODEL; } };
const message = (error: unknown) => error instanceof Error ? error.message : 'Unknown error';

export function LocalAiDraft({ story, disabled, update }: { story: Story; disabled: boolean; update: (change: (story: Story) => Story) => void }) {
  const [model, setModel] = useState(readModel);
  const [models, setModels] = useState<string[]>([]);
  // The source text is working material only; it is never saved with the story.
  const [source, setSource] = useState('');
  const [busy, setBusy] = useState<'text' | 'models' | 'draft' | null>(null);
  const [notes, setNotes] = useState<string[]>([]);

  const run = (kind: NonNullable<typeof busy>, title: string, work: () => Promise<void>) => {
    setBusy(kind);
    work().catch((error) => showToast.error(title, message(error))).finally(() => setBusy(null));
  };
  const choose = (value: string) => {
    setModel(value);
    try { window.localStorage.setItem(MODEL_KEY, value); } catch { /* Remembering the model is only a convenience. */ }
  };
  const spin = (kind: typeof busy, icon: ReactNode) => busy === kind ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : icon;

  return <div className="space-y-2">
    {allowsReuse(story.url) ? <Button size="sm" variant="outline" disabled={disabled || busy !== null} onClick={() => run('text', 'Could not get the text', async () => {
      setSource((await getSourceText(story.url)).text);
    })}>{spin('text', <FileText className="mr-2 h-4 w-4" />)}Get official text</Button> : null}
    <textarea aria-label="Source text" rows={6} value={source} disabled={disabled} onChange={(event) => setSource(event.target.value)}
      placeholder="Source text: paste your notes, or text you are permitted to use" className="w-full rounded-md border bg-background px-3 py-2 text-sm" />
    <p className="text-xs text-muted-foreground">{source.length} characters{source.length > MAX_SOURCE ? `; only the first ${MAX_SOURCE} are used` : source.length < MIN_SOURCE ? `; at least ${MIN_SOURCE} needed` : ''}.</p>
    <div className="flex flex-wrap gap-2">
      <Input aria-label="Local model" list={`models-${story.id}`} value={model} disabled={disabled} onChange={(event) => choose(event.target.value)} className="min-w-[160px] flex-1" />
      <datalist id={`models-${story.id}`}>{models.map((name) => <option key={name} value={name} />)}</datalist>
      <Button size="sm" variant="ghost" disabled={busy !== null} onClick={() => run('models', 'Not connected', async () => {
        const found = await listModels();
        setModels(found);
        setNotes([found.length ? `Connected. Installed: ${found.join(', ')}` : 'Connected, but no models are installed.']);
      })}>{spin('models', <></>)}Check connection</Button>
    </div>
    <Button size="sm" disabled={disabled || busy !== null || source.trim().length < MIN_SOURCE || !model.trim()} onClick={() => {
      if ((story.note || story.why || story.background || story.keyFacts.length || story.mcqs.length)
        && !window.confirm('Replace the note, key points, background, relevance and questions? Translations of this story will be cleared.')) return;
      run('draft', 'Local draft failed', async () => {
        const { draft, invented } = await draftWithLocalModel(model.trim(), story.title, source);
        update((current) => ({ ...current, ...draft, translations: {} }));
        setNotes(['Draft added. Check every fact and answer before approving.',
          ...(invented.length ? [`Check these figures, not found in the source: ${invented.join(', ')}`] : [])]);
      });
    }}>{spin('draft', <Sparkles className="mr-2 h-4 w-4" />)}Draft with local AI</Button>
    {notes.map((note) => <p key={note} className="text-xs text-amber-700 dark:text-amber-400">{note}</p>)}
  </div>;
}
