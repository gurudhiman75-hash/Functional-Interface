import { describe, expect, it } from 'vitest';
import { availableLabel, batchLimit, cpAvailable } from '@/features/question-studio/availability';
import type { GenerationPackage } from '@/features/question-studio/api';

const pkg = {
  difficultyFilterSupported: true,
  availability: {
    counts: { A: { Easy: 3, Medium: 50, Hard: 0 }, B: { Easy: 5, Medium: 50, Hard: 0 } },
    banking: { A: { Hard: 7 } },
  },
} as unknown as GenerationPackage;

describe('Question Studio availability', () => {
  it('uses banking counts only for banking exams', () => {
    expect(cpAvailable(pkg, 'A', 'Hard', false)).toBe(0);
    expect(cpAvailable(pkg, 'A', 'Hard', true)).toBe(7);
    expect(cpAvailable(pkg, 'A', 'Easy', true)).toBe(3);
  });
  it('limits a batch to what can be filled without repeats', () => {
    expect(batchLimit(pkg, [], ['A', 'B'], 'Easy', false)).toBe(8);
    expect(batchLimit(pkg, ['A', 'B'], ['A', 'B'], 'Easy', false)).toBe(6);
    expect(batchLimit(pkg, ['B', 'A'], ['A', 'B'], 'Easy', false)).toBe(7);
    expect(batchLimit(pkg, [], ['A', 'B'], 'Medium', false)).toBeUndefined();
    expect(batchLimit(pkg, [], ['A', 'B'], 'Hard', false)).toBe(0);
  });
  it('never restricts a choice that was not measured', () => {
    expect(batchLimit(pkg, [], ['A', 'NEW'], 'Hard', false)).toBeUndefined();
    expect(batchLimit({} as GenerationPackage, ['A'], ['A'], 'Hard', false)).toBeUndefined();
  });
  it('reads chapters without a difficulty filter', () => {
    const any = { difficultyFilterSupported: false, availability: { counts: { A: { Any: 9 } } } } as unknown as GenerationPackage;
    expect(cpAvailable(any, 'A', 'Medium', false)).toBe(9);
  });
  it('labels counts', () => {
    expect([undefined, 0, 4, 50].map(availableLabel)).toEqual(['', 'none available', '4 available', '50+ available']);
  });
});
