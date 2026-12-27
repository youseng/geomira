/** Finite examples for questions about arbitrary n (ADR-0316). Arithmetic
 * here seeds editable inputs. All geometric dependencies live in the .geo text. */
import type { Example } from './examples';
import { regionalFamilies } from './contest-asia-families';
import { igoFamilies } from './contest-igo-families';
import { olympiadFamilies } from './contest-imo-families';

function indices(count: number) {
  return Array.from({ length: count }, (_, i) => String(i + 1));
}

function polygon(prefix: string, n: number) {
  return (
    'polygon(' +
    indices(n)
      .map((i) => prefix + '_' + i)
      .join(', ') +
    ')'
  );
}

function regularPair(n: number) {
  const lines = [
    'U = (-1.5, 0) [label_angle=0]',
    'V = (1, 0) [label_angle=180]',
    'A_1 = (-6, -0.4) [label_angle=180]',
    'B_1 = (5.5, 1.5) [label_angle=0]',
  ];
  for (const [prefix, center, color] of [
    ['A', 'U', 'blue'],
    ['B', 'V', 'teal'],
  ] as const) {
    for (let j = 1; j < n; j++) {
      const turn = String(j * 360) + '/' + String(n);
      const style = n > 10 ? ' [label=""]' : '';
      lines.push(
        prefix +
          '_' +
          String(j + 1) +
          ' = rotate(' +
          prefix +
          '_1, ' +
          center +
          ', ' +
          turn +
          ')' +
          style,
      );
    }
    lines.push(prefix.toLowerCase() + ' = ' + polygon(prefix, n) + ' [color=' + color + ']');
  }
  return lines;
}

function fan(n: number) {
  const lines = ['O = (0, 0) [hidden]', 'ω = circle(O, 1) [color=gray]'];
  indices(n + 2).forEach((i, j) => {
    const style = j === 0 ? ' [label_angle=0]' : n > 8 ? ' [label=""]' : '';
    lines.push('A_' + i + ' = on(ω, ' + ((j * 360) / (n + 2)).toFixed(7) + ')' + style);
  });
  indices(n).forEach((i, j) => {
    const a = 'A_' + String(j + 2),
      b = 'A_' + String(j + 3);
    const color = j % 2 === 0 ? 'blue' : 'teal';
    lines.push('q_' + i + ' = polygon(A_1, ' + a + ', ' + b + ') [color=' + color + ']');
    const p = 'p_' + i;
    lines.push(p + ' = dist(A_1, ' + a + ') + dist(' + a + ', ' + b + ') + dist(' + b + ', A_1)');
    const prev = 'm_' + String(j);
    const delta = '(' + p + ' - ' + prev + ')';
    const smaller = '(' + p + ' + ' + prev + ' - sqrt(' + delta + ' * ' + delta + ')) / 2';
    lines.push('m_' + i + ' = ' + (j ? smaller : p));
  });
  lines.push('t = param(0, 6, 2)', 'least = m_' + String(n), 'margin = least - t');
  return lines;
}

function disks(n: number) {
  const lines = ['@layer controls [visible=false]', 'O = (0, 0)'];
  const ring = 1.25 / Math.sin(Math.PI / n);
  indices(n).forEach((i, j) => {
    const angle = (2 * Math.PI * j) / n;
    const x = ring * Math.cos(angle),
      y = ring * Math.sin(angle);
    const r = 1 - j / (2 * n);
    const center = 'C_' + i,
      edge = 'E_' + i,
      circle = 'D_' + i;
    const top = 'T_' + i,
      point = 'P_' + i;
    const pair = (a: number) => '(' + a.toFixed(7) + ', ' + y.toFixed(7) + ')';
    lines.push(center + ' = ' + pair(x) + ' [label="", layers=controls]');
    lines.push(edge + ' = ' + pair(x + r) + ' [label="", color=orange, layers=controls]');
    lines.push(circle + ' = circle(' + center + ', ' + edge + ') [color=teal, label=""]');
    lines.push(
      top +
        ' = on(' +
        circle +
        ', ' +
        String((j * 53 + 45) % 360) +
        ') [label="", color=teal, layers=controls]',
    );
    lines.push(
      point +
        ' = on(segment(' +
        center +
        ', ' +
        top +
        '), 3/5) [color=blue' +
        (n > 10 ? ', label=""' : '') +
        ']',
    );
    lines.push('s_' + i + ' = segment(O, ' + point + ') [color=gray]');
  });
  lines.push(
    'lengths = ' +
      indices(n)
        .map((i) => 'dist(O, P_' + i + ')')
        .join(' + '),
  );
  lines.push(
    'radii = ' +
      indices(n)
        .slice(5)
        .map((i) => 'radius(D_' + i + ')')
        .join(' + '),
  );
  return lines;
}

function unitChain(n: number) {
  const lines = [n > 20 ? 'A_1 = (0, 0) [label_angle=90]' : 'A_1 = (0, 0)'];
  for (let j = 1; j < n - 1; j++) {
    const angle = (((j - 1) * 360) / n).toFixed(8);
    const style = n > 10 && j > 1 ? ' [label=""]' : '';
    lines.push(
      'A_' + String(j + 1) + ' = on(circle(A_' + String(j) + ', 1), ' + angle + ')' + style,
    );
  }
  const last = 'A_' + String(n - 1);
  const close =
    'intersect(circle(' +
    last +
    ', 1), circle(A_1, 1), opposite_side(A_2, line(' +
    last +
    ', A_1)))';
  lines.push('A_' + String(n) + ' = ' + (n === 3 ? 'rotate(A_2, A_1, 60)' : close));
  lines.push('q = ' + polygon('A', n));
  // A separate unit triangle can change position and direction independently.
  if (n === 3) lines.push('T = (0, 0) [label=""]', 'U = on(circle(T, 1), 0) [label=""]');
  else if (n === 4) lines.push('T = (0.017, 0.017) [label_angle=0]', 'U = on(circle(T, 1), 15)');
  else {
    const y = 0.5 / Math.tan(Math.PI / n) - 1 / Math.sqrt(3);
    lines.push('T = (0.5, ' + y.toFixed(8) + ')', 'U = on(circle(T, 1), 60)');
  }
  lines.push(
    'V = rotate(U, T, 60)' + (n === 3 ? ' [label=""]' : ''),
    'u = polygon(T, U, V) [color=teal]',
  );
  return lines;
}

interface Family {
  readonly problem: string;
  readonly min: number;
  readonly unit: string;
  readonly caption: string;
  readonly body: (n: number) => readonly string[];
  readonly accept?: (n: number) => boolean;
}

const families: readonly Family[] = [
  ...regionalFamilies,
  ...igoFamilies,
  ...olympiadFamilies,
  {
    problem: 'isl-2017-g6',
    min: 3,
    unit: 'sides each',
    body: regularPair,
    caption:
      'Move U, V and one vertex of each regular polygon. Count inside and boundary vertices together, including the edge from the last vertex back to the first.',
  },
  {
    problem: 'isl-2018-g3',
    min: 1,
    unit: 'triangles',
    body: fan,
    caption:
      'This fan is one possible collection. Keep the points in cyclic order. In Objects, least is the smallest perimeter and margin must be positive for the chosen t.',
  },
  {
    problem: 'isl-2020-g4',
    min: 6,
    unit: 'disks',
    body: disks,
    caption:
      'Show controls in Layers. Orange sets the radius and teal sets the direction of the blue point. Keep disks disjoint with nonincreasing radii. Compare lengths and radii in Objects.',
  },
  {
    problem: 'isl-2021-g6',
    min: 3,
    unit: 'unit sides',
    body: unitChain,
    caption:
      'Keep the chain convex. The last vertex closes two unit sides. Move T and turn U to test a separate unit triangle. The boundary counts.',
  },
];

/** The chooser offers working sizes. The text is generated only for the requested preview. */
export function sizeChoices(papers: readonly Example[]) {
  const sizes = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 20, 24, 32];
  return families.flatMap(({ problem, min, unit, body, caption, accept }) => {
    const source = papers.find((p) => p.id === problem);
    const header = source?.text.split('\n# ', 1)[0];
    if (!header) throw new Error('Missing paper ' + problem);
    return sizes
      .filter((n) => n >= min && (!accept || accept(n)))
      .map((n) => {
        const label = String(n) + ' ' + (n === 1 ? unit.replace(/s$/u, '') : unit);
        return {
          id: problem + '--size-' + String(n),
          problem,
          label,
          caption,
          get text() {
            return [header, '# ' + label, '# ' + caption, '', ...body(n), ''].join('\n');
          },
        };
      });
  });
}
