import { renderToString } from 'react-dom/server';
import { afterEach, expect, it, vi } from 'vitest';
import { App } from '../src/App';
import { searchHits } from '../src/tool-search';
import { DEFAULT_WORKSPACE, readWorkspace, writeWorkspace } from '../src/workspace-prefs';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('keeps discovery out of the default workspace, including older or malformed preferences', () => {
  expect(DEFAULT_WORKSPACE.discoveryBeta).toBe(false);
  for (const value of [
    null,
    {},
    { wrapScript: false },
    ...[false, 1, 'true', {}].map((discoveryBeta) => ({ discoveryBeta })),
  ]) {
    vi.stubGlobal('localStorage', { getItem: () => JSON.stringify(value) });
    expect(readWorkspace().discoveryBeta).toBe(false);
  }
  expect(renderToString(<App />)).not.toContain('data-discovery=');
});

it('only stores the beta with workspace settings and preserves other choices', () => {
  const data = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  writeWorkspace({
    ...DEFAULT_WORKSPACE,
    discoveryBeta: true,
    wrapScript: false,
    pinned: ['line'],
  });
  expect([...data.keys()]).toEqual(['geomira.workspace.v1']);
  expect(readWorkspace()).toMatchObject({
    discoveryBeta: true,
    wrapScript: false,
    pinned: ['line'],
  });
  expect(renderToString(<App />)).toContain('data-discovery="find"');
  writeWorkspace({ ...readWorkspace(), discoveryBeta: false });
  expect(renderToString(<App />)).not.toContain('data-discovery=');
});

it('leaves regular tool matches available while removing beta commands and aliases', () => {
  for (const word of [
    'find',
    'Discover',
    'hunt',
    'special',
    'positions',
    'relations',
    'What is special?',
  ]) {
    expect(searchHits(word, false).some((h) => h.kind === 'discovery')).toBe(false);
    expect(searchHits(word, true).some((h) => h.kind === 'discovery')).toBe(true);
  }
  expect(searchHits('median', false)[0]?.kind).toBe('recipe');
});
