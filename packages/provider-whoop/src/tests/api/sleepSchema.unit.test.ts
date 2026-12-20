/**
 * WHAT: Regression tests for the WHOOP sleep schema's timezone offset.
 * NOT: Must not call the live WHOOP API or use real participant data.
 * GOVERNED BY: DECISIONS.md#d1; DECISIONS.md#d6
 * CORRECTNESS: NONE — see docs/findings/no-external-authority.md
 */
import { describe, expect, it } from 'vitest';
import { WhoopSleepSchema } from '../../api/schemas/sleep';

// Synthetic sleep record; no real participant data.
const sleep = {
  id: 'sleep-tz',
  start: '2026-06-19T22:00:00.000Z',
  end: '2026-06-20T06:30:00.000Z',
  nap: false
};

describe('WhoopSleepSchema timezone_offset', () => {
  it.each(['+01:00', '-05:00', '+00:00', '+05:30', '+14:00'])('keeps %s', (offset) => {
    const parsed = WhoopSleepSchema.parse({ ...sleep, timezone_offset: offset });
    expect(parsed.timezone_offset).toBe(offset);
  });

  it('keeps UTC written as "Z" as +00:00', () => {
    expect(WhoopSleepSchema.parse({ ...sleep, timezone_offset: 'Z' }).timezone_offset).toBe('+00:00');
  });

  it('leaves the offset absent when WHOOP omits it', () => {
    expect(WhoopSleepSchema.parse(sleep).timezone_offset).toBeUndefined();
  });

  it.each(['+1:00', '0100', '+01', 'z', '+15:00', '+01:60', 'Europe/Berlin', ''])('rejects %j', (offset) => {
    expect(WhoopSleepSchema.safeParse({ ...sleep, timezone_offset: offset }).success).toBe(false);
  });

  it('rejects a non-string offset', () => {
    expect(WhoopSleepSchema.safeParse({ ...sleep, timezone_offset: 60 }).success).toBe(false);
  });
});
