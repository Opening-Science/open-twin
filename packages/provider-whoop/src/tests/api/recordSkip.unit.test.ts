/**
 * WHAT: A WHOOP record in an unexpected shape is skipped on its own, not with its page.
 * NOT: Must not call the live WHOOP API or use real participant data.
 * GOVERNED BY: DECISIONS.md#d6
 * CORRECTNESS: NONE — see docs/findings/no-external-authority.md
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getWhoopData } from '../../index';
import { TokenHandler } from '../../utils/tokenUtils';

// Synthetic sleep records; no real participant data.
const sleep = (id: string, day: string, timezone_offset: unknown) => ({
  id,
  start: `${day}T00:00:00.000Z`,
  end: `${day}T07:00:00.000Z`,
  timezone_offset,
  nap: false
});

const stubWhoop = (secondPage: unknown[] | Response) =>
  vi.stubGlobal(
    'fetch',
    vi.fn((input: RequestInfo | URL) => {
      const url = new URL(typeof input === 'string' ? input : input.toString());
      const page = (records: unknown[], next_token: string | null = null) =>
        new Response(JSON.stringify({ records, next_token }), { status: 200 });
      if (url.pathname.endsWith('/recovery')) return page([{ sleep_id: 's1', score: { recovery_score: 60 } }]);
      if (url.pathname.endsWith('/activity/sleep'))
        return url.searchParams.get('nextToken') === 'page-2'
          ? secondPage instanceof Response
            ? secondPage
            : page(secondPage)
          : page([sleep('s1', '2026-06-01', '+01:00')], 'page-2');
      return page([]);
    })
  );

const fetchWindow = () => {
  const handler = new TokenHandler({ clientId: 'c', clientSecret: 's', redirectUri: 'https://example.com/cb' }, '');
  handler.setTokens({ access_token: 'a', refresh_token: 'r', expires_in: 3600, token_type: 'bearer' });
  return getWhoopData({ start: '2026-06-01T00:00:00.000Z', end: '2026-06-03T00:00:00.000Z' }, handler, {
    subjectKey: 'user-1'
  });
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('one WHOOP record in an unexpected shape', () => {
  it('keeps a sleep whose offset is "Z", as +00:00', async () => {
    stubWhoop([sleep('s2', '2026-06-02', 'Z')]);
    const { data, issues } = await fetchWindow();
    expect(data.sleep.map(({ id, timezone_offset }) => [id, timezone_offset])).toEqual([
      ['s1', '+01:00'],
      ['s2', '+00:00']
    ]);
    expect(issues).toBeUndefined();
  });

  it('skips only that record, keeps the rest of its page and the pages before, and says so', async () => {
    stubWhoop([sleep('s2', '2026-06-02', 'Europe/Berlin'), sleep('s3', '2026-06-02', '-05:00')]);
    const { data, issues } = await fetchWindow();
    expect(data.sleep.map(({ id }) => id)).toEqual(['s1', 's3']);
    expect(data.recovery).toHaveLength(1);
    expect(issues?.issue).toHaveLength(1);
    expect(issues?.issue[0]?.diagnostics).toContain('Skipped 1 Whoop sleep record(s)');
    // The skipped record's content is not in the issue.
    expect(JSON.stringify(issues)).not.toContain('Europe/Berlin');
  });
});

describe('a later WHOOP page that fails as a whole', () => {
  it('keeps the sleep from the page before an HTTP error, and reports the error', async () => {
    stubWhoop(new Response('', { status: 500 }));
    const { data, issues } = await fetchWindow();
    expect(data.sleep.map(({ id }) => id)).toEqual(['s1']);
    expect(data.recovery).toHaveLength(1);
    expect(issues?.issue).toHaveLength(1);
  });

  it('keeps the sleep from the page before a page in the wrong shape, and reports it', async () => {
    stubWhoop(new Response(JSON.stringify({ unexpected: true }), { status: 200 }));
    const { data, issues } = await fetchWindow();
    expect(data.sleep.map(({ id }) => id)).toEqual(['s1']);
    expect(issues?.issue).toHaveLength(1);
    expect(issues?.issue[0]?.diagnostics).toContain('did not match the expected shape');
  });
});
