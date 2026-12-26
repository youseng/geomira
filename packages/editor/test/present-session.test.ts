import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { stable } from '@geomira/lang/canonical';
import { applyView } from '@geomira/kernel/views';
import { edit, editorOf, env, idOf, ok, valueOf } from './helpers/editor';
import {
  canReset,
  presentAction,
  presentDocument,
  presentScene,
  questionAt,
  startPresent,
  stepCount,
  type PresentAction,
  type PresentSession,
} from '../src/present';
import { switchView } from '../src/views';

const stroke = { points: [{ x: 2, y: 3 }], width: 3, color: '#125678' };
const figure = (x = 1, y = 2) =>
  editorOf(
    [
      '@layer answer',
      '@layer later',
      '@view first [layers=main] [ask="Where?"] [note="secret"]',
      '@view reveal [layers=main,answer]',
      '@view second [layers=main,answer] [ask="Why?"]',
      '@view done [layers=main,answer] [ask=""]',
      'A = (' + String(x) + ',' + String(y) + ')',
      'B = (2,0)',
      'k = line(A,B) [layers=answer]',
      'C = (10,11) [layers=later]',
      'X = line(B,B)',
    ].join('\n'),
  );
const run = (s: PresentSession, ...actions: PresentAction[]) =>
  actions.reduce((p, a) => presentAction(p, a, env), s);
const move = (s: PresentSession, x: number, y: number) =>
  run(
    s,
    { kind: 'edit', edit: { kind: 'dragStart', id: idOf(s.live, 'A') } },
    { kind: 'edit', edit: { kind: 'dragMove', to: { x, y } } },
    { kind: 'edit', edit: { kind: 'dragEnd' } },
  );
const drawn = (s: PresentSession) => presentScene(s.live, s.step).primitives.map((p) => p.id);
const current = (s: PresentSession) => ({
  ids: drawn(s),
  ask: questionAt(s.live.doc, s.step),
  points: s.live.values.values,
});
const coord = fc.integer({ min: -50, max: 50 });

describe('Present • pure session laws', () => {
  it('S1/S2 isolates random movement, navigation, drawing and refusals, then restores all points in place', () => {
    fc.assert(
      fc.property(
        coord,
        coord,
        fc.array(fc.tuple(fc.integer({ min: 0, max: 8 }), coord, coord), {
          minLength: 2,
          maxLength: 22,
        }),
        (x, y, ops) => {
          const baseline = edit(figure(x, y), { kind: 'addStroke', stroke });
          const original = stable(baseline.doc);
          const history = baseline.history;
          let s = startPresent(baseline, 0);
          for (const [i, a, b] of ops) {
            const actions: PresentAction[] = [
              { kind: 'next' },
              { kind: 'back' },
              { kind: 'reset' },
              { kind: 'step', step: Math.abs(a) % 4 },
              { kind: 'ink', stroke },
              { kind: 'edit', edit: { kind: 'undo' } },
              { kind: 'edit', edit: { kind: 'viewport', viewport: { cx: a, cy: b, zoom: 17 } } },
            ];
            const action = actions[i];
            s = action ? run(s, action) : move(s, a, b);
            expect(s.baseline).toBe(baseline);
          }
          const reset = run(s, { kind: 'reset' });
          expect(reset.step).toBe(s.step);
          expect(reset.live.doc).toBe(baseline.doc);
          expect(reset.live.values.values).toEqual(baseline.values.values);
          expect(reset.camera).toBeNull();
          expect(reset.ink).toHaveLength(0);
          expect(canReset(reset)).toBe(false);
          expect(stable(baseline.doc)).toBe(original);
          expect(baseline.history).toBe(history);
        },
      ),
      { seed: 282, numRuns: 80 },
    );
  }, 30000);

  it('S3/S4 only draws explicitly shown layers and returns to the same points, objects and question', () => {
    fc.assert(
      fc.property(
        coord,
        coord,
        fc.integer({ min: 0, max: 2 }),
        fc.array(fc.boolean(), { minLength: 6, maxLength: 6 }),
        (x, y, i, bits) => {
          let state = figure();
          for (const [j, v] of state.doc.views.entries()) {
            state = edit(state, {
              kind: 'updateView',
              name: v.name,
              patch: { layerVisibility: { main: bits[j] === true, L1: bits[j + 1] === true } },
            });
          }
          const s = run(move(startPresent(figure(), 0), x, y), { kind: 'step', step: i });
          const before = current(s);
          const back = run(s, { kind: 'next' }, { kind: 'back' });
          expect(current(back)).toEqual(before);
          for (const [j, v] of state.doc.views.entries()) {
            const scene = presentScene(state, j);
            expect(scene.unavailable).toEqual([]);
            expect(scene.claimMarks).toBeUndefined();
            for (const p of scene.primitives) expect(v.layerVisibility[p.layer]).toBe(true);
            expect(scene.primitives.some((p) => p.name === 'C')).toBe(false);
            expect(scene.primitives.some((p) => p.name === 'A')).toBe(bits[j]);
          }
        },
      ),
      { numRuns: 65, seed: 283 },
    );
  }, 30000);

  it('makes a strict projection without changing ordinary applyView or forgetting a duplicate selection', () => {
    const state = ok(switchView(figure(), 'second', env));
    const s = startPresent(state);
    expect(s.step).toBe(2);
    expect(questionAt(state.doc, 3)).toBe('');
    expect(questionAt(state.doc, 1)).toBe('Where?');
    expect(questionAt(state.doc, 2)).toBe('Why?');
    expect(run(s, { kind: 'step', step: 2 })).toBe(s);
    expect(run(s, { kind: 'step', step: 4 })).toBe(s);
    const before = run(s, { kind: 'step', step: 0 });
    expect(run(before, { kind: 'back' })).toBe(before);
    const last = run(s, { kind: 'next' });
    expect(run(last, { kind: 'next' })).toBe(last);
    const applied = applyView(state.doc, 'first');
    expect(applied.ok && applied.doc.layers.find((l) => l.name === 'later')?.visible).toBe(true);
    expect(
      presentDocument(state.doc, 0)
        .layers.filter((l) => l.visible)
        .map((l) => l.name),
    ).toEqual(['main']);
    expect(print(presentDocument(state.doc, 0))).not.toContain('secret');
    expect(presentScene(state, 'all').primitives.map((p) => p.name)).toContain('k');
    expect(presentScene(state, 'unframed').primitives.map((p) => p.name)).not.toContain('C');
  });

  it('uses exactly one ordinary drawing without views and keeps stored ink opt-in', () => {
    const state = edit(editorOf('A = (2,3)'), { kind: 'addStroke', stroke });
    const s = startPresent(state);
    expect(stepCount(state.doc)).toBe(1);
    expect(questionAt(state.doc, 0)).toBe('');
    expect(presentScene(state, 0).primitives.map((p) => p.name)).toEqual(['A']);
    expect(presentScene(state, 0).strokes).toBeUndefined();
    expect(presentScene(state, 0, true).strokes).toEqual([stroke]);
    expect(run(s, { kind: 'next' }, { kind: 'back' }, { kind: 'reset' })).toBe(s);
  });

  it('disallows authoring, hidden drags and label moves, handles unknown actions and cancels a drag', () => {
    const s = startPresent(figure(), 0);
    const id = idOf(s.live, 'A');
    expect(presentAction(s, { kind: 'invalid' } as unknown as PresentAction, env)).toBe(s);
    expect(
      run(
        s,
        { kind: 'edit', edit: { kind: 'dragStart', id, part: 'label' } },
        { kind: 'edit', edit: { kind: 'dragStart', id: idOf(s.live, 'C') } },
        { kind: 'edit', edit: { kind: 'remove', id } },
        { kind: 'edit', edit: { kind: 'addStroke', stroke } },
        { kind: 'edit', edit: { kind: 'dragEnd' } },
        { kind: 'edit', edit: { kind: 'viewport', viewport: { cx: 0, cy: 0, zoom: 0 } } },
      ),
    ).toBe(s);
    const drag = run(
      s,
      { kind: 'edit', edit: { kind: 'dragStart', id } },
      { kind: 'edit', edit: { kind: 'dragMove', to: { x: 4, y: 4 } } },
    );
    expect(drag.ghost?.doc).toBe(s.live.doc);
    const canceled = run(drag, { kind: 'edit', edit: { kind: 'dragCancel' } });
    expect(canceled.live.doc).toBe(s.live.doc);
    const next = run(drag, { kind: 'next' });
    expect(valueOf(next.live, 'A')).toMatchObject({ x: 4, y: 4 });
    expect(next.live.drag).toBeNull();
    expect(run(next, { kind: 'reset' }).ghost).toBeNull();
  });

  it('canceling a later drag keeps the earlier comparison until another move or Reset', () => {
    const start = run(startPresent(figure(), 0), { kind: 'showGhost', value: true });
    const first = move(start, 4, 4);
    expect(first.ghost?.doc).toBe(start.live.doc);
    const second = run(
      first,
      { kind: 'edit', edit: { kind: 'dragStart', id: idOf(first.live, 'A') } },
      { kind: 'edit', edit: { kind: 'dragMove', to: { x: 5, y: 5 } } },
    );
    expect(second.ghost?.doc).toBe(first.live.doc);
    const back = run(second, { kind: 'edit', edit: { kind: 'dragCancel' } });
    expect(back.live.doc).toBe(first.live.doc);
    expect(back.ghost?.doc).toBe(start.live.doc);
    expect(move(back, 7, 8).ghost?.doc).toBe(first.live.doc);
    expect(run(back, { kind: 'reset' }).ghost).toBeNull();
  });

  it('clears temporary tools on jumps and resists commands while the board is blank', () => {
    const s = startPresent(figure(), 0);
    const id = idOf(s.live, 'A');
    const focused = run(
      s,
      { kind: 'tool', tool: 'focus' },
      { kind: 'focus', id },
      { kind: 'ink', stroke },
    );
    expect(focused.focus).toEqual([id]);
    expect(focused.ink).toEqual([stroke]);
    expect(run(focused, { kind: 'focus', id }, { kind: 'undoInk' }).focus).toEqual([]);
    const changed = run(focused, { kind: 'next' });
    expect(changed.ink).toEqual([]);
    expect(changed.focus).toEqual([]);
    const blank = run(changed, { kind: 'blank' });
    expect(run(blank, { kind: 'next' })).toBe(blank);
    expect(run(blank, { kind: 'blank' }).blank).toBe(false);
  });
});
