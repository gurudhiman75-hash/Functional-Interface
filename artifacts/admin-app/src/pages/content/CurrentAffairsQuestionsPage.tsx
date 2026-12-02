import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, FileQuestion, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

import { PageHeader } from '@/components/shared/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CurrentAffairsTabs } from '@/features/current-affairs/CurrentAffairsTabs';
import { getCurrentAffairsQuestionEditorialQueue, type CurrentAffairsQuestionEditorialQueue } from '@/features/current-affairs/editorial-api';

const titleCase = (value: string) => value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
type Filter = 'all' | 'unreviewed' | 'approvable' | 'approved';
const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' }, { key: 'unreviewed', label: 'Unreviewed' }, { key: 'approvable', label: 'Approvable' }, { key: 'approved', label: 'Approved' },
];

/** Current Affairs questions waiting for review, kept apart from general Question Studio work. */
export function CurrentAffairsQuestionsPage() {
  const [queue, setQueue] = useState<CurrentAffairsQuestionEditorialQueue | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');

  const load = () => {
    setError(null);
    getCurrentAffairsQuestionEditorialQueue(500).then(setQueue).catch((caught) => setError(caught instanceof Error ? caught.message : 'Unable to load questions.'));
  };
  useEffect(load, []);

  const items = useMemo(() => {
    const query = search.trim().toLowerCase();
    return (queue?.items ?? []).filter((item) => {
      const stem = String(item.sourcePayload.stem ?? item.sourcePayload.text ?? '');
      if (filter === 'unreviewed' && item.generationItemStatus !== 'unreviewed') return false;
      if (filter === 'approvable' && !item.readiness.approvable) return false;
      if (filter === 'approved' && item.generationItemStatus !== 'approved') return false;
      return !query || `${stem} ${item.eventTitle} ${item.eventPublicCode}`.toLowerCase().includes(query);
    });
  }, [queue, filter, search]);
  const count = (key: Filter) => key === 'all' ? queue?.counts.total ?? 0 : queue?.counts[key] ?? 0;

  return <div className="space-y-4">
    <PageHeader title="Current Affairs" description="Review questions made from verified news, then approve them." icon={<FileQuestion className="h-5 w-5" />} />
    <CurrentAffairsTabs />
    {error ? <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">{error} <button className="underline" onClick={load}>Retry</button></div> : null}
    {!queue && !error ? <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</p> : null}
    {queue ? <Card><CardContent className="space-y-3 p-4">
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((entry) => <button key={entry.key} aria-pressed={filter === entry.key} onClick={() => setFilter(entry.key)}
          className={`rounded-full border px-3 py-1 text-xs ${filter === entry.key ? 'border-primary bg-primary text-primary-foreground' : 'text-muted-foreground'}`}>{entry.label} ({count(entry.key)})</button>)}
        <Input aria-label="Search questions" placeholder="Search questions" value={search} onChange={(event) => setSearch(event.target.value)} className="min-w-[160px] flex-1" />
      </div>
      <ul className="space-y-2">
        {items.map((item) => {
          const stem = String(item.sourcePayload.stem ?? item.sourcePayload.text ?? 'Untitled Current Affairs question');
          return <li key={item.generationItemId}>
            <Link to={`/content/current-affairs/questions/${item.generationItemId}`} className="block rounded-lg border p-4 transition-colors hover:border-primary/40 hover:bg-accent/30">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">{item.eventPublicCode} · Q{item.itemNumber}</span>
                <Badge variant="outline">{titleCase(item.generationItemStatus)}</Badge>
                <Badge variant="outline">{item.questionFamily}</Badge>
                {item.readiness.approvable ? <Badge variant="outline" className="border-success/30 bg-success/10 text-success"><CheckCircle2 className="mr-1 h-3 w-3" />Approvable</Badge> : null}
              </div>
              <p className="mt-2 line-clamp-2 text-sm">{stem}</p>
              <p className="mt-1 text-xs text-muted-foreground">{item.eventTitle} · HI {item.hindiStatus ?? 'missing'} · PA {item.punjabiStatus ?? 'missing'}</p>
              {item.readiness.blockers.length ? <p className="mt-1 line-clamp-1 text-xs text-warning">{item.readiness.blockers.join(' · ')}</p> : null}
            </Link>
          </li>;
        })}
        {items.length === 0 ? <li className="py-8 text-center text-sm text-muted-foreground">No Current Affairs questions match.</li> : null}
      </ul>
    </CardContent></Card> : null}
  </div>;
}
