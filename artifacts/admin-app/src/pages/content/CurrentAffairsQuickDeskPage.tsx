import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, Copy, History, Loader2, Newspaper, Plus, RefreshCw, Save, Send, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

import { PageHeader } from '@/components/shared/PageHeader';
import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CurrentAffairsTabs } from '@/features/current-affairs/CurrentAffairsTabs';
import { AiModelSettings } from '@/features/current-affairs/AiModelSettings';
import { TranslateAll } from '@/features/current-affairs/TranslateAll';
import { AiPick } from '@/features/current-affairs/AiPick';
import { GeminiHandoff } from '@/features/current-affairs/GeminiHandoff';
import { DraftAll } from '@/features/current-affairs/DraftAll';
import { QuickDeskStoryCard } from '@/features/current-affairs/QuickDeskStoryCard';
import {
  LANGUAGE_NAMES, allowsReuse, changeDesk, emptyStory, fetchQuickDeskFeeds, getHistory, getQuickDesk, getRevision,
  type DeskAction, type HistoryEntry, type Language, type QuickDesk, type Stage, type Story,
} from '@/features/current-affairs/quick-desk-api';
import { notPicked, staleFetch } from '@/features/current-affairs/quick-desk-warnings';
import { TAGS, suggestTags, tagLabel } from '@/features/current-affairs/quick-desk-tags';
import { needsDraft } from '@/features/current-affairs/local-ai-batch';
import { CATEGORIES, inCategory, type CategoryKey } from '@/features/current-affairs/quick-desk-categories';
import { useAdminPermissions } from '@/integrations/AdminPermissionContext';

const todayInIndia = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
const draftStorageKey = (date: string) => `examtree.quick-desk.v2.${date}`;
const STAGES: Stage[] = ['draft', 'review', 'approved', 'published'];
const STAGE_NAMES: Record<Stage, string> = { draft: 'Draft', review: 'Review', approved: 'Approved', published: 'Published' };
const languageCodes = (languages: Language[]) => languages.map((language) => language.toUpperCase()).join(', ');

// The browser keeps unsaved edits as a backup, tied to the revision they started from.
function readLocalDraft(date: string, revision: number): Story[] | null {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(draftStorageKey(date)) ?? 'null') as { revision?: number; stories?: Story[] } | null;
    return parsed?.revision === revision && Array.isArray(parsed.stories) ? parsed.stories : null;
  } catch { return null; }
}

function writeLocalDraft(date: string, draft: { revision: number; stories: Story[] } | null) {
  try {
    if (draft) window.localStorage.setItem(draftStorageKey(date), JSON.stringify(draft));
    else window.localStorage.removeItem(draftStorageKey(date));
  } catch { /* The browser backup is only a convenience. */ }
}

export function CurrentAffairsQuickDeskPage() {
  const { hasPermission } = useAdminPermissions();
  const canEdit = hasPermission('content.questions.update');
  const canPublish = hasPermission('content.questions.publish');
  const [date, setDate] = useState(todayInIndia);
  const [desk, setDesk] = useState<QuickDesk | null>(null);
  // `revision` is what the editor's stories are based on; saving is refused if it is outdated.
  const [editor, setEditor] = useState<{ date: string; stories: Story[]; dirty: boolean; revision: number }>({ date: '', stories: [], dirty: false, revision: 0 });
  const [history, setHistory] = useState<HistoryEntry[] | null>(null);
  const [search, setSearch] = useState('');
  const [showHidden, setShowHidden] = useState(false);
  const [source, setSource] = useState('');
  const [category, setCategory] = useState<CategoryKey | ''>('');
  const [tag, setTag] = useState('');
  const [busy, setBusy] = useState<DeskAction | 'fetch' | null>(null);
  const [drafting, setDrafting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const latest = useRef(0);
  const { stories, dirty, revision } = editor;

  // Reloading headlines must never overwrite stories the admin is editing.
  const load = useCallback(async (replaceStories: boolean) => {
    const request = ++latest.current;
    try {
      const result = await getQuickDesk(date);
      if (request !== latest.current) return;
      setDesk(result);
      setError(null);
      if (replaceStories) {
        const local = readLocalDraft(date, result.revision);
        // Stories saved before a field existed (tags, background) must not crash the page.
        const complete = (list: Story[]) => list.map((story) => ({ ...emptyStory(), ...story, tags: { ...emptyStory().tags, ...story.tags }, categories: story.categories ?? [] }));
        setEditor({ date, stories: complete(local ?? result.stories), dirty: Boolean(local), revision: result.revision });
        setHistory(null);
      }
    } catch (caught) {
      if (request === latest.current) setError(caught instanceof Error ? caught.message : 'Unable to load this date.');
    }
  }, [date]);

  useEffect(() => { setDesk(null); setEditor({ date: '', stories: [], dirty: false, revision: 0 }); setHistory(null); void load(true); }, [load]);
  useEffect(() => { if (editor.dirty) writeLocalDraft(editor.date, { revision: editor.revision, stories: editor.stories }); }, [editor]);

  const change = (next: (current: Story[]) => Story[]) => setEditor((current) => ({ ...current, stories: next(current.stories), dirty: true }));
  const move = (index: number, step: -1 | 1) => change((current) => {
    const next = [...current];
    [next[index], next[index + step]] = [next[index + step]!, next[index]!];
    return next;
  });

  const fail = (caught: unknown) => showToast.error('Action failed', caught instanceof Error ? caught.message : 'Unknown error');

  /** Saves any pending edits first, then performs the requested workflow step. */
  const act = async (action: DeskAction, extra: { language?: Language; comment?: string } = {}) => {
    setBusy(action);
    let base = revision;
    let saveRefused = dirty && action !== 'unpublish';
    try {
      if (dirty && action !== 'unpublish') {
        base = (await changeDesk('save', { date, revision: base, stories })).revision;
        saveRefused = false;
        writeLocalDraft(date, null);
        // Keep the editor in step even if the next step is refused.
        setEditor((current) => ({ ...current, dirty: false, revision: base }));
      }
      if (action !== 'save') {
        const next = (await changeDesk(action, { date, revision: base, ...extra })).revision;
        if (dirty && action === 'unpublish') writeLocalDraft(date, { revision: next, stories });
      }
      await load(true);
      showToast.success({ save: 'Draft saved', submit: 'Sent to review', return: 'Returned to draft', approve: 'Approved', publish: 'Published to students', unpublish: 'Unpublished' }[action]);
    } catch (caught) {
      fail(caught);
      if (!saveRefused) await load(true);
    } finally { setBusy(null); }
  };

  const stage = desk?.stage ?? 'draft';
  const approved = desk?.approved ?? [];
  const published = desk?.published ?? [];
  const needsPublish = dirty || stage !== 'published' || approved.join() !== published.join();
  const idle = busy === null && !drafting;
  const summaries = new Set((desk?.headlines ?? []).flatMap((item) => [item, ...item.duplicates]).map((item) => item.summary ?? '').filter(Boolean));
  const added = new Set(stories.map((item) => item.url).filter(Boolean));
  const missing = notPicked(desk?.headlines ?? [], added);
  const stale = staleFetch(desk?.lastFetchedAt);
  const matches = (item: QuickDesk['headlines'][number], key: CategoryKey | '') =>
    !key || [item, ...item.duplicates].some((story) => inCategory(story, key));
  const inChosen = (desk?.headlines ?? []).filter((item) => matches(item, category));
  const sources = [...new Set(inChosen.flatMap((item) => [item, ...item.duplicates]
    .filter((story) => !category || inCategory(story, category)).map((story) => story.sourceName)))].sort();
  const query = search.trim().toLowerCase();
  const visible = inChosen.filter((item) =>
    (!source || [item, ...item.duplicates].some((story) => story.sourceName === source)) && (!query || item.title.toLowerCase().includes(query))
    && (!tag || suggestTags(item.title, item.summary).includes(tag)));
  const chips = [{ key: '' as const, label: 'All' }, ...CATEGORIES]
    .map((chip) => ({ ...chip, count: (desk?.headlines ?? []).filter((item) => matches(item, chip.key)).length }))
    .filter((chip) => !chip.key || chip.count > 0 || chip.key === category);
  const spin = (kind: typeof busy, icon: ReactNode) => busy === kind ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : icon;

  const copyText = async () => {
    const text = [`Current Affairs ${date}`, ...stories.map((item, index) =>
      [`${index + 1}. ${item.title}`, item.note, item.url].filter(Boolean).join('\n'))].join('\n\n');
    try { await navigator.clipboard.writeText(text); showToast.success('Copied'); }
    catch { showToast.error('Copy failed', 'Your browser blocked clipboard access.'); }
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Current Affairs"
        description="Pick headlines, add your note, publish to students."
        icon={<Newspaper className="h-5 w-5" />}
        actions={<Input type="date" aria-label="Date" value={date} max={todayInIndia()} disabled={!idle} onChange={(event) => event.target.value && setDate(event.target.value)} className="w-[160px]" />}
      />
      <CurrentAffairsTabs />
      {stale ? <p role="alert" className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm">{stale}</p> : null}
      {error ? <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">{error} <button className="underline" onClick={() => void load(desk === null)}>Retry</button></div> : null}
      {!desk && !error ? <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</p> : null}

      {desk ? <div className="grid items-start gap-4 lg:grid-cols-2">
        <Card><CardContent className="space-y-3 p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-semibold">Headlines ({visible.length})</h2>
            <Button size="sm" variant="outline" disabled={!canEdit || !idle} onClick={() => {
              setBusy('fetch');
              fetchQuickDeskFeeds(date).then(async (result) => {
                await load(false);
                showToast.success(`${result.created} new headlines`, result.failed ? `${result.failed} source(s) failed. See Sources.` : undefined);
              }).catch(fail).finally(() => setBusy(null));
            }}>{spin('fetch', <RefreshCw className="mr-2 h-4 w-4" />)}{date === todayInIndia() ? 'Fetch latest' : 'Fetch this date'}</Button>
          </div>
          <GeminiHandoff key={date} date={date} headlines={(desk?.headlines ?? []).map(({ id, title, url, sourceName, summary, bankingReview, priorityReview, mustInclude, duplicates }) => ({ id, title, url, sourceName, summary, mustInclude: mustInclude ?? duplicates.find((item) => item.mustInclude)?.mustInclude, bankingReview: bankingReview ?? duplicates.find((item) => item.bankingReview)?.bankingReview, priorityReview: priorityReview ?? duplicates.find((item) => item.priorityReview)?.priorityReview, relatedUrls: duplicates.map((item) => item.url) }))} coverageSources={desk?.coverageSources ?? desk?.bankingSources} added={added} disabled={!canEdit || !idle}
            onAdd={(incoming) => change((current) => [...current, ...incoming.filter((item) => !current.some((story) => story.url === item.url))])} />
          <AiPick items={(desk?.headlines ?? []).map(({ id, title, url, sourceName }) => ({ id, title, url, sourceName }))} added={added} disabled={!canEdit || !idle}
            onAdd={(picked) => change((current) => [...current, ...picked.filter((item) => !current.some((story) => story.url === item.url)).map((item) => {
              const lead = (desk?.headlines ?? []).find((headline) => headline.id === item.id);
              return emptyStory({ title: item.title, url: item.url, sourceName: item.sourceName, note: lead && allowsReuse(lead.url) ? lead.summary : '', categories: suggestTags(item.title, lead?.summary ?? '') });
            })])} />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Categories">
            {chips.map((chip) => <Button key={chip.key || 'all'} size="sm" variant={category === chip.key ? 'default' : 'outline'} aria-pressed={category === chip.key}
              onClick={() => { setCategory(chip.key); setSource(''); }}>{chip.label} ({chip.count})</Button>)}
          </div>
          {(desk?.hiddenCount ?? 0) > 0 ? <p className="text-xs text-muted-foreground">
            {desk?.hiddenCount} headlines hidden as unlikely to matter for exams (crime, celebrity, daily chatter).{' '}
            <button type="button" className="underline" onClick={() => setShowHidden((value) => !value)}>{showHidden ? 'Hide them' : 'Review them'}</button>
          </p> : null}
          <div className="flex flex-wrap gap-2">
            <Input aria-label="Search headlines" placeholder="Search headlines" value={search} onChange={(event) => setSearch(event.target.value)} className="min-w-[160px] flex-1" />
            <select aria-label="Source" value={source} onChange={(event) => setSource(event.target.value)} className="h-9 rounded-md border bg-background px-2 text-sm">
              <option value="">All sources</option>
              {sources.map((name) => <option key={name}>{name}</option>)}
            </select>
            <select aria-label="Topic tag" value={tag} onChange={(event) => setTag(event.target.value)} className="h-9 rounded-md border bg-background px-2 text-sm">
              <option value="">All topics</option>
              {TAGS.map((entry) => <option key={entry.key} value={entry.key}>{entry.label.en}</option>)}
            </select>
          </div>
          <ul className="max-h-[55vh] divide-y overflow-y-auto lg:max-h-[65vh]">
            {visible.map((item) => {
              const isAdded = [item, ...item.duplicates].some((story) => added.has(story.url));
              return <li key={item.id} className="flex items-start gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{item.title}</p>
                  {item.summary ? <p className="my-1 text-xs text-muted-foreground">{item.summary}</p> : null}
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground underline">{item.sourceName}</a>{item.publishedTime ? <span className="text-xs text-muted-foreground" title="Published, India time"> · {item.publishedTime.replace(/^0/, '')}</span> : null}
                  {suggestTags(item.title, item.summary).map((key) => <span key={key} className="ml-2 rounded-full border px-2 py-0.5 text-[11px] text-muted-foreground">{tagLabel(key)}</span>)}
                  {item.duplicates.length > 0 ? <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">
                    Same story ×{item.duplicates.length + 1}. Also: {item.duplicates.map((story, index) => <span key={story.id}>{index ? ', ' : ''}<a href={story.url} target="_blank" rel="noopener noreferrer" className="underline">{story.sourceName}</a></span>)}
                  </p> : null}
                </div>
                <Button size="sm" variant={isAdded ? 'ghost' : 'outline'} disabled={!canEdit || !idle || isAdded} aria-label={`Add: ${item.title}`}
                  onClick={() => change((current) => [...current, emptyStory({
                    title: item.title, url: item.url, sourceName: item.sourceName,
                    // Only publishers that allow reuse fill the student-facing note.
                    note: allowsReuse(item.url) ? item.summary : '',
                    categories: suggestTags(item.title, item.summary),
                  })])}>
                  {isAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </Button>
              </li>;
            })}
            {showHidden ? (desk?.hidden ?? []).map((item) => <li key={item.id} className="flex items-start gap-3 py-2.5 opacity-80">
              <div className="min-w-0 flex-1">
                <p className="text-sm">{item.title}</p>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground underline">{item.sourceName}</a>{item.publishedTime ? <span className="text-xs text-muted-foreground" title="Published, India time"> · {item.publishedTime.replace(/^0/, '')}</span> : null}
                <span className="ml-2 rounded-full border px-2 py-0.5 text-[11px] text-muted-foreground">{item.hiddenReason}</span>
              </div>
              <Button size="sm" variant="outline" disabled={!canEdit || !idle} aria-label={`Add anyway: ${item.title}`}
                onClick={() => change((current) => [...current, emptyStory({ title: item.title, url: item.url, sourceName: item.sourceName, note: '', categories: suggestTags(item.title, item.summary) })])}>
                <Plus className="h-4 w-4" />
              </Button>
            </li>) : null}
            {visible.length === 0 ? <li className="py-8 text-center text-sm text-muted-foreground">No headlines for this date. Try Fetch latest.</li> : null}
          </ul>
        </CardContent></Card>

        <Card><CardContent className="space-y-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold">Your post ({stories.length})</h2>
            <div className="flex items-center gap-1">
              <Button size="sm" variant="ghost" disabled={!canEdit || !idle || stories.length === 0} onClick={() => {
                if (window.confirm(`Remove all ${stories.length} stories from this draft? Their headlines go back to the list. Nothing changes for students until you save and publish.`)) change(() => []);
              }}><Trash2 className="mr-1 h-4 w-4" />Clear all</Button>
              <Button size="sm" variant="ghost" disabled={!canEdit || !idle} onClick={() => change((current) => [...current, emptyStory()])}><Plus className="mr-1 h-4 w-4" />Own story</Button>
            </div>
          </div>
          <ol className="flex flex-wrap items-center gap-1 text-xs" aria-label="Stage">
            {STAGES.map((name) => <li key={name} aria-current={name === stage ? 'step' : undefined} className={`rounded-full border px-2.5 py-1 ${name === stage ? 'border-primary bg-primary font-semibold text-primary-foreground' : 'text-muted-foreground'}`}>{STAGE_NAMES[name]}</li>)}
          </ol>
          <p className="text-xs text-muted-foreground">
            {dirty ? 'Unsaved changes. ' : ''}
            {approved.length ? `Approved: ${languageCodes(approved)}. ` : ''}
            {published.length ? `Students see: ${languageCodes(published)}.` : 'Not visible to students.'}
          </p>
          {stories.length === 0 ? <p className="py-6 text-center text-sm text-muted-foreground">Add stories from the headlines.</p> : null}
          <AiModelSettings />
          {/* Keyed by date so one day's results never show under another. */}
          <DraftAll key={date} stories={stories} summaries={summaries} disabled={!canEdit || !idle} onRunning={setDrafting}
            apply={(id, draft) => change((current) => current.map((entry) => entry.id === id && needsDraft(entry, summaries) ? { ...entry, ...draft } : entry))} />
          <TranslateAll key={`t-${date}`} stories={stories} disabled={!canEdit || !idle} onRunning={setDrafting}
            apply={(id, language, text) => change((current) => current.map((entry) => entry.id === id ? { ...entry, translations: { ...entry.translations, [language]: text } } : entry))} />
          <ol className="space-y-3">
            {stories.map((item, index) => <QuickDeskStoryCard key={item.id} story={item} index={index} count={stories.length}
              references={desk.references} aiAvailable={desk.aiAvailable} disabled={!canEdit || !idle}
              update={(update) => change((current) => current.map((entry) => entry.id === item.id ? update(entry) : entry))}
              move={(step) => move(index, step)} remove={() => change((current) => current.filter((entry) => entry.id !== item.id))} />)}
          </ol>
          {missing.length ? <details className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm">
            <summary className="cursor-pointer font-medium">{missing.length} major headline{missing.length === 1 ? '' : 's'} not picked</summary>
            <ul className="mt-2 max-h-64 space-y-1 overflow-y-auto">
              {missing.map((item) => <li key={item.id}><a href={item.url} target="_blank" rel="noopener noreferrer" className="underline">{item.title}</a> <span className="text-xs text-muted-foreground">({item.reason})</span></li>)}
            </ul>
          </details> : null}
          <div className="flex flex-wrap gap-2 border-t pt-3">
            <Button disabled={!canPublish || !idle || stories.length === 0 || !needsPublish} onClick={() => {
              if (window.confirm(`Publish ${date} to students? English is published, plus any approved translation. Unapproved translations are removed from students.`)) void act('publish');
            }}>{spin('publish', <Send className="mr-2 h-4 w-4" />)}{published.length ? 'Update post' : 'Publish'}</Button>
            <Button variant="outline" disabled={!canEdit || !idle || !dirty} onClick={() => void act('save')}>{spin('save', <Save className="mr-2 h-4 w-4" />)}Save draft</Button>
            {dirty ? <Button variant="ghost" disabled={!idle} onClick={() => {
              if (!window.confirm('Discard unsaved changes?')) return;
              writeLocalDraft(date, null);
              void load(true);
            }}>Discard</Button> : null}
            <Button variant="outline" disabled={stories.length === 0} onClick={() => void copyText()}><Copy className="mr-2 h-4 w-4" />Copy text</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {stage === 'draft' ? <Button size="sm" variant="outline" disabled={!canEdit || !idle || stories.length === 0} onClick={() => void act('submit')}>{spin('submit', null)}Send to review</Button> : null}
            {stage !== 'draft' && !dirty ? (['en', 'hi', 'pa'] as const).filter((language) => !approved.includes(language)).map((language) =>
              <Button key={language} size="sm" variant="outline" disabled={!canPublish || !idle} onClick={() => void act('approve', { language })}>Approve {LANGUAGE_NAMES[language]}</Button>) : null}
            {stage !== 'draft' && !dirty ? <Button size="sm" variant="ghost" disabled={!canPublish || !idle} onClick={() => {
              const comment = window.prompt('What needs to change?')?.trim();
              if (comment) void act('return', { comment });
            }}>Return to draft</Button> : null}
            {published.length ? <Button size="sm" variant="ghost" disabled={!canPublish || !idle} onClick={() => {
              if (window.confirm('Remove this date from the student app?')) void act('unpublish');
            }}>{spin('unpublish', null)}Unpublish</Button> : null}
            <Button size="sm" variant="ghost" disabled={!idle || revision === 0} onClick={() => {
              if (history) setHistory(null);
              else getHistory(date).then((result) => setHistory(result.entries)).catch(fail);
            }}><History className="mr-1 h-4 w-4" />History</Button>
          </div>
          {history ? <ul className="max-h-64 divide-y overflow-y-auto rounded-md border text-xs">
            {history.map((entry) => <li key={entry.revision} className="flex items-start gap-2 p-2">
              <div className="min-w-0 flex-1">
                <p className="font-medium">#{entry.revision} {entry.action} → {STAGE_NAMES[entry.stage]}</p>
                {entry.detail ? <p>{entry.detail}</p> : null}
                <p className="text-muted-foreground">{entry.actor} · {new Date(entry.createdAt).toLocaleString('en-IN')}</p>
              </div>
              <Button size="sm" variant="ghost" disabled={!canEdit || !idle} onClick={() => getRevision(date, entry.revision).then((result) => {
                change(() => result.stories);
                showToast.success(`Version #${entry.revision} loaded`, 'Save the draft to keep it.');
              }).catch(fail)}>Restore</Button>
            </li>)}
          </ul> : null}
        </CardContent></Card>
      </div> : null}
    </div>
  );
}
