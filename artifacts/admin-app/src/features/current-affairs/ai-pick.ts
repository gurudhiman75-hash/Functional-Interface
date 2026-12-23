// Asks the chosen model which of the day's headlines are most worth covering for exams.
import { generateJson } from './ai-client';
import type { AiSettings } from './ai-models';

export type PickInput = { id: string; title: string; sourceName: string };
export type Pick = { id: string; score: number; reason: string };
type Generate = (prompt: string, schema: object) => Promise<string>;

const BATCH = 80;
const schema = {
  type: 'object',
  properties: {
    picks: {
      type: 'array',
      items: {
        type: 'object',
        properties: { n: { type: 'integer' }, score: { type: 'integer', minimum: 1, maximum: 10 }, reason: { type: 'string' } },
        required: ['n', 'score', 'reason'],
      },
    },
  },
  required: ['picks'],
};

export function buildPickPrompt(items: PickInput[], keep: number) {
  const list = items.map((item, index) => `${index + 1}. ${item.title.slice(0, 160)} [${item.sourceName}]`).join('\n');
  return `You choose current affairs for Indian government exam preparation (SSC, Banking, Punjab state exams).
From the numbered headlines below, pick up to ${keep} that are most likely to be asked in exams: government decisions, schemes, laws and court rulings, RBI/economy figures, appointments, awards, summits and treaties, science and space, sports results of national importance, important reports and rankings, Punjab state policy.
Always pick disease outbreaks, major disasters with mass casualties, India's role in global groups, inter-state water disputes, Supreme Court rulings and national sports titles.
Skip crime stories about individuals, gossip, local incidents and routine updates with no examinable fact.
Score each pick from 1 (weak) to 10 (very likely asked). Give a reason of at most 12 words.
Return JSON only: {"picks":[{"n":<headline number>,"score":<1-10>,"reason":"..."}]}

Headlines:
${list}`;
}

/** Reads the model's reply, ignoring anything that points at a headline that does not exist. */
export function parsePicks(reply: string, items: PickInput[]): Pick[] {
  let data: unknown;
  try { data = JSON.parse(reply.trim().replace(/^```(?:json)?|```$/g, '')); } catch { throw new Error('The model did not return a usable list. Try again or choose another model.'); }
  const raw = Array.isArray(data) ? data : (data as { picks?: unknown })?.picks;
  if (!Array.isArray(raw)) throw new Error('The model did not return a usable list. Try again or choose another model.');
  const seen = new Set<string>();
  const picks: Pick[] = [];
  for (const entry of raw as { n?: unknown; score?: unknown; reason?: unknown }[]) {
    const item = items[Number(entry?.n) - 1];
    if (!item || seen.has(item.id)) continue;
    seen.add(item.id);
    picks.push({ id: item.id, score: Math.min(10, Math.max(1, Math.round(Number(entry.score) || 5))), reason: String(entry.reason ?? '').slice(0, 120) });
  }
  return picks;
}

export async function pickHeadlines(items: PickInput[], count: number, generate: Generate, progress?: (done: number, total: number) => void) {
  const batches: PickInput[][] = [];
  for (let start = 0; start < items.length; start += BATCH) batches.push(items.slice(start, start + BATCH));
  const all: Pick[] = [];
  for (const [index, batch] of batches.entries()) {
    progress?.(index, batches.length);
    all.push(...parsePicks(await generate(buildPickPrompt(batch, count), schema), batch));
  }
  progress?.(batches.length, batches.length);
  return all.sort((a, b) => b.score - a.score).slice(0, count);
}

export const pickWithAi = (settings: AiSettings, items: PickInput[], count: number, progress?: (done: number, total: number) => void) =>
  pickHeadlines(items, count, (prompt, jsonSchema) => generateJson(settings, { prompt, schema: jsonSchema, timeout: 240_000, contextTokens: 8192 }), progress);
