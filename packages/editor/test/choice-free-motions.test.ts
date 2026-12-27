/** Tier 1 and the tangent tool must reject an accidental incidence even when
 * the glider uses an unnamed carrier or its forward step clamps at an end. */
import { describe, expect, it } from 'vitest';
import { LOCAL_SIGMA } from '@geomira/claims/constants';
import { toolInput } from '../src/machine';
import { localResponses } from '../src/robust';
import {
  click,
  defText,
  edit,
  editorOf,
  env,
  idOf,
  input,
  registry,
  useTool,
  valueOf,
} from './helpers/editor';

const BASE = 'O=(0,0)\nA=(6,0)\nl=line(O,A)\nc=circle(O,midpoint(O,A))\n';
const tangent = (text: string) => {
  const s = useTool(editorOf(text), 'tangent');
  const first = input(s, { kind: 'object', id: idOf(s, 'P') });
  return toolInput(first, { kind: 'object', id: idOf(first, 'c') }, env);
};

describe('the GUI checks all the independent motions of a glider', () => {
  it('checks inline coordinates for incidence but ranks branches by editable handles', () => {
    const s = editorOf('W=(2,-4)\nl=line((-5,1),(5,1))');
    const { values, ctx } = s.values;
    expect(localResponses(s.doc, values, registry, ctx)).toHaveLength(6);
    const drags = localResponses(s.doc, values, registry, ctx, 'ranking');
    expect(drags).toHaveLength(2);
    for (const r of drags) expect(r.get(idOf(s, 'l'))).toEqual(values.get(idOf(s, 'l')));
    const result = tangent(BASE + 'P=midpoint((3,1),(3,-1))');
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toContain('only by coincidence');
  });

  it.each([
    'P=on(segment(O,A),1/2)',
    'P=on(segment(O,A),param(1/4,3/4,1/2))',
    'u=param(1/4,1/2,1/2)\nP=on(segment(O,A),u)',
    'P=midpoint(O,on(line(O,A),1))',
    'P=on(circle(O,midpoint(O,A)),0)',
    'P=on(circle(O,midpoint(O,A)),1,0)',
  ])('does not use other(P) for a coincident crossing in %s', (point) => {
    const s = useTool(editorOf(BASE + point), 'point');
    const r = input(s, click(s, -3, 0));
    expect(defText(r, 'B')).toBe('intersect(l, c, along(-))');
    expect(valueOf(r, 'B')).toMatchObject({ kind: 'point', x: -3, y: 0 });
  });

  it('the intersection remains when the inline glider moves away', () => {
    let s = useTool(editorOf(BASE + 'P=on(segment(O,A),1/2)'), 'point');
    s = input(s, click(s, -3, 0));
    s = edit(s, { kind: 'dragStart', id: idOf(s, 'P') });
    s = edit(s, { kind: 'dragMove', to: { x: 4, y: 0 } });
    s = edit(s, { kind: 'dragEnd' });
    expect(valueOf(s, 'B')).toMatchObject({ kind: 'point', x: -3, y: 0 });
  });

  it.each([
    'P=on(segment(O,A),1/2)',
    'u=param(1/2,3/4,1/2)\nP=on(segment(O,A),u)',
    'u=param(1/4,1/2,1/2)\nP=on(segment(O,A),u)',
    's=segment(O,A)\nP=on(s,param(1/4,3/4,1/2))',
  ])('refuses the tangent through a glider on the radius in %s', (point) => {
    const r = tangent(BASE + point);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toContain('P is on c only by coincidence');
  });

  it.each(['1', '2'])('probes inside the segment when on(s,%s) clamps to A', (t) => {
    const r = tangent('O=(0,0)\nA=(4,0)\ns=segment(O,A)\nc=circle(O,A)\nP=on(s,' + t + ')');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toContain('only by coincidence');
  });

  it('probes the interior of a bounded arc even at its end', () => {
    const s = editorOf('A=(4,0)\nB=(0,4)\nC=(-4,0)\nk=arc(A,B,C)\nP=on(k,180)');
    const rs = localResponses(s.doc, s.values.values, registry, s.values.ctx);
    const end = rs.at(-1)?.get(idOf(s, 'P'));
    expect(end?.kind).toBe('point');
    if (end?.kind === 'point') expect(end.y).toBeGreaterThan(0);
  });

  it.each(['0', '1'])('moves a bounded parameter one local step into its interval at %s', (t) => {
    const s = editorOf('u=param(0,1,' + t + ')');
    const rs = localResponses(s.doc, s.values.values, registry, s.values.ctx);
    expect(rs).toHaveLength(1);
    expect(rs[0]?.get(idOf(s, 'u'))).toMatchObject({
      kind: 'number',
      v: t === '0' ? LOCAL_SIGMA : 1 - LOCAL_SIGMA,
    });
  });

  it('accepts true tangency on the entire interval, including the upper endpoint', () => {
    const r = tangent(BASE + 'u=param(0,90,90)\nP=on(c,u)');
    expect(r.ok).toBe(true);
    expect(defText(r.state, 't_P')).toBe('tangent(P, c)');
  });
});
