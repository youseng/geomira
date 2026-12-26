import { describe, it, expect } from 'vitest';
import { editorOf, env, ok } from './helpers/editor';
import { startPresent } from '../src/present';
import { switchView, cycleView, saveView, renameView, selectedView } from '../src/views';

describe('the active row for indistinguishable drawings', () => {
  const editor = () =>
    editorOf('@view start [layers=main]\n@view next [layers=main]\n@view last [layers=main]');
  it('navigates past two equal drawings with distinct questions without creating history', () => {
    const s = editor();
    const selected = ok(switchView(s, 'next', env));
    const last = ok(cycleView(selected, 1, env));
    expect(selectedView(selected)).toBe('next');
    expect(selectedView(last)).toBe('last');
    expect(selectedView(ok(cycleView(last, -1, env)))).toBe('next');
    expect(last.doc).toBe(s.doc);
    expect(last.history).toBe(s.history);
  });
  it('keeps the explicit choice across a rename and records a saved frame', () => {
    const saved = ok(saveView(editor(), 'framed', env, { width: 812, height: 555 }));
    expect(saved.doc.views.at(-1)?.frame).toEqual({ width: 812, height: 555 });
    const chosen = ok(switchView(saved, 'next', env));
    expect(selectedView(ok(renameView(chosen, 'next', 'renamed', env)))).toBe('renamed');
  });
  it('opens on the canvas framing even if the document has no saved viewport', () => {
    const state = editorOf(
      '@view start [layers=main] [viewport=0,0,40]\n@view next [layers=main] [viewport=2,-1,20]',
    );
    const viewport = { cx: 2, cy: -1, zoom: 20 };
    expect(state.doc.viewport).toBeNull();
    expect(startPresent({ ...state, viewport }).step).toBe(1);
    const chosen = ok(switchView(state, 'start', env));
    expect(startPresent({ ...chosen, viewport }).step).toBe(1);
    expect(startPresent({ ...chosen, viewport }, 0).step).toBe(0);
    expect(startPresent({ ...state, viewport: { ...viewport, zoom: 30 } }).step).toBe(0);
  });
});
