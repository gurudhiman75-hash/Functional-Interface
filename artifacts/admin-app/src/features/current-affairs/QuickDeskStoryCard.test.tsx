import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { UNCHECKED_NOTE } from './ai-handoff';
import { emptyStory } from './quick-desk-api';
import { QuickDeskStoryCard } from './QuickDeskStoryCard';

vi.mock('@/components/shared/toast', () => ({ showToast: { success: vi.fn(), error: vi.fn() } }));

const references = { subjects: [], topics: [], exams: [], people: [] };
const card = (editorNote: string) => <ul><QuickDeskStoryCard story={emptyStory({ title: 'Scheme', editorNote })} index={0} count={1} references={references} aiAvailable={false} disabled={false} update={vi.fn()} move={vi.fn()} remove={vi.fn()} /></ul>;

it('warns on the story when Gemini wrote it without reading the article', () => {
  const { rerender } = render(card(`Picture idea: Parliament House\n${UNCHECKED_NOTE}`));
  expect(screen.getByRole('status')).toHaveTextContent('Not checked against the article');
  rerender(card('Picture idea: Parliament House'));
  expect(screen.queryByText(/Not checked against the article\. Gemini/)).toBeNull();
});
