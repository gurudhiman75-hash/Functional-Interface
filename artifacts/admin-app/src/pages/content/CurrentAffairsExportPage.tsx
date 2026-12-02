import { useState } from 'react';
import { FileDown, Loader2 } from 'lucide-react';
import { CurrentAffairsTabs } from '@/features/current-affairs/CurrentAffairsTabs';

import { PageHeader } from '@/components/shared/PageHeader';
import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { LANGUAGE_NAMES, getRange, type Language, type RangeDay } from '@/features/current-affairs/quick-desk-api';
import { briefDocx, briefHtml, briefJson, buildBlocks, textFor, type BriefOptions, type ExportStory, type Layout } from '@/features/current-affairs/quick-desk-export';

const todayInIndia = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
const keyOf = (date: string, id: string) => `${date}/${id}`;
const selectClass = 'h-9 rounded-md border bg-background px-2 text-sm';

function download(name: string, data: BlobPart, type: string) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

// The browser's own print engine shapes Hindi and Punjabi correctly.
function printHtml(html: string) {
  const frame = document.createElement('iframe');
  frame.style.cssText = 'position:fixed;width:0;height:0;border:0';
  frame.onload = () => {
    frame.contentWindow?.focus();
    frame.contentWindow?.print();
    setTimeout(() => frame.remove(), 60_000);
  };
  frame.srcdoc = html;
  document.body.appendChild(frame);
}

export function CurrentAffairsExportPage() {
  const [from, setFrom] = useState(todayInIndia);
  const [to, setTo] = useState(todayInIndia);
  const [days, setDays] = useState<RangeDay[] | null>(null);
  const [chosen, setChosen] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState(false);
  const [options, setOptions] = useState<BriefOptions>({ title: 'ExamTree Current Affairs', subtitle: '', accent: '#0f766e', language: 'en', layout: 'detailed', groupByTag: true });

  const loadRange = (start: string, end: string) => {
    setBusy(true);
    setFrom(start);
    setTo(end);
    getRange(start, end).then((result) => {
      setDays(result.days);
      // Only reviewed days are ticked to begin with.
      setChosen(new Set(result.days.filter((day) => day.stage === 'approved' || day.stage === 'published').flatMap((day) => day.stories.map((story) => keyOf(day.date, story.id)))));
      setOptions((current) => ({ ...current, subtitle: start === end ? start : `${start} to ${end}` }));
    }).catch((error) => showToast.error('Unable to load', error instanceof Error ? error.message : 'Unknown error')).finally(() => setBusy(false));
  };

  const selected: ExportStory[] = (days ?? []).flatMap((day) => day.stories.filter((story) => chosen.has(keyOf(day.date, story.id))).map((story) => ({ ...story, date: day.date })));
  const usable = selected.filter((story) => textFor(story, options.language));
  const unapproved = (days ?? []).filter((day) => !day.approved.includes(options.language) && usable.some((story) => story.date === day.date));
  const fileName = (extension: string) => `current-affairs-${from}${from === to ? '' : `-to-${to}`}-${options.language}.${extension}`;
  const set = (value: Partial<BriefOptions>) => setOptions((current) => ({ ...current, ...value }));

  return <div className="space-y-4">
    <PageHeader title="Export briefs" description="Choose stories for a daily or monthly brief." icon={<FileDown className="h-5 w-5" />} />
    <CurrentAffairsTabs />
    <Card><CardContent className="space-y-3 p-4">
      <div className="flex flex-wrap items-end gap-2">
        <label className="text-xs text-muted-foreground">From<Input type="date" value={from} onChange={(event) => setFrom(event.target.value)} /></label>
        <label className="text-xs text-muted-foreground">To<Input type="date" value={to} onChange={(event) => setTo(event.target.value)} /></label>
        <Button disabled={busy || !from || !to} onClick={() => loadRange(from, to)}>{busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}Load stories</Button>
        <Button variant="outline" disabled={busy} onClick={() => loadRange(`${todayInIndia().slice(0, 7)}-01`, todayInIndia())}>This month</Button>
      </div>
      <div className="flex flex-wrap gap-2">
        <Input aria-label="Cover title" placeholder="Cover title" value={options.title} onChange={(event) => set({ title: event.target.value })} className="min-w-[220px] flex-1" />
        <Input aria-label="Cover subtitle" placeholder="Cover subtitle" value={options.subtitle} onChange={(event) => set({ subtitle: event.target.value })} className="min-w-[200px] flex-1" />
        <label className="flex items-center gap-2 text-sm">Cover colour<input type="color" value={options.accent} onChange={(event) => set({ accent: event.target.value })} /></label>
        <select aria-label="Language" className={selectClass} value={options.language} onChange={(event) => set({ language: event.target.value as Language })}>
          {(['en', 'hi', 'pa'] as const).map((language) => <option key={language} value={language}>{LANGUAGE_NAMES[language]}</option>)}
        </select>
        <select aria-label="Layout" className={selectClass} value={options.layout} onChange={(event) => set({ layout: event.target.value as Layout })}>
          <option value="compact">Headlines and notes</option><option value="detailed">Detailed revision</option><option value="practice">Revision with questions</option>
        </select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(options.groupByTag)} onChange={(event) => set({ groupByTag: event.target.checked })} />Group by topic</label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button disabled={!usable.length} onClick={() => printHtml(briefHtml(buildBlocks(usable, options), options))}>PDF (print)</Button>
        <Button variant="outline" disabled={!usable.length} onClick={() => download(fileName('docx'), briefDocx(buildBlocks(usable, options), options) as BlobPart, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')}>Word (DOCX)</Button>
        <Button variant="outline" disabled={!selected.length} onClick={() => download(fileName('json'), briefJson(selected, options), 'application/json')}>JSON</Button>
        <span className="text-xs text-muted-foreground">{selected.length} selected{selected.length !== usable.length ? `, ${selected.length - usable.length} without this translation` : ''}</span>
      </div>
      {unapproved.length ? <p className="text-xs text-amber-700 dark:text-amber-400">Includes text not yet approved: {unapproved.map((day) => day.date).join(', ')}.</p> : null}
    </CardContent></Card>
    {days?.length === 0 ? <p className="text-sm text-muted-foreground">No saved posts in this range.</p> : null}
    {days?.map((day) => <Card key={day.date}><CardContent className="space-y-2 p-4">
      <h2 className="font-semibold">{day.date} <span className="text-xs font-normal capitalize text-muted-foreground">{day.stage}</span></h2>
      {day.stories.map((story) => <label key={story.id} className="flex items-start gap-2 text-sm">
        <input type="checkbox" className="mt-1" checked={chosen.has(keyOf(day.date, story.id))} onChange={(event) => setChosen((current) => {
          const next = new Set(current);
          if (event.target.checked) next.add(keyOf(day.date, story.id));
          else next.delete(keyOf(day.date, story.id));
          return next;
        })} />{story.title || 'Untitled'}
      </label>)}
    </CardContent></Card>)}
  </div>;
}
