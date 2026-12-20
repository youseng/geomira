/** ADR-0114. Statements and explanations use the names at the time of the search. */
import { grouped } from '@geomira/discovery/text';
import {
  claimArgsOf,
  type BaseTriangle,
  type Derivation,
  type Fact,
  type FoundFact,
  type Recognition,
} from '@geomira/discovery/types';
import type { InspectedFact } from '@geomira/discovery/inspect';
import { findObject, type Document } from '@geomira/kernel/document';
import { printClaim } from '@geomira/lang/print-claim';
import { assertNever } from '@geomira/num/assert';

export type Finding = FoundFact | InspectedFact;

/** The claim printed and edited for this fact, including any inline construction. */
export function factText(doc: Document, f: Pick<Fact, 'kind' | 'args' | 'expressions'>): string {
  return printClaim(doc, f.kind, claimArgsOf(f));
}

/** A class reads as one chain when its links share their left side (ADR-0039). */
export function foundText(
  doc: Document,
  f: Pick<FoundFact, 'kind' | 'args' | 'expressions' | 'chain'>,
): string {
  if (f.chain === undefined) return factText(doc, f);
  const texts = f.chain.map((x) => factText(doc, x));
  const sides = texts.map((t) => t.split(' = '));
  const left = sides[0]?.[0];
  return sides.every((p) => p.length === 2 && p[0] === left)
    ? [left, ...sides.map((p) => p[1])].join(' = ')
    : texts.join('; ');
}

function name(doc: Document, id: number): string {
  return findObject(doc, id)?.name ?? '?';
}

export function triangleText(doc: Document, t: BaseTriangle): string {
  return t.map((id) => name(doc, id)).join('');
}

/** An arc midpoint has two choices even when the reference triangle is obtuse. */
export function identificationText(doc: Document, r: Recognition): string {
  const side = r.triangle
    .filter((id) => id !== r.vertex)
    .map((id) => name(doc, id))
    .join('');
  const v = r.vertex === undefined ? '?' : name(doc, r.vertex);
  const p = name(doc, r.point);
  const triangle = triangleText(doc, r.triangle);
  switch (r.role) {
    case 'orthocenter':
    case 'circumcenter':
    case 'incenter':
    case 'centroid':
      return `${p} is the ${r.role} of ${triangle}`;
    case 'ninepoint_center':
      return `${p} is the nine-point center of ${triangle}`;
    case 'symmedian_point':
      return `${p} is the symmedian point of ${triangle}`;
    case 'kimberling':
      return `${p} is X(${String(r.index ?? '?')}) of ${triangle}`;
    case 'excenter':
      return `${p} is the excenter opposite ${v} in ${triangle}`;
    case 'midpoint':
      return `${p} is the midpoint of ${side} in ${triangle}`;
    case 'foot':
      return `${p} is the foot of the altitude from ${v} in ${triangle}`;
    case 'arc_midpoint':
      return `${p} is the midpoint of arc ${side} opposite ${v}`;
    case 'arc_midpoint_other':
      return `${p} is the midpoint of arc ${side} through ${v}`;
    default:
      return assertNever(r.role, 'point role');
  }
}

export function ruleText(rule: Derivation['rule']): string {
  switch (rule) {
    case 'incidence':
      return 'incidences and lengths';
    case 'angles':
      return 'angle chasing';
    case 'transport':
      return 'transformation';
    case 'part':
      return 'part of the displayed group';
    case 'library':
      return 'a standard theorem';
    case 'ratio':
      return 'ratio chasing';
    default:
      return assertNever(rule, 'rule');
  }
}

export function tierOf(f: Finding) {
  if ('inspection' in f) return 5;
  return f.tier ?? 1;
}

export function tierLabel(f: Finding): string {
  const tier = tierOf(f);
  switch (tier) {
    case 1:
      return f.rankingIncomplete ? 'Ranking incomplete' : 'Unexplained';
    case 2:
      if ('fromAngles' in f) {
        if (f.kind === 'parallel') return 'Parallel from angles';
        return f.kind === 'collinear' ? 'Line from angles' : 'Circle from angles';
      }
      return 'Long derivation';
    case 3:
      return 'Identification';
    case 4:
      return 'Standard';
    case 5:
      return 'Hidden';
    default:
      return assertNever(tier, 'tier');
  }
}

export function reasonText(f: Finding, stopped: boolean): string | undefined {
  const d = f.derivation;
  const cost = d ? ` (cost ${grouped(d.cost)})` : '';
  if ('inspection' in f) {
    const rule = ruleText(d?.rule ?? f.rule);
    const origin = f.inspection.owner === 'construction' ? 'By construction' : 'Consequence';
    return `${origin} · ${rule}${cost}`;
  }
  if (f.rankingIncomplete) return 'The time limit interrupted the search for a derivation.';
  if (f.carrierKnown)
    return 'The construction puts the point on the supporting curve. Its position within the drawn range was checked locally.';
  const named = f.standard ?? f.identification ?? f.tag;
  if (d && (f.tier === 2 || !named)) return `Follows by ${ruleText(d.rule)}${cost}`;
  if (named) return undefined;
  return stopped ? 'No derivation found before the time limit.' : 'No derivation found.';
}

/** Spell out the claim language's range and cross-ratio conventions where they matter. */
export function claimNote(doc: Document, f: Finding): string | undefined {
  if (f.kind === 'harmonic')
    return 'The cross ratio is −1. The four points can be collinear or concyclic.';
  if (f.kind !== 'tangent' && f.kind !== 'concurrent') return undefined;
  const ranged = claimArgsOf(f).some((arg) => {
    const expr = arg.kind === 'ref' ? findObject(doc, arg.id)?.def : arg;
    return expr?.kind === 'call' && ['segment', 'ray', 'arc'].includes(expr.tool);
  });
  if (!ranged) return undefined;
  return f.kind === 'tangent'
    ? 'Tangency uses the full supporting lines and circles.'
    : 'Concurrence uses the full supporting lines.';
}
