/**
 * WHAT: Checks that the connector tag on this package's output names the version in its package.json.
 * NOT:  Must not check what a version means; only that the tag and the package agree.
 * GOVERNED BY: DECISIONS.md#d9
 * CORRECTNESS: NONE — see docs/findings/no-external-authority.md
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { vcfToFhirBundle } from '../fhir/bundleBuilder';
import { readFixture } from './helpers';

describe('connector tag', () => {
  it('names the version in package.json on every resource', () => {
    // A version tag that drifts from the package it names cannot tell output
    // produced before a correction from output produced after it.
    const manifest = JSON.parse(readFileSync(join(import.meta.dirname, '../../package.json'), 'utf8'));
    const { bundle } = vcfToFhirBundle(readFixture('hiseq'), { timestamp: '2026-07-26T10:00:00Z' });
    const tags = (bundle.entry ?? []).flatMap((entry) => entry.resource?.meta?.tag ?? []);
    const ours = tags.filter((tag) => tag.code === 'genomics-vcf');
    expect(ours.length).toBeGreaterThan(0);
    expect(new Set(ours.map((tag) => tag.version))).toEqual(new Set([manifest.version]));
  });
});
