/** A live example for every index, including a line through the ideal center X(30).
 * Keep the same base. Choose a different vertex only when the standard shape places
 * a center near a vertex or very far from the triangle at the initial zoom. */
function vertex(n: number): string {
  if ([59, 99, 146, 147, 151, 152, 153, 186].includes(n)) return '(-2, 5)';
  if ([96, 187, 190].includes(n)) return '(-2, 4)';
  if ([36, 90, 148, 149, 150, 155].includes(n)) return '(0, 4)';
  if (n === 68 || n === 91) return '(-2, 8)';
  if (n === 50) return '(-4, 3)';
  if ([16, 23, 44].includes(n)) return '(-1, 2)';
  return '(-2, 6)';
}

const euler = `O = circumcenter(A, B, C) [color=blue, label_angle=235]
H = orthocenter(A, B, C) [color=blue, label_angle=70]
g = line(O, H) [color=blue]
h = line(A, X_30) [color=purple]
claim parallel(g, h)
`;

export function centerExample(id: string) {
  const n = id.slice('centers/x-'.length);
  const i = Number(n);
  if (!Number.isInteger(i) || i < 1 || i > 200) throw new Error('Invalid center number ' + id);
  const title = 'Kimberling center X(' + n + ')';
  const note =
    i === 30
      ? 'X(30) is a point at infinity. The purple line joins A to X(30). Compare its direction with the blue Euler line through O and H. Drag a vertex and watch the claim in Objects.'
      : 'Move one vertex and follow the purple center. In Text, change the last input of kimberling to compare another center on the same triangle.';
  return `@version 2
@title "${title}"
@writeup "${note}"
A = ${vertex(i)}
B = (-4, 0)
C = (5, 0)
abc = polygon(A, B, C)
X_${n} = kimberling(A, B, C, ${n}) [color=purple]
${i === 30 ? euler : ''}`;
}
