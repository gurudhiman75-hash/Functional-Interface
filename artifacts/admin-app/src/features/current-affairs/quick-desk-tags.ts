// Fixed topic tags for headlines and stories. Keep in step with the API list.
import type { Language } from './quick-desk-api';

export type Tag = { key: string; label: Record<Language, string>; words: string[] };

const tag = (key: string, en: string, hi: string, pa: string, words: string[]): Tag => ({ key, label: { en, hi, pa }, words });

/** Order here is the order of sections in a brief. */
export const TAGS: Tag[] = [
  tag('national', 'National', 'राष्ट्रीय', 'ਰਾਸ਼ਟਰੀ', ['lok sabha', 'rajya sabha', 'parliament', 'supreme court', 'high court', 'union cabinet', 'prime minister', 'president murmu', 'election commission', 'chief minister']),
  tag('economy_banking', 'Economy & Banking', 'अर्थव्यवस्था और बैंकिंग', 'ਅਰਥਵਿਵਸਥਾ ਅਤੇ ਬੈਂਕਿੰਗ', ['rbi', 'reserve bank', 'repo rate', 'gdp', 'inflation', 'sebi', 'budget', 'bank', 'gst', 'sensex', 'nifty', 'rupee', 'fiscal', 'tax', 'imf', 'world bank']),
  tag('international', 'International', 'अंतरराष्ट्रीय', 'ਅੰਤਰਰਾਸ਼ਟਰੀ', ['united nations', 'un ', 'wto', 'nato', 'g20', 'brics', 'china', 'russia', 'ukraine', 'gaza', 'israel', 'united states', 'bilateral', 'foreign minister']),
  tag('sports', 'Sports', 'खेल', 'ਖੇਡਾਂ', ['cricket', 'olympic', 'fifa', 'hockey', 'tennis', 'badminton', 'athlete', 'medal', 'tournament', 'champion', 'ipl', 'world cup', 'chess']),
  tag('science_tech', 'Science & Tech', 'विज्ञान और प्रौद्योगिकी', 'ਵਿਗਿਆਨ ਅਤੇ ਤਕਨਾਲੋਜੀ', ['isro', 'nasa', 'satellite', 'launch', 'artificial intelligence', 'semiconductor', 'research', 'vaccine', 'space', 'quantum', 'drdo']),
  tag('environment', 'Environment', 'पर्यावरण', 'ਵਾਤਾਵਰਣ', ['climate', 'pollution', 'wildlife', 'tiger', 'forest', 'biodiversity', 'emission', 'air quality', 'wetland', 'ramsar']),
  tag('punjab', 'Punjab', 'पंजाब', 'ਪੰਜਾਬ', ['punjab', 'chandigarh', 'ludhiana', 'amritsar', 'jalandhar', 'patiala', 'bhagwant mann', 'sikh']),
  tag('defence_security', 'Defence & Security', 'रक्षा और सुरक्षा', 'ਰੱਖਿਆ ਅਤੇ ਸੁਰੱਖਿਆ', ['army', 'navy', 'air force', 'missile', 'defence', 'exercise', 'border', 'terror', 'bsf', 'military']),
  tag('appointments', 'Appointments', 'नियुक्तियां', 'ਨਿਯੁਕਤੀਆਂ', ['appointed', 'appoints', 'takes charge', 'new chief', 'new governor', 'sworn in', 'named as', 'assumes office']),
  tag('awards', 'Awards & Honours', 'पुरस्कार और सम्मान', 'ਪੁਰਸਕਾਰ ਅਤੇ ਸਨਮਾਨ', ['award', 'prize', 'honoured', 'bharat ratna', 'padma', 'nobel', 'felicitated', 'gandhi medal']),
  tag('obituaries', 'Obituaries', 'निधन', 'ਦੇਹਾਂਤ', ['passes away', 'dies', 'died', 'demise', 'no more', 'obituary', 'last rites']),
  tag('schemes_policy', 'Schemes & Policy', 'योजनाएं और नीति', 'ਯੋਜਨਾਵਾਂ ਅਤੇ ਨੀਤੀ', ['scheme', 'yojana', 'mission', 'policy', 'launches', 'bill', 'act ', 'subsidy', 'initiative']),
  tag('reports_indices', 'Reports & Indices', 'रिपोर्ट और सूचकांक', 'ਰਿਪੋਰਟਾਂ ਅਤੇ ਸੂਚਕਾਂਕ', ['report', 'index', 'ranking', 'ranks', 'survey', 'rank ']),
  tag('agreements', 'MoUs & Agreements', 'समझौते', 'ਸਮਝੌਤੇ', ['mou', 'agreement', 'treaty', 'pact', 'signs', 'memorandum']),
  tag('summits', 'Summits & Conferences', 'शिखर सम्मेलन', 'ਸਿਖਰ ਸੰਮੇਲਨ', ['summit', 'conference', 'forum', 'meet ', 'session']),
  tag('important_days', 'Important Days', 'महत्वपूर्ण दिवस', 'ਮਹੱਤਵਪੂਰਨ ਦਿਨ', ['world day', 'international day', 'diwas', 'day 20', 'observed on', 'celebrated on']),
];

const BY_KEY = new Map(TAGS.map((entry) => [entry.key, entry]));
export const tagLabel = (key: string, language: Language = 'en') => BY_KEY.get(key)?.label[language] ?? key;
export const tagIndex = (key: string | undefined) => (key ? TAGS.findIndex((entry) => entry.key === key) : -1);

/** Up to three tags suggested from the headline wording; the editor can change them. */
export function suggestTags(title: string, summary = ''): string[] {
  const text = `${title} ${summary}`.toLowerCase();
  // A word counts when it starts a word in the text, so "dies" does not match "studies".
  const found = (word: string) => new RegExp(`(^|[^a-z0-9])${word.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(text);
  return TAGS.map((entry) => ({ key: entry.key, hits: entry.words.filter(found).length }))
    .filter((entry) => entry.hits > 0).sort((a, b) => b.hits - a.hits || tagIndex(a.key) - tagIndex(b.key)).slice(0, 3).map((entry) => entry.key);
}
