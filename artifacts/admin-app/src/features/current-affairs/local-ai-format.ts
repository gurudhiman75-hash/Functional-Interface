// The editor's preferred layout for local drafts, remembered on this computer.
import { useSyncExternalStore } from 'react';

export type DraftFormat = { instructions: string; points: number; questions: number };

export const DEFAULT_FORMAT: DraftFormat = {
  instructions: `Write in simple, direct English.
whyInNews: the summary of the event in 2 or 3 sentences: what happened, who did it and when.
keyPoints: bullet points, one fact each, under 25 words. Put figures, dates, places and organisations first.
background: leave empty.
examRelevance: leave empty.
Questions: prelims style, testing a specific fact.`,
  points: 5,
  questions: 2,
};

const KEY = 'examtree.draft-format-v2';
const count = (value: unknown, min: number, max: number, fallback: number) =>
  typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max ? value : fallback;

function load(): DraftFormat {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY) ?? 'null') as Partial<DraftFormat> | null;
    if (!saved) return DEFAULT_FORMAT;
    return {
      instructions: typeof saved.instructions === 'string' ? saved.instructions : DEFAULT_FORMAT.instructions,
      points: count(saved.points, 3, 10, DEFAULT_FORMAT.points),
      questions: count(saved.questions, 0, 5, DEFAULT_FORMAT.questions),
    };
  } catch { return DEFAULT_FORMAT; }
}

let current: DraftFormat | null = null;
const listeners = new Set<() => void>();
const read = () => current ??= load();

export function saveFormat(next: DraftFormat) {
  current = next;
  try { window.localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* Kept for this visit only. */ }
  listeners.forEach((listener) => listener());
}

/** One format shared by every story card. */
export const useDraftFormat = () => useSyncExternalStore((listener) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}, read);
