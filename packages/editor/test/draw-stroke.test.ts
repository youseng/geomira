import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { strokeProblem, MAX_STROKE_POINTS } from '@geomira/kernel/ink';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { parse } from '@geomira/lang/parse';
import { buildScene } from '@geomira/scene/build';
import { layout } from '@geomira/scene/display';
import { sceneBounds } from '@geomira/scene/bounds';
import { edit, editorOf, hitAt, registry, viewOf } from './helpers/editor';

describe('freehand annotations', () => {
  it('saves point sequences and pen settings with geometry and writing, and undoes a whole stroke', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            x: fc.integer({ min: -100, max: 100 }),
            y: fc.integer({ min: -100, max: 100 }),
          }),
          { minLength: 1, maxLength: 20 },
        ),
        (points) => {
          const before = editorOf('A = (0,0)');
          const stroke = { points, color: '#9c002a', width: 7 };
          const after = edit(before, { kind: 'addStroke', stroke });
          const text = printPortable({ ...after.doc, writeUp: 'A note' });
          const reopened = parsePortable(text, registry);
          expect(reopened.diagnostics).toEqual([]);
          expect(reopened.doc.strokes).toEqual([stroke]);
          expect(reopened.doc.writeUp).toBe('A note');
          expect(after.doc.objects).toEqual(before.doc.objects);
          expect(edit(after, { kind: 'undo' }).doc).toEqual(before.doc);
          expect(edit(edit(after, { kind: 'undo' }), { kind: 'redo' }).doc).toEqual(after.doc);
        },
      ),
      { numRuns: 25 },
    );
  });
  it('fits and paints ink on an empty figure without creating construction targets', () => {
    const s = editorOf('@stroke "#aabbcc" 5 -2 1 0 0 3 2');
    const scene = buildScene(s.doc, s.values.values);
    expect(sceneBounds(scene)).toEqual({ minX: -2, maxX: 3, minY: 0, maxY: 2 });
    expect(layout(scene, viewOf(s)).items[0]).toMatchObject({
      kind: 'ink',
      style: { color: '#aabbcc', width: 5 },
    });
    expect(hitAt(s, 0, 0).hits).toEqual([]);
  });
  it('clips a stroke whose two ends are far beyond opposite edges of the board', () => {
    const state = editorOf('@stroke "#001122" 5 3e100 0 -3e102 0');
    const view = viewOf(state);
    const path = layout(buildScene(state.doc, state.values.values), view).items[0]?.paths[0];
    expect(path?.kind).toBe('poly');
    if (path?.kind !== 'poly') throw Error('Missing stroke path');
    const [a, b] = path.pts;
    expect(a?.x).toBeGreaterThanOrEqual(view.size.width);
    expect(a?.x).toBeLessThan(view.size.width + 100);
    expect(b?.x).toBeLessThanOrEqual(0);
    expect(b?.x).toBeGreaterThan(-100);
  });
  it('retains the slope of a diagonal stroke when zooming in on an endpoint', () => {
    const state = editorOf('@stroke "#001122" 5 1e100 1e100 0 0');
    const view = viewOf(state);
    const path = layout(buildScene(state.doc, state.values.values), view).items[0]?.paths[0];
    if (path?.kind !== 'poly') throw Error('Missing diagonal');
    const [a, b] = path.pts;
    if (!a || !b) throw Error('Missing clipped endpoints');
    expect(a.x - b.x).toBeGreaterThan(0);
    expect(a.x - b.x).toBeCloseTo(b.y - a.y);
  });
  it('preserves leading and inline comments with their annotated stroke', () => {
    const source = '@version 1\n# highlight base\n@stroke "#dd3322" 3 0 0 1 1  # first step';
    const doc = parse(source, registry).doc;
    expect(printPortable(doc)).toContain(source);
  });
  it('refuses oversized or non-finite strokes and enforces cumulative figure limits', () => {
    const dot = { color: '#222222', width: 1, points: [{ x: 1, y: 1 }] };
    const full = {
      ...dot,
      points: Array.from({ length: MAX_STROKE_POINTS }, () => ({ x: 0, y: 0 })),
    };
    expect(strokeProblem(full, [])).toBeUndefined();
    expect(strokeProblem({ ...dot, points: [...full.points, ...dot.points] }, [])).toBeDefined();
    expect(strokeProblem({ ...dot, points: [{ x: Infinity, y: 0 }] }, [])).toBeDefined();
    expect(
      strokeProblem(
        full,
        Array.from({ length: 7 }, () => full),
      ),
    ).toBeDefined();
    expect(
      strokeProblem(
        dot,
        Array.from({ length: 1024 }, () => dot),
      ),
    ).toBeDefined();
  });
  it.each(['"red" 3 1 2', '"#001122" 0 1 2', '"#001122" 4 1', '"#001122" 4'])(
    'rejects invalid ink %s',
    (line) => {
      expect(
        parse('@version 1\n@stroke ' + line, registry).diagnostics.some(
          (d) => d.severity === 'error',
        ),
      ).toBe(true);
    },
  );
});
