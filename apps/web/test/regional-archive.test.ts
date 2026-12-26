/** ADR-0290. Exercise the same portable documents that the browser opens offline. */
import { describe, expect, it } from 'vitest';
import { createEditor } from '@geomira/editor/state';
import { runCommand } from '@geomira/editor/command';
import { prepareMove, applyMove, refineMove } from '@geomira/editor/move-such-that';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { currentClaims } from '../src/claim-current';
import {
  IMO_EXAMPLES,
  MALAYSIA_EXAMPLES,
  NATIONAL_EXAMPLES,
  REGIONAL_EXAMPLES,
  problemForWriteUp,
} from '../src/examples';
import { figureOf } from '../src/figure';
import { createWriteUpFormatter } from '../src/writeup-layout';
import { registry } from './helpers';

const format = createWriteUpFormatter();
const editions = [
  ...REGIONAL_EXAMPLES,
  ...NATIONAL_EXAMPLES,
  ...MALAYSIA_EXAMPLES,
  ...IMO_EXAMPLES.filter(({ year }) => year < '2015'),
];

it('registers a single source per contest, year, level and position', () => {
  const titles = editions.map((e) => e.title);
  expect(titles).toContain('APMO 2015 P1');
  expect(new Set(titles).size).toEqual(titles.length);
  expect(new Set(editions.map((e) => e.id)).size).toEqual(titles.length);
});

describe.each(editions)('$title', ({ text, title, caption, paper }) => {
  it('has a readable statement in Write-up and a matching external reference', () => {
    const body = parsePortable(text, registry).doc.writeUp ?? '';
    expect(body.startsWith('## ' + title + '\n\n')).toBe(true);
    expect(caption.length).toBeGreaterThan(5);
    expect(body.slice(title.length + 5).trim().length).toBeGreaterThan(15);
    expect(body).not.toMatch(
      /(?:^|\n)(?:solution|hint|answer):|!\[|https?:\/\/|proposed by|\[asy\]/iu,
    );
    expect(problemForWriteUp(body)?.paper).toBe(paper);
    expect(paper).toMatch(/^https:\/\//u);
    expect(problemForWriteUp('## ' + title + '](https://invalid.test)\n')).toBeUndefined();
    expect(body.split('$').length % 2).toBe(1);
    for (const formula of format(body).formulas)
      expect(formula.error, JSON.stringify(formula)).toBe('');
  });

  it('reopens without changing any givens, claims or visible primitive', () => {
    const original = parsePortable(text, registry);
    expect(original.diagnostics).toEqual([]);
    expect(original.doc.meta.title).toBe(title);
    const saved = printPortable(original.doc);
    const loaded = parsePortable(saved, registry);
    expect(loaded.diagnostics).toEqual([]);
    expect(printPortable(loaded.doc)).toBe(saved);
    expect(loaded.doc.writeUp).toEqual(original.doc.writeUp);
    const f = figureOf(loaded.doc, registry);
    expect(f.scene.unavailable).toEqual([]);
    expect(f.scene.primitives).toEqual(figureOf(original.doc, registry).scene.primitives);
    expect(f.scene.primitives.length).toBeGreaterThanOrEqual(2);
    for (const [id, v] of f.evaluation.values) {
      expect(['undefined', 'inexact', 'ideal_point'], String(id)).not.toContain(v.kind);
      if (v.kind === 'point') expect(Number.isFinite(v.x) && Number.isFinite(v.y)).toBe(true);
    }
    const dots = f.scene.primitives.flatMap((p) => (p.shape.kind === 'point' ? [p.shape.at] : []));
    for (const [i, a] of dots.entries())
      for (const b of dots.slice(i + 1))
        expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(1e-7);
    for (const doc of [original.doc, loaded.doc]) {
      const claims = [...currentClaims(doc, registry).values()];
      expect(claims).toHaveLength(doc.claims.length);
      for (const result of claims) expect(result.value).toBe('true');
    }
  });
});

const moves = editions.flatMap(({ text, title }) =>
  Array.from(text.matchAll(/^# (Move \S+ such that .+)$/gmu), (m) => ({
    cmd: m[1] ?? '',
    title,
    text,
  })),
);
it.each(moves)('$title can repeat $cmd starting on either side', ({ text, cmd }) => {
  const env = { registry };
  const saved = printPortable(parsePortable(text, registry).doc);
  expect(saved).toContain(cmd);
  const state = createEditor(parsePortable(saved, registry).doc, env);
  const r = runCommand(state, cmd, env);
  if (r.kind !== 'edit') throw new Error(cmd);
  const request = r.result.state.toolState.moveRequest;
  const point = state.doc.objects.find((o) => o.name === request?.point);
  if (!point || !request) throw new Error(cmd);
  const p = prepareMove(state, env, point.id, request.conditions);
  if (typeof p === 'string') throw new Error(p);
  const result = applyMove(state, env, p, p.start);
  if (!result.ok) throw new Error(result.reason);
  const { x, y } = p.start;
  const box = { minX: x - 9, maxX: x + 9, minY: y - 6, maxY: y + 6 };
  for (const [dx, dy] of [
    [0.025, 0.032],
    [-0.03, -0.018],
    [-0.02, 0.035],
    [0.04, -0.022],
  ] as const) {
    const next = refineMove(p.sample, box, { x: x + dx, y: y + dy });
    if (!next) throw new Error('No nearby position for ' + cmd);
    expect(applyMove(state, env, p, next).ok).toBe(true);
  }
});
