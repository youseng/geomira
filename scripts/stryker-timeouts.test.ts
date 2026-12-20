/**
 * ADR-0058: a mutant's run is a timeout after timeoutFactor × the time of the tests that cover it
 * plus timeoutMS (Stryker's rule). A timed-out mutant counts as detected and costs its whole
 * timeout, so the cold runs' minutes were mostly timeouts (ADR-0057); every config waits 1.2 × the
 * tests' time plus 2.5 s instead of Stryker's defaults (1.5 × plus 5 s).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import discovery from '../vitest.discovery.config';

const ROOT = join(import.meta.dirname, '..');

describe('Stryker timeouts (ADR-0058)', () => {
  for (const pkg of ['num', 'kernel', 'claims', 'discovery'])
    it(`stryker.${pkg}.json waits 1.2 × the covering tests' time plus 2.5 s`, () => {
      const config = JSON.parse(readFileSync(join(ROOT, `stryker.${pkg}.json`), 'utf8')) as {
        timeoutMS?: number;
        timeoutFactor?: number;
        coverageAnalysis?: string;
      };
      expect([config.timeoutFactor, config.timeoutMS, config.coverageAnalysis]).toEqual([
        1.2,
        2500,
        'perTest',
      ]);
    });
});

describe('the nightly shard limit (ADR-0059)', () => {
  it("Stryker stops a shard at 150 minutes; the job's own limit, 170, leaves time to save", () => {
    const yml = readFileSync(join(ROOT, '.github', 'workflows', 'nightly.yml'), 'utf8');
    expect(yml).toContain('timeout 150m pnpm exec stryker');
    expect(yml).toMatch(
      /name: mutation-\$\{\{ matrix\.id \}\}\n(?: {4}.*\n)*? {4}timeout-minutes: 170\n/u,
    );
  });
});

it('allows ten minutes for discovery’s initial unmutated run only (ADR-0258)', () => {
  const config = JSON.parse(readFileSync(join(ROOT, 'stryker.discovery.json'), 'utf8')) as {
    dryRunTimeoutMinutes?: number;
  };
  expect(config.dryRunTimeoutMinutes).toBe(10);
});

it('uses the package hang guard during discovery mutation testing (ADR-0055, ADR-0258)', () => {
  expect(discovery.test?.testTimeout).toBe(15_000);
});
