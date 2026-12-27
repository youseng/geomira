/** Size choices for three polygon problems (ADR-0316). The generated text
 * keeps the points, side constraints and translation editable offline. */

function indices(n: number) {
  return Array.from({ length: n }, (_, j) => String(j + 1));
}

function regularPolygons(n: number) {
  const lines = [
    'O = (-4, 0) [label="", color=gray]',
    'P_1 = (-4, 3.25) [label="", color=blue]',
    'A = (-4.875, 0.375)',
    'O\' = (3.125, 0) [label="", color=gray]',
    'P_1\' = (3.625, 2.5) [label="", color=teal]',
    "A' = (3.75, -0.625) [label_angle=0, label_dist=6]",
  ];
  for (const [suffix, color] of [
    ['', 'blue'],
    ["'", 'teal'],
  ] as const) {
    const names = indices(n).map((j) => 'P_' + j + suffix);
    for (let j = 1; j < n; j++) {
      const turn = String(360 * j) + '/' + String(n);
      lines.push(
        'P_' +
          String(j + 1) +
          suffix +
          ' = rotate(P_1' +
          suffix +
          ', O' +
          suffix +
          ', ' +
          turn +
          ') [label=""]',
      );
    }
    lines.push('poly' + suffix + ' = polygon(' + names.join(', ') + ') [color=' + color + ']');
    for (const j of indices(n))
      lines.push(
        'd_' +
          j +
          suffix +
          ' = segment(A' +
          suffix +
          ', P_' +
          j +
          suffix +
          ') [color=' +
          color +
          ', dash=dashed]',
      );
  }
  return lines;
}

/** Each new chord turns through θ from the ray toward P.
 * For one circuit sin θ = cos(π/(2n)) sqrt(1 − OP²/OU²).
 * Only the common angle and circle determine the next vertex. */
function alternatingChords(n: number) {
  const count = 2 * n;
  const lines = [
    'O = (0, 0) [hidden]',
    'ω = circle(O, 5) [color=gray]',
    'U = on(ω, 0) [hidden]',
    // Start nearer the center for larger polygons so the short chords remain distinct.
    'P = on(segment(O, U), 1/' + String(n) + ') [color=purple]',
    'r = ratio(O, P, O, U)',
    's = sqrt(1-r*r)*cos(90/' + String(n) + ')',
    'J = divide(O, rotate(U, O, 90), s) [hidden]',
    'K = intersect(ω, parallel(J, line(O, U)), near(U)) [hidden]',
    'θ = angle(U, O, K)',
    'A_1 = on(ω, 10) [label_angle=0, label_dist=7]',
  ];
  const label = count > 10 ? ' [label=""]' : '';
  for (let j = 1; j < count; j++) {
    const a = 'A_' + String(j),
      b = 'A_' + String(j + 1);
    lines.push(
      b + ' = intersect(ω, ray(' + a + ', rotate(P, ' + a + ', -θ)), other(' + a + '))' + label,
    );
  }
  lines.push('@layer angles [visible=false]');
  const odd: string[] = [],
    even: string[] = [];
  for (let j = 1; j <= count; j++) {
    const k = String(j),
      a = 'A_' + k,
      b = 'A_' + String((j % count) + 1);
    const color = j % 2 === 1 ? 'blue' : 'teal';
    lines.push('e_' + k + ' = segment(' + a + ', ' + b + ') [width=2, color=' + color + ']');
    lines.push('p_' + k + ' = segment(P, ' + a + ') [color=gray, layers=angles]');
    lines.push('m_' + k + ' = mark_angle(P, ' + a + ', ' + b + ') [color=purple, layers=angles]');
    const factors = j % 2 === 1 ? odd : even;
    factors.push('dist(' + a + ', ' + b + ')');
  }
  lines.push('closing = angle(P, A_' + String(count) + ', A_1)');
  lines.push('odd = ' + odd.join('*'), 'even = ' + even.join('*'));
  return lines;
}

function translatedPolygon(n: number) {
  const ids = indices(n);
  const lines = ['@layer shape [visible=false]'];
  for (let j = 0; j < n; j++) {
    const t = (2 * Math.PI * j) / n;
    const x = (1.5 + 1.45 * Math.cos(t)).toFixed(8),
      y = (1.18 + 1.1 * Math.sin(t)).toFixed(8);
    lines.push(
      'U_' + String(j + 1) + ' = (' + x + ', ' + y + ') [label="", color=gray, layers=shape]',
    );
  }
  const inputs = ids.map((j) => 'U_' + j).join(', ');
  lines.push('outline = polygon(' + inputs + ') [color=gray, dash=dashed, layers=shape]');
  lines.push('k = 1/sqrt(area(' + inputs + '))');
  for (const j of ids) lines.push('A_' + j + ' = homothety(U_' + j + ', U_1, k) [hidden]');
  const names = ids.map((j) => 'A_' + j);
  lines.push('p = polygon(' + names.join(', ') + ') [color=blue, width=2]');
  lines.push('θ = param(0, 360, 53)');
  lines.push("A_1' = rotate(divide(A_1, A_2, 1/(100*dist(A_1, A_2))), A_1, θ) [hidden]");
  for (const name of names.slice(1))
    lines.push(name + "' = translate(" + name + ", A_1, A_1') [hidden]");
  lines.push(
    'q = polygon(' + names.map((name) => name + "'").join(', ') + ') [color=purple, width=2]',
  );
  return lines;
}

export const regionalFamilies = [
  {
    problem: 'chinatst-2023-p1',
    min: 2,
    unit: 'chord pairs',
    body: alternatingChords,
    caption:
      'Slide P from the center toward the circle and turn A₁. Show angles to compare the closing angle with θ, then compare the alternating products.',
  },
  {
    problem: 'irantst-2016-p11',
    min: 3,
    unit: 'vertices each',
    body: regularPolygons,
    caption:
      'Keep both marked points interior and the polygon sizes unequal. Compare the two lists of distances in any order.',
  },
  {
    problem: 'tstst-2018-p9',
    min: 3,
    unit: 'vertices',
    body: translatedPolygon,
    caption:
      'Use shape to edit the polygon, keeping its boundary simple. Turn the translation with θ and include every component of the overlap.',
  },
];
