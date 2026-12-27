/** Editable polygon and vector examples (ADR-0316). Each row is a complete construction.
 * The generator supplies finite sizes and starting coordinates. Only .geo rules do the geometry. */
const ids = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
const vertex = (i: number) => 'A_' + String(i);
const point = (x: number, y: number) => '(' + x.toFixed(8) + ', ' + y.toFixed(8) + ')';

function labels(n: number, direction?: number) {
  if (n > 12) return ' [label=""]';
  if (direction === undefined) return '';
  return ' [label_angle=' + String(Math.round(direction % 360)) + ', label_dist=7]';
}

function polygon(prefix: string, n: number) {
  return (
    'polygon(' +
    ids(n)
      .map((i) => prefix + '_' + String(i))
      .join(', ') +
    ')'
  );
}

/** Start on an ellipse with a half-step offset. Every generated vertex is free. */
function outline(n: number, count = n) {
  return ids(count).map((i) => {
    const t = (Math.PI * (2 * i - 1)) / n;
    const p = point(5 * Math.cos(t) + 0.2 * Math.sin(t), 3.8 * Math.sin(t));
    return vertex(i) + ' = ' + p + labels(n);
  });
}

function equiangular(n: number) {
  const above = n > 12 ? ' [label_angle=90]' : '';
  const lines = ['A_1 = (-2, 2)' + above, 'A_2 = (2, 2)' + above, 'turn = 180 - 360/' + String(n)];
  for (let j = 2; j <= n; j++) {
    const r = 'r_' + String(j);
    lines.push(r + ' = param(0, 1, 1)');
    const current = vertex(j);
    const back = 'divide(' + current + ', ' + vertex(j - 1) + ', ' + r + ')';
    const style = j === n ? ' [hidden]' : labels(n);
    lines.push(vertex(j + 1) + ' = rotate(' + back + ', ' + current + ', turn)' + style);
  }
  for (const i of ids(n)) {
    lines.push('s_' + String(i) + ' = segment(' + vertex(i) + ', ' + vertex(i + 1) + ')');
  }
  const last = vertex(n + 1);
  lines.push(
    'gap = dist(A_1, ' + last + ')',
    'shortfall = dist(A_1, A_2) - dist(' + vertex(n) + ', ' + last + ')',
  );
  return lines;
}

function vectors(n: number) {
  const lines = [
    'O = (0, 0)',
    'T = translate(O, (0, 0), (1, 0)) [hidden]',
    'g = line(O, T) [color=gray, label="g"]',
    'k = arc(T, rotate(T, O, 90), reflect(T, O)) [hidden]',
  ];
  let sum = 'P_1';
  for (const i of ids(n)) {
    const p = 'P_' + String(i),
      h = 'H_' + String(i);
    const angle = (180 * (n - i + 0.5)) / n;
    lines.push(
      p + ' = on(k, ' + angle.toFixed(8) + ')' + labels(n, angle),
      'v_' + String(i) + ' = segment(O, ' + p + ') [color=blue]',
      h + ' = divide(' + p + ', O, 1/18) [hidden]',
      'h_' +
        String(i) +
        ' = polygon(' +
        p +
        ', rotate(' +
        h +
        ', ' +
        p +
        ', 21), rotate(' +
        h +
        ', ' +
        p +
        ', -21)) [color=blue]',
    );
    if (i === 1) continue;
    const next = 'S_' + String(i);
    lines.push(next + ' = translate(' + sum + ', O, ' + p + ') [hidden]');
    sum = next;
  }
  lines.push('magnitude = dist(O, ' + sum + ')');
  return lines;
}

function diagonals(n: number) {
  const lines = ['@layer diagonals', ...outline(n)];
  const sides: string[] = [],
    subtotals: string[] = [];
  // Count increasing pairs except consecutive pairs and the closing side.
  let count = 0;
  for (const i of ids(n)) {
    const a = vertex(i);
    sides.push('dist(' + a + ', ' + vertex((i % n) + 1) + ')');
    const row: string[] = [];
    for (let j = i + 2; j <= n; j++) {
      if (i === 1 && j === n) continue;
      const pair = '(' + a + ', ' + vertex(j) + ')';
      row.push('dist' + pair);
      const opacity = n > 12 ? '0.30' : '0.7';
      lines.push(
        's_' +
          String(++count) +
          ' = segment' +
          pair +
          ' [color=teal, width=1, opacity=' +
          opacity +
          ', layers=diagonals]',
      );
    }
    if (!row.length) continue;
    const subtotal = 'd_' + String(i);
    lines.push(subtotal + ' = ' + row.join(' + '));
    subtotals.push(subtotal);
  }
  lines.push(
    'P = ' + polygon('A', n) + ' [width=2]',
    'p = ' + sides.join(' + '),
    'd = ' + subtotals.join(' + '),
    'value = 2*d/p',
    'lower = ' + String(n - 3),
    'upper = ' + String(Math.floor(n / 2) * Math.floor((n + 1) / 2) - 2),
  );
  return lines;
}

function triangles(n: number) {
  const indices = ids(n);
  const layers = indices.map(
    (i) => '@layer side_' + String(i) + (i === 1 ? '' : ' [visible=false]'),
  );
  const lines = [...layers, ...outline(n), 'P = ' + polygon('A', n)];
  if (n > 3) {
    lines.push(
      '# Compare two heights by projecting Q to the altitude from P.',
      'command higher(A, B, P, Q)',
      '  l = line(A, B)',
      '  H = foot(P, l)',
      '  result T = otherwise(foot(P, perp(intersect(segment(P, H), parallel(Q, l)), l)), Q)',
      'end',
    );
  }
  for (const i of indices) {
    const base = vertex(i) + ', ' + vertex((i % n) + 1);
    const choices = indices.slice(2).map((j) => vertex(((j + i - 2) % n) + 1));
    const winner = maximum(choices, 'higher(' + base + ', ');
    lines.push(
      'u_' +
        String(i) +
        ' = polygon(' +
        base +
        ', ' +
        winner +
        ') [color=blue, layers=side_' +
        String(i) +
        ']',
    );
  }
  lines.push(
    'areaP = area(P)',
    'total = ' + indices.map((i) => 'area(u_' + String(i) + ')').join(' + '),
  );
  return lines;
}

const greater = [
  'command greater(x: number, y: number)',
  '  result m = (x + y + sqrt((x-y)*(x-y)))/2',
  'end',
];

// Pair candidates in a balanced tree. A command never needs to receive the entire polygon.
function maximum(terms: string[], compare = 'greater('): string {
  const [first] = terms;
  if (!first) throw new Error('Expected at least one term');
  if (terms.length === 1) return first;
  const middle = Math.floor(terms.length / 2);
  return (
    compare +
    maximum(terms.slice(0, middle), compare) +
    ', ' +
    maximum(terms.slice(middle), compare) +
    ')'
  );
}

function supports(n: number) {
  const m = n / 2;
  const lines = ['O = (0, 0)', ...outline(n, m)];
  for (const i of ids(m)) {
    lines.push(vertex(m + i) + ' = reflect(' + vertex(i) + ', O)' + labels(n));
  }
  const span = (line: string) =>
    maximum(ids(m).map((i) => 'dist(' + vertex(i) + ', ' + line + ')'));
  lines.push(
    'P = ' + polygon('A', n) + ' [color=blue]',
    'U = (2.3, 0.3) [color=gray]',
    'V = (-0.3, 1.8) [color=gray]',
    'ou = segment(O, U) [color=gray, dash=dashed]',
    'ov = segment(O, V) [color=gray, dash=dashed]',
    ...greater,
    '# The most distant vertex and its opposite determine the two supports parallel to OU.',
    'command support(O, U, r: number)',
    '  l = line(O, U)',
    '  N = homothety(rotate(U, O, 90), O, r/dist(O, U))',
    '  result h = parallel(N, l)',
    'end',
    'a = line(O, U) [hidden]',
    'b = line(O, V) [hidden]',
    'u = support(O, U, ' + span('a') + ') [hidden]',
    'v = support(O, V, ' + span('b') + ') [hidden]',
    'W = intersect(u, v)',
    'X = intersect(u, reflect(v, O))',
    'Y = reflect(W, O)',
    'Z = reflect(X, O)',
    'R = polygon(W, X, Y, Z) [color=teal]',
    'quotient = area(R)/area(P)',
  );
  return lines;
}

function projections(n: number) {
  const lines = [...greater, 'P = ' + point(0.5 / n, -0.25 / n)];
  for (const i of ids(n)) {
    const angle = (360 * (i - 1)) / n;
    const t = (Math.PI * angle) / 180;
    const r = 4.5 + Math.cos(2 * t) / (n * n);
    lines.push(vertex(i) + ' = ' + point(r * Math.cos(t), r * Math.sin(t)) + labels(n, angle));
  }
  lines.push('q = ' + polygon('A', n));
  for (const i of ids(n)) {
    const pair = vertex(i) + ', ' + vertex((i % n) + 1);
    const k = String(i);
    const fraction = 0.25 + 0.04 * Math.cos(i);
    // Keep the labels for the feet outside and the nearby gliders inside.
    const normal = (360 * (i - 0.5)) / n;
    lines.push(
      'P_' + k + ' = foot(P, ' + pair + ')' + labels(n, normal),
      's_' + k + ' = segment(P, P_' + k + ') [color=gray, dash=dashed]',
      'X_' +
        k +
        ' = on(segment(' +
        pair +
        '), ' +
        fraction.toFixed(5) +
        ')' +
        labels(n, normal + 180),
    );
  }
  for (const i of ids(n)) {
    const k = String(i),
      j = String((i % n) + 1);
    lines.push('r_' + k + ' = dist(X_' + k + ', X_' + j + ')/dist(P_' + k + ', P_' + j + ')');
  }
  lines.push(
    'u = ' + polygon('P', n) + ' [color=blue]',
    'v = ' + polygon('X', n) + ' [color=teal]',
    'maximum = ' + maximum(ids(n).map((i) => 'r_' + String(i))),
  );
  return lines;
}

const extraSides = (n: number) => n !== 4 && n !== 5;
export const olympiadFamilies = [
  {
    problem: 'imo-1963-p3',
    min: 3,
    accept: (n: number) => n !== 5 && n !== 6,
    unit: 'sides',
    body: equiangular,
    caption:
      'Use consecutive ratios in (0, 1]. The gap must vanish for a polygon. Compare the first and last lengths with shortfall in Objects.',
  },
  {
    problem: 'imo-1973-p1',
    min: 1,
    accept: (n: number) => n % 2 === 1 && n !== 3 && n !== 5,
    unit: 'unit vectors',
    body: vectors,
    caption:
      'Slide each unit vector in the open semicircle. Inspect magnitude in Objects to compare the sum with 1.',
  },
  {
    problem: 'imo-1984-p5',
    min: 4,
    accept: (n: number) => n !== 5 && n !== 6,
    unit: 'vertices',
    body: diagonals,
    caption:
      'Keep all vertices in convex order. Toggle diagonals in Layers and compare 2d/p with lower and upper in Objects.',
  },
  ...['imo-2006-p6', 'isl-2006-g10'].map((problem) => ({
    problem,
    min: 3,
    accept: extraSides,
    unit: 'sides',
    body: triangles,
    caption:
      'Keep the polygon convex. Switch sides in Layers and compare total with twice areaP. A tie shows one maximizing vertex.',
  })),
  {
    problem: 'isl-2009-g5',
    min: 4,
    accept: (n: number) => n % 2 === 0 && n !== 6 && n !== 8,
    unit: 'vertices',
    body: supports,
    caption:
      'Keep the polygon convex and OU and OV nonparallel. Vary the directions of the supporting lines and inspect quotient in Objects.',
  },
  {
    problem: 'isl-2010-g3',
    min: 3,
    accept: extraSides,
    unit: 'sides',
    body: projections,
    caption:
      'Keep P inside the convex polygon with all projections on the sides and consecutive projections distinct. Inspect maximum in Objects.',
  },
];
