import { adminRequest } from '@/lib/admin-request';

export type QuickDeskItem = { title: string; note: string; url: string; sourceName: string };
export type QuickDeskHeadline = { id: string; title: string; url: string; sourceName: string };
export type QuickDesk = {
  date: string;
  headlines: QuickDeskHeadline[];
  post: { published: boolean; publishedAt: string | null; items: QuickDeskItem[] } | null;
};

const post = <T,>(path: string, body: Record<string, unknown>) =>
  adminRequest<T>(`/admin/current-affairs/quick${path}`, { method: 'POST', body: JSON.stringify(body) });

export const getQuickDesk = (date: string) =>
  adminRequest<QuickDesk>(`/admin/current-affairs/quick?date=${encodeURIComponent(date)}`);
export const fetchQuickDeskFeeds = () => post<{ created: number; failed: number }>('/fetch', {});
export const publishQuickDesk = (date: string, items: QuickDeskItem[]) =>
  post<{ storyCount: number }>('/publish', { date, items });
export const unpublishQuickDesk = (date: string) => post('/unpublish', { date });
