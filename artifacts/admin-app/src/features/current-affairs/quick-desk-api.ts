import { adminRequest } from '@/lib/admin-request';

export type QuickDeskItem = { title: string; note: string; url: string; sourceName: string };
export type QuickDeskStory = { id: string; title: string; url: string; sourceName: string };
export type QuickDeskHeadline = QuickDeskStory & { duplicates: QuickDeskStory[] };
export type QuickDesk = {
  date: string;
  headlines: QuickDeskHeadline[];
  version: string;
  draft: { items: QuickDeskItem[] } | null;
  post: { published: boolean; items: QuickDeskItem[] } | null;
};

const post = <T,>(path: string, body: Record<string, unknown>) =>
  adminRequest<T>(`/admin/current-affairs/quick${path}`, { method: 'POST', body: JSON.stringify(body) });

export const getQuickDesk = (date: string) =>
  adminRequest<QuickDesk>(`/admin/current-affairs/quick?date=${encodeURIComponent(date)}`);
export const fetchQuickDeskFeeds = () => post<{ created: number; failed: number }>('/fetch', {});
export const saveQuickDeskDraft = (date: string, items: QuickDeskItem[], version: string) =>
  post<{ version: string }>('/draft', { date, items, version });
export const publishQuickDesk = (date: string, items: QuickDeskItem[], version: string) =>
  post<{ storyCount: number }>('/publish', { date, items, version });
export const unpublishQuickDesk = (date: string, version: string) =>
  post<{ version: string }>('/unpublish', { date, version });
