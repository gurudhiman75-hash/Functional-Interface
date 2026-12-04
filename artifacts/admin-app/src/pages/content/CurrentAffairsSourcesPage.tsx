import { useCallback, useEffect, useState } from 'react';
import { Loader2, Rss } from 'lucide-react';

import { PageHeader } from '@/components/shared/PageHeader';
import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CurrentAffairsTabs } from '@/features/current-affairs/CurrentAffairsTabs';
import { getSources, importSourceDirectory, saveSource, testFeed, type FeedSource, type FeedTest } from '@/features/current-affairs/quick-desk-api';
import { CATEGORIES, subjectCategory } from '@/features/current-affairs/quick-desk-categories';
import { useAdminPermissions } from '@/integrations/AdminPermissionContext';

type Form = { id: string; name: string; feedUrl: string; domain: string; sourceType: string; active: boolean; fetchFeed: boolean; mode: string };
const blank: Form = { id: '', name: '', feedUrl: '', domain: '', sourceType: 'newspaper', active: true, fetchFeed: true, mode: 'feed' };
const formFor = (source: FeedSource): Form => ({
  id: source.id, name: source.name, feedUrl: source.feedUrl, domain: source.domain ?? '', sourceType: source.sourceType,
  active: source.active, fetchFeed: source.mode !== 'manual', mode: source.mode,
});
const words = (value: string) => value.replaceAll('_', ' ');
const message = (error: unknown) => error instanceof Error ? error.message : 'Unknown error';

export function CurrentAffairsSourcesPage() {
  const canManage = useAdminPermissions().hasPermission('content.questions.publish');
  const [data, setData] = useState<Awaited<ReturnType<typeof getSources>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<Form | null>(null);
  const [test, setTest] = useState<{ url: string; result?: FeedTest; error?: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState('');
  const [track, setTrack] = useState('');

  const load = useCallback(() => getSources().then((result) => { setData(result); setError(null); }).catch((caught) => setError(message(caught))), []);
  useEffect(() => { void load(); }, [load]);

  const save = async (value: Form) => {
    setBusy(true);
    try {
      await saveSource(value);
      setForm(null);
      setTest(null);
      await load();
      showToast.success('Source saved');
    } catch (caught) { showToast.error('Not saved', message(caught)); } finally { setBusy(false); }
  };
  const importDirectory = async () => {
    setBusy(true);
    try {
      const result = await importSourceDirectory();
      await load();
      showToast.success('Source directory imported', `${result.added} added, ${result.updated} updated. Feeds needing a rights check stay off.`);
    } catch (caught) { showToast.error('Import failed', message(caught)); } finally { setBusy(false); }
  };
  const needle = query.trim().toLowerCase();
  const matches = (source: FeedSource) =>
    (!track || source.directory?.tracks.includes(track)) &&
    (!needle || `${source.name} ${source.directory?.capture ?? ''} ${source.directory?.category ?? ''}`.toLowerCase().includes(needle));
  const runTest = (url: string) => {
    setBusy(true);
    setTest({ url });
    testFeed(url).then((result) => setTest({ url, result })).catch((caught) => setTest({ url, error: message(caught) })).finally(() => setBusy(false));
  };
  const testReport = (url: string) => test?.url !== url ? null : <div className="rounded-md bg-muted p-2 text-xs">
    {test.error ? <p className="text-destructive">{test.error}</p> : test.result ? <>
      <p className="font-medium">Works: {test.result.count} stories{test.result.undated ? `, ${test.result.undated} without a date` : ''}.</p>
      <ul className="list-disc pl-4">{test.result.sample.map((item) => <li key={item.title}>{item.title}</li>)}</ul>
    </> : <p>Testing…</p>}
  </div>;

  const editor = (value: Form) => {
    // Official page readers and search providers keep their own fetch settings.
    const isFeed = value.mode === 'feed' || value.mode === 'manual';
    return <form className="space-y-2" onSubmit={(event) => { event.preventDefault(); void save(value); }}>
      <Input aria-label="Source name" placeholder="Source name" required value={value.name} onChange={(event) => setForm({ ...value, name: event.target.value })} />
      {isFeed ? <Input aria-label="Feed address" placeholder="https://…/feed.rss" required={!value.id} value={value.feedUrl} onChange={(event) => setForm({ ...value, feedUrl: event.target.value })} /> : null}
      <div className="flex flex-wrap gap-2">
        {!value.id ? <select aria-label="Source type" className="h-9 rounded-md border bg-background px-2 text-sm" value={value.sourceType} onChange={(event) => setForm({ ...value, sourceType: event.target.value })}>
          {data?.types.map((type) => <option key={type} value={type}>{words(type)}</option>)}
        </select> : null}
        <select aria-label="Coverage area" className="h-9 rounded-md border bg-background px-2 text-sm" value={value.domain} onChange={(event) => setForm({ ...value, domain: event.target.value })}>
          <option value="">Any area</option>{data?.domains.map((domain) => <option key={domain} value={domain}>{words(domain)}</option>)}
        </select>
      </div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={value.active} onChange={(event) => setForm({ ...value, active: event.target.checked })} />Enabled</label>
      {isFeed ? <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={value.fetchFeed} onChange={(event) => setForm({ ...value, fetchFeed: event.target.checked })} />Fetch this feed automatically</label> : null}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" disabled={busy}>Save</Button>
        {isFeed ? <Button type="button" size="sm" variant="outline" disabled={busy || !value.feedUrl} onClick={() => runTest(value.feedUrl)}>Test feed</Button> : null}
        <Button type="button" size="sm" variant="ghost" onClick={() => setForm(null)}>Cancel</Button>
      </div>
      {testReport(value.feedUrl)}
    </form>;
  };

  return <div className="space-y-4">
    <PageHeader title="News sources" description="Add, test and switch feeds on or off." icon={<Rss className="h-5 w-5" />}
      actions={<div className="flex gap-2">
        <Button variant="outline" disabled={!canManage || !data || busy} onClick={() => void importDirectory()}>Import source directory</Button>
        <Button disabled={!canManage || !data} onClick={() => { setTest(null); setForm(blank); }}>Add feed</Button>
      </div>} />
    <CurrentAffairsTabs />
    {error ? <div role="alert" className="text-sm text-destructive">{error} <button className="underline" onClick={() => void load()}>Retry</button></div> : null}
    {!data && !error ? <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</p> : null}
    {data ? <div className="flex flex-wrap gap-2">
      <Input aria-label="Search sources" className="max-w-xs" placeholder="Search sources or topics" value={query} onChange={(event) => setQuery(event.target.value)} />
      <select aria-label="Exam track" className="h-9 rounded-md border bg-background px-2 text-sm" value={track} onChange={(event) => setTrack(event.target.value)}>
        <option value="">All exams</option><option value="Punjab">Punjab exams</option><option value="SSC">SSC</option><option value="Banking">Banking</option>
      </select>
    </div> : null}
    {form && !form.id ? <Card><CardContent className="p-4">{editor(form)}</CardContent></Card> : null}
    {data ? CATEGORIES.filter((group) => group.key !== 'official').map((group) => {
      const members = data.sources.filter((source) => subjectCategory(source.domain) === group.key && matches(source));
      const failed = members.filter((source) => source.active && source.lastStatus === 'failure').length;
      return members.length === 0 ? null : <section key={group.key} className="space-y-2">
        <h2 className="text-sm font-semibold">{group.label} ({members.length}){failed ? <span className="ml-2 font-normal text-destructive">{failed} failed</span> : null}</h2>
        <ul className="grid gap-3 lg:grid-cols-2">
      {members.map((source) => <li key={source.id}><Card><CardContent className="space-y-2 p-4">
        {form?.id === source.id ? editor(form) : <>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold">{source.name}</h3>
            <span className={`text-xs ${!source.active ? 'text-muted-foreground' : source.lastStatus === 'failure' ? 'text-destructive' : 'text-emerald-700 dark:text-emerald-400'}`}>
              {!source.active ? 'Disabled' : source.lastStatus === 'failure' ? 'Last sync failed' : source.lastStatus === 'success' ? 'Last sync OK' : 'Not synced yet'}
            </span>
          </div>
          {source.directory ? <>
            <p className="text-xs">{source.directory.capture}</p>
            <p className="text-xs text-muted-foreground">{source.directory.category} · {source.directory.tracks.join(', ')}</p>
            {source.directory.notes ? <p className="text-xs text-muted-foreground">{source.directory.notes}</p> : null}
          </> : null}
          <p className="break-all text-xs text-muted-foreground">{source.mode === 'manual' ? 'Not fetched directly' : words(source.mode)} · {source.feedUrl || source.pageUrl}</p>
          <p className="text-xs text-muted-foreground">{source.lastSyncedAt ? `Last attempt ${new Date(source.lastSyncedAt).toLocaleString('en-IN')}` : 'Never attempted'}</p>
          {source.lastStatus === 'failure' && source.lastError ? <p className="break-words text-xs text-destructive">{source.lastError.slice(0, 240)}</p> : null}
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" disabled={!canManage || busy} onClick={() => { setTest(null); setForm(formFor(source)); }}>Edit</Button>
            <Button size="sm" variant="outline" disabled={!canManage || busy} onClick={() => void save({ ...formFor(source), active: !source.active })}>{source.active ? 'Disable' : 'Enable'}</Button>
            <Button size="sm" variant="ghost" asChild><a href={source.pageUrl} target="_blank" rel="noopener noreferrer">Open page</a></Button>
            {source.feedUrl ? <Button size="sm" variant="ghost" disabled={!canManage || busy} onClick={() => runTest(source.feedUrl)}>Test</Button> : null}
          </div>
          {source.feedUrl ? testReport(source.feedUrl) : null}
        </>}
      </CardContent></Card></li>)}
        </ul>
      </section>;
    }) : null}
  </div>;
}
