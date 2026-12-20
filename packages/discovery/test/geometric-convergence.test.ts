/** ADR-0180. A false equality can survive every local draw when a
 * convergence step is encoded as a geometric construction. */
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { expect, it } from 'vitest';
import { c, Figure, n, type Arg, REGISTRY as registry } from '../../claims/test/helpers/build';
import { find } from '../src/find';
import { precisionSteps } from '../src/precision';
import { drain } from '../src/ticking';

const units = '1000000000000000000000000000000';
const ratio = n((BigInt(units) + 1n).toString() + '/' + units);
const base = () => new Figure().point('O', 7, 11).point('B', 12, 25).point('A', 20, 18);
const projected = (p: Arg) => c('foot', c('foot', 'B', 'O', p), 'O', 'B');
const turn = (p: Arg) => c('rotate', p, 'B', n(90));
const update = (p: Arg) => projected(turn(p));
const start = c('rotate', c('divide', 'O', 'B', ratio), 'B', n(60));

function inspect(f: Figure, p: Arg, q: Arg = 'B') {
  const screen = screenFigure(f.doc, registry, 70696);
  const kind = claimKindRegistry().get('equal');
  if ('reason' in screen || !kind) throw Error('No screen');
  return drain(precisionSteps(f.doc, registry, screen.ctx)).test(kind, [f.expr(p), f.expr(q)]);
}

function job(f: Figure) {
  const r = find({ kind: 'find', doc: f.doc, seed: 70696 }, { registry });
  if (r.kind !== 'found') throw Error(r.kind);
  return [
    ...r.facts.flatMap((x) => x.chain ?? [x]),
    ...r.construction.shown,
    ...(r.construction.remaining ?? []),
    ...r.facts.flatMap((x) => [
      ...(x.consequences?.shown ?? []),
      ...(x.consequences?.remaining ?? []),
    ]),
  ];
}
function different(f: Figure, p: Arg) {
  const fig = f.add('X', p);
  const ids = [fig.id('B'), fig.id('X')];
  const equal = job(fig).filter(
    (x) => x.kind === 'equal' && ids.every((id) => x.objects.includes(id)),
  );
  expect(equal.map((x) => x.key)).toEqual([]);
  expect(inspect(fig, 'X')).not.toBe('consistent');
  expect(inspect(fig, 'B')).toBe('consistent');
  expect(inspect(fig, c('midpoint', 'A', 'A'), 'A')).toBe('consistent');
}

it('rejects single-use geometric contractions in a translated frame', () => {
  // In the OB frame, projected(a,b) = (a²/(a²+b²),0), strictly before B for b nonzero.
  for (const y of [25, -25, 9]) {
    const f = new Figure().point('O', 7, 11).point('B', 12, y).point('A', 20, 18);
    different(f, update(projected(start)));
  }
}, 60000);

it('does not let naming an intermediate affect the veto', () => {
  const f = base().add('D', projected(start));
  different(f, update('D'));
});

it('guards repeated projections starting with an ordinary angle and no small literal', () => {
  // Starting at 3/4, the gap is replaced by t²/(1+t²), always positive.
  for (const named of [true, false]) {
    const f = base();
    let x: Arg = projected(c('rotate', 'B', 'O', n(60)));
    for (let i = 1; i < 10; i++) {
      const y = update(x);
      if (!named) x = y;
      else {
        const key = 'P' + String(i);
        f.add(key, y);
        x = key;
      }
    }
    if (named) expect(inspect(f, x)).not.toBe('consistent');
    else different(f, x);
  }
}, 60000);

it('rejects reciprocal averaging disguised by two cancelling translations', () => {
  // (r+1/r)/2 exceeds 1 whenever r > 1, including after both applications.
  const average = (x: Arg) =>
    c(
      'midpoint',
      c('translate', x, 'O', 'A'),
      c('translate', c('apply', c('inversion', c('circle', 'O', 'B')), x), 'A', 'O'),
    );
  const p = c('divide', 'O', 'B', c('sqrt', ratio));
  different(base(), average(average(p)));
});

function scalar(x: Arg) {
  const point = (a: number) => c('point', c('add', n(a), n(0)), n(0));
  const o = point(0),
    p = c('point', x, n(0));
  const square = c('divide', o, p, x);
  const factor = c('ratio', point(6), square, o, point(4));
  return c('dist', o, c('divide', o, p, factor));
}

function cuts(f: Figure, x: Arg, y: Arg) {
  return f
    .def('D', 'reflect', c('divide', 'O', 'A', x), 'B')
    .def('E', 'reflect', c('divide', 'O', 'B', y), 'A')
    .def('T', 'polygon', 'O', 'A', 'B')
    .def('L', 'line', 'B', 'D')
    .def('M', 'line', 'A', 'E');
}

it('rejects all four false parallels after measuring a cubic iteration through points', () => {
  // For y' = y(6−y²)/4 and x=√2, y'−x = −(y−x)²(y+2x)/4.
  // Each wrong parallel needs either x=y or xy=2. Neither holds.
  const f = new Figure()
    .point('O', 1, 2)
    .point('A', 6, 3)
    .point('B', -1, 8)
    .def('v0', 'sqrt', n('200000000000000000001/100000000000000000000'));
  for (let j = 1; j <= 3; j++) f.add('v' + String(j), scalar('v' + String(j - 1)));
  const fig = cuts(f, c('sqrt', n(2)), 'v3');
  expect(
    job(fig)
      .filter((f) => f.kind === 'parallel')
      .map((f) => f.key),
  ).toEqual([]);
}, 60000);

it('an unmarked cut cannot conceal a false parallel with equal-looking fractions', () => {
  const f = base()
    .def('D', 'reflect', c('divide', 'O', 'A', n('3/4')), 'B')
    .def('E', 'reflect', c('divide', 'O', update(projected(start)), n('3/4')), 'A')
    .def('T', 'polygon', 'O', 'A', 'B')
    .def('L', 'line', 'B', 'D')
    .def('M', 'line', 'A', 'E');
  expect(
    job(f)
      .filter((x) => x.kind === 'parallel')
      .map((x) => x.key),
  ).toEqual([]);
}, 60000);

it('accumulates even purely affine contractions with a single use of each point', () => {
  for (const [scale, steps] of [
    ['1/1000', 34],
    ['1/128', 46],
    ['1/1000000000', 12],
    ['1/1000000000000000000000000000000', 4],
  ] as const) {
    const frame = (p: Arg) => c('divide', 'O', p, n(scale));
    const b = frame('B');
    let x: Arg = c('rotate', 'B', 'O', n(60));
    // The old nonzero displacement from B is multiplied by scale.
    for (let i = 0; i < steps; i++) x = c('translate', frame(x), b, 'B');
    different(base(), x);
  }
}, 60000);

it('detects the resolved gap before repeated turns erase it', () => {
  // X/OB starts at cos²(θ). Each step replaces the gap t by t²/(1+t²).
  for (const [angle, count] of [
    ['1/100000000000', 3],
    ['1/100', 5],
  ] as const) {
    let x: Arg = projected(c('rotate', 'B', 'O', n(angle)));
    for (let i = 1; i < count; i++) x = projected(c('apply', c('rotate', 'B', n(90)), x));
    different(base(), x);
  }
});

it('also guards turns after just one projection', () => {
  // m = slope(OX) becomes −m²/(1−m+m²), nonzero whenever m is nonzero.
  let x: Arg = c('rotate', 'B', 'O', n(1));
  for (let i = 0; i < 5; i++) x = c('apply', c('rotate', 'B', n(90)), c('foot', 'B', 'O', x));
  different(base(), projected(x));
});

it('protects an alternating pair of perpendicular projection frames', () => {
  // The next slope is ±m²/(1±m+m²), the final gap is m²/(1+m²).
  for (const [angle, count] of [
    [1, 6],
    ['1/100000', 4],
  ] as const) {
    const r = c('rotate', 'O', 'B', n(90));
    let x: Arg = c('rotate', 'B', 'O', n(angle));
    for (let i = 0; i < count; i++) x = c('foot', 'B', i % 2 ? r : 'O', x);
    different(base(), c('foot', x, r, 'B'));
  }
});

it('sees across a midpoint that hides a convergent projection from the next step', () => {
  // In the OB frame C=1+i, P=−i and D=2−i. Alternate the slope
  // updates m²/(1+m+m²) and −2m²/(1−m)². Neither reaches zero.
  const c1 = c('rotate', 'O', 'B', n(-90));
  const r = c('rotate', 'O', 'B', n(90));
  const p = c('translate', 'O', 'B', r);
  const d = c('translate', 'B', 'O', r);
  let x: Arg = c('rotate', 'B', 'O', n(1));
  for (let i = 0; i < 7; i++) {
    const a = i % 2 ? p : 'O';
    x = c('foot', i % 2 ? d : c1, a, c('midpoint', a, x));
  }
  different(base(), x);
});

it('does not require the limiting point to occur anywhere in the construction', () => {
  // O=0, P=−i, C=1+i, D=2−i. The limiting point 1 is absent.
  // For the penultimate slope m ≠ 0 the new point X has
  // Im(X)=−2m²/(1+m²) and CX²−OP²=8m²/(1+m²).
  for (const [angle, count, definition] of [
    [91, 6, 'direct'],
    ['9000001/100000', 4, 'direct'],
    ['9000001/100000', 4, 'meeting'],
    ['9000001/100000', 4, 'reflection'],
  ] as const) {
    const shift = definition === 'reflection';
    const f = new Figure()
      .point('O', shift ? 15 : 7, shift ? 23 : 11)
      .point('P', shift ? 31 : 21, shift ? 14 : 6)
      .def('C', 'reflect', c('rotate', 'O', 'P', n(90)), 'O');
    const d = c('reflect', 'P', c('rotate', 'O', 'P', n(-90)));
    let x: Arg = c('rotate', 'P', 'O', n(angle));
    for (let i = 0; i < count; i++) {
      const q = i % 2 ? d : 'C',
        a = i % 2 ? 'P' : 'O';
      const line = c('line', a, x);
      if (definition === 'meeting') x = c('intersect', line, c('perp', q, line));
      else if (definition === 'reflection') x = c('midpoint', q, c('reflect', q, line));
      else x = c('foot', q, a, x);
    }
    f.add('X', x);
    expect(
      job(f)
        .filter((y) => y.objects.includes(f.id('X')))
        .map((y) => y.key),
    ).toEqual([]);
  }
});

it('includes fixed fractions in mixed coordinate and glider inputs', () => {
  // O=0, S=−i. The first slope m=(2−u²)/(2u√2) cannot be zero.
  // With t=m²/(3+3m²+m)>0 the final point has imaginary part
  // −2−2t²/(1+t²), so neither the incidence nor the length holds.
  const u = n('14142135623730950488016887/10000000000000000000000000');
  const f = new Figure().point('O', 15, 23).point('S', 31, 14).def('Q', 'rotate', 'O', 'S', n(90));
  const p = c('translate', c('reflect', 'O', 'Q'), 'O', 'S');
  const s2 = c('reflect', 'O', 'S');
  const a = c('on', c('circle', 'O', s2), u, c('sqrt', n(2)));
  const b = c('foot', c('reflect', 'Q', 'O'), 'O', a);
  f.add('X', c('foot', c('reflect', 'S', s2), p, b));
  expect(
    job(f)
      .filter((x) => x.objects.includes(f.id('X')))
      .map((x) => x.key),
  ).toEqual([]);
});

it('charges compound projections when the last center changes', () => {
  // O=0, P=−i, Q=2+2i. With the nonzero slope m before the
  // last projection, QX²−OP²=24m²/(1+m²).
  for (const variant of ['meet', 'mirror']) {
    const f = new Figure().point('O', 15, 23).point('P', 31, 14);
    const a = c('reflect', c('rotate', 'O', 'P', n(90)), 'O');
    const b = c('translate', c('reflect', 'O', a), 'O', c('reflect', 'P', c('reflect', 'O', 'P')));
    f.def('Q', 'reflect', 'O', a);
    let x = c('rotate', 'P', 'O', n('9000001/100000'));
    for (const [source, axis] of [
      [a, 'O'],
      [b, 'P'],
      [a, 'O'],
      [c('reflect', 'P', b), 'P'],
    ] as const) {
      const line = c('line', axis, x);
      x =
        variant === 'meet'
          ? c('intersect', line, c('perp', source, line))
          : c('midpoint', source, c('reflect', source, line));
    }
    f.add('X', x);
    expect(job(f).map((x) => x.key)).not.toContain('length(#1|#2|#3|#4|q1)');
  }
});

it('bounds a chain of nonsingular circumcenters with moving reference points', () => {
  // Each center is offset from its reference point along the new axis.
  // The first signed offset is 2(1−cos 1°)/(cos 1°−2). Thereafter the
  // offset becomes −t²/(2k), never zero, even though its square vanishes in double.
  const r = c('rotate', 'P', 'O', n(90));
  const at = (x: number, y: number) =>
    c('translate', c('divide', 'O', 'P', n(x)), 'O', c('divide', 'O', r, n(y)));
  let x = c('rotate', 'P', 'O', n(1)),
    a = 1,
    b = 0;
  for (let k = 1; k <= 6; k++) {
    if (k % 2) a += k;
    else b += k;
    const dx = k % 2 ? 0 : k,
      dy = k % 2 ? k : 0;
    x = c('circumcenter', at(a + dx, b + dy), at(a - dx, b - dy), x);
    if (k < 5) continue;
    const f = new Figure()
      .point('O', 7, 11)
      .point('P', 21, 6)
      .add('Y', at(a, b + (k === 5 ? 1 : 0)))
      .add('X', x);
    expect(job(f).map((x) => x.key)).not.toContain(
      k === 5 ? 'length(#1|#2|#3|#4|q1)' : 'equal(#3|#4)',
    );
  }
});

it('charges a fixed small rotation even when the other coordinates are named integers', () => {
  // Consecutive offsets alternate axes 3+i and −1+3i. The first
  // nonzero offset comes from the 1° turn and the others are −t²/(2r).
  // The squared-length error after the sixth center is 10t² > 0.
  const f = new Figure();
  const nums = new Map<number, string>();
  function number(x: number) {
    const old = nums.get(x);
    if (old) return old;
    const id = 'v' + String(nums.size);
    nums.set(x, id);
    f.def(id, 'add', n(x), n(0));
    return id;
  }
  const at = (a: number, b: number) => c('point', number(a), number(b));
  f.add('O', at(-1, -1)).add('P', at(2, 0));
  let x = c('rotate', at(1, 0), 'O', n(1));
  let a = 0,
    b = 0;
  for (const [i, r] of [1, 2, 2, 3, 2, 4].entries()) {
    const dx = i % 2 ? -r : 3 * r,
      dy = i % 2 ? 3 * r : r;
    a += dx;
    b += dy;
    x = c(
      'circumcenter',
      i === 0 ? at(1, 2) : at(a - dy, b + dx),
      i === 0 ? at(2, -1) : at(a + dy, b - dx),
      x,
    );
  }
  f.add('Y', at(a + 3, b + 1)).add('X', x);
  const s = screenFigure(f.doc, registry, 70696);
  const k = claimKindRegistry().get('length');
  if ('reason' in s || !k) throw Error('No screen');
  const p = drain(precisionSteps(f.doc, registry, s.ctx));
  expect(p.test(k, ['X', 'Y', 'O', 'P'].map((id) => f.expr(id)).concat(n(1)))).not.toBe(
    'consistent',
  );
});

it('retains two projective cuts through independent lines after deep constructions', () => {
  for (const named of [true, false]) {
    const f = base();
    let x: Arg = 'O';
    for (let i = 0; i < 6; i++) {
      const id = 'I' + String(i);
      f.def(id, 'incenter', x, 'B', 'A');
      x = id;
    }
    function join(name: string, a: Arg, b: Arg) {
      if (!named) return c('line', a, b);
      f.def(name, 'line', a, b);
      return name;
    }
    // P is on AB, and cutting AP by OB recovers B.
    f.def('P', 'intersect', join('l', 'O', x), join('m', 'A', 'B'));
    f.def('Q', 'intersect', join('t', 'A', 'P'), join('u', 'O', 'B'));
    expect(inspect(f, c('incenter', 'Q', 'A', 'O'), 'I0')).toBe('consistent');
  }
});
