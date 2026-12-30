import { StoryImage } from './StoryImage';
import { pictureIdeaOf, UNCHECKED_NOTE } from './ai-handoff';
import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, Loader2, Plus, Sparkles, Trash2 } from 'lucide-react';

import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  LANGUAGE_NAMES, draftStudy, draftTranslation, emptyText,
  type Mcq, type Profile, type References, type Story, type StoryTags, type StoryText, type Translation,
} from '@/features/current-affairs/quick-desk-api';
import { TAGS } from '@/features/current-affairs/quick-desk-tags';
import { LocalAiDraft } from '@/features/current-affairs/LocalAiDraft';
import { LocalTranslateButton } from '@/features/current-affairs/LocalTranslateButton';

type Update = (change: (story: Story) => Story) => void;

const boxClass = 'w-full rounded-md border bg-background px-3 py-2 text-sm';
const emptyMcq = (answer = 0): Mcq => ({ question: '', options: ['', '', '', ''], answer, explanation: '' });

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return <details className="rounded-md border px-3 py-2">
    <summary className="cursor-pointer text-sm font-medium">{title}{hint ? <span className="ml-2 text-xs font-normal text-muted-foreground">{hint}</span> : null}</summary>
    <div className="space-y-2 pt-3">{children}</div>
  </details>;
}

const Area = ({ label, value, rows = 2, disabled, onChange }: { label: string; value: string; rows?: number; disabled: boolean; onChange: (value: string) => void }) =>
  <textarea aria-label={label} placeholder={label} rows={rows} value={value} disabled={disabled} onChange={(event) => onChange(event.target.value)} className={boxClass} />;

function McqFields({ mcq, label, source, disabled, onChange }: { mcq: Mcq; label: string; source?: Mcq; disabled: boolean; onChange: (mcq: Mcq) => void }) {
  return <div className="space-y-2">
    <Area label={source ? `${label}: ${source.question}` : label} value={mcq.question} disabled={disabled} onChange={(question) => onChange({ ...mcq, question })} />
    {[0, 1, 2, 3].map((i) => <label key={i} className="flex items-center gap-2">
      <input type="radio" aria-label={`${label}: option ${'ABCD'[i]} is correct`} checked={(source ?? mcq).answer === i} disabled={disabled || Boolean(source)} onChange={() => onChange({ ...mcq, answer: i })} />
      <Input aria-label={`${label}: option ${'ABCD'[i]}`} placeholder={source?.options[i] || `Option ${'ABCD'[i]}`} value={mcq.options[i] ?? ''} disabled={disabled}
        onChange={(event) => onChange({ ...mcq, options: [0, 1, 2, 3].map((j) => j === i ? event.target.value : mcq.options[j] ?? '') })} />
    </label>)}
    <Area label={source?.explanation ? `Explanation: ${source.explanation}` : 'Explanation'} value={mcq.explanation} disabled={disabled} onChange={(explanation) => onChange({ ...mcq, explanation })} />
  </div>;
}

function AiButton({ available, disabled, label, run }: { available: boolean; disabled: boolean; label: string; run: () => Promise<string[]> }) {
  const [busy, setBusy] = useState(false);
  const [warnings, setWarnings] = useState<string[]>([]);
  return <div className="space-y-1">
    <Button size="sm" variant="outline" disabled={!available || disabled || busy} onClick={() => {
      setBusy(true);
      run().then(setWarnings).catch((error) => showToast.error('AI draft failed', error instanceof Error ? error.message : 'Unknown error')).finally(() => setBusy(false));
    }}>{busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}{label}</Button>
    {!available ? <p className="text-xs text-muted-foreground">AI drafting is not set up on the server. Type it in.</p> : <p className="text-xs text-muted-foreground">Check every AI draft before approving it.</p>}
    {warnings.map((warning) => <p key={warning} className="text-xs text-amber-700 dark:text-amber-400">{warning}</p>)}
  </div>;
}

/** The quick-facts box: a name and label/value rows. A translation follows the English rows one by one. */
function ProfileFields({ profile, source, disabled, onChange }: { profile?: Profile; source?: Profile; disabled: boolean; onChange: (profile: Profile | undefined) => void }) {
  const current: Profile = profile ?? { name: '', rows: [] };
  const rowCount = source ? source.rows.length : current.rows.length;
  const rows = Array.from({ length: rowCount }, (_, index) => current.rows[index] ?? { label: '', value: '' });
  // Blank rows stay while you type; the server drops empty rows and an empty box when saving.
  const set = (next: Profile) => onChange(next);
  const setRow = (index: number, value: Partial<{ label: string; value: string }>) => set({ ...current, rows: rows.map((row, i) => i === index ? { ...row, ...value } : row) });
  return <div className="space-y-1.5 rounded-md border p-2">
    <p className="text-xs text-muted-foreground">Quick facts box{source ? `: ${source.name}` : ' (an institution or country in the story). Shown to students once it has a name and at least one filled row.'}</p>
    <Input aria-label="Quick facts name" placeholder="Name, e.g. Reserve Bank of India" value={current.name} disabled={disabled} onChange={(event) => set({ ...current, name: event.target.value })} />
    {rows.map((row, index) => <div key={index} className="flex gap-1.5">
      <Input aria-label={`Fact ${index + 1} label`} placeholder={source?.rows[index]?.label ?? 'Label, e.g. Headquarters'} value={row.label} disabled={disabled} onChange={(event) => setRow(index, { label: event.target.value })} />
      <Input aria-label={`Fact ${index + 1} value`} placeholder={source?.rows[index]?.value ?? 'Value, e.g. Mumbai'} value={row.value} disabled={disabled} onChange={(event) => setRow(index, { value: event.target.value })} />
      {!source && <Button size="icon" variant="ghost" aria-label={`Remove fact ${index + 1}`} disabled={disabled} onClick={() => set({ ...current, rows: rows.filter((_, i) => i !== index) })}><Trash2 className="h-4 w-4" /></Button>}
    </div>)}
    {!source && rows.length < 8 && <Button size="sm" variant="outline" disabled={disabled} onClick={() => set({ ...current, rows: [...rows, { label: '', value: '' }] })}><Plus className="mr-1 h-4 w-4" />Add fact</Button>}
  </div>;
}

function StudyFields({ story, disabled, update, aiAvailable }: { story: Story; disabled: boolean; update: Update; aiAvailable: boolean }) {
  const patch = (value: Partial<Story>) => update((current) => ({ ...current, ...value }));
  return <>
    <AiButton available={aiAvailable} disabled={disabled} label="Draft from my note" run={async () => {
      if ((story.why || story.keyFacts.length || story.revision || story.mcqs.length) && !window.confirm('Replace the study material for this story?')) return [];
      const result = await draftStudy(story);
      patch(result.draft);
      return result.warnings;
    }} />
    <Area label="Background" rows={3} value={story.background} disabled={disabled} onChange={(background) => patch({ background })} />
    <Area label="Why it matters" value={story.why} disabled={disabled} onChange={(why) => patch({ why })} />
    <Area label="Revision note" value={story.revision} disabled={disabled} onChange={(revision) => patch({ revision })} />
    {story.mcqs.map((mcq, index) => <div key={index} className="rounded-md border p-2">
      <McqFields mcq={mcq} label={`Question ${index + 1}`} disabled={disabled} onChange={(next) => patch({ mcqs: story.mcqs.map((item, i) => i === index ? next : item) })} />
      <Button size="sm" variant="ghost" disabled={disabled} onClick={() => patch({
        mcqs: story.mcqs.filter((_, i) => i !== index),
        // Translated questions are matched by position.
        translations: Object.fromEntries(Object.entries(story.translations).map(([language, text]) => [language, { ...text, mcqs: text.mcqs.filter((_, i) => i !== index) }])),
      })}>Remove question</Button>
    </div>)}
    <Button size="sm" variant="ghost" disabled={disabled || story.mcqs.length >= 5} onClick={() => patch({ mcqs: [...story.mcqs, emptyMcq()] })}><Plus className="mr-1 h-4 w-4" />Add question</Button>
  </>;
}

function TranslationFields({ story, language, disabled, update, aiAvailable }: { story: Story; language: Translation; disabled: boolean; update: Update; aiAvailable: boolean }) {
  const text = story.translations[language] ?? emptyText();
  const set = (value: Partial<StoryText>) => update((current) => ({
    ...current, translations: { ...current.translations, [language]: { ...(current.translations[language] ?? emptyText()), ...value } },
  }));
  const name = LANGUAGE_NAMES[language];
  return <>
    <AiButton available={aiAvailable} disabled={disabled} label="Draft translation" run={async () => {
      if (story.translations[language] && !window.confirm(`Replace the ${name} text for this story?`)) return [];
      const result = await draftTranslation(story, language);
      set(result.draft);
      return result.warnings;
    }} />
    <LocalTranslateButton story={story} language={language} disabled={disabled} apply={(translated) => set(translated)} />
    <Area label={`${name} headline`} value={text.title} disabled={disabled} onChange={(title) => set({ title })} />
    {story.profile ? <ProfileFields profile={text.profile} source={story.profile} disabled={disabled} onChange={(profile) => set({ profile })} /> : null}
    {story.note ? <Area label={`${name} summary: ${story.note}`} rows={3} value={text.note} disabled={disabled} onChange={(note) => set({ note })} /> : null}
    {story.keyFacts.map((fact, index) => <Area key={index} label={`Bullet: ${fact}`} value={text.keyFacts[index] ?? ''} disabled={disabled}
      onChange={(value) => set({ keyFacts: story.keyFacts.map((_, i) => i === index ? value : text.keyFacts[i] ?? '') })} />)}
    {story.background ? <Area label={`Background: ${story.background}`} rows={3} value={text.background} disabled={disabled} onChange={(background) => set({ background })} /> : null}
    {story.why ? <Area label={`Why it matters: ${story.why}`} value={text.why} disabled={disabled} onChange={(why) => set({ why })} /> : null}
    {story.revision ? <Area label={`Revision note: ${story.revision}`} value={text.revision} disabled={disabled} onChange={(revision) => set({ revision })} /> : null}
    {story.mcqs.map((source, index) => <div key={index} className="rounded-md border p-2">
      <McqFields mcq={text.mcqs[index] ?? emptyMcq(source.answer)} source={source} label={`Question ${index + 1}`} disabled={disabled}
        onChange={(next) => set({ mcqs: story.mcqs.map((english, i) => ({ ...(i === index ? next : text.mcqs[i] ?? emptyMcq()), answer: english.answer })) })} />
    </div>)}
  </>;
}

function TagFields({ story, references, disabled, update }: { story: Story; references: References; disabled: boolean; update: Update }) {
  const tags = story.tags;
  const set = (value: Partial<StoryTags>) => update((current) => ({ ...current, tags: { ...current.tags, ...value } }));
  const topics = references.topics.filter((topic, index, all) =>
    (!tags.subjectId || topic.subjectId === tags.subjectId) && all.findIndex((other) => other.id === topic.id && (!tags.subjectId || other.subjectId === tags.subjectId)) === index);
  return <>
    <fieldset className="rounded-md border p-2"><legend className="px-1 text-xs text-muted-foreground">Topic tags (up to 4, used to group the brief)</legend>
      <div className="flex flex-wrap gap-1.5">
        {TAGS.map((entry) => {
          const on = story.categories.includes(entry.key);
          return <button key={entry.key} type="button" aria-pressed={on} disabled={disabled || (!on && story.categories.length >= 4)}
            onClick={() => update((current) => ({ ...current, categories: on ? current.categories.filter((key) => key !== entry.key) : [...current.categories, entry.key] }))}
            className={`rounded-full border px-2.5 py-1 text-xs ${on ? 'border-primary bg-primary text-primary-foreground' : 'text-muted-foreground'}`}>{entry.label.en}</button>;
        })}
      </div>
    </fieldset>
    <select aria-label="Subject" className={boxClass} value={tags.subjectId} disabled={disabled} onChange={(event) => set({
      subjectId: event.target.value, subject: references.subjects.find((item) => item.id === event.target.value)?.name ?? '', topicId: '', topic: '',
    })}><option value="">Subject</option>{references.subjects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
    <select aria-label="Topic" className={boxClass} value={tags.topicId} disabled={disabled} onChange={(event) => set({
      topicId: event.target.value, topic: references.topics.find((item) => item.id === event.target.value)?.name ?? '',
    })}><option value="">Topic</option>{topics.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
    <Input aria-label="Chapter" placeholder="Chapter" value={tags.chapter} disabled={disabled} onChange={(event) => set({ chapter: event.target.value })} />
    <label className="block text-xs text-muted-foreground">Relevance date
      <Input type="date" value={tags.relevantOn} disabled={disabled} onChange={(event) => set({ relevantOn: event.target.value })} />
    </label>
    <fieldset className="max-h-40 overflow-y-auto rounded-md border p-2"><legend className="px-1 text-xs text-muted-foreground">Exams</legend>
      {references.exams.map((exam) => <label key={exam.code} className="flex items-center gap-2 py-0.5 text-sm">
        <input type="checkbox" checked={tags.exams.includes(exam.code)} disabled={disabled}
          onChange={(event) => set({ exams: event.target.checked ? [...tags.exams, exam.code] : tags.exams.filter((code) => code !== exam.code) })} />{exam.name}
      </label>)}
    </fieldset>
  </>;
}

export function QuickDeskStoryCard({ story, index, count, references, aiAvailable, disabled, update, move, remove }: {
  story: Story; index: number; count: number; references: References; aiAvailable: boolean; disabled: boolean;
  update: Update; move: (step: -1 | 1) => void; remove: () => void;
}) {
  const patch = (value: Partial<Story>) => update((current) => ({ ...current, ...value }));
  const tagCount = [story.tags.subject, story.tags.topic, story.tags.chapter, ...story.tags.exams, ...story.categories].filter(Boolean).length;
  return <li className="space-y-2 rounded-lg border p-3">
    <div className="flex items-center gap-1">
      <span className="flex-1 text-xs font-semibold text-muted-foreground">{index + 1}. {story.sourceName || 'Own story'}</span>
      <Button size="icon" variant="ghost" aria-label="Move up" disabled={disabled || index === 0} onClick={() => move(-1)}><ArrowUp className="h-4 w-4" /></Button>
      <Button size="icon" variant="ghost" aria-label="Move down" disabled={disabled || index === count - 1} onClick={() => move(1)}><ArrowDown className="h-4 w-4" /></Button>
      <Button size="icon" variant="ghost" aria-label="Remove" disabled={disabled} onClick={remove}><Trash2 className="h-4 w-4" /></Button>
    </div>
    <Input aria-label={`Headline ${index + 1}`} placeholder="Headline" value={story.title} disabled={disabled} onChange={(event) => patch({ title: event.target.value })} />
    {story.editorNote.includes(UNCHECKED_NOTE) ? <p role="status" className="rounded-md bg-amber-50 p-2 text-xs text-amber-900 dark:bg-amber-950 dark:text-amber-200">Not checked against the article. Gemini could not open its link and wrote this from the summary only, so check the facts before publishing. Remove the line from the internal note once checked.</p> : null}
    <StoryImage image={story.image} disabled={disabled} idea={pictureIdeaOf(story.editorNote) || story.title} onChange={(image) => patch({ image })} />
    <Section title="Quick facts box" hint={story.profile?.name}><ProfileFields profile={story.profile} disabled={disabled} onChange={(profile) => patch({ profile })} /></Section>
    <Area label="Summary of the event" rows={3} value={story.note} disabled={disabled} onChange={(note) => patch({ note })} />
    <Area label="Key points (one bullet per line)" rows={5} value={story.keyFacts.join('\n')} disabled={disabled} onChange={(text) => patch({ keyFacts: text ? text.split('\n') : [] })} />
    <Section title="AI draft" hint="model chosen in AI model settings"><LocalAiDraft story={story} disabled={disabled} update={update} /></Section>
    <Section title="Tags" hint={tagCount ? `${tagCount} added` : undefined}><TagFields story={story} references={references} disabled={disabled} update={update} /></Section>
    <Section title="Background, relevance and questions" hint={story.mcqs.length ? `${story.mcqs.length} question(s)` : undefined}><StudyFields story={story} disabled={disabled} update={update} aiAvailable={aiAvailable} /></Section>
    {(['hi', 'pa'] as const).map((language) => <Section key={language} title={LANGUAGE_NAMES[language]} hint={story.translations[language]?.title ? 'started' : undefined}>
      <TranslationFields story={story} language={language} disabled={disabled} update={update} aiAvailable={aiAvailable} />
    </Section>)}
    <Section title="Reviewer and internal note" hint={references.people.find((person) => person.id === story.assigneeId)?.name}>
      <select aria-label="Reviewer" className={boxClass} value={story.assigneeId} disabled={disabled} onChange={(event) => patch({ assigneeId: event.target.value })}>
        <option value="">No reviewer</option>{references.people.map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}
      </select>
      <Area label="Internal note (students never see this)" value={story.editorNote} disabled={disabled} onChange={(editorNote) => patch({ editorNote })} />
    </Section>
  </li>;
}
