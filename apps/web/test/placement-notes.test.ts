import { expect, it } from 'vitest';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { recordedPlacement } from '../src/contest-placement';
import { catalogue } from '../src/example-index';
import { registry } from './helpers';

it('names precisely the recorded Move points in every preview and reopened diagram', () => {
  const ids: string[] = [];
  const lessons: string[] = [];
  for (const entry of catalogue()) {
    const names = Array.from(entry.text.matchAll(/^# Move (\S+) such that /gmu), (m) => m[1]);
    if (!names.length) {
      expect(entry.moved, entry.id).toBeUndefined();
      continue;
    }
    const sourceId = entry.id.replace(/^walk-/u, '');
    if (sourceId === entry.id) ids.push(sourceId);
    else lessons.push(sourceId);
    const where =
      names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + (names.at(-1) ?? '') : names[0];
    expect(entry.moved, entry.id).toBe(where);
    expect(entry.multiple, entry.id).toBe(names.length > 1);
    expect(entry.question).not.toContain('placed numerically');
    const { doc } = parsePortable(entry.text, registry);
    const saved = printPortable(doc);
    const { meta } = parsePortable(saved, registry).doc;
    const match = recordedPlacement(meta, registry);
    // A reopened lesson must resolve to the trusted problem's inputs and goals.
    expect(match?.example.id, entry.id).toBe(sourceId);
    expect(match?.example.moved, entry.id).toBe(where);
    expect(match?.example.multiple, entry.id).toBe(names.length > 1);
  }
  expect(ids).toHaveLength(31);
  expect(lessons).toEqual(
    expect.arrayContaining([
      'imo-2018-p6',
      'isl-2010-g5',
      'isl-2010-g7',
      'isl-2014-g6',
      'isl-2014-g7',
      'isl-2018-g6',
    ]),
  );
  expect(ids).toEqual(expect.arrayContaining(lessons));
  expect(ids).toEqual(
    expect.arrayContaining([
      'imo-2013-p3',
      'imo-2018-p6',
      'imo-2026-p2',
      'isl-2010-g7',
      'isl-2014-g5',
      'isl-2014-g6',
      'apmo-2023-p3',
      'usatst-2016-p6',
    ]),
  );
});

it('a copied problem heading or an arbitrary Move comment alone cannot identify a placement', () => {
  const example = catalogue().find((entry) => entry.id === 'imo-2018-p6');
  if (!example) throw new Error('IMO 2018 P6 missing');
  for (const text of [
    example.text.replace(/^# Move .+\n/mu, ''),
    example.text.replace(/^# (?!Move ).+\n/gmu, ''),
    example.text.replace(/^# A quadrilateral .+\n/mu, '# An unrelated figure\n'),
  ]) {
    const { doc } = parsePortable(text, registry);
    expect(recordedPlacement(doc.meta, registry)).toBeNull();
  }
});
