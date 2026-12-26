/** Reproduce every fenced Geomira example from the text a reader copies. */
import { readFileSync, readdirSync } from 'node:fs';
import { it, expect } from 'vitest';
import { createEditor } from '@geomira/editor/state';
import { runCommand } from '@geomira/editor/command';
import { prepareMove } from '@geomira/editor/move-such-that';
import { parsePortable } from '@geomira/lang/portable';
import { figureOf } from '../src/figure';
import { currentClaims } from '../src/claim-current';
import { registry } from './helpers';

const pages = new URL('../src/manual/pages/', import.meta.url);
const blocks = new Map<string, string>();
for (const name of readdirSync(pages).filter((f) => f.endsWith('.md'))) {
  const text = readFileSync(new URL(name, pages), 'utf8');
  const slug = name.slice(0, -3);
  const examples = text.matchAll(/```geo\n([\s\S]+?)\n```/gu);
  for (const [i, match] of Array.from(examples).entries())
    blocks.set(slug + String(i + 1), match[1] ?? '');
}
function snippet(name: string) {
  const text = blocks.get(name);
  if (!text) throw new Error('Missing example ' + name);
  return text;
}

function read(name: string) {
  const file = new URL('../../../examples/' + name + '.geo', import.meta.url);
  return readFileSync(file, 'utf8').trimEnd() + '\n';
}
const metadata = '@version 1\n';
const abc = read('manual/triangle');
const arc = read('guide/arc');
const inputLines = (name: string, pattern: RegExp) =>
  metadata +
  read('manual/' + name)
    .split('\n')
    .filter((s) => pattern.test(s))
    .join('\n') +
  '\n';
const inversion = read('guide/inversion').replace('\nO =', '\n' + snippet('inversion1') + '\nO =');
const textCases = [
  ['basics1', metadata],
  ['trace1', metadata],
  ['geogebra1', metadata],
  ['kimberling1', abc],
  ['triangles1', abc],
  ['projective1', inputLines('harmonic', /^[ABCP] = /u)],
  ['circles1', inputLines('arc-halves', /^[OcABP] = /u)],
  ['circles2', inputLines('confocal', /^[FGP] = /u)],
  ['circles3', inputLines('parabola', /^[ABlF] = /u)],
  ['circles4', inputLines('contacts', /^[ABCDEP] = /u)],
  ['maps1', inputLines('spiral', /^[ABCDP] = /u)],
  ['intersections1', arc.split('D =')[0] ?? ''],
  ['claims1', arc],
  ['claims2', abc],
  ['inversion2', inversion],
] as const;

function check(text: string, inverted = false) {
  const { doc, diagnostics } = parsePortable(text, registry);
  expect(diagnostics).toEqual([]);
  const f = figureOf(doc, registry);
  if (inverted)
    expect(f.scene.unavailable).toEqual([
      expect.objectContaining({
        name: 'O*',
        reason: 'apply: the point is the center of inversion: its image is at infinity',
      }),
    ]);
  else expect(f.scene.unavailable).toEqual([]);
  expect(f.scene.primitives.length).toBeGreaterThan(0);
  for (const claim of currentClaims(doc, registry).values()) expect(claim.value).toBe('true');
  return doc;
}

it.each(textCases)('%s constructs the pictured relationships', (name, before) => {
  check(before + snippet(name) + '\n', name === 'inversion2');
});
it.each([
  ['custom1', 'd = apollonius(A, B, 3)\nR = apollonius.P(A, B, 3)'],
  ['custom2', 'r, s, t = nested(A, B, C)\nP = nested.F_2(A, B, C)'],
] as const)('%s expands the tool and exposes the intermediate point', (name, use) => {
  const withTool = abc.replace('\nA =', '\n' + snippet(name) + '\nA =');
  const doc = check(withTool + use + '\n');
  expect(doc.objects.at(-1)?.name).toBe(name === 'custom1' ? 'R' : 'P');
});

const commands = [
  ['commands1', abc, 'G'],
  ['conditions1', abc, 'P'],
  ['conditions2', read('guide/snap'), 'A'],
  ['conditions3', read('imo/imo-2026-p2'), 'K'],
] as const;
it.each(commands)('%s works from the command bar', (name, text, pointName) => {
  const env = { registry };
  const state = createEditor(check(text), env);
  const result = runCommand(state, snippet(name), env);
  if (result.kind !== 'edit') throw new Error(result.reason);
  const after = result.result.state;
  const point = after.doc.objects.find((o) => o.name === pointName);
  if (!point) throw new Error('No ' + pointName);
  if (!snippet(name).startsWith('Move ')) return;
  const request = after.toolState.moveRequest;
  if (!request) throw new Error('Missing conditions');
  expect(request.point).toBe(pointName);
  const problem = prepareMove(state, env, point.id, request.conditions);
  if (typeof problem === 'string') throw new Error(problem);
});
it('covers every construction block', () => {
  const covered = [...textCases, ...commands].map(([name]) => name);
  expect(new Set([...covered, 'inversion1', 'custom1', 'custom2'])).toEqual(new Set(blocks.keys()));
});
