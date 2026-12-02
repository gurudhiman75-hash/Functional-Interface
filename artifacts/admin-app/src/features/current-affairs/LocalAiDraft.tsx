import { useState, type ReactNode } from 'react';
import { FileText, Loader2, Sparkles } from 'lucide-react';

import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MAX_SOURCE, MIN_SOURCE, draftWithLocalModel, listModels, readModel, readPunjabiModel, rememberModel, rememberPunjabiModel } from '@/features/current-affairs/local-ai';
import { DEFAULT_FORMAT, saveFormat, useDraftFormat } from '@/features/current-affairs/local-ai-format';
import { getSourceText, type Story } from '@/features/current-affairs/quick-desk-api';

const message = (error: unknown) => error instanceof Error ? error.message : 'Unknown error';

export function LocalAiDraft({ story, disabled, update }: { story: Story; disabled: boolean; update: (change: (story: Story) => Story) => void }) {
  const [model, setModel] = useState(readModel);
  const [punjabi, setPunjabi] = useState(readPunjabiModel);
  const [models, setModels] = useState<string[]>([]);
  // The source text is working material only; it is never saved with the story.
  const [source, setSource] = useState('');
  const [busy, setBusy] = useState<'text' | 'models' | 'draft' | null>(null);
  const [notes, setNotes] = useState<string[]>([]);
  const format = useDraftFormat();

  const run = (kind: NonNullable<typeof busy>, title: string, work: () => Promise<void>) => {
    setBusy(kind);
    work().catch((error) => showToast.error(title, message(error))).finally(() => setBusy(null));
  };
  const choose = (value: string) => {
    setModel(value);
    rememberModel(value);
  };
  const spin = (kind: typeof busy, icon: ReactNode) => busy === kind ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : icon;

  return <div className="space-y-2">
    {story.url ? <Button size="sm" variant="outline" disabled={disabled || busy !== null} onClick={() => run('text', 'Could not get the text', async () => {
      setSource((await getSourceText(story.url)).text);
    })}>{spin('text', <FileText className="mr-2 h-4 w-4" />)}Get source text</Button> : null}
    <textarea aria-label="Source text" rows={6} value={source} disabled={disabled} onChange={(event) => setSource(event.target.value)}
      placeholder="Source text: paste your notes, or text you are permitted to use" className="w-full rounded-md border bg-background px-3 py-2 text-sm" />
    <p className="text-xs text-muted-foreground">{source.length} characters{source.length > MAX_SOURCE ? `; only the first ${MAX_SOURCE} are used` : source.length < MIN_SOURCE ? `; at least ${MIN_SOURCE} needed` : ''}.</p>
    <details className="rounded-md border px-3 py-2">
      <summary className="cursor-pointer text-sm">Draft format<span className="ml-2 text-xs text-muted-foreground">used for every story on this computer</span></summary>
      <div className="space-y-2 pt-2">
        <textarea aria-label="Format instructions" rows={8} maxLength={3000} value={format.instructions} disabled={disabled}
          onChange={(event) => saveFormat({ ...format, instructions: event.target.value })} className="w-full rounded-md border bg-background px-3 py-2 text-sm" />
        <div className="flex flex-wrap items-center gap-3 text-sm">
          {([['points', 'Key points', 3, 10], ['questions', 'Questions', 0, 5]] as const).map(([field, label, min, max]) => <label key={field} className="flex items-center gap-2">{label}
            <select value={format[field]} disabled={disabled} onChange={(event) => saveFormat({ ...format, [field]: Number(event.target.value) })} className="rounded-md border bg-background px-2 py-1">
              {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>)}
          <Button size="sm" variant="ghost" disabled={disabled} onClick={() => saveFormat(DEFAULT_FORMAT)}>Reset</Button>
        </div>
      </div>
    </details>
    <div className="flex flex-wrap gap-2">
      <Input aria-label="Local model" list={`models-${story.id}`} value={model} disabled={disabled} onChange={(event) => choose(event.target.value)} className="min-w-[160px] flex-1" />
      <datalist id={`models-${story.id}`}>{models.map((name) => <option key={name} value={name} />)}</datalist>
      <Button size="sm" variant="ghost" disabled={busy !== null} onClick={() => run('models', 'Not connected', async () => {
        const found = await listModels();
        setModels(found);
        setNotes([found.length ? `Connected. Installed: ${found.join(', ')}` : 'Connected, but no models are installed.']);
      })}>{spin('models', <></>)}Check connection</Button>
    </div>
    <label className="block text-xs text-muted-foreground">Punjabi translation model (leave empty to use the model above)
      <Input aria-label="Punjabi model" list={`models-${story.id}`} value={punjabi} disabled={disabled}
        onChange={(event) => { setPunjabi(event.target.value); rememberPunjabiModel(event.target.value); }} />
    </label>
    <Button size="sm" disabled={disabled || busy !== null || source.trim().length < MIN_SOURCE || !model.trim()} onClick={() => {
      if ((story.note || story.why || story.background || story.keyFacts.length || story.mcqs.length)
        && !window.confirm('Replace the note, key points, background, relevance and questions? Translations of this story will be cleared.')) return;
      run('draft', 'Local draft failed', async () => {
        const { draft, invented } = await draftWithLocalModel(model.trim(), story.title, source, format);
        update((current) => ({ ...current, ...draft, translations: {} }));
        setNotes(['Draft added. Check every fact and answer before approving.',
          ...(invented.length ? [`Check these figures, not found in the source: ${invented.join(', ')}`] : [])]);
      });
    }}>{spin('draft', <Sparkles className="mr-2 h-4 w-4" />)}Draft with local AI</Button>
    {notes.map((note) => <p key={note} className="text-xs text-amber-700 dark:text-amber-400">{note}</p>)}
  </div>;
}
