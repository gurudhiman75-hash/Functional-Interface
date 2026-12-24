import { adminRequest } from '@/lib/admin-request';

export type Language = 'en' | 'hi' | 'pa';
export type Translation = Exclude<Language, 'en'>;
export const TRANSLATIONS: Translation[] = ['hi', 'pa'];
export const LANGUAGE_NAMES: Record<Language, string> = { en: 'English', hi: 'हिन्दी (Hindi)', pa: 'ਪੰਜਾਬੀ (Punjabi)' };
export type Mcq = { question: string; options: string[]; answer: number; explanation: string };
export type Profile = { name: string; rows: { label: string; value: string }[] };
export type StoryText = { title: string; note: string; why: string; keyFacts: string[]; background: string; revision: string; mcqs: Mcq[]; profile?: Profile };
export type StoryTags = {
  subjectId: string; subject: string; topicId: string; topic: string; chapter: string;
  exams: string[]; relevantOn: string;
};
export type Story = StoryText & {
  id: string; url: string; sourceName: string; tags: StoryTags; categories: string[];
  image?: { url: string; caption: string; credit: string };
  assigneeId: string; editorNote: string;
  translations: Partial<Record<Translation, StoryText>>;
};
export type Stage = 'draft' | 'review' | 'approved' | 'published';
export type DeskAction = 'save' | 'submit' | 'return' | 'approve' | 'publish' | 'unpublish';
export type Headline = { id: string; bankingReview?: string | null; priorityReview?: string | null; mustInclude?: string | null; title: string; url: string; sourceName: string; summary: string; domain: string; sourceType: string; /** Time published, India time, e.g. "09:42 PM". */ publishedTime?: string | null };
export type References = {
  subjects: { id: string; name: string }[];
  topics: { id: string; name: string; subjectId: string | null }[];
  exams: { code: string; name: string }[];
  people: { id: string; name: string }[];
};
export type BankingSourceCheck = { key: string; label: string; page: string; status: string; count: number };
export type QuickDesk = {
  date: string; headlines: (Headline & { duplicates: Headline[] })[];
  bankingSources?: BankingSourceCheck[]; coverageSources?: BankingSourceCheck[];
  hidden?: (Headline & { hiddenReason: string })[]; hiddenCount?: number;
  lastFetchedAt?: string | null;
  stage: Stage; revision: number; stories: Story[];
  approved: Language[]; published: Language[];
  references: References; aiAvailable: boolean;
};
export type HistoryEntry = { revision: number; action: DeskAction; stage: Stage; detail: string; createdAt: string; actor: string };
export type RangeDay = { date: string; stage: Stage; approved: Language[]; stories: Omit<Story, 'assigneeId' | 'editorNote'>[] };
export type FeedSource = {
  id: string; name: string; sourceType: string; domain: string | null; mode: string; feedUrl: string; pageUrl: string;
  active: boolean; lastSyncedAt: string | null; lastStatus: string | null; lastError: string | null;
  directory?: { category: string; tracks: string[]; capture: string; access: string; notes: string } | null;
};
export type FeedTest = { count: number; undated: number; sample: { title: string; publishedAt: string | null }[] };

export const emptyText = (): StoryText => ({ title: '', note: '', why: '', keyFacts: [], background: '', revision: '', mcqs: [] });
export const emptyStory = (patch: Partial<Story> = {}): Story => ({
  ...emptyText(),
  id: `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
  url: '', sourceName: '', categories: [], assigneeId: '', editorNote: '', translations: {},
  tags: { subjectId: '', subject: '', topicId: '', topic: '', chapter: '', exams: [], relevantOn: '' },
  ...patch,
});

const base = '/admin/current-affairs/quick';
const get = <T,>(path: string, query: Record<string, string> = {}) =>
  adminRequest<T>(`${base}${path}${Object.keys(query).length ? `?${new URLSearchParams(query)}` : ''}`);
const post = <T,>(path: string, body: Record<string, unknown>) =>
  adminRequest<T>(`${base}${path}`, { method: 'POST', body: JSON.stringify(body) });

export const getQuickDesk = (date: string) => get<QuickDesk>('', { date });
export const getHistory = (date: string) => get<{ entries: HistoryEntry[] }>('/history', { date });
export const getRevision = (date: string, revision: number) => get<{ stories: Story[] }>('/revision', { date, revision: String(revision) });
export const getRange = (from: string, to: string) => get<{ days: RangeDay[] }>('/range', { from, to });
export const fetchQuickDeskFeeds = (date: string) => post<{ created: number; failed: number }>('/fetch', { date });
export const changeDesk = (action: DeskAction, body: { date: string; revision: number; stories?: Story[]; language?: Language; comment?: string }) =>
  post<{ revision: number }>(`/${action}`, body);
export const draftStudy = (story: Story) =>
  post<{ draft: Pick<StoryText, 'why' | 'keyFacts' | 'revision' | 'mcqs'>; warnings: string[] }>('/assist', { kind: 'study', story });
export const draftTranslation = (story: Story, language: Translation) =>
  post<{ draft: StoryText; warnings: string[] }>('/assist', { kind: 'translate', language, story });
/** PIB and RBI allow reuse with acknowledgement. */
export const allowsReuse = (url: string) => /^https:\/\/((www\.)?pib\.gov\.in|((www|m)\.)?rbi\.org\.in)\//i.test(url);
export const getSourceText = (url: string) => post<{ text: string }>('/source-text', { url });
export const getSources = () => get<{ sources: FeedSource[]; domains: string[]; types: string[] }>('/sources');
export const testFeed = (feedUrl: string) => post<FeedTest>('/sources/test', { feedUrl });
export const importSourceDirectory = () => post<{ added: number; updated: number; feeds: number; total: number }>('/sources/import-directory', {});
export const saveSource = (source: Record<string, unknown>) => post('/sources/save', source);
