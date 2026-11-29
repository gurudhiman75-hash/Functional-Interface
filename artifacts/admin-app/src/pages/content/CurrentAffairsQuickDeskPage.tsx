import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, Copy, Loader2, Newspaper, Plus, RefreshCw, Save, Send, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

import { PageHeader } from '@/components/shared/PageHeader';
import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  fetchQuickDeskFeeds,
  getQuickDesk,
  publishQuickDesk,
  saveQuickDeskDraft,
  unpublishQuickDesk,
  type QuickDesk,
  type QuickDeskItem,
} from '@/features/current-affairs/quick-desk-api';
import { useAdminPermissions } from '@/integrations/AdminPermissionContext';

type Draft = QuickDeskItem & { key: string };

const todayInIndia = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
const newKey = () => Math.random().toString(36).slice(2);
const draftStorageKey = (date: string) => `examtree.quick-desk.${date}`;

// The browser keeps unsaved edits as a backup, tied to the saved version they started from.
function readLocalDraft(date: string, version: string): Draft[] | null {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(draftStorageKey(date)) ?? 'null') as { version?: string; items?: Draft[] } | null;
    return parsed?.version === version && Array.isArray(parsed.items) ? parsed.items : null;
  } catch { return null; }
}

function writeLocalDraft(date: string, draft: { version: string; items: Draft[] } | null) {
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
  const [items, setItems] = useState<Draft[]>([]);
  const [dirty, setDirty] = useState(false);
  const [search, setSearch] = useState('');
  const [source, setSource] = useState('');
  const [busy, setBusy] = useState<'fetch' | 'save' | 'publish' | 'unpublish' | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Version the editor's stories are based on; saving is refused if it is outdated.
  const [version, setVersion] = useState('');
  const latest = useRef(0);

  // Reloading headlines must never overwrite stories the admin is editing.
  const load = useCallback(async (replaceItems: boolean) => {
    const request = ++latest.current;
    try {
      const result = await getQuickDesk(date);
      if (request !== latest.current) return;
      setDesk(result);
      setError(null);
      if (replaceItems) {
        const local = readLocalDraft(date, result.version);
        const saved = result.draft?.items ?? result.post?.items ?? [];
        setItems(local ?? saved.map((item) => ({ ...item, key: newKey() })));
        setVersion(result.version);
        setDirty(Boolean(local));
      }
    } catch (caught) {
      if (request === latest.current) setError(caught instanceof Error ? caught.message : 'Unable to load this date.');
    }
  }, [date]);

  useEffect(() => { setDesk(null); setItems([]); setDirty(false); void load(true); }, [load]);

  const change = (next: Draft[]) => { setItems(next); setDirty(true); writeLocalDraft(date, { version, items: next }); };
  const edit = (key: string, patch: Partial<QuickDeskItem>) => change(items.map((item) => item.key === key ? { ...item, ...patch } : item));
  const move = (index: number, step: -1 | 1) => {
    const next = [...items];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    change(next);
  };

  const run = async (kind: NonNullable<typeof busy>, action: () => Promise<void>) => {
    setBusy(kind);
    try { await action(); } catch (caught) {
      showToast.error('Action failed', caught instanceof Error ? caught.message : 'Unknown error');
    } finally { setBusy(null); }
  };

  const published = Boolean(desk?.post?.published);
  const hasDraft = Boolean(desk?.draft);
  // Whether the editor differs from what students currently see.
  const unpublished = dirty || hasDraft;
  const added = new Set(items.map((item) => item.url).filter(Boolean));
  const payload = () => items.map(({ title, note, url, sourceName }) => ({ title, note, url, sourceName }));
  const incomplete = items.some((item) => !item.title.trim());
  const status = dirty ? 'Unsaved changes.' : hasDraft ? 'Draft saved.' : published ? 'Published to students.' : 'Nothing saved.';
  const sources = [...new Set((desk?.headlines ?? []).flatMap((item) => [item, ...item.duplicates].map((story) => story.sourceName)))].sort();
  const query = search.trim().toLowerCase();
  const visible = (desk?.headlines ?? []).filter((item) =>
    (!source || [item, ...item.duplicates].some((story) => story.sourceName === source)) && (!query || item.title.toLowerCase().includes(query)));
  const spin = (kind: typeof busy, icon: React.ReactNode) => busy === kind ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : icon;

  const copyText = async () => {
    const text = [`Current Affairs ${date}`, ...items.map((item, index) =>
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
        actions={<Input type="date" aria-label="Date" value={date} max={todayInIndia()} disabled={busy !== null} onChange={(event) => event.target.value && setDate(event.target.value)} className="w-[160px]" />}
      />
      {error ? <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">{error} <button className="underline" onClick={() => void load(desk === null)}>Retry</button></div> : null}
      {!desk && !error ? <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</p> : null}

      {desk ? <div className="grid items-start gap-4 lg:grid-cols-2">
        <Card><CardContent className="space-y-3 p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-semibold">Headlines ({visible.length})</h2>
            <Button size="sm" variant="outline" disabled={!canEdit || busy !== null} onClick={() => void run('fetch', async () => {
              const result = await fetchQuickDeskFeeds();
              await load(false);
              showToast.success(`${result.created} new headlines`, result.failed ? `${result.failed} source(s) failed` : undefined);
            })}>{spin('fetch', <RefreshCw className="mr-2 h-4 w-4" />)}Fetch latest</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Input aria-label="Search headlines" placeholder="Search headlines" value={search} onChange={(event) => setSearch(event.target.value)} className="min-w-[160px] flex-1" />
            <select aria-label="Source" value={source} onChange={(event) => setSource(event.target.value)} className="h-9 rounded-md border bg-background px-2 text-sm">
              <option value="">All sources</option>
              {sources.map((name) => <option key={name}>{name}</option>)}
            </select>
          </div>
          <ul className="max-h-[55vh] lg:max-h-[65vh] divide-y overflow-y-auto">
            {visible.map((item) => {
              const isAdded = [item, ...item.duplicates].some((story) => added.has(story.url));
              return <li key={item.id} className="flex items-start gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{item.title}</p>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground underline">{item.sourceName}</a>
                  {item.duplicates.length > 0 ? <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">
                    Same story ×{item.duplicates.length + 1}. Also: {item.duplicates.map((story, index) => <span key={story.id}>{index ? ', ' : ''}<a href={story.url} target="_blank" rel="noopener noreferrer" className="underline">{story.sourceName}</a></span>)}
                  </p> : null}
                </div>
                <Button size="sm" variant={isAdded ? 'ghost' : 'outline'} disabled={!canEdit || isAdded} aria-label={`Add: ${item.title}`}
                  onClick={() => change([...items, { key: newKey(), title: item.title, note: '', url: item.url, sourceName: item.sourceName }])}>
                  {isAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </Button>
              </li>;
            })}
            {visible.length === 0 ? <li className="py-8 text-center text-sm text-muted-foreground">No headlines for this date. Try Fetch latest.</li> : null}
          </ul>
        </CardContent></Card>

        <Card><CardContent className="space-y-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-semibold">Your post ({items.length})</h2>
              <p className="text-xs text-muted-foreground">{status}{published && unpublished ? ' Students still see the published version.' : ''}</p>
            </div>
            <Button size="sm" variant="ghost" disabled={!canEdit} onClick={() => change([...items, { key: newKey(), title: '', note: '', url: '', sourceName: '' }])}><Plus className="mr-1 h-4 w-4" />Own story</Button>
          </div>
          {items.length === 0 ? <p className="py-6 text-center text-sm text-muted-foreground">Add stories from the headlines.</p> : null}
          <ol className="space-y-3">
            {items.map((item, index) => <li key={item.key} className="space-y-2 rounded-lg border p-3">
              <div className="flex items-center gap-1">
                <span className="flex-1 text-xs font-semibold text-muted-foreground">{index + 1}. {item.sourceName || 'Own story'}</span>
                <Button size="icon" variant="ghost" aria-label="Move up" disabled={!canEdit || index === 0} onClick={() => move(index, -1)}><ArrowUp className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" aria-label="Move down" disabled={!canEdit || index === items.length - 1} onClick={() => move(index, 1)}><ArrowDown className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" aria-label="Remove" disabled={!canEdit} onClick={() => change(items.filter((entry) => entry.key !== item.key))}><Trash2 className="h-4 w-4" /></Button>
              </div>
              <Input aria-label={`Headline ${index + 1}`} placeholder="Headline" value={item.title} disabled={!canEdit} onChange={(event) => edit(item.key, { title: event.target.value })} />
              <textarea aria-label={`Note ${index + 1}`} placeholder="Your note or exam pointer (optional)" rows={2} maxLength={1200} value={item.note} disabled={!canEdit} onChange={(event) => edit(item.key, { note: event.target.value })} className="w-full rounded-md border bg-background px-3 py-2 text-sm" />
            </li>)}
          </ol>
          <div className="flex flex-wrap gap-2 border-t pt-3">
            <Button disabled={!canPublish || busy !== null || items.length === 0 || incomplete || (published && !unpublished)} onClick={() => {
              if (!window.confirm(`Publish ${items.length} stories for ${date} to students?`)) return;
              void run('publish', async () => {
                await publishQuickDesk(date, payload(), version);
                writeLocalDraft(date, null);
                await load(true);
                showToast.success('Published to students');
              });
            }}>{spin('publish', <Send className="mr-2 h-4 w-4" />)}{published ? 'Update post' : 'Publish'}</Button>
            <Button variant="outline" disabled={!canEdit || busy !== null || !dirty || incomplete} onClick={() => void run('save', async () => {
              await saveQuickDeskDraft(date, payload(), version);
              writeLocalDraft(date, null);
              await load(true);
              showToast.success(items.length ? 'Draft saved' : 'Draft cleared');
            })}>{spin('save', <Save className="mr-2 h-4 w-4" />)}Save draft</Button>
            {unpublished ? <Button variant="ghost" disabled={!canEdit || busy !== null} onClick={() => {
              if (!window.confirm(published ? 'Discard changes and go back to the published post?' : 'Delete this draft?')) return;
              void run('save', async () => {
                if (hasDraft) await saveQuickDeskDraft(date, [], version);
                writeLocalDraft(date, null);
                await load(true);
              });
            }}>Discard</Button> : null}
            <Button variant="outline" disabled={items.length === 0} onClick={() => void copyText()}><Copy className="mr-2 h-4 w-4" />Copy text</Button>
            {published ? <Button variant="outline" disabled={!canPublish || busy !== null} onClick={() => {
              if (!window.confirm('Remove this post from the student app?')) return;
              void run('unpublish', async () => {
                const result = await unpublishQuickDesk(date, version);
                setVersion(result.version);
                if (dirty) writeLocalDraft(date, { version: result.version, items });
                await load(false);
                showToast.success('Unpublished');
              });
            }}>{spin('unpublish', null)}Unpublish</Button> : null}
          </div>
        </CardContent></Card>
      </div> : null}
      <p className="text-sm text-muted-foreground"><Link className="underline" to="/content/current-affairs/full">Full pipeline desk (verified, three languages)</Link></p>
    </div>
  );
}
