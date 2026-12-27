/** Unfold an equilateral billiard into a triangular lattice (APMO 2018 P4).
 * The colors at (i,j) repeat modulo three. Pick a primitive direction ending
 * at another A. The ordered list of crossed edges gives the sides to use in
 * the drawing. GeoMira still constructs every bounce by an actual reflection.
 */
import type { Example } from './examples';

function side(i: number, j: number, di: number, dj: number) {
  const vertex = (k: number) => 'ABC'.charAt(((k % 3) + 3) % 3);
  return vertex(i - j) + ', ' + vertex(i - j + di - dj);
}

function edges(p: number, q: number) {
  const hits = [];
  for (let i = 1; i < p; i++) {
    hits.push({ t: i / p, edge: side(i, Math.floor((q * i) / p), 0, 1) });
  }
  for (let j = 1; j < q; j++) {
    hits.push({ t: j / q, edge: side(Math.floor((p * j) / q), j, 1, 0) });
  }
  for (let k = 1; k < p + q; k++) {
    const i = Math.floor((p * k) / (p + q));
    hits.push({ t: k / (p + q), edge: side(i, k - i, 1, -1) });
  }
  return hits.sort((a, b) => a.t - b.t);
}

// Long orbits revisit a side too closely for every intermediate label.
// Put the two end labels outside BC when the first hit is near a corner.
function contactLabel(j: number, n: number, nearCorner: boolean) {
  if (n > 11 && j > 0 && j + 1 < n) return ' [label=""]';
  if (nearCorner && (j === 0 || j + 1 === n)) return ' [label_angle=270]';
  if (j + 1 === n || (n === 11 && j === 3)) return ' [label_angle=90]';
  return '';
}

function path(p: number, q: number) {
  const lines = ['B = (-4, 0)', 'C = (4, 0)', 'A = rotate(C, B, 60)', 'abc = polygon(A, B, C)'];
  const hits = edges(p, q);
  const n = hits.length;
  let from = 'A';
  let ray = '';
  for (const [j, { edge }] of hits.entries()) {
    const i = String(j + 1);
    const next = 'P_' + i;
    const mark = contactLabel(j, n, q * 10 < p + q);
    const point = j
      ? 'intersect(segment(' + edge + '), ' + ray + ')'
      : 'divide(B, C, ' + String(q) + '/' + String(p + q) + ')';
    lines.push(next + ' = ' + point + mark);
    const color = j < n / 2 ? 'blue' : 'teal';
    lines.push('s_' + i + ' = segment(' + from + ', ' + next + ') [color=' + color + ']');
    ray = 'line(' + next + ', reflect(' + from + ', line(' + edge + ')))';
    from = next;
  }
  // Connecting the last point to A alone would not test the law of reflection.
  lines.push(
    'outgoing = ' + ray + ' [hidden]',
    'last = segment(' + from + ', A) [color=teal]',
    '',
    'claim A on outgoing',
  );
  return lines;
}

function coprime(x: number, y: number): boolean {
  return y === 0 ? x === 1 : coprime(y, x % y);
}

export function returningPaths(papers: readonly Example[]) {
  const problem = 'apmo-2018-p4';
  const header = papers.find((p) => p.id === problem)?.text.split('\n# ', 1)[0];
  if (!header) throw new Error('Missing paper ' + problem);
  const choices = [];
  for (let sum = 2; sum <= 14; sum++) {
    for (let q = 1; 2 * q <= sum; q++) {
      const p = sum - q;
      if (!coprime(p, q) || (p - q) % 3 !== 0 || (p === 4 && q === 1)) continue;
      const n = 2 * sum - 3;
      const label =
        (n === 1 ? '1 bounce' : String(n) + ' bounces') +
        ' · ' +
        String(q) +
        '/' +
        String(sum) +
        ' along BC';
      const caption =
        'The first point divides BC by the indicated fraction. Check every reflection, including the return to A. Move B or C to change the triangle.';
      choices.push({
        id: problem + '--path-' + String(p) + '-' + String(q),
        problem,
        label,
        caption,
        get text() {
          return [header, '# ' + label, '# ' + caption, '', ...path(p, q), ''].join('\n');
        },
      });
    }
  }
  return choices;
}
