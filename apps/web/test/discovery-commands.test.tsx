import { renderToString } from 'react-dom/server';
import { afterEach, expect, it, vi } from 'vitest';
import { App } from '../src/App';
import { discoveryCommand } from '../src/discovery-commands';
import { DiscoveryRuns } from '../src/discovery-runs';
import { useWorkspace } from '../src/workspace';
import { SidePanel, type SidePanelProps } from '../src/SidePanel';
import { TestRuns } from '../src/test-runs';
import { EditorStore } from '../src/store';
import { searchHits } from '../src/tool-search';
import { AVAILABLE_FAMILIES, AVAILABLE_GROUPS } from '../src/available-tools';
import { buildScene } from '@geomira/scene/build';
import { registry } from './helpers';

function betaWorkspace() {
  vi.stubGlobal('localStorage', { getItem: () => JSON.stringify({ discoveryBeta: true }) });
}
afterEach(() => {
  vi.unstubAllGlobals();
});

function WorkspacePanel(props: SidePanelProps) {
  return <SidePanel {...props} workspace={useWorkspace()} />;
}

it('indexes the two searches by label, task and aliases', () => {
  for (const query of ['What is special?', 'what is special', 'find', 'find facts', 'discover'])
    expect(searchHits(query)[0]).toMatchObject({ kind: 'discovery', action: { id: 'find' } });
  for (const query of ['special positions', 'HUNT', 'positions', 'find positions'])
    expect(searchHits(query)[0]).toMatchObject({ kind: 'discovery', action: { id: 'hunt' } });
  expect(searchHits('special').slice(0, 2)).toMatchObject([
    { kind: 'discovery', action: { id: 'find' } },
    { kind: 'discovery', action: { id: 'hunt' } },
  ]);
  for (const query of ['di', 'dis', 'po']) expect(searchHits(query)[0]?.kind).toBe('tool');
  expect(searchHits('median')[0]?.kind).toBe('recipe');
  expect(searchHits('X(8)')[0]).toMatchObject({ kind: 'tool', value: '8' });
});

it.each(AVAILABLE_GROUPS)('keeps named tools in $label first', ({ tools }) => {
  for (const tool of tools)
    expect(searchHits(tool.label)[0]).toMatchObject({ kind: 'tool', tool: { id: tool.id } });
});

it('puts the two searches after the families, so turning them on moves no button', () => {
  betaWorkspace();
  const html = renderToString(<App />);
  const buttons = Array.from(html.matchAll(/data-(?:family|discovery)="([^"]+)"/gu), (m) => m[1]);
  expect(buttons).toEqual([...AVAILABLE_FAMILIES.map((f) => f.id), 'find', 'hunt']);
});

it('keeps the palette commands in the roving toolbar with their full names', () => {
  betaWorkspace();
  const html = renderToString(<App />);
  expect(html).toContain('role="group" aria-label="Discover"');
  for (const label of ['What is special?', 'Special positions']) {
    expect(html).toContain(`title="${label}"`);
    expect(html).toContain(`aria-description="${label}`);
  }
  expect(html.match(/data-discovery="(find|hunt)" tabindex="-1"/gu)).toHaveLength(2);
});

it('offers discovery under Objects → Claims before the first claim, without starting a job', () => {
  const store = new EditorStore({ registry }, vi.fn());
  const state = store.current();
  const host = {
    startDiscovery: vi.fn(),
    start: vi.fn(),
    warm: vi.fn(),
    cancel: vi.fn(),
    stop: vi.fn(),
  };
  betaWorkspace();
  const html = renderToString(
    <WorkspacePanel
      store={store}
      state={state}
      scene={buildScene(state.doc, state.values.values, registry)}
      undrawable={[]}
      tab="Objects"
      open
      onClose={vi.fn()}
      onTab={vi.fn()}
      onStyle={vi.fn()}
      claimBox={{ test: vi.fn(), complete: vi.fn() }}
      runs={new TestRuns(host, vi.fn())}
      discovery={new DiscoveryRuns(host, vi.fn(), vi.fn())}
    />,
  );
  expect(html).toContain('aria-label="Claims"');
  expect(html).toContain('aria-label="Discovery"');
  expect(html).toContain('What is special?');
  expect(html).toContain('Special positions');
  expect(html).not.toContain('Claim to test');
  expect(host.startDiscovery).not.toHaveBeenCalled();
  expect(host.start).not.toHaveBeenCalled();
});

it('recognises only complete search commands without reserving object names', () => {
  for (const command of ['find', ' Find ', 'Discover'])
    expect(discoveryCommand(command)).toBe('find');
  expect(discoveryCommand('HUNT')).toBe('hunt');
  for (const command of [
    'claim A = B',
    'find; hunt',
    'tool claim',
    'test local',
    'branchFix',
    'hunt now',
  ])
    expect(discoveryCommand(command)).toBeUndefined();
  for (const name of ['find', 'hunt', 'discover']) {
    const store = new EditorStore({ registry }, vi.fn());
    store.command('A=(0,0); B=(2,0)');
    const line = `${name} = dist(A, B)`;
    expect(discoveryCommand(line)).toBeUndefined();
    expect(store.command(line)).toMatchObject({ kind: 'edit' });
  }
});
