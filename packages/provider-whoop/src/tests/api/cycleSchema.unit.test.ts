/**
 * WHAT: Regression tests for the WHOOP cycle schema's open (in-progress) cycle.
 * NOT: Must not call the live WHOOP API or use real participant data.
 * GOVERNED BY: DECISIONS.md#d1; DECISIONS.md#d6
 * CORRECTNESS: NONE — see docs/findings/no-external-authority.md
 */
import { describe, expect, it } from 'vitest';
import { WhoopCycleSchema } from '../../api/schemas/cycle';

// Synthetic cycle record; no real participant data.
const cycle = {
  id: 1001,
  start: '2026-06-19T06:00:00.000Z',
  score_state: 'SCORED',
  score: { strain: 8.2, average_heart_rate: 64 }
};

describe('WhoopCycleSchema end', () => {
  it('keeps the end of a finished cycle', () => {
    const end = '2026-06-20T06:00:00.000Z';
    expect(WhoopCycleSchema.parse({ ...cycle, end }).end).toBe(end);
  });

  it('accepts end: null for the cycle still in progress', () => {
    const parsed = WhoopCycleSchema.parse({ ...cycle, end: null });
    expect(parsed.end).toBeUndefined();
    expect(parsed.score?.strain).toBe(8.2);
  });

  it('leaves end absent when WHOOP omits it', () => {
    expect(WhoopCycleSchema.parse(cycle).end).toBeUndefined();
  });

  it('rejects a non-string end', () => {
    expect(WhoopCycleSchema.safeParse({ ...cycle, end: 42 }).success).toBe(false);
  });
});
