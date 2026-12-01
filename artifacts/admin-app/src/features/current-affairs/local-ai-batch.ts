// Drafts every untouched story in turn. Nothing is saved or published here.
import type { LocalDraft } from './local-ai';
import type { Story } from './quick-desk-api';

export type BatchResult = { id: string; title: string; ok: boolean; detail: string };
type Tools = {
  getText: (url: string) => Promise<string>;
  draft: (headline: string, source: string) => Promise<{ draft: LocalDraft; invented: string[] }>;
  apply: (id: string, draft: LocalDraft) => void;
  report: (result: BatchResult) => void;
  progress: (position: number, total: number) => void;
  stopped: () => boolean;
};

/** Stop when the model itself keeps failing, since later stories would fail too. */
const MODEL_FAILURE_LIMIT = 2;

/**
 * A story is untouched when it has a source link and no study material or translation.
 * A note counts as untouched only if it is the headline summary copied in automatically.
 */
export const needsDraft = (story: Story, summaries: ReadonlySet<string>) =>
  Boolean(story.url && story.title) && (!story.note || summaries.has(story.note))
  && !story.why && !story.background && !story.revision && story.keyFacts.length === 0 && story.mcqs.length === 0
  && Object.keys(story.translations).length === 0;

const reason = (error: unknown) => error instanceof Error ? error.message : 'Unknown error';

export async function draftAll(stories: Story[], tools: Tools) {
  let modelFailures = 0;
  for (const [index, story] of stories.entries()) {
    if (tools.stopped()) return;
    tools.progress(index + 1, stories.length);
    const result = (ok: boolean, detail: string) => tools.report({ id: story.id, title: story.title, ok, detail });
    let source: string;
    try {
      source = await tools.getText(story.url);
    } catch (error) {
      result(false, reason(error));
      continue;
    }
    if (tools.stopped()) return;
    try {
      const { draft, invented } = await tools.draft(story.title, source);
      if (tools.stopped()) return;
      tools.apply(story.id, draft);
      modelFailures = 0;
      result(true, invented.length ? `Drafted. Check these figures: ${invented.join(', ')}` : 'Drafted. Check before approving.');
    } catch (error) {
      result(false, reason(error));
      if (++modelFailures >= MODEL_FAILURE_LIMIT) throw new Error('Stopped after repeated model errors.');
    }
  }
}
