import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { parseOk, defOf, firstError, registry } from './helpers/lang';
import { print } from '../src/print';

const triangle = '@version 1\nA=(-2,0)\nB=(3,0)\nC=(0,4)\n';
const setup =
  triangle + 'I=incenter(ABC)\nO=circumcenter(ABC)\nG=centroid(ABC)\nH=orthocenter(ABC)\n';

function check(text: string, expected: string, base = setup) {
  const doc = parseOk(base + 'claim ' + text);
  const printed = print(doc);
  const copy = parseOk(printed);
  expect(print(copy)).toBe(printed);
  for (const figure of [doc, copy]) {
    const [claim] = figure.claims;
    if (!claim) throw new Error(text);
    expect(evalClaim(figure, claim.id, registry).value, text).toBe(expected);
  }
}

it('∩ builds the same intersection as intersect(), also in a call and a two-name definition', () => {
  const base = triangle + 'D=(1,2)\n';
  for (const [short, full] of [
    ['X=AB ∩ CD [color=red]', 'X=intersect(AB, CD) [color=red]'],
    ['M=midpoint(A, AB∩CD)', 'M=midpoint(A, intersect(AB, CD))'],
    ['w=circle(A,C)\nX, Y = w ∩ AB', 'w=circle(A,C)\nX, Y = intersect(w, AB)'],
  ] as const)
    expect(print(parseOk(base + short))).toBe(print(parseOk(base + full)));
  expect(firstError(base + 'w=circle(A,C)\nX=w ∩ AB').message).toMatch(/selector/u);
});

it('|| is the parallel relation, including on a conditional point, and never rewrites quoted text', () => {
  const base = triangle + 'M=midpoint(AB)\nN=midpoint(AC)\n';
  check('MN||BC', 'true', base);
  check('MN || AC', 'false', base);
  const path = base + 'P on segment AB such that PM ';
  expect(print(parseOk(path + '|| BC'))).toBe(print(parseOk(path + '∥ BC')));
  const label = 'AB || CD ∩ EF, 3OG';
  expect(print(parseOk(base + 't=text(A, "' + label + '")'))).toContain(label);
});

it('3OG is three times the distance OG, on either side and inside a numeric definition', () => {
  for (const relation of ['OH = 3OG', '3OG = OH', '2OH = 6OG', 'OH = 3·OG'])
    check(relation, 'true');
  check('OH = 2OG', 'false');
  const compact = parseOk(setup + 'k=3OG');
  expect(defOf(compact, 'k')).toEqual(defOf(parseOk(setup + 'k=3 * dist(O,G)'), 'k'));
  expect(firstError(setup + 'x=2O').hint).toContain('*');
});

it('linear ordinary angle claims allow offsets, scaling and fractions without directed-angle wrapping', () => {
  for (const relation of [
    '∠BIC = 90° + ∠BAC/2',
    '90° + ∠BAC/2 = ∠BIC',
    '∠BIC - ∠BAC/2 = 90',
    '2∠BIC = 180° + ∠BAC',
    'angle(B,I,C) = 90 + angle(B,A,C) / 2',
    'angle BIC = 90 + 0.5 * angle BAC',
    '∠BIC = ∠BAC/2 + 90°',
  ])
    check(relation, 'true');
  check('∠BIC = 90° - ∠BAC/2', 'false');
  check('∠BIC = 89° + ∠BAC/2', 'false');
  check('∠BIC = 270° + ∠BAC/2', 'false');
  check('∠BAA = 90° + ∠BAC/2', 'undefined');
  expect(firstError(setup + 'claim ∠BIC = 90° + ∠BAC/0').message).toMatch(/zero|0/u);
});

it('keeps scaled distances in hypotheses and the reference of a point condition', () => {
  const doc = parseOk(setup + 'assume 2OG < OH');
  expect(print(parseOk(print(doc)))).toBe(print(doc));
  expect(firstError(setup + 'assume 2OG < ∠ABC').message).toContain('lengths with lengths');
  const pos = triangle + 'P on segment AB such that PA = ';
  expect(print(parseOk(pos + '3PB'))).toBe(print(parseOk(pos + '3·PB')));
});

it('keeps exact factors, indexed names, branch selection and escaped input', () => {
  const letters = triangle + "X_1=(0,1)\nY'=(0,2)\n";
  const x = defOf(parseOk(letters + "v=3/2X_1Y'"), 'v');
  expect(x).toEqual(defOf(parseOk(letters + "v=3/2 * dist(X_1,Y')"), 'v'));
  expect(print(parseOk(letters + "P=AB \\cap X_1Y'"))).toBe(
    print(parseOk(letters + "P=AB ∩ X_1Y'")),
  );
  for (const bad of ['0OH = 2OG', '-2OH = -6OG'])
    expect(firstError(setup + 'claim ' + bad).message).toContain('positive');
  expect(firstError(setup + 'k=3OGH').hint).toContain('*');
});

it('preserves typed coefficients, including negative offsets and explicit kind calls', () => {
  check('∠BAC = -180° + 2∠BIC', 'true');
  check('∠BIC = 90° + 3·∠BAC/6', 'true');
  check('∠BIC = 0° + ∠BIC', 'true');
  check('angle_linear(B, I, C, B, A, C, 0.5, 90.00°)', 'true');
  expect(firstError(setup + 'claim ∠BIC = 90° + 0∠BAC').message).toContain('zero');
});
