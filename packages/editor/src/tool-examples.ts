/**
 * Ready-made tools to try, use and take apart (ADR-0281). They are ordinary commands: adding one
 * puts it in the user's own list. Their properties are checked by test/tool-examples.test.ts.
 */
import type { CommandDef } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import { readLibrary } from './tool-library';

export interface ToolExample {
  readonly title: string;
  readonly def: CommandDef;
}

const TITLES: Readonly<Record<string, string>> = Object.freeze({
  apollonius: 'Circle of Apollonius',
  medial: 'Medial triangle',
  orthic: 'Orthic triangle',
  simson: 'Simson line',
  miquel: 'Miquel point',
  nested_triangles: 'Nested triangles',
});

/**
 * The circle of Apollonius is the perpendicular bisector for k = 1. For k = 0 it is neither: the
 * bisector of A and B_1 does not exist then, so the tool gives nothing.
 */
export const EXAMPLE_TOOLS = `@version 1
command apollonius(A: point, B: point, k: number = 2) "Points X with XA = k·XB"
  P = divide(A, B, k / (1 + k))
  Q = divide(A, B, k / (k - 1))
  # B itself when k = 1
  B_1 = divide(A, B, k * k)
  result c = otherwise(diameter_circle(P, Q), perp_bisector(A, B_1))
end
command medial(A: point, B: point, C: point) "The triangle of the midpoints of the sides"
  result t = polygon(midpoint(B, C), midpoint(C, A), midpoint(A, B))
  result D = midpoint(B, C)
  result E = midpoint(C, A)
  result F = midpoint(A, B)
end
command orthic(A: point, B: point, C: point) "The triangle of the feet of the altitudes"
  result t = polygon(foot(A, line(B, C)), foot(B, line(C, A)), foot(C, line(A, B)))
  result D = foot(A, line(B, C))
  result E = foot(B, line(C, A))
  result F = foot(C, line(A, B))
end
command simson(A: point, B: point, C: point, P: point) "The Simson line of P. P is first moved onto the circumcircle, along the line from its centre"
  O = circumcenter(A, B, C)
  Q = intersect(line(O, P), circle(A, B, C), near(P))
  D = foot(Q, line(B, C))
  E = foot(Q, line(C, A))
  F = foot(Q, line(A, B))
  # D and E are one point when Q is C
  result l = otherwise(line(D, E), line(D, F))
end
command miquel(a: line, b: line, c: line, d: line) "The Miquel point of four lines, on the circumcircles of their four triangles"
  P = intersect(a, b)
  Q = intersect(a, c)
  R = intersect(b, c)
  S = intersect(a, d)
  T = intersect(b, d)
  U = intersect(c, d)
  result M = intersect(circle(P, Q, R), circle(P, S, T), other(P))
  result u = circle(P, Q, R)
  result v = circle(P, S, T)
  result w = circle(Q, S, U)
  result z = circle(R, T, U)
end
command nested_triangles(A: point, B: point, C: point) "Four medial triangles, each inside the one before"
  repeat 4
    D = midpoint(B, C)
    E = midpoint(C, A)
    F = midpoint(A, B)
    result t = polygon(D, E, F)
    A = D
    B = E
    C = F
  end
end
`;

/** The examples, in the order they are shown. */
export function toolExamples(registry: Registry): readonly ToolExample[] {
  return readLibrary(EXAMPLE_TOOLS, registry).library.map((def) => ({
    title: TITLES[def.name] ?? def.name,
    def,
  }));
}
