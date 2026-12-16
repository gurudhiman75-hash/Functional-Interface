import { useRef, useState, type ReactNode } from 'react';
import { Download, Loader2, Upload } from 'lucide-react';

import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { unpickedBankingHeadlines } from '@/features/current-affairs/banking-handoff';
import { checkPictures } from '@/features/current-affairs/picture-check';
import {
  buildPickRequest, buildWriteRequest, readHandoff, readPicks, BATCH_OPTIONS, DEFAULT_BATCH, type HandoffHeadline, type HandoffResult, type Picked, type WriteItem,
} from '@/features/current-affairs/ai-handoff';
import { getSourceText, type BankingSourceCheck, type Story } from '@/features/current-affairs/quick-desk-api';

const save = (name: string, text: string) => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  link.download = name;
  link.click();
  URL.revokeObjectURL(link.href);
};

function Pick({ label, accept, disabled, onText, children }: { label: string; accept: string; disabled: boolean; onText: (text: string) => void; children?: ReactNode }) {
  const file = useRef<HTMLInputElement>(null);
  const [paste, setPaste] = useState(true);
  const [text, setText] = useState('');
  return <div className="space-y-2">
    <div className="flex flex-wrap items-center gap-2">
      <input ref={file} type="file" accept={accept} className="sr-only" aria-label={label} onChange={async (event) => { const picked = event.target.files?.[0]; if (picked) onText(await picked.text()); if (file.current) file.current.value = ''; }} />
      <Button size="sm" variant="outline" disabled={disabled} onClick={() => file.current?.click()}><Upload className="mr-2 h-4 w-4" />{label}</Button>
      <button type="button" className="text-xs underline" onClick={() => setPaste((value) => !value)}>{paste ? 'Hide paste box' : 'Paste instead'}</button>
      {children}
    </div>
    {paste ? <div className="space-y-2">
      <textarea aria-label={`${label}: paste here`} className="min-h-24 w-full rounded-md border bg-background p-2 text-sm" placeholder="Paste Gemini's reply here" value={text} onChange={(event) => setText(event.target.value)} />
      <Button size="sm" variant="outline" disabled={disabled || !text.trim()} onClick={() => onText(text)}>Read reply</Button>
    </div> : null}
  </div>;
}

/** Work with an outside AI (the Gemini app, say) in three steps: choose the news, write the stories, bring them back. */
export function GeminiHandoff({ date, headlines, bankingSources, added, disabled, onAdd }: {
  date: string; headlines: HandoffHeadline[]; bankingSources?: BankingSourceCheck[]; added: ReadonlySet<string>; disabled: boolean; onAdd: (stories: Story[]) => void;
}) {
  const [count, setCount] = useState(0);
  const [withTranslations, setWithTranslations] = useState(true);
  const [batch, setBatch] = useState<number>(DEFAULT_BATCH);
  const [picks, setPicks] = useState<Picked[] | null>(null);
  const [skippedPicks, setSkippedPicks] = useState<string[]>([]);
  const [chosen, setChosen] = useState<Set<string>>(new Set());
  const [preparing, setPreparing] = useState('');
  const [result, setResult] = useState<HandoffResult | null>(null);

  const bankingOmissions = unpickedBankingHeadlines(headlines, added, chosen);
  const checkedCount = bankingSources?.filter((source) => source.status === 'success').length ?? 0;
  const includeBankingHeadline = (headline: HandoffHeadline) => {
    setPicks((current) => current?.some((pick) => pick.id === headline.id) ? current : [...(current ?? []), {
      id: headline.id, title: headline.title, sourceName: headline.sourceName,
      score: 0, reason: 'Added during banking coverage review', alsoSee: [],
    }]);
    setChosen((current) => new Set([...current, headline.id]));
  };

  const fail = (title: string, error: unknown) => showToast.error(title, error instanceof Error ? error.message : 'Unknown error');

  const readPickReply = (text: string) => {
    try {
      const parsed = readPicks(text, headlines, added);
      setPicks(parsed.picks);
      setSkippedPicks(parsed.skipped);
      setChosen(new Set(parsed.picks.map((pick) => pick.id)));
      setResult(null);
    } catch (error) { setPicks(null); fail('Could not read the picks', error); }
  };

  const downloadStories = async (part: number) => {
    const all = (picks ?? []).filter((pick) => chosen.has(pick.id));
    const list = all.slice(part * batch, (part + 1) * batch);
    const byId = new Map(headlines.map((item) => [item.id, item]));
    const items: WriteItem[] = [];
    let next = 0;
    let done = 0;
    setPreparing(`Reading articles… 0 of ${list.length}`);
    // A few articles at a time; an article that cannot be read falls back to its short summary.
    const worker = async () => {
      while (next < list.length) {
        const pick = list[next++]!;
        const headline = byId.get(pick.id)!;
        let text = headline.summary;
        try { text = (await getSourceText(headline.url)).text || text; } catch { /* keep the summary */ }
        items.push({ id: pick.id, title: headline.title, sourceName: headline.sourceName, text });
        setPreparing(`Reading articles… ${++done} of ${list.length}`);
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    setPreparing('');
    save(`stories-for-ai-${date}${all.length > batch ? `-part${part + 1}` : ''}.txt`, buildWriteRequest(date, list.map((pick) => items.find((item) => item.id === pick.id)!), withTranslations));
    const unread = items.filter((item) => !item.text).length;
    showToast.success('Downloaded', unread ? `${unread} articles had no text, so Gemini will write those from the headline only.` : all.length > batch ? `Part ${part + 1} of ${Math.ceil(all.length / batch)}. Give it to Gemini, add its stories in step 3, then download the next part.` : 'Give this file to Gemini, then bring its reply to step 3.');
  };

  const readStories = async (text: string) => {
    try {
      const parsed = readHandoff(text, headlines, added);
      // Picture links from the AI are checked in this browser; ones that do not load are dropped.
      const checked = await checkPictures(parsed.stories);
      parsed.stories = checked.stories;
      parsed.warnings = [...parsed.warnings, ...checked.warnings];
      setResult(parsed);
      if (parsed.stories.length === 0) showToast.error('Nothing to add', 'No story in the reply matched a headline on this day.');
    } catch (error) { setResult(null); fail('Could not read the reply', error); }
  };

  const add = () => {
    if (!result) return;
    onAdd(result.stories);
    showToast.success(`${result.stories.length} stories added`, 'Check each one, then save the draft.');
    setResult(null);
  };

  return <div className="space-y-3 rounded-md border p-3">
    <p className="text-sm font-semibold">Use Gemini (or any AI app) to prepare the day</p>

    <div className="space-y-2">
      <p className="text-xs font-semibold text-muted-foreground">Step 1. Choose the news</p>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" disabled={headlines.length === 0} onClick={() => save(`headlines-for-ai-${date}.txt`, buildPickRequest(date, headlines, count, added))}><Download className="mr-2 h-4 w-4" />Download headlines</Button>
        <select aria-label="How many stories to ask for" className="h-8 rounded-md border bg-background px-2 text-sm" value={count} onChange={(event) => setCount(Number(event.target.value))}>
          <option value={0}>Gemini decides how many</option>
          {[15, 25, 40, 60].map((value) => <option key={value} value={value}>Pick {value}</option>)}
        </select>
        <span className="text-xs text-muted-foreground">Give the file to Gemini. It replies with the stories worth covering.</span>
      </div>
      <Pick label="Upload Gemini's picks" accept=".json,.txt,.md,application/json,text/plain" disabled={disabled} onText={readPickReply} />
    </div>

    {bankingSources?.length || bankingOmissions.length ? <div className="space-y-2 rounded-md border border-amber-500/40 p-2 text-xs">
      <p className="font-semibold">Banking coverage before export</p>
      {bankingSources?.length ? <details>
        <summary>{checkedCount} of {bankingSources.length} official-source searches completed for this date</summary>
        <ul className="space-y-1 pt-1">
          {bankingSources.map((source) => <li key={source.key}>
            <a href={source.page} target="_blank" rel="noopener noreferrer" className="underline">{source.label}</a>
            {' · '}{source.status === 'success' ? (source.count ? `${source.count} leads` : 'No dated leads returned')
              : source.status === 'failed' ? 'Search failed' : 'No completed search recorded'}
          </li>)}
        </ul>
      </details> : null}
      {bankingOmissions.length ? <><p>{bankingOmissions.length} potentially important banking headlines are not selected. Verify the source before including them.</p>
        <ul className="max-h-56 space-y-2 overflow-y-auto">
          {bankingOmissions.map((headline) => <li key={headline.id} className="flex items-center justify-between gap-2">
            <span><a href={headline.url} target="_blank" rel="noopener noreferrer" className="underline">{headline.title}</a><br />{headline.bankingReview}</span>
            <Button size="sm" variant="outline" disabled={disabled || Boolean(preparing)} onClick={() => includeBankingHeadline(headline)}>Include</Button>
          </li>)}
        </ul></> : <p>No unselected banking leads were flagged in the loaded headlines. This does not prove the day is complete.</p>}
    </div> : null}

    {picks ? <div className="space-y-2">
      <p className="text-xs font-semibold text-muted-foreground">Step 2. Check the picks, then get the writing file</p>
      <ul className="max-h-64 divide-y overflow-y-auto text-sm">
        {picks.map((pick) => <li key={pick.id} className="flex items-start gap-2 py-1.5">
          <input type="checkbox" className="mt-1" aria-label={`Include: ${pick.title}`} checked={chosen.has(pick.id)} onChange={(event) => setChosen((current) => { const copy = new Set(current); if (event.target.checked) copy.add(pick.id); else copy.delete(pick.id); return copy; })} />
          <span className="mt-0.5 w-7 shrink-0 rounded bg-muted text-center text-xs font-semibold">{pick.score || '–'}</span>
          <span className="min-w-0 flex-1"><span className="block">{pick.title}</span><span className="block text-xs text-muted-foreground">{pick.reason} · {pick.sourceName}</span></span>
        </li>)}
      </ul>
      {skippedPicks.length > 0 ? <p className="text-xs text-muted-foreground">{skippedPicks.length} entries were left out. {skippedPicks.slice(0, 2).join('; ')}{skippedPicks.length > 2 ? '…' : ''}</p> : null}
      <div className="space-y-1.5 text-xs">
        <label className="flex items-start gap-2">
          <input type="checkbox" className="mt-0.5" checked={withTranslations} onChange={(event) => setWithTranslations(event.target.checked)} />
          <span>Ask Gemini for Hindi and Punjabi too. Untick for English only: much shorter replies, then translate with <strong>Translate all with AI</strong> in the panel.</span>
        </label>
        <label className="flex items-center gap-2">
          <span>Stories per file</span>
          <select className="rounded-md border bg-background px-2 py-1" aria-label="Stories per file" value={batch} onChange={(event) => setBatch(Number(event.target.value))}>
            {BATCH_OPTIONS.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
          <span className="text-muted-foreground">Use fewer if Gemini fails; task mode can often take more.</span>
        </label>
      </div>
      {chosen.size > batch ? <p className="text-xs text-muted-foreground">{chosen.size} stories is a lot for one reply, so the writing is split into files of up to {batch}. Do one file at a time: Gemini, then step 3, then the next.</p> : null}
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: Math.max(1, Math.ceil(chosen.size / batch)) }, (_, part) => <Button key={part} size="sm" disabled={disabled || chosen.size === 0 || Boolean(preparing)} onClick={() => void downloadStories(part)}>
          {preparing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
          {preparing || (chosen.size > batch ? `Part ${part + 1} of ${Math.ceil(chosen.size / batch)} (${Math.min(batch, chosen.size - part * batch)} stories)` : `Download ${chosen.size} stories for Gemini to write`)}
        </Button>)}
      </div>
    </div> : null}

    <div className="space-y-2">
      <p className="text-xs font-semibold text-muted-foreground">Step 3. Bring the finished stories back</p>
      <Pick label="Upload Gemini's stories" accept=".json,.txt,.md,application/json,text/plain" disabled={disabled} onText={readStories} />
    </div>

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
