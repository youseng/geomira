import { bandThreshold, zeroThreshold } from '@geomira/num/tolerance';
import type { EvalContext } from '../tool';
import { FloatField } from '@geomira/num/float-field';
import { degenerateCircle } from '../tools/args';
import {
  allowed,
  componentAt,
  at,
  distance,
  ends,
  parameter,
  point,
  ratioAt,
  ratioParameter,
  sameCarrier,
  type Curve,
  type RatioEquation,
  type Track,
  type V,
} from './geometry';
import { crossings, overlap, passes, type Filter } from './domains';
import type { Locus } from './locus';
import { ratioCrossings } from './ratio';

export interface Choice {
  mode: string;
  anchor?: V;
  primary?: boolean;
  filter?: Filter;
}
interface Candidate {
  key: number;
  shape: Track;
  low?: 'orient' | 'along';
  sign?: number;
  double?: boolean;
}
const NONE = 'No solutions.';
function ratioHits(q: RatioEquation, host: Curve, choice: Choice, ctx: EvalContext): Candidate[] {
  return ratioCrossings(q, host, ctx)
    .filter((r) => allowed(host, r.p, ctx) && passes(r.p, choice.filter, ctx))
    .map((r) => ({
      key: r.side > 0 ? 1 : 0,
      shape: point(r.p),
      low: host.kind === 'line' ? 'along' : 'orient',
      sign: r.side,
      double: r.side === 0,
    }));
}
function meet(
  p: Track,
  host: Curve | undefined,
  part: number,
  choice: Choice,
  ctx: EvalContext,
): Candidate[] | string {
  const base = part * 2;
  if (p.kind === 'point')
    return (!host || allowed(host, p, ctx)) && passes(p, choice.filter, ctx)
      ? [{ key: base, shape: p }]
      : [];
  // No boundaries partition an unfiltered, unhosted ratio circle. Sampling it
  // at a distant angle merely introduces a radius-sized rounding error.
  if (!host && !choice.filter && p.kind === 'circle' && p.ratio?.nearUnit)
    return [{ key: base, shape: p }];
  if (!host || sameCarrier(p, host)) {
    const spans = overlap(host ?? p, host ? [host, p] : [p], choice.filter, ctx);
    return typeof spans === 'string' ? spans : spans.map((shape) => ({ key: base, shape }));
  }
  const ratio = p.kind === 'circle' ? p.ratio : undefined;
  if (p.kind === 'circle' && ratio?.nearUnit) {
    const bad = degenerateCircle(FloatField, p, ctx);
    return bad ? bad.reason : ratioHits(ratio, host, choice, ctx);
  }
  const roots = crossings(host, p, ctx);
  if (typeof roots === 'string') return roots;
  const pair =
    host.kind === 'circle' && p.kind === 'circle'
      ? 'orient'
      : host.kind === 'line' && p.kind === 'line'
        ? undefined
        : 'along';
  return roots
    .filter(
      (r) => allowed(p, r.p, ctx) && allowed(host, r.p, ctx) && passes(r.p, choice.filter, ctx),
    )
    .map((r) => ({
      key: base + (r.side > 0 ? 1 : 0),
      shape: point(r.p),
      ...(pair ? { low: pair, sign: r.side, double: r.side === 0 } : {}),
    }));
}
/** A strict endpoint can be an unattained infimum. Keep its distance in the ranking. */
function nearest(items: Candidate[], anchor: V, ctx: EvalContext): Track | string {
  const opts: { p: V; d: number; valid: boolean; multiple: boolean }[] = [];
  for (const { shape: s } of items) {
    if (s.kind === 'point') {
      opts.push({ p: s, d: distance(s, anchor), valid: true, multiple: false });
      continue;
    }
    const central = s.kind === 'circle' && distance(s.c, anchor) <= zeroThreshold('length', ctx);
    const p =
      s.kind === 'circle' && s.ratio?.nearUnit
        ? ratioAt(s.ratio, ratioParameter(s.ratio, anchor) * s.ratio.rate)
        : at(s, parameter(s, anchor));
    const tests = [...ends(s)];
    if (allowed({ ...s, excluded: [] }, p, ctx)) tests.push(p);
    if (central) {
      opts.push({ p: at(s, 0), d: Math.sqrt(s.r2), valid: true, multiple: true });
      continue;
    }
    for (const q of tests)
      opts.push({ p: q, d: distance(q, anchor), valid: allowed(s, q, ctx), multiple: false });
  }
  opts.sort((a, b) => a.d - b.d);
  const best = opts[0];
  if (!best) return NONE;
  const tied = opts.filter((o) => o.d - best.d <= bandThreshold('length', ctx) && o.valid);
  const win = tied[0];
  if (!win) return 'No closest solution: the nearest endpoint is excluded.';
  return tied.some((o) => o.multiple || distance(o.p, win.p) > zeroThreshold('length', ctx))
    ? 'Ambiguous: two solutions are equally near.'
    : point(win.p);
}
// The two exterior rays, the foot and the coincident-endpoint case keep distinct keys.
// A transformed line can also exclude an interval. Its far half uses the next four keys.
function keyed(candidate: Candidate, key: number, host: Curve | undefined): Candidate {
  const s = candidate.shape;
  const right =
    host?.kind === 'line' &&
    host.outside &&
    host.hi !== null &&
    (s.kind === 'point'
      ? parameter(host, s) >= host.hi
      : s.kind === 'line' && s.lo !== null && s.lo >= host.hi);
  return { ...candidate, shape: { ...s, componentKey: key + (right ? 4 : 0) } };
}
function oriented(all: Candidate[], mode: string, ctx: EvalContext): Track | string {
  const low = mode.slice(0, -1);
  const sign = mode.endsWith('+') ? 1 : -1;
  const survivors = all.filter((c) => c.low === low && (c.sign === sign || c.double));
  const selected = survivors[0];
  if (!selected)
    return all.some((c) => c.low === low)
      ? NONE
      : 'This orientation selector does not apply to these curves.';
  const first = selected.shape;
  return survivors.some(
    (c) =>
      c.shape.kind !== 'point' ||
      first.kind !== 'point' ||
      distance(c.shape, first) > zeroThreshold('length', ctx),
  )
    ? 'Ambiguous: this selector matches several solutions.'
    : first;
}
export function solve(
  locus: Locus,
  host: Curve | undefined,
  slot: number,
  choice: Choice,
  ctx: EvalContext,
): Track | string {
  if (locus.problem) return locus.problem;
  if (locus.oversizedRatio && (!host || choice.mode === 'locus'))
    return 'The ratio locus exceeds the supported numerical range.';
  if (choice.mode === 'locus' && !locus.onHost)
    return locus.parts[slot] ?? (locus.plane ? 'Infinitely many solutions in the plane.' : NONE);
  if (locus.plane && !host) return 'Infinitely many solutions in the plane.';
  const parts =
    locus.plane && host
      ? [{ ...host, excluded: locus.exclude ? [locus.exclude] : [] }]
      : locus.parts;
  const all: Candidate[] =
    locus.oversizedRatio && host ? ratioHits(locus.oversizedRatio, host, choice, ctx) : [];
  for (const [i, p] of parts.entries()) {
    const result = meet(p, host, i, choice, ctx);
    if (typeof result === 'string') return result;
    for (const r of result)
      all.push(p.componentKey === undefined ? r : keyed(r, p.componentKey, host));
  }
  const firstCandidate = all[0];
  if (!firstCandidate) return NONE;
  const components = all.map((c) => c.shape);
  if (choice.mode === 'locus') return componentAt(components, slot) ?? NONE;
  const continuum = components.find((shape) => shape.kind !== 'point');
  if (choice.mode === 'region') return continuum ? (componentAt(components, slot) ?? NONE) : NONE;
  if (choice.mode === 'near' && choice.anchor) return nearest(all, choice.anchor, ctx);
  if (/^(along|orient)[+-]$/u.test(choice.mode)) return oriented(all, choice.mode, ctx);
  if (continuum)
    return (choice.primary ?? (slot === -1 || slot === 0))
      ? { ...continuum, components }
      : 'Inactive branch: infinitely many solutions.';
  if (slot === -1) return firstCandidate.shape;
  return (
    all.find((c) => c.key === slot || (c.double && c.key + 1 === slot))?.shape ??
    'Inactive branch: no solution on this branch.'
  );
}
