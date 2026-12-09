/**
 * Names of Kimberling centers for tool search (ADR-0089), so "Nagel point" finds the Kimberling
 * center tool with 8 in its field. Each name is an entry heading "X(n) = NAME" of Clark
 * Kimberling's Encyclopedia of Triangle Centers (faculty.evansville.edu/ck6/encyclopedia/
 * ETC.html, read on 2026-12-09), in ordinary capitals; only indices the tool offers (1–200).
 * X(1)–X(6) have tools of their own (their aliases, tool-aliases.ts).
 */
export interface KimberlingName {
  readonly index: number;
  readonly names: readonly string[];
}

export const KIMBERLING_NAMES: readonly KimberlingName[] = Object.freeze([
  { index: 7, names: ['Gergonne point'] },
  { index: 8, names: ['Nagel point'] },
  { index: 9, names: ['Mittenpunkt'] },
  { index: 10, names: ['Spieker center'] },
  { index: 11, names: ['Feuerbach point'] },
  { index: 13, names: ['1st isogonic center', 'Fermat point', 'Torricelli point'] },
  { index: 14, names: ['2nd isogonic center'] },
  { index: 15, names: ['1st isodynamic point'] },
  { index: 16, names: ['2nd isodynamic point'] },
  { index: 17, names: ['1st Napoleon point'] },
  { index: 18, names: ['2nd Napoleon point'] },
  { index: 19, names: ['Clawson point'] },
  { index: 20, names: ['de Longchamps point'] },
  { index: 21, names: ['Schiffler point'] },
  { index: 22, names: ['Exeter point'] },
  { index: 23, names: ['far-out point'] },
  { index: 25, names: ['homothetic center of orthic and tangential triangles'] },
  { index: 26, names: ['circumcenter of the tangential triangle'] },
  { index: 32, names: ['3rd power point'] },
  { index: 39, names: ['Brocard midpoint'] },
  { index: 40, names: ['Bevan point'] },
  { index: 55, names: ['insimilicenter(circumcircle, incircle)'] },
  { index: 56, names: ['exsimilicenter(circumcircle, incircle)'] },
  { index: 57, names: ['isogonal conjugate of X(9)'] },
  { index: 69, names: ['symmedian point of the anticomplementary triangle'] },
  { index: 74, names: ['isogonal conjugate of Euler infinity point'] },
  { index: 75, names: ['isotomic conjugate of incenter'] },
  { index: 76, names: ['3rd Brocard point'] },
  { index: 98, names: ['Tarry point'] },
  { index: 99, names: ['Steiner point'] },
  { index: 100, names: ['anticomplement of Feuerbach point'] },
  { index: 110, names: ['focus of Kiepert parabola'] },
  { index: 113, names: ['Jerabek antipode'] },
  { index: 115, names: ['center of Kiepert hyperbola'] },
  { index: 125, names: ['center of Jerabek hyperbola'] },
  { index: 186, names: ['inverse-in-circumcircle of X(4)'] },
  { index: 187, names: ['Schoute center', 'inverse-in-circumcircle of X(6)'] },
]);
