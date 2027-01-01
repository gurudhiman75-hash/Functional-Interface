import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/integrations/AdminPermissionContext', () => ({ useAdminPermissions: () => ({ hasPermission: () => true }) }));
vi.mock('@/features/question-studio/useQuestionStudio', () => {
  const capabilities = {
    difficulties: ['Easy', 'Medium', 'Hard'], languages: ['en'], maxBatchSize: 50,
    packages: [{
      packageId: 'GEO-001', label: 'Geometry', enabled: true, engineId: 'quant-v4', subject: 'Quantitative Aptitude',
      chapter: 'Geometry', topic: 'Geometry', subtopic: 'Geometry', cpIds: ['GEO-CP-001', 'GEO-CP-014'],
      supportedLanguages: ['en'], supportedDifficulties: ['Hard', 'Medium'],
      availability: { counts: { 'GEO-CP-001': { Hard: 0, Medium: 4 }, 'GEO-CP-014': { Hard: 0, Medium: 0 } } },
    }],
  };
  const reviewPage = { runs: [], duplicateMatches: [], pagination: { page: 1, pageSize: 10, totalPages: 1, totalRuns: 0 } };
  return {
    useQuestionStudio: () => ({ capabilities }),
    useQuestionStudioReviewPage: () => ({ reviewPage, refreshReviewPage: vi.fn() }),
  };
});

afterEach(cleanup);

describe('Question Studio availability on screen', () => {
  it('hides empty checkpoints, shows the count and stops the batch at it', async () => {
    const { QuestionStudioCockpitPage: Page } = await import('@/pages/content/QuestionStudioCockpitPage');
    render(<MemoryRouter><Page /></MemoryRouter>);
    expect(await screen.findByText(/This choice has 4 different questions/)).toBeVisible();
    const count = screen.getByDisplayValue('4');
    fireEvent.change(count, { target: { value: '30' } });
    expect(screen.getByDisplayValue('4')).toBeVisible();
    expect(document.body.textContent).toContain('1 checkpoint has no Medium questions for this exam and is hidden.');
    expect(screen.queryByText('GEO-CP-014')).toBeNull();
    expect(screen.getByText('GEO-CP-001')).toBeVisible();
    expect(screen.getAllByText('4 available').length).toBeGreaterThan(0);
  });
});
