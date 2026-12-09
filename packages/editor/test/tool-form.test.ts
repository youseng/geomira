/**
 * A tool's text form (ADR-0089) is a call the language reads: written into a document whose
 * objects carry the form's placeholder names, it parses and its operation resolves.
 */
import { describe, expect, it } from 'vitest';
import { toolForm } from '../src/tool-form';
import { TOOLS, toolUI } from '../src/tools';
import { docOf } from './helpers/editor';

/** Objects named as the forms' placeholders: points A–H, lines, circles, curves, a map. */
const SETUP = [
  'A = (0, 0)',
  'B = (4, 0)',
  'C = (1, 3)',
  'D = (5, 2)',
  'E = (2, 5)',
  'F = (6, 6)',
  'G = (-2, 3)',
  'H = (3, -4)',
  'l = line(A, B)',
  'm = line(A, C)',
  'n = line(A, D)',
  'k = line(A, E)',
  'c = circle(A, B)',
  'd = circle(D, E)',
  'e = circle(F, G)',
  'a = line(B, C)',
  'b = circle(C, D)',
  'X = (7, 1)',
  's = line(E, F)',
  'T = reflect(s)',
];

/** The form with its typed number written as a literal and the `…` of a repeated step dropped. */
function written(id: (typeof TOOLS)[number]['id'], form: string): string {
  const value = toolUI(id)?.value;
  const literal = value?.integerRange === undefined ? '2' : '7';
  const shaped = value === undefined ? form : form.replace(/, [a-z]+\)$/u, `, ${literal})`);
  return shaped.replace(', …', '');
}

describe('tool text forms', () => {
  it('every form parses and resolves in a document with its placeholders', () => {
    const failed: string[] = [];
    for (const t of TOOLS) {
      const form = toolForm(t);
      if (form === undefined) continue;
      const text = written(t.id, form);
      const line = text.includes(' = ') ? text : `Z = ${text}`;
      try {
        docOf([...SETUP, line].join('\n'));
      } catch (e) {
        failed.push(`${t.id}: ${line}: ${String(e)}`);
      }
    }
    expect(failed).toEqual([]);
  });

  it('reads like the command bar', () => {
    const form = (id: (typeof TOOLS)[number]['id']) => {
      const t = toolUI(id);
      return t === undefined ? undefined : toolForm(t);
    };
    expect(form('circumcircle')).toBe('circumcircle(A, B, C)');
    expect(form('foot')).toBe('foot(A, l)');
    expect(form('rotate')).toBe('rotate(X, A, angle)');
    expect(form('kimberling')).toBe('kimberling(A, B, C, n)');
    expect(form('polygon')).toBe('polygon(A, B, C, …)');
    expect(form('intersection')).toBe('P, Q = intersect(a, b)');
    expect(form('tangent')).toBe('tangent(A, c)');
    expect(form('text')).toBe('text(A, "…")');
  });

  it('tools that write no call of their own have no form', () => {
    for (const id of [
      'move',
      'point',
      'glider',
      'draw',
      'text_box',
      'claim',
      'derived_layer',
    ] as const) {
      const t = toolUI(id);
      expect(t === undefined ? 'missing' : toolForm(t), id).toBeUndefined();
    }
  });
});
