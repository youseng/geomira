import { expect, it } from 'vitest';
import { nationalDetails } from '../src/national-examples';

const credit = '# Source: https://example.org/paper.pdf';
it('keeps multi-digit positions distinct and matches the edition names', () => {
  expect(nationalDetails('chinatst-2022-p13', credit)).toMatchObject({
    title: 'China TST 2022 P13',
    number: '13',
    paper: 'https://example.org/paper.pdf',
  });
  expect(nationalDetails('usamo-2020-p2', credit).title).toBe('USOMO 2020 P2');
  expect(nationalDetails('tstst-2025-p8', credit).title).toBe('USA TSTST 2025 P8');
  expect(nationalDetails('usatst-2015-p3', credit).title).toBe('USA TST 2015 P3');
});
it('rejects unrecognised positions and missing or invalid citations', () => {
  for (const id of [
    'imo-2022-p1',
    'vntst-2021-p0',
    'usamo-2012-p04',
    'chinatst-2022-p13-alt',
    'constructor-2021-p1',
  ]) {
    expect(() => nationalDetails(id, credit)).toThrow();
  }
  for (const src of ['', '# Source: javascript:alert(1)', '# Source: https://example.org/ wrong']) {
    expect(() => nationalDetails('irantst-2025-p4', src)).toThrow();
  }
});
