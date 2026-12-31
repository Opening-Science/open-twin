/**
 * WHAT: Checks that the connector tag on this package's output names the version in its package.json.
 * NOT:  Must not check what a version means; only that the tag and the package agree.
 * GOVERNED BY: DECISIONS.md#d9
 * CORRECTNESS: NONE — see docs/findings/no-external-authority.md
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CONNECTOR } from '../fhir/mappers/shared';

describe('CONNECTOR', () => {
  it('tags output with the version in package.json', () => {
    // A version tag that drifts from the package it names cannot tell output
    // produced before a correction from output produced after it.
    const manifest = JSON.parse(readFileSync(join(import.meta.dirname, '../../package.json'), 'utf8'));
    expect(CONNECTOR).toEqual({ connector: 'google-health', version: manifest.version });
  });
});
