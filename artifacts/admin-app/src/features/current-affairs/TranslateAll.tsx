import { useEffect, useRef, useState } from 'react';
import { Languages, Loader2, Square } from 'lucide-react';

import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { listModels, readModel } from '@/features/current-affairs/local-ai';
import { englishOf, isComplete, translateWithLocalModel } from '@/features/current-affairs/local-translate';
import { TRANSLATIONS, type Story, type StoryText, type Translation } from '@/features/current-affairs/quick-desk-api';

type Job = { story: Story; language: Translation };

/** Fills Hindi and Punjabi only where nothing has been written yet. */
export function TranslateAll({ stories, disabled, onRunning, apply }: {
  stories: Story[]; disabled: boolean; onRunning: (running: boolean) => void;
  apply: (id: string, language: Translation, text: StoryText) => void;
}) {
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState('');
  const [skipped, setSkipped] = useState<string[]>([]);
  const stop = useRef(false);
  useEffect(() => () => { stop.current = true; }, []);
  const jobs: Job[] = stories.filter((story) => story.title && (story.note || story.keyFacts.length || story.mcqs.length))
    .flatMap((story) => TRANSLATIONS.filter((language) => !story.translations[language]?.title && !isComplete(englishOf(story), story.translations[language])).map((language) => ({ story, language })));

  const start = async () => {
    stop.current = false;
    setRunning(true); onRunning(true); setSkipped([]);
    let failures = 0;
    try {
      const model = readModel().trim();
      await listModels();
      for (const [index, { story, language }] of jobs.entries()) {
        if (stop.current) break;
        setStatus(`Translating ${index + 1} of ${jobs.length}…`);
        try {
          const { translated, missing } = await translateWithLocalModel(model, story, language);
          if (stop.current) break;
          apply(story.id, language, translated);
          failures = 0;
          if (missing.length) setSkipped((current) => [...current, `${story.title} (${language.toUpperCase()}): check figures ${missing.join(', ')}`]);
        } catch (error) {
          setSkipped((current) => [...current, `${story.title} (${language.toUpperCase()}): ${error instanceof Error ? error.message : 'failed'}`]);
          if (++failures >= 2) throw new Error('Stopped after repeated model errors.');
        }
      }
      setStatus(stop.current ? 'Stopped. Save the draft to keep what was added.' : 'Finished. Have a native reader check each translation, then save.');
    } catch (error) {
      setStatus('');
      showToast.error('Translation stopped', error instanceof Error ? error.message : 'Unknown error');
    } finally { setRunning(false); onRunning(false); }
  };

  return <div className="space-y-2">
    <div className="flex flex-wrap gap-2">
      <Button size="sm" variant="outline" disabled={disabled || running || jobs.length === 0} onClick={() => void start()}>
        {running ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Languages className="mr-2 h-4 w-4" />}Translate all with local AI ({jobs.length})
      </Button>
      {running ? <Button size="sm" variant="ghost" onClick={() => { stop.current = true; setStatus('Stopping after the current step…'); }}><Square className="mr-2 h-4 w-4" />Stop</Button> : null}
    </div>
    {status ? <p role="status" className="text-xs text-muted-foreground">{status}</p> : null}
    {skipped.map((line) => <p key={line} className="text-xs text-amber-700 dark:text-amber-400">{line}</p>)}
  </div>;
}
