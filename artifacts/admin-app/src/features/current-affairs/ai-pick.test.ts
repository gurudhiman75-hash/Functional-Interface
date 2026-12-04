import { describe, expect, it } from 'vitest';

import { parsePicks, pickHeadlines } from './ai-pick';

const items = Array.from({ length: 5 }, (_, index) => ({ id: `h${index + 1}`, title: `Headline ${index + 1}`, sourceName: 'PIB' }));

describe('ai pick', () => {
  it('maps numbers to headlines and drops invented or repeated ones', () => {
    const picks = parsePicks(JSON.stringify({ picks: [{ n: 2, score: 9, reason: 'Cabinet decision' }, { n: 2, score: 3, reason: 'dup' }, { n: 99, score: 8, reason: 'invented' }, { n: 4, score: 15, reason: 'x' }] }), items);
    expect(picks).toEqual([{ id: 'h2', score: 9, reason: 'Cabinet decision' }, { id: 'h4', score: 10, reason: 'x' }]);
  });
  it('accepts a bare list and fenced JSON', () => {
    expect(parsePicks('```json\n[{"n":1,"score":7,"reason":"r"}]\n```', items)).toHaveLength(1);
  });
  it('rejects unusable replies', () => {
    expect(() => parsePicks('sorry', items)).toThrow(/usable list/);
  });
  it('batches large days and keeps the best overall', async () => {
    const many = Array.from({ length: 170 }, (_, index) => ({ id: `m${index + 1}`, title: `T${index + 1}`, sourceName: 'S' }));
    let calls = 0;
    const picks = await pickHeadlines(many, 2, async () => { calls += 1; return JSON.stringify({ picks: [{ n: 1, score: calls * 3, reason: 'r' }] }); });
    expect(calls).toBe(3);
    expect(picks.map((pick) => pick.id)).toEqual(['m161', 'm81']);
  });
});
