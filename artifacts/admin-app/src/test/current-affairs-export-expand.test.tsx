import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { CurrentAffairsExportPage } from '@/pages/content/CurrentAffairsExportPage';

vi.mock('@/features/current-affairs/quick-desk-api', async (importOriginal) => {
  const original = await importOriginal<typeof import('@/features/current-affairs/quick-desk-api')>();
  const story = {
    ...original.emptyStory({ id: 's1', title: 'RBI releases report', note: 'The RBI released a report.', keyFacts: ['Covers April 2025 to March 2026'], why: 'Banking awareness',
      mcqs: [{ question: 'Which period?', options: ['A1', 'B1', 'C1', 'D1'], answer: 1, explanation: 'Because.' }] }),
  };
  return { ...original, getRange: vi.fn().mockResolvedValue({ days: [{ date: '2026-12-03', stage: 'published', approved: ['en'], stories: [story] }] }) };
});

describe('Export tab full text', () => {
  it('opens and closes the full story from a down arrow', async () => {
    render(<MemoryRouter><CurrentAffairsExportPage /></MemoryRouter>);
    fireEvent.click(screen.getByText('Load stories'));
    const arrow = await screen.findByRole('button', { name: /Show full text of RBI releases report/ });
    expect(screen.queryByText('Covers April 2025 to March 2026')).toBeNull();
    fireEvent.click(arrow);
    expect(screen.getByText('The RBI released a report.')).toBeTruthy();
    expect(screen.getByText('Covers April 2025 to March 2026')).toBeTruthy();
    expect(screen.getByText(/Q1\. Which period\?/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Hide full text of RBI releases report/ }));
    await waitFor(() => expect(screen.queryByText('Covers April 2025 to March 2026')).toBeNull());
  });
  it('expands every story of a day at once', async () => {
    render(<MemoryRouter><CurrentAffairsExportPage /></MemoryRouter>);
    fireEvent.click(screen.getByText('Load stories'));
    fireEvent.click(await screen.findByText('Expand all'));
    expect(screen.getByText('The RBI released a report.')).toBeTruthy();
    expect(screen.getByText('Collapse all')).toBeTruthy();
  });
});
