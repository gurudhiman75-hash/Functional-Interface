import { useState } from 'react';
import { Languages, Loader2 } from 'lucide-react';

import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { readAiSettings, setupProblem } from '@/features/current-affairs/ai-models';
import { translateWithAi } from '@/features/current-affairs/local-translate';
import type { Story, StoryText, Translation } from '@/features/current-affairs/quick-desk-api';

export function LocalTranslateButton({ story, language, disabled, apply }: {
  story: Story; language: Translation; disabled: boolean; apply: (text: StoryText) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [warnings, setWarnings] = useState<string[]>([]);
  return <div className="space-y-1">
    <Button size="sm" variant="outline" disabled={disabled || busy || !story.title} onClick={() => {
      if (story.translations[language] && !window.confirm('Replace the text in this language for this story?')) return;
      const settings = readAiSettings();
      const problem = setupProblem(settings);
      if (problem) { showToast.error('AI model not ready', problem); return; }
      setBusy(true);
      translateWithAi(settings, story, language).then(({ translated, missing, wrongScript }) => {
        apply(translated);
        setWarnings([
          'Translated. Have a Hindi or Punjabi reader check every line before approving.',
          ...(wrongScript.length ? [`Words in the wrong script, fix them: ${wrongScript.join(', ')}`] : []),
          ...(missing.length ? [`Check these figures, missing from the translation: ${missing.join(', ')}`] : []),
        ]);
      }).catch((error) => showToast.error('Translation failed', error instanceof Error ? error.message : 'Unknown error'))
        .finally(() => setBusy(false));
    }}>{busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Languages className="mr-2 h-4 w-4" />}Translate with AI</Button>
    {warnings.map((warning) => <p key={warning} className="text-xs text-amber-700 dark:text-amber-400">{warning}</p>)}
  </div>;
}
