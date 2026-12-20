/** ADR-0109. Equal distances to two contacts of the same circle from the same vertex. */
import type { CallExpr, Expr } from '@geomira/kernel/expr';
import {
  length,
  refers,
  subject,
  uses,
  type Matches,
  type Subject,
  type Triangle,
  type TriangleEntry,
} from './triangle-library-patterns';

/** Distinguish the incircle from each excircle, including for contacts on side extensions. */
interface Circle {
  readonly key: string;
  readonly via: readonly Subject[];
}

function circleOf(t: Triangle, def: CallExpr | undefined, center: boolean): Circle | undefined {
  if (!def || !uses(def.args, ...t.vertices)) return undefined;
  if (def.tool === (center ? 'incenter' : 'incircle')) return { key: 'in', via: [] };
  if (def.tool !== (center ? 'excenter' : 'excircle')) return undefined;
  const a = def.args[0];
  return a?.kind === 'ref' ? { key: String(a.id), via: [] } : undefined;
}

function circle(t: Triangle, e: Expr | undefined): Circle | undefined {
  return circleOf(t, t.defs.definition(e), false);
}

/** Inline constructions or a named center known by definition or tested identification. */
function centeredAt(t: Triangle, e: Expr | undefined): Circle | undefined {
  if (e?.kind === 'call') {
    if (e.tool === 'center') return circle(t, e.args[0]);
    return circleOf(t, e, true);
  }
  const i = t.role('incenter');
  if (i && refers(e, i)) return { key: 'in', via: [i] };
  for (const a of t.vertices) {
    const j = t.role('excenter', a);
    if (j && refers(e, j)) return { key: String(a.id), via: [j] };
  }
  return undefined;
}

function endpoints(t: Triangle, args: readonly Expr[]): readonly Subject[] {
  for (const [, b, c] of t.cycles) {
    if (uses(args, b, c) || (args.length === 1 && t.defs.through(args[0], b, c))) return [b, c];
  }
  return [];
}

interface Contact {
  readonly circle: Circle;
  readonly point: Subject;
  readonly vertices: readonly Subject[];
}

/** A side tangency names two vertices. A chosen tangent_point supplies just its source. */
export function* contacts(t: Triangle): Generator<Contact | undefined, void, unknown> {
  for (const { id, def } of t.defs.calls('foot')) {
    const [center, ...side] = def.args;
    const k = centeredAt(t, center);
    yield k ? { circle: k, point: subject(id, ...k.via), vertices: endpoints(t, side) } : undefined;
  }
  for (const { id, def } of t.defs.calls('tangent_point')) {
    const [p, c] = def.args;
    const k = circle(t, c);
    const v = t.vertices.find((a) => refers(p, a));
    yield k && v ? { circle: k, point: subject(id), vertices: [v] } : undefined;
  }
  for (const tool of ['incircle', 'excircle']) {
    for (const { id, def } of t.defs.intersections(tool)) {
      const [p, q] = def.args;
      const first = circle(t, p);
      const k = first ?? circle(t, q);
      const side = first ? q : p;
      yield k && side
        ? { circle: k, point: subject(id), vertices: endpoints(t, [side]) }
        : undefined;
    }
  }
}

function* equalTangents(t: Triangle): Matches {
  const first = new Map<string, Subject>();
  for (const hit of contacts(t)) {
    yield undefined;
    if (!hit) continue;
    for (const a of hit.vertices) {
      const key = `${hit.circle.key}:${String(a.id)}`;
      const p = first.get(key);
      if (!p) first.set(key, hit.point);
      else if (t.apart(p, hit.point)) yield length(a, p, a, hit.point);
    }
  }
}

export const TANGENT_LENGTH_ENTRY: TriangleEntry = {
  name: 'Equal tangent lengths',
  reason:
    'The two tangents from a vertex to the same incircle or excircle have equal lengths, including contacts on side extensions.',
  requires: [],
  match: equalTangents,
};
