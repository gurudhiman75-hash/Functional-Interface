import { useRef, useState } from 'react';
import { Download, Upload } from 'lucide-react';

import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { buildHandoff, readHandoff, type HandoffHeadline, type HandoffResult } from '@/features/current-affairs/ai-handoff';
import type { Story } from '@/features/current-affairs/quick-desk-api';

/** Work with an outside AI (the Gemini app, say): download the day's headlines, upload the finished stories. */
export function GeminiHandoff({ date, headlines, added, disabled, onAdd }: {
  date: string; headlines: HandoffHeadline[]; added: ReadonlySet<string>; disabled: boolean; onAdd: (stories: Story[]) => void;
}) {
  const [count, setCount] = useState(15);
  const [result, setResult] = useState<HandoffResult | null>(null);
  const [pasted, setPasted] = useState('');
  const [showPaste, setShowPaste] = useState(false);
  const file = useRef<HTMLInputElement>(null);

  const download = () => {
    const blob = new Blob([buildHandoff(date, headlines, count, added)], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `headlines-for-ai-${date}.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
    showToast.success('Downloaded', 'Upload this file to Gemini, then bring its reply back here.');
  };

  const read = (text: string) => {
    try {
      const parsed = readHandoff(text, headlines, added);
      setResult(parsed);
      if (parsed.stories.length === 0) showToast.error('Nothing to add', 'No story in the reply matched a headline on this day.');
    } catch (error) {
      setResult(null);
      showToast.error('Could not read the reply', error instanceof Error ? error.message : 'Unknown error');
    }
  };

  const upload = async (picked: File | undefined) => {
    if (!picked) return;
    read(await picked.text());
    if (file.current) file.current.value = '';
  };

  const add = () => {
    if (!result) return;
    onAdd(result.stories);
    showToast.success(`${result.stories.length} stories added`, 'Check each one, then save the draft.');
    setResult(null);
    setPasted('');
    setShowPaste(false);
  };

  return <div className="space-y-2 rounded-md border p-3">
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm" variant="outline" disabled={headlines.length === 0} onClick={download}><Download className="mr-2 h-4 w-4" />Download for Gemini</Button>
      <select aria-label="How many stories to ask for" className="h-8 rounded-md border bg-background px-2 text-sm" value={count} onChange={(event) => setCount(Number(event.target.value))}>
        {[10, 15, 20, 30].map((value) => <option key={value} value={value}>Ask for {value}</option>)}
      </select>
      <input ref={file} type="file" accept=".json,.txt,.md,application/json,text/plain" className="sr-only" aria-label="Upload AI result" onChange={(event) => void upload(event.target.files?.[0])} />
      <Button size="sm" variant="outline" disabled={disabled} onClick={() => file.current?.click()}><Upload className="mr-2 h-4 w-4" />Upload Gemini's result</Button>
      <button type="button" className="text-xs underline" onClick={() => setShowPaste((value) => !value)}>{showPaste ? 'Hide paste box' : 'Paste instead'}</button>
    </div>
    <p className="text-xs text-muted-foreground">Gemini chooses the relevant news and writes the stories in English, Hindi and Punjabi. You check them here before publishing.</p>
    {showPaste ? <div className="space-y-2">
      <textarea aria-label="Paste Gemini's reply" className="min-h-28 w-full rounded-md border bg-background p-2 text-sm" placeholder="Paste Gemini's reply here" value={pasted} onChange={(event) => setPasted(event.target.value)} />
      <Button size="sm" variant="outline" disabled={disabled || !pasted.trim()} onClick={() => read(pasted)}>Read reply</Button>
    </div> : null}
    {result ? <div className="space-y-2 text-sm">
      <p className="font-medium">{result.stories.length} stories ready to add{result.skipped.length ? `, ${result.skipped.length} left out` : ''}.</p>
      {result.stories.length > 0 ? <ul className="list-disc pl-5 text-xs">{result.stories.map((story) => <li key={story.id}>{story.title}</li>)}</ul> : null}
      {result.warnings.length > 0 ? <div className="rounded-md bg-amber-50 p-2 text-xs text-amber-900 dark:bg-amber-950 dark:text-amber-200">
        <p className="font-medium">Check these after adding:</p>
        <ul className="list-disc pl-4">{result.warnings.slice(0, 30).map((note) => <li key={note}>{note}</li>)}</ul>
      </div> : null}
      {result.skipped.length > 0 ? <ul className="list-disc pl-5 text-xs text-muted-foreground">{result.skipped.map((note) => <li key={note}>{note}</li>)}</ul> : null}
      <div className="flex gap-2">
        <Button size="sm" disabled={disabled || result.stories.length === 0} onClick={add}>Add {result.stories.length} stories to the desk</Button>
        <Button size="sm" variant="ghost" onClick={() => setResult(null)}>Cancel</Button>
      </div>
    </div> : null}
  </div>;
}
