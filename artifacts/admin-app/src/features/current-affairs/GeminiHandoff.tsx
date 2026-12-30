import { useRef, useState, type ReactNode } from 'react';
import { Download, Loader2, Upload } from 'lucide-react';

import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { editorialCoverage, readCoverageSkips, writeCoverageSkips } from '@/features/current-affairs/editorial-handoff';
import { checkPictures } from '@/features/current-affairs/picture-check';
import {
  buildOneRoundRequest, buildPickRequest, buildWriteRequest, mergeResults, readHandoff, readOneRoundReply, readPicks, BATCH_OPTIONS, DEFAULT_BATCH, type HandoffHeadline, type HandoffResult, type Picked, type WriteItem,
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

export type HandoffMode = 'one' | 'two';
const MODE_KEY = 'examtree.gemini-handoff-mode.v1';
const readMode = (): HandoffMode => { try { return window.localStorage.getItem(MODE_KEY) === 'two' ? 'two' : 'one'; } catch { return 'one'; } };

/**
 * Work with an outside AI (the Gemini app, say). One round by default: one file has Gemini choose the news and
 * write the stories, and its replies come straight back. Two rounds lets the editor check Gemini's picks first and
 * sends the full article text of each pick for the writing.
 */
export function GeminiHandoff({ date, headlines, coverageSources, added, disabled, onAdd }: {
  date: string; headlines: HandoffHeadline[]; coverageSources?: BankingSourceCheck[]; added: ReadonlySet<string>; disabled: boolean; onAdd: (stories: Story[]) => void;
}) {
  const acknowledgedCoverage = useRef('');
  const [count, setCount] = useState(0);
  const [withTranslations, setWithTranslations] = useState(true);
  const [batch, setBatch] = useState<number>(DEFAULT_BATCH);
  const [picks, setPicks] = useState<Picked[] | null>(null);
  const [skippedPicks, setSkippedPicks] = useState<string[]>([]);
  const [chosen, setChosen] = useState<Set<string>>(new Set());
  const [preparing, setPreparing] = useState('');
  const [result, setResult] = useState<HandoffResult | null>(null);
  const [mode, setModeState] = useState<HandoffMode>(readMode);
  const [roundRead, setRoundRead] = useState(false);
  const setMode = (next: HandoffMode) => { setModeState(next); try { window.localStorage.setItem(MODE_KEY, next); } catch { /* keep it for this visit */ } };

  const [skipped, setSkipped] = useState<Set<string>>(() => readCoverageSkips(date));
  const [skipPersisted, setSkipPersisted] = useState(true);
  const review = editorialCoverage(headlines, added, chosen, skipped);
  const unpickedCount = review.filter((item) => item.status === 'needs_review').length;
  const deliberatelySkipped = new Set(review.filter((item) => item.status === 'skipped').flatMap((item) => item.headlines.map((headline) => headline.id)));
  const exportExclusions = new Set([...added, ...headlines.filter((item) => deliberatelySkipped.has(item.id)).map((item) => item.url)]);
  const checkedCount = coverageSources?.filter((source) => source.status === 'success').length ?? 0;
  const updateSkip = (keys: string[], skip: boolean) => {
    const next = new Set(skipped);
    for (const key of keys) { if (skip) next.add(key); else next.delete(key); }
    setSkipped(next);
    setSkipPersisted(writeCoverageSkips(date, next));
  };

  const includePriorityHeadline = (headline: HandoffHeadline, keys: string[]) => {
    updateSkip(keys, false);
    setPicks((current) => current?.some((pick) => pick.id === headline.id) ? current : [...(current ?? []), {
      id: headline.id, title: headline.title, sourceName: headline.sourceName,
      score: 0, reason: 'Added during priority coverage review', alsoSee: [],
    }]);
    setChosen((current) => new Set([...current, headline.id]));
  };

  const urlOf = new Map(headlines.map((item) => [item.id, item.url]));
  const readyUrls = new Set(result?.stories.map((story) => story.url) ?? []);
  // One round: picks Gemini has not written yet (none on the desk and none waiting to be added).
  const unwritten = (picks ?? []).filter((pick) => chosen.has(pick.id) && !added.has(urlOf.get(pick.id) ?? '') && !readyUrls.has(urlOf.get(pick.id) ?? ''));
  const showPicks = mode === 'two' ? Boolean(picks) : roundRead && unwritten.length > 0;

  /** Asks once per state of the coverage review before an export goes out with open priority leads or failed checks. */
  const coverageOk = (needsReviewIds: string[]) => {
    const incompleteChecks = (coverageSources ?? []).filter((source) => source.status !== 'success');
    const coverageKey = JSON.stringify([needsReviewIds, incompleteChecks.map((source) => [source.key, source.status])]);
    if ((needsReviewIds.length || incompleteChecks.length) && acknowledgedCoverage.current !== coverageKey) {
      const proceed = window.confirm(needsReviewIds.length
        ? `Priority coverage: ${needsReviewIds.length} still need review; ${incompleteChecks.length} source checks are incomplete. Continue with this download anyway?`
        : `Priority coverage: ${incompleteChecks.length} source checks are incomplete. Continue with this download anyway?`);
      if (!proceed) return false;
      acknowledgedCoverage.current = coverageKey;
    }
    return true;
  };

  const downloadOneRound = () => {
    // Gemini itself reviews the flagged priority leads in this file, so only unfinished source checks are asked about here.
    if (!coverageOk([])) return;
    save(`news-for-ai-${date}.txt`, buildOneRoundRequest(date, headlines, { count, skipUrls: exportExclusions, include: chosen, withTranslations, batch }));
    showToast.success('Downloaded', `Give this file to Gemini. It picks the news and writes up to ${batch} stories per reply; type next in the same chat for more, and bring each reply back here.`);
  };

  const readRoundReply = async (text: string) => {
    try {
      const parsed = readOneRoundReply(text, headlines, added);
      if (parsed.picks) {
        const { picks: newPicks, skipped: left } = parsed.picks;
        setPicks((current) => [...(current ?? []).filter((pick) => !newPicks.some((other) => other.id === pick.id)), ...newPicks].sort((a, b) => b.score - a.score));
        setSkippedPicks(left);
        setChosen((current) => new Set([...current, ...newPicks.filter((pick) => !deliberatelySkipped.has(pick.id)).map((pick) => pick.id)]));
      }
      setRoundRead(true);
      if (parsed.stories.stories.length || parsed.stories.skipped.length) await showStories(parsed.stories);
      else if (parsed.picks) showToast.success('Picks read', 'This reply has no stories yet. Ask Gemini to write them, then bring that reply here.');
    } catch (error) { fail('Could not read the reply', error); }
  };

  const fail = (title: string, error: unknown) => showToast.error(title, error instanceof Error ? error.message : 'Unknown error');

  const readPickReply = (text: string) => {
    try {
      const parsed = readPicks(text, headlines, added);
      setPicks(parsed.picks);
      setSkippedPicks(parsed.skipped);
      setChosen(new Set(parsed.picks.filter((pick) => !deliberatelySkipped.has(pick.id)).map((pick) => pick.id)));
      setResult(null);
    } catch (error) { setPicks(null); fail('Could not read the picks', error); }
  };

  const downloadStories = async (part: number) => {
    if (!coverageOk(review.filter((item) => item.status === 'needs_review').map((item) => item.headline.id))) return;
    // One round only tops up what Gemini has not written yet, so the next file always starts at the first of those.
    const all = mode === 'one' ? unwritten : (picks ?? []).filter((pick) => chosen.has(pick.id));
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
    const back = mode === 'one' ? 'step 2' : 'step 3';
    showToast.success('Downloaded', unread ? `${unread} articles had no text, so Gemini will write those from the headline only.` : all.length > batch ? (mode === 'one' ? `The first ${list.length} of ${all.length}. Give it to Gemini, add its stories in ${back}, then download again for the rest.` : `Part ${part + 1} of ${Math.ceil(all.length / batch)}. Give it to Gemini, add its stories in step 3, then download the next part.`) : `Give this file to Gemini, then bring its reply to ${back}.`);
  };

  const showStories = async (parsed: HandoffResult) => {
    // Picture links from the AI are checked in this browser; ones that do not load are dropped.
    const checked = await checkPictures(parsed.stories);
    const next = { ...parsed, stories: checked.stories, warnings: [...parsed.warnings, ...checked.warnings] };
    setResult((current) => mergeResults(current, next));
    if (next.stories.length === 0) showToast.error('Nothing to add', 'No story in the reply matched a headline on this day.');
  };

  const readStories = async (text: string) => {
    try { await showStories(readHandoff(text, headlines, added)); } catch (error) { fail('Could not read the reply', error); }
  };

  const add = () => {
    if (!result) return;
    onAdd(result.stories);
    const left = mode === 'one' ? unwritten.length : 0;
    showToast.success(`${result.stories.length} stories added`, left ? `Check each one, then save the draft. ${left} picks still to write: type next in Gemini and bring that reply here.` : 'Check each one, then save the draft.');
    setResult(null);
  };

  return <div className="space-y-3 rounded-md border p-3">
    <p className="text-sm font-semibold">Use Gemini (or any AI app) to prepare the day</p>

    <div role="radiogroup" aria-label="How to work with Gemini" className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
      <label className="flex items-center gap-1.5"><input type="radio" name={`handoff-mode-${date}`} checked={mode === 'one'} onChange={() => setMode('one')} />One round: Gemini picks and writes</label>
      <label className="flex items-center gap-1.5"><input type="radio" name={`handoff-mode-${date}`} checked={mode === 'two'} onChange={() => setMode('two')} />Two rounds: check the picks first, then Gemini writes from the full articles</label>
    </div>

    {mode === 'one' ? <div className="space-y-2">
      <p className="text-xs font-semibold text-muted-foreground">Step 1. Give Gemini the day's news</p>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" disabled={headlines.length === 0} onClick={downloadOneRound}><Download className="mr-2 h-4 w-4" />Download news for Gemini</Button>
        <select aria-label="How many stories to ask for" className="h-8 rounded-md border bg-background px-2 text-sm" value={count} onChange={(event) => setCount(Number(event.target.value))}>
          <option value={0}>Gemini decides how many</option>
          {[15, 25, 40, 60].map((value) => <option key={value} value={value}>Pick {value}</option>)}
        </select>
      </div>
      <div className="space-y-1.5 text-xs">
        <label className="flex items-start gap-2">
          <input type="checkbox" className="mt-0.5" checked={withTranslations} onChange={(event) => setWithTranslations(event.target.checked)} />
          <span>Ask Gemini for Hindi and Punjabi too. Untick for English only: much shorter replies, then translate with <strong>Translate all with AI</strong> in the panel.</span>
        </label>
        <label className="flex items-center gap-2">
          <span>Stories per reply</span>
          <select className="rounded-md border bg-background px-2 py-1" aria-label="Stories per reply" value={batch} onChange={(event) => setBatch(Number(event.target.value))}>
            {BATCH_OPTIONS.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
          <span className="text-muted-foreground">Use fewer if Gemini fails; task mode can often take more.</span>
        </label>
      </div>
      <p className="text-xs text-muted-foreground">Gemini chooses the news and writes the first {batch} stories in one reply. If it chose more, type <strong>next</strong> in the same Gemini chat and bring each reply here. It writes from each article's link where it can open it, otherwise from the summary.</p>
    </div> : <div className="space-y-2">
      <p className="text-xs font-semibold text-muted-foreground">Step 1. Choose the news</p>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" disabled={headlines.length === 0} onClick={() => save(`headlines-for-ai-${date}.txt`, buildPickRequest(date, headlines, count, exportExclusions))}><Download className="mr-2 h-4 w-4" />Download headlines</Button>
        <select aria-label="How many stories to ask for" className="h-8 rounded-md border bg-background px-2 text-sm" value={count} onChange={(event) => setCount(Number(event.target.value))}>
          <option value={0}>Gemini decides how many</option>
          {[15, 25, 40, 60].map((value) => <option key={value} value={value}>Pick {value}</option>)}
        </select>
        <span className="text-xs text-muted-foreground">Give the file to Gemini. It replies with the stories worth covering.</span>
      </div>
      <Pick label="Upload Gemini's picks" accept=".json,.txt,.md,application/json,text/plain" disabled={disabled} onText={readPickReply} />
    </div>}

    {coverageSources?.length || review.length ? <section aria-label="Priority coverage before export" className="space-y-2 rounded-md border border-amber-500/40 p-2 text-xs">
      <p className="font-semibold">Priority coverage before export</p>
      {coverageSources?.length ? <>
        <p>{checkedCount} of {coverageSources.length} source checks completed for this edition.
          {coverageSources.filter((source) => source.status === 'failed').map((source) => <span key={source.key}> {source.label}: failed.</span>)}
          {coverageSources.some((source) => source.status === 'unavailable') ? ' Some searches were unavailable.' : ''}
        </p>
        <details>
          <summary>Source checks and official links</summary>
          <ul className="space-y-1 pt-1">
            {coverageSources.map((source) => <li key={source.key}>
              <a href={source.page} target="_blank" rel="noopener noreferrer" className="underline">{source.label}</a>
              {' · '}{source.status === 'success' ? (source.count ? `${source.count} leads` : 'No dated leads returned')
                : source.status === 'failed' ? 'Check failed' : source.status === 'unavailable' ? 'Search not configured' : 'No completed check recorded'}
            </li>)}
          </ul>
        </details>
      </> : null}
      <p>{unpickedCount} need review · {review.filter((item) => item.status === 'picked').length} picked · {review.filter((item) => item.status === 'skipped').length} deliberately skipped</p>
      {!skipPersisted ? <p>Skips could not be saved in this browser. They apply only until you reload.</p> : <p>Skips are saved on this browser for this edition only.</p>}
      {review.length ? <ul className="max-h-64 space-y-2 overflow-y-auto">
        {[...review].sort((a, b) => Number(b.status === 'needs_review') - Number(a.status === 'needs_review')).map(({ headline, headlines: group, keys, status }) => <li key={headline.id} className="flex flex-wrap items-center justify-between gap-2 border-t pt-1.5">
          <span><a href={headline.url} target="_blank" rel="noopener noreferrer" className="underline">{headline.title}</a><br />
            {headline.priorityReview ?? headline.bankingReview} · <strong>{status === 'picked' ? 'Picked' : status === 'skipped' ? 'Deliberately skipped' : 'Needs review'}</strong>
            {group.length > 1 ? ` · ${group.length} matching releases` : ''}
          </span>
          {status === 'needs_review' ? <span className="flex gap-1">
            <Button size="sm" variant="outline" disabled={disabled || Boolean(preparing)} onClick={() => includePriorityHeadline(headline, keys)}>Include</Button>
            <Button size="sm" variant="ghost" disabled={disabled || Boolean(preparing)} onClick={() => updateSkip(keys, true)}>Skip</Button>
          </span> : status === 'skipped' ? <Button size="sm" variant="ghost" disabled={disabled || Boolean(preparing)} onClick={() => updateSkip(keys, false)}>Restore</Button> : null}
        </li>)}
      </ul> : <p>No priority leads were flagged in the loaded headlines. This does not prove the day is complete.</p>}
    </section> : null}

    {showPicks ? <div className="space-y-2">
      {mode === 'one'
        ? <p className="text-xs font-semibold text-muted-foreground">Gemini picked {picks?.length ?? 0}. {unwritten.length} still to write: type next in Gemini, or get a writing file with the full articles</p>
        : <p className="text-xs font-semibold text-muted-foreground">Step 2. Check the picks, then get the writing file</p>}
      <ul className="max-h-64 divide-y overflow-y-auto text-sm">
        {(picks ?? []).map((pick) => <li key={pick.id} className="flex items-start gap-2 py-1.5">
          <input type="checkbox" className="mt-1" aria-label={`Include: ${pick.title}`} checked={chosen.has(pick.id)} onChange={(event) => { const checked = event.target.checked; const row = review.find((item) => item.headlines.some((candidate) => candidate.id === pick.id)); if (checked && row?.status === 'skipped') updateSkip(row.keys, false); setChosen((current) => { const copy = new Set(current); if (checked) copy.add(pick.id); else copy.delete(pick.id); return copy; }); }} />
          <span className="mt-0.5 w-7 shrink-0 rounded bg-muted text-center text-xs font-semibold">{pick.score || '–'}</span>
          <span className="min-w-0 flex-1"><span className="block">{pick.title}</span><span className="block text-xs text-muted-foreground">{pick.reason} · {pick.sourceName}</span></span>
        </li>)}
      </ul>
      {skippedPicks.length > 0 ? <p className="text-xs text-muted-foreground">{skippedPicks.length} entries were left out. {skippedPicks.slice(0, 2).join('; ')}{skippedPicks.length > 2 ? '…' : ''}</p> : null}
      {mode === 'two' ? <>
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
      </> : null}
      {mode === 'two' ? <>
        {chosen.size > batch ? <p className="text-xs text-muted-foreground">{chosen.size} stories is a lot for one reply, so the writing is split into files of up to {batch}. Do one file at a time: Gemini, then step 3, then the next.</p> : null}
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: Math.max(1, Math.ceil(chosen.size / batch)) }, (_, part) => <Button key={part} size="sm" disabled={disabled || chosen.size === 0 || Boolean(preparing)} onClick={() => void downloadStories(part)}>
            {preparing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
            {preparing || (chosen.size > batch ? `Part ${part + 1} of ${Math.ceil(chosen.size / batch)} (${Math.min(batch, chosen.size - part * batch)} stories)` : `Download ${chosen.size} stories for Gemini to write`)}
          </Button>)}
        </div>
      </> : <Button size="sm" variant="outline" disabled={disabled || unwritten.length === 0 || Boolean(preparing)} onClick={() => void downloadStories(0)}>
        {preparing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
        {preparing || `Writing file for the next ${Math.min(batch, unwritten.length)} of ${unwritten.length}`}
      </Button>}
    </div> : null}

    <div className="space-y-2">
      {mode === 'one' ? <>
        <p className="text-xs font-semibold text-muted-foreground">Step 2. Bring Gemini's replies back</p>
        <Pick label="Upload Gemini's reply" accept=".json,.txt,.md,application/json,text/plain" disabled={disabled} onText={(text) => void readRoundReply(text)} />
      </> : <>
        <p className="text-xs font-semibold text-muted-foreground">Step 3. Bring the finished stories back</p>
        <Pick label="Upload Gemini's stories" accept=".json,.txt,.md,application/json,text/plain" disabled={disabled} onText={(text) => void readStories(text)} />
      </>}
    </div>

    {result ? <div className="space-y-2 text-sm">
      <p className="font-medium">{result.stories.length} stories ready to add{result.skipped.length ? `, ${result.skipped.length} left out` : ''}.</p>
      {result.stories.length > 0 ? <ul className="list-disc pl-5 text-xs">{result.stories.map((story) => <li key={story.id}>{story.title}</li>)}</ul> : null}
      {result.warnings.length > 0 ? <div className="rounded-md bg-amber-50 p-2 text-xs text-amber-900 dark:bg-amber-950 dark:text-amber-200">
        <p className="font-medium">Check these after adding:</p>
        <ul className="list-disc pl-4">{result.warnings.slice(0, 30).map((note) => <li key={note}>{note}</li>)}</ul>
      </div> : null}
      {mode === 'one' && unpickedCount > 0 ? <p className="text-xs">{unpickedCount} priority leads were not picked. Review them in the priority coverage box above; Include adds them to the writing file.</p> : null}
      {result.skipped.length > 0 ? <ul className="list-disc pl-5 text-xs text-muted-foreground">{result.skipped.map((note) => <li key={note}>{note}</li>)}</ul> : null}
      <div className="flex gap-2">
        <Button size="sm" disabled={disabled || result.stories.length === 0} onClick={add}>Add {result.stories.length} stories to the desk</Button>
        <Button size="sm" variant="ghost" onClick={() => setResult(null)}>Cancel</Button>
      </div>
    </div> : null}
  </div>;
}
