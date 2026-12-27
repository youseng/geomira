/** Flexible finite cases of the IGO and Malaysian questions (ADR-0316).
 * Only the opening handles are seeded here. Edits re-evaluate ordinary .geo constructions. */
function indices(n: number) {
  return Array.from({ length: n }, (_, i) => String(i + 1));
}

// A diagonal is determined by its first endpoint and the forward gap in the polygon.
// Continuous slider positions round to the nearest index, choosing the next index at a tie.
function diagonal(n: number) {
  const ids = indices(n);
  const lines: string[] = [];
  for (const [j, i] of ids.entries()) {
    const t = (2 * Math.PI * (j + 0.11 * Math.sin(2 * j))) / n;
    const x = (5 * Math.cos(t)).toFixed(7);
    const y = (4 * Math.sin(t)).toFixed(7);
    const style = n > 12 && j > 0 ? ' [label=""]' : j === 0 ? ' [label_angle=0, label_dist=9]' : '';
    lines.push(`A_${i} = (${x}, ${y})${style}`);
  }
  const names = ids.map((i) => 'A_' + i);
  const vertices = names.join(', ');
  const index = (slider: string, min: number, max: number) =>
    [
      String(min),
      ...indices(max - min).map((i) => `above(${slider} - ${String(Number(i) + min - 0.5)})`),
    ].join(' + ');
  const pick = (key: string, offset: number) =>
    ids
      .map((_, j) => 'A_' + String(((j + offset + n) % n) + 1))
      .reduce((a, b, j) => `choose(${a}, ${b}, ${key} - ${String(j + 0.5)})`);
  lines.push(
    `p = polygon(${vertices})`,
    `assume convex(${vertices})`,
    'command above(x: number)',
    '  result s = (1 + otherwise(x/sqrt(x*x), 1))/2',
    'end',
    'command choose(P: point, Q: point, x: number)',
    '  result R = divide(P, Q, above(x))',
    'end',
    `start = param(1, ${String(n)}, 1)`,
    'i = ' + index('start', 1, n),
    n === 4 ? 'gap = 2' : `gap = param(2, ${String(n - 2)}, ${String(Math.floor(n / 2))})`,
    'k = i + ' + (n === 4 ? 'gap' : index('gap', 2, n - 2)),
    `j = k - ${String(n)} * above(k - ${String(n + 0.5)})`,
    'base = ' + pick('i', 0) + ' [hidden]',
    'prev = ' + pick('i', -1) + ' [hidden]',
    'next = ' + pick('i', 1) + ' [hidden]',
    'tip = ' + pick('j', 0) + ' [hidden]',
    'd = segment(base, tip) [color=teal, width=2]',
    'a = mark_angle(prev, base, tip) [color=blue]',
    'b = mark_angle(next, base, tip, 2) [color=purple]',
    'left = angle(prev, base, tip)',
    'right = angle(next, base, tip)',
  );
  return lines;
}

const larger = [
  'command larger(a: number, b: number)',
  '  result hi = (a + b + sqrt((a-b)*(a-b))) / 2',
  'end',
];

function addPair(lines: string[], i: number, n: number) {
  const p = (j: number) => 'P_' + String((j % (2 * n)) + 1);
  const t = String(i + 1);
  const layer = 'layers=pair' + t;
  lines.push(
    `@layer pair${t} [visible=${i === 0 ? 'true' : 'false'}]`,
    `a_${t} = segment(X, ${p(i)}) [color=blue, ${layer}]`,
    `b_${t} = segment(X, ${p(i + 1)}) [color=blue, ${layer}]`,
    `c_${t} = segment(X, ${p(i + n)}) [color=teal, ${layer}]`,
    `d_${t} = segment(X, ${p(i + n + 1)}) [color=teal, ${layer}]`,
    `α_${t} = mark_angle(${p(i)}, X, ${p(i + 1)}) [color=blue, ${layer}]`,
    `β_${t} = mark_angle(${p(i + n)}, X, ${p(i + n + 1)}, 2) [color=teal, ${layer}]`,
    `sum_${t} = angle(${p(i)}, X, ${p(i + 1)}) + angle(${p(i + n)}, X, ${p(i + n + 1)})`,
    `printed_${t} = 2 * angle(${p(i)}, X, ${p((i + 1) % n)})`,
  );
}

function anglePairs(count: number) {
  const n = count / 2;
  const lines = ['w = circle((0, 0), 4) [color=gray]', 'X = (0.3, -0.5)'];
  for (const [j, i] of indices(count).entries()) {
    const turn = 10 + (360 * (j + 0.12 * Math.sin(j))) / count;
    const style = count > 12 && j !== 0 && j !== n ? ' [label=""]' : '';
    lines.push(`P_${i} = on(w, ${turn.toFixed(7)})${style}`);
  }
  const names = indices(count).map((i) => 'P_' + i);
  lines.push(`q = polygon(${names.join(', ')})`, ...larger);
  for (let i = 0; i < n; i++) addPair(lines, i, n);
  const greatest = (prefix: string) =>
    indices(n)
      .map((i) => prefix + i)
      .reduce((a, b) => `larger(${a}, ${b})`);
  lines.push('bestAtX = ' + greatest('sum_'), 'printedAtX = ' + greatest('printed_'));
  return lines;
}

// A larger covered half-angle has a smaller signed distance h to the radical axis.
// Keep the greatest depth r - h in each direction. Only two angles per disk remain.
const coverage = [
  ...larger,
  '# Signed depth of the cap of disk P covered by disk Q.',
  '# For concentric disks h = ±2 gives empty or full coverage.',
  '# Equal copies count at the first index only.',
  'command depth(p: number, r: number, q: number, s: number, tie: number)',
  '  d = q - p',
  '  a = sqrt(d*d)',
  '  u = r - s',
  '  h = otherwise((d*d + u*(r+s))/(2*a), 2*otherwise(u/sqrt(u*u), tie))',
  '  v = r - h',
  '  result z = (v + sqrt(v*v))*otherwise(d/a, tie)/2',
  'end',
  '# Arcs facing the same way are nested. Compare three disks at a time.',
  'command scan(p: number, r: number, w: number, e: number, t: number, x: number, a: number, y: number, b: number, z: number, c: number)',
  '  i = depth(p, r, x, a, t)',
  '  j = depth(p, r, y, b, t)',
  '  k = depth(p, r, z, c, t)',
  '  result west = larger(larger(w, -i), larger(-j, -k))',
  '  result east = larger(larger(e, i), larger(j, k))',
  'end',
  'command halfAngle(X: point, Y: point, r: number, cut: number)',
  '  h = r - cut',
  '  b = sqrt(larger(0, r*r - h*h))',
  '  T = translate(divide(X, Y, h), X, rotate(divide(X, Y, b), X, 90))',
  '  result a = otherwise(angle(Y, X, T), 0)',
  'end',
];

function exposed(lines: string[], i: string, ids: string[]) {
  let west = '0';
  let east = '0';
  for (const earlier of [true, false]) {
    const neighbors = earlier ? ids.slice(0, Number(i) - 1) : ids.slice(Number(i));
    const tie = earlier ? '-1' : '1';
    for (const [j, first] of neighbors.entries()) {
      if (j % 3 !== 0) continue;
      const pack = neighbors.slice(j, j + 3);
      // A repeated comparison has no effect on either maximum.
      while (pack.length < 3) pack.push(first);
      const args = pack.map((k) => `x_${k}, r_${k}`).join(', ');
      const w = `w_${i}_${first}`;
      const e = `e_${i}_${first}`;
      lines.push(`${w}, ${e} = scan(x_${i}, r_${i}, ${west}, ${east}, ${tie}, ${args})`);
      west = w;
      east = e;
    }
  }
  const angle = (cut: string) => `halfAngle(X, Y, r_${i}, ${cut})`;
  const half = ids.length === 1 ? '180' : `larger(0, 180 - ${angle(west)} - ${angle(east)})`;
  lines.push(`piece_${i} = r_${i} * ${half}`);
}

function diskUnion(n: number) {
  const ids = indices(n);
  const endpoint = String(0.75 * n);
  const lines = [
    `X = (-${endpoint}, 0) [label=""]`,
    `Y = (${endpoint}, 0) [label=""]`,
    'S = segment(X, Y) [label="S", label_angle=270, label_dist=9]',
    'L = dist(X, Y)',
    '# When the radius is zero only the centre remains. The outline then retraces S.',
  ];
  for (const [j, i] of ids.entries()) {
    const position = `${String(2 * j + 1)}/${String(2 * n)}`;
    const r = (1 - (j % 4) / 16).toFixed(4);
    const style = n > 8 ? ' [label=""]' : ' [label_angle=90, label_dist=13]';
    lines.push(
      `A_${i} = on(S, ${position})${style}`,
      `x_${i} = dist(X, A_${i})`,
      `r_${i} = param(0, 1, ${r})`,
      `outline_${i} = otherwise(circle(A_${i}, r_${i}), S)`,
    );
  }
  if (n > 1) lines.push(...coverage);
  for (const i of ids) exposed(lines, i, ids);
  const total = ids.map((i) => 'piece_' + i).join(' + ');
  lines.push(
    '# The exposed half-angles are in degrees. Include both halves of each arc.',
    `boundaryLength = (${total}) * 3.141592653589793 / 90`,
    'bound = 4*L + 8',
  );
  return lines;
}

export const igoFamilies = [
  {
    problem: 'igo-2019-a2',
    min: 4,
    unit: 'vertices',
    body: diagonal,
    caption:
      'Keep the polygon convex. Set the starting vertex and forward gap, fixed at two for a quadrilateral. Compare left and right in Objects with 90°.',
  },
  {
    problem: 'igo-2023-a3',
    min: 1,
    unit: 'disks',
    body: diskUnion,
    caption:
      'Centres start in order along S. Drag any centre or endpoint and adjust the radii. Compare boundaryLength with bound in Objects.',
  },
  {
    problem: 'mapmo-2025-p5',
    min: 4,
    unit: 'vertices',
    accept: (n: number) => n % 2 === 0,
    body: anglePairs,
    caption:
      'Keep cyclic order and X in or on the polygon, off the vertices. bestAtX uses opposite sides modulo 2n. printedAtX uses modulo n. Both maximize over i at this X.',
  },
];
