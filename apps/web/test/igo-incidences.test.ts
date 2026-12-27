/** ADR-0316. Check the pictured ray order and the common point of two possibly coincident lines. */
import { expect, it } from 'vitest';
import { dragEdit } from '@geomira/editor/drag-edit';
import { createEditor } from '@geomira/editor/state';
import { printPortable } from '@geomira/lang/portable';
import { currentClaims } from '../src/claim-current';
import { copies, sourceOf, trial } from './contest-cases';
import { registry } from './helpers';
import { measurements } from './regional-geometry';

type Drawing = ReturnType<typeof trial>;

const results = (d: Drawing) =>
  [...currentClaims(d.figure.doc, registry).values()].map((claim) => claim.value);

it.each(copies('igo-2015-i1'))('keeps the unsigned angle subtraction in %s', (id) => {
  // In the edited placement A and B lie on the same side of PQ. The former
  // position also allows the subtraction, with B across PQ from A.
  for (const [d, same] of [
    [trial(id), true],
    [trial(id, { P: 206 }), false],
  ] as const) {
    d.onCircle('ω', 'P', 'A', 'B');
    d.smaller('O', 'Q', 'O', 'A');
    d.degrees('P', 'A', 'Q', 90);
    d.equidistant('Q', 'P', 'B');
    expect(d.sameSide('P', 'Q', 'A', 'B')).toBe(same);
    expect(d.sameSide('Q', 'A', 'P', 'B')).toBe(false);
    expect(d.sameSide('P', 'A', 'B', 'Q')).toBe(true);
    const arc = 2 * d.angle('A', 'P', 'B');
    d.degrees('A', 'O', 'B', arc);
    expect(d.angle('A', 'Q', 'B') - d.angle('P', 'Q', 'A')).toBeCloseTo(arc, 8);
    if (id.startsWith('walk-')) {
      d.midpoint('A', 'P', 'R');
      d.equidistant('Q', 'P', 'R', 'B');
      d.equalAngles('P', 'Q', 'A', 'A', 'Q', 'R');
      d.degrees('R', 'Q', 'B', arc);
      d.degrees('A', 'Q', 'B', d.angle('A', 'Q', 'R') + d.angle('R', 'Q', 'B'));
      expect(results(d)).toEqual(['true']);
    }
  }
});

function checkMeeting(d: Drawing) {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.ordered('A', 'P', 'C');
  d.ordered('B', 'P', 'D');
  d.ordered('O', 'Q', 'P');
  d.collinear('A', 'E', 'D');
  d.collinear('B', 'F', 'C');
  d.perpendicular('Q', 'E', 'A', 'D');
  d.perpendicular('Q', 'F', 'B', 'C');
  d.onCircle('u', 'Q', 'E', 'F', 'M', 'N');
  d.parallel('Q', 'M', 'A', 'C');
  d.parallel('Q', 'N', 'B', 'D');
  d.collinear('M', 'E', 'T');
  d.collinear('N', 'F', 'T');
  d.equidistant('T', 'C', 'D');
  d.equidistant('T', 'E', 'F');
  for (const line of ['me', 'nf', 'l']) d.onLine(line, 'T');
  expect(results(d)).toEqual(['true', 'true', 'true']);
}

function slideQ(d: Drawing, fraction: number) {
  const { doc } = d.figure;
  const q = doc.objects.find((o) => o.name === 'Q');
  if (!q) throw new Error('Missing Q');
  const o = d.point('O');
  const v = d.vector('O', 'P');
  const to = { x: o.x + fraction * v.x, y: o.y + fraction * v.y };
  let state = createEditor(doc, { registry });
  for (const edit of [
    { kind: 'dragStart', id: q.id },
    { kind: 'dragMove', to },
    { kind: 'dragEnd' },
  ] as const) {
    const result = dragEdit(state, edit, { registry });
    if (!result.ok) throw new Error(result.reason);
    state = result.state;
  }
  const moved = measurements('igo-2022-i5', () => printPortable(state.doc));
  expect(moved.length('O', 'Q') / moved.length('O', 'P')).toBeCloseTo(fraction, 7);
  return moved;
}

it.each(copies('igo-2022-i5'))('keeps all three incidences across a diameter in %s', (id) => {
  for (const sign of [1, -1]) {
    for (const [B, Q] of [
      [349, 0.2],
      [350, 0.51],
      [351, 0.8],
    ] as const) {
      const start = trial(id, { A: sign * 170, B: sign * B, C: sign * 41, D: sign * 108 });
      const d = slideQ(start, Q);
      checkMeeting(d);
      if (B === 350) {
        d.midpoint('O', 'A', 'B');
        d.lengthIs('M', 'F', 0);
        d.lengthIs('N', 'E', 0);
        d.midpoint('T', 'E', 'F');
      }
    }
  }
});

it.each(copies('igo-2022-i5'))('can fail the bisector check independently in %s', (id) => {
  // Take Q off OP. The direct similarity still gives the two line incidences.
  const text = sourceOf(id).replace(/^Q = .+$/mu, 'Q = (0.5, -1.4)');
  const d = measurements('igo-2022-i5', () => text);
  expect(Math.abs(d.side('O', 'P', 'Q'))).toBeGreaterThan(0);
  d.collinear('M', 'E', 'T');
  d.collinear('N', 'F', 'T');
  expect(d.lineDistance('l', 'T')).toBeGreaterThan(0.01);
  expect(results(d).sort()).toEqual(['false', 'true', 'true']);
});

it.each(copies('igo-2022-i5'))('recovers the common point when ME equals NF in %s', (id) => {
  // In units of the radius, C = (3/5, 4/5), D = (−3/5, 4/5) and P = (0, 1/2).
  const C = (Math.atan2(4, 3) * 180) / Math.PI;
  const d = trial(id, { A: 180, B: 0, C, D: 180 - C, Q: 0.5 });
  checkMeeting(d);
  const r = d.length('O', 'A');
  expect(d.vector('O', 'T').x).toBeCloseTo(0, 8);
  expect(d.vector('O', 'T').y).toBeCloseTo((3 * r) / 5, 8);
});
