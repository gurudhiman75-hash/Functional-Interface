import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { AllLanguagesApprovalItem } from '@/features/question-studio/api';

const harness = vi.hoisted(() => ({
  approve: vi.fn(),
  read: vi.fn(),
  refresh: vi.fn(),
  bankHandoff: vi.fn(),
  oldApproval: vi.fn(),
  hasPermission: vi.fn(),
}));

vi.mock('@/integrations/AdminPermissionContext', () => ({
  useAdminPermissions: () => ({ hasPermission: harness.hasPermission }),
}));
vi.mock('@/features/question-studio/api', async (getOriginal) => ({
  ...(await getOriginal<typeof import('@/features/question-studio/api')>()),
  approveQuestionStudioAllLanguages: harness.approve,
  getQuestionStudioNativeEditorial: harness.read,
  acceptQuestionStudioNativeBatch: harness.bankHandoff,
}));
vi.mock('@/features/question-studio/NativeLocaleReview', async (getOriginal) => ({
  ...(await getOriginal<typeof import('@/features/question-studio/NativeLocaleReview')>()),
  NativeLocaleReview: () => null,
  ALL_LANGUAGE_APPROVAL_ENABLED: true,
}));
vi.mock('@/features/question-studio/native-review-preview-cache', () => ({
  prefetchNativePreview: vi.fn(),
}));
vi.mock('@/features/question-studio/useQuestionStudio', () => {
  const item = (id: string, itemNumber: number, stem: string) => ({
    id, itemNumber, generationRunId: 'run', status: 'unreviewed', currentVersionNumber: 2,
    payload: { language: 'en', packageId: 'NUM-001', stem, options: ['12', '18', '24', '30'],
      explanation: 'The minimum common multiple is 12.', correctIndex: 0 },
  });
  const items = [
    item('item-1', 1, 'Find the least common multiple of 4 and 6.'),
    item('item-2', 2, 'Find the greatest common divisor of 30 and 42.'),
    item('item-3', 3, 'Find the largest multiple of 14 below 400.'),
  ];
  const reviewPage = {
    runs: [{ id: 'run', publicCode: 'GEN-TEST', status: 'review', createdAt: '2026-12-10T09:00:00Z',
      requestSnapshot: { language: 'en', packageId: 'NUM-001', languages: ['en', 'hi', 'pa'] },
      reviewSummary: { total: 3, unreviewed: 3, needsFix: 0, approved: 0, rejected: 0 }, items }],
    duplicateMatches: [],
    pagination: { page: 1, pageSize: 10, totalPages: 1, totalRuns: 1 },
  };
  const capabilities = {
    difficulties: ['Medium'], maxBatchSize: 25,
    packages: [{ packageId: 'NUM-001', label: 'Number System', enabled: true, engineId: 'quant-v4',
      subject: 'Quantitative Aptitude', supportedLanguages: ['en', 'hi', 'pa'], supportedDifficulties: ['Medium'] }],
  };
  return {
    useQuestionStudio: () => ({ capabilities, updateItems: harness.oldApproval }),
    useQuestionStudioReviewPage: () => ({ reviewPage, refreshReviewPage: harness.refresh }),
  };
});

let Page: typeof import('@/pages/content/QuestionStudioCockpitPage')['QuestionStudioCockpitPage'];
beforeAll(async () => {
  Page = (await import('@/pages/content/QuestionStudioCockpitPage')).QuestionStudioCockpitPage;
});

beforeEach(() => {
  vi.clearAllMocks();
  harness.hasPermission.mockReturnValue(true);
  localStorage.clear();
  harness.read.mockImplementation(async (itemId: string, version: number) => ({
    itemId, version, locales: ['hi', 'pa'].map(language => ({ language, status: 'approved', revision: 1 })),
  }));
  harness.approve.mockImplementation(async (items: AllLanguagesApprovalItem[]) => ({
    results: items.map(({ itemId, languages }) => ({
      itemId, ok: true, approved: languages.map(language => ({ language, revision: 1 })),
    })),
  }));
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

async function openReview() {
  render(<MemoryRouter><Page /></MemoryRouter>);
  const tab = screen.getByRole('tab', { name: /review/i });
  fireEvent.mouseDown(tab, { button: 0, ctrlKey: false });
  await screen.findByText('Multilingual Review Studio');
}

describe('Question Studio all-language approval controls', () => {
  it('uses one action for English, Hindi and Punjabi without calling bank handoff', async () => {
    await openReview();
    fireEvent.click(screen.getAllByRole('button', { name: 'Approve all languages' })[0]!);
    await waitFor(() => expect(harness.refresh).toHaveBeenCalledWith({ background: true }));
    expect(harness.approve).toHaveBeenCalledWith([
      { itemId: 'item-1', languages: ['hi', 'pa'], expectedStatus: 'unreviewed', expectedVersion: 2 },
    ]);
    expect(await screen.findByText('Verified in Question Studio: English · Hindi · Punjabi')).toBeVisible();
    expect(harness.oldApproval).not.toHaveBeenCalled();
    expect(harness.bankHandoff).not.toHaveBeenCalled();
  });

  it('withholds success when a successful POST is missing a saved translation', async () => {
    harness.read.mockResolvedValueOnce({
      itemId: 'item-1', version: 2, locales: [{ language: 'hi', status: 'approved', revision: 1 }],
    });
    await openReview();
    const button = screen.getAllByRole('button', {name: 'Approve all languages'})[0]!;
    fireEvent.click(button);
    await waitFor(() => expect(button.parentElement?.querySelector('[role="alert"]'))
      .toHaveTextContent('Could not verify'));
    expect(screen.queryByText(/Verified in Question Studio:/)).toBeNull();
    expect(harness.approve).toHaveBeenCalledTimes(1);
  });

  it('shows a blocked decision beside the clicked button even when the queue summary is off screen', async () => {
    harness.approve.mockResolvedValueOnce({ results: [{
      itemId: 'item-1', ok: false, code: 'NATIVE_APPROVE_SAVED_EDIT_REQUIRES_REVIEW',
      details: { language: 'pa' },
    }] });
    await openReview();
    const button = screen.getAllByRole('button', { name: 'Approve all languages' })[0]!;
    fireEvent.click(button);
    await waitFor(() => expect(button.parentElement?.querySelector('[role="alert"]'))
      .toHaveTextContent('Punjabi: A saved language edit needs individual review'));
    expect(harness.approve).toHaveBeenCalledTimes(1);
    expect(harness.oldApproval).not.toHaveBeenCalled();
  });

  it('sends only the checked questions, and keeps a blocked question selected for review', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    harness.approve.mockResolvedValueOnce({ results: [
      { itemId: 'item-1', ok: true, approved: [{ language: 'hi', revision: 1 }, { language: 'pa', revision: 1 }] },
      { itemId: 'item-2', ok: false, code: 'NATIVE_APPROVE_QUALITY_BLOCKED', details: {
        language: 'pa', issues: [{ message: 'Option meaning changed' }],
      } },
    ] });
    await openReview();
    const first = screen.getByRole('checkbox', { name: 'Select generated item 1' });
    const second = screen.getByRole('checkbox', { name: 'Select generated item 2' });
    fireEvent.click(first);
    fireEvent.click(second);
    fireEvent.click(screen.getByRole('button', { name: 'Approve selected in all languages' }));
    expect(await screen.findByText(/Punjabi: Option meaning changed/)).toBeVisible();
    expect(harness.approve.mock.calls[0]?.[0].map((item: AllLanguagesApprovalItem) => item.itemId))
      .toEqual(['item-1', 'item-2']);
    expect(first).toHaveAttribute('aria-checked', 'false');
    expect(second).toHaveAttribute('aria-checked', 'true');
  });

  it('does not allow users without review permission to submit approval', async () => {
    harness.hasPermission.mockReturnValue(false);
    await openReview();
    expect(screen.getAllByRole('button', { name: 'Approve all languages' }).every(button =>
      (button as HTMLButtonElement).disabled)).toBe(true);
    expect(harness.approve).not.toHaveBeenCalled();
  });
});
