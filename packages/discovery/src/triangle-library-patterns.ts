/** The triangle library's vocabulary. Each subject carries all tested identifications it uses. */
import type { ScreenArg } from '@geomira/claims/screen';
import type { CallExpr, Expr } from '@geomira/kernel/expr';
import { ONE, rational } from '@geomira/num/rational';
import { bandThreshold } from '@geomira/num/tolerance';
import type { KnownPoint, LibraryEnv } from './patterns';
import { objectKey } from './terms';
import type { BaseTriangle, PointRole } from './types';

/** An actual figure object, possibly used via a standard point or a construction involving it. */
export interface Subject {
  readonly id: number;
  readonly parents: readonly string[];
}

function parents(objects: readonly Subject[]): string[] {
  return [...new Set(objects.flatMap((x) => x.parents))];
}

export function subject(id: number, ...via: Subject[]): Subject {
  return { id, parents: parents(via) };
}

export interface Statement {
  readonly kind: string;
  readonly args: readonly ScreenArg[];
  readonly parents: readonly string[];
}

export function relation(kind: string, ...objects: Subject[]): Statement {
  return { kind, args: objects.map(({ id }) => ({ id })), parents: parents(objects) };
}

export function length(a: Subject, b: Subject, c: Subject, d: Subject, scale = 1): Statement {
  const claim = relation('length', a, b, c, d);
  return { ...claim, args: [...claim.args, { lit: rational(BigInt(scale)) }] };
}

/** Directed angles modulo 180°. Neither ray orientation nor an internal bisector is assumed. */
export function angle(
  a: Subject,
  b: Subject,
  c: Subject,
  d: Subject,
  e: Subject,
  f: Subject,
): Statement {
  const claim = relation('dangle', a, b, c, d, e, f);
  return { ...claim, args: [{ lit: ONE }, ...claim.args] };
}

/** Failed variable-sized searches also yield, so misses consume the pattern budget. */
export type Matches = Generator<Statement | undefined, void, unknown>;

export interface TriangleEntry {
  readonly name: string;
  readonly reason: string;
  /** Required non-vertex roles. Vertex roles and any further NDGs belong to the pattern. */
  readonly requires: readonly PointRole[];
  readonly match: (view: Triangle) => Matches;
}

function triangleKey(t: BaseTriangle): string {
  return [...t].sort((x, y) => x - y).join(',');
}

function roleKey(role: PointRole, vertex: number | undefined): string {
  return vertex === undefined ? role : `${role}:${String(vertex)}`;
}

interface Construction {
  readonly id: number;
  readonly def: CallExpr;
}

/** Per search. Index only usable, named objects. Inline arguments are resolved on demand. */
export class Definitions {
  private readonly lines = new Map<string, number>();
  private readonly byId = new Map<number, CallExpr>();
  private readonly byTool = new Map<string, Construction[]>();
  private readonly meets = new Map<string, Construction[]>();
  private readonly roles = new Map<string, Map<string, Subject>>();
  constructor(readonly env: LibraryEnv) {}

  addObject(id: number, def: Expr): void {
    const v = this.env.screen.values.get(id);
    if (def.kind !== 'call' || !v || v.kind === 'undefined' || v.kind === 'inexact') return;
    this.byId.set(id, def);
    const c = this.env.knowledge.closure;
    if (v.kind === 'line' && c.isLine(objectKey(id)))
      this.lines.set(c.lines.find(objectKey(id)), id);
    const list = this.byTool.get(def.tool) ?? [];
    list.push({ id, def });
    this.byTool.set(def.tool, list);
    if (def.tool === 'intersect') {
      const [p, q] = def.args;
      for (const tool of new Set([this.definition(p)?.tool, this.definition(q)?.tool])) {
        if (tool === undefined) continue;
        const intersections = this.meets.get(tool) ?? [];
        intersections.push({ id, def });
        this.meets.set(tool, intersections);
      }
    }
  }

  addPoint(p: KnownPoint): void {
    if (this.env.screen.values.get(p.point)?.kind !== 'point') return;
    const key = triangleKey(p.triangle);
    const roles = this.roles.get(key) ?? new Map<string, Subject>();
    const slot = roleKey(p.role, p.vertex);
    // One witness suffices. Prefer a definition over a tested equality if both are available.
    if (!roles.has(slot) || p.byDefinition)
      roles.set(slot, { id: p.point, parents: p.byDefinition ? [] : [p.factKey] });
    this.roles.set(key, roles);
  }

  role(t: BaseTriangle, role: PointRole, vertex?: Subject): Subject | undefined {
    return this.roles.get(triangleKey(t))?.get(roleKey(role, vertex?.id));
  }

  calls(tool: string): readonly Construction[] {
    return this.byTool.get(tool) ?? [];
  }

  /** Intersections with a named or inline argument constructed by a particular tool. */
  intersections(tool: string): readonly Construction[] {
    return this.meets.get(tool) ?? [];
  }

  definition(e: Expr | undefined): CallExpr | undefined {
    if (e?.kind === 'ref') return this.byId.get(e.id);
    return e?.kind === 'call' ? e : undefined;
  }

  /** A circle with the three given vertices among its construction incidences. */
  circleThrough(e: Expr | undefined, ...vertices: Triple): boolean {
    if (!e) return false;
    const c = this.env.knowledge.closure;
    const key = e.kind === 'ref' ? objectKey(e.id) : c.terms.exprKeys.get(e);
    if (key === undefined || !c.isCircle(key)) return false;
    const on = c.circleSets.get(c.circles.find(key));
    return vertices.every((p) => on?.has(c.points.find(objectKey(p.id))) === true);
  }

  /** Named line with this carrier. Both endpoint identifications remain premises. */
  line(a: Subject, b: Subject): Subject | undefined {
    const c = this.env.knowledge.closure;
    const key = c.lineThrough(objectKey(a.id), objectKey(b.id));
    const id = key === undefined ? undefined : this.lines.get(key);
    return id === undefined ? undefined : subject(id, a, b);
  }

  /** A named or inline carrier known by construction to pass through two given points. */
  through(line: Expr | undefined, a: Subject, b: Subject): boolean {
    if (!line) return false;
    const c = this.env.knowledge.closure;
    const key = line.kind === 'ref' ? objectKey(line.id) : c.terms.exprKeys.get(line);
    if (key === undefined || !c.isLine(key)) return false;
    const on = c.lineSets.get(c.lines.find(key));
    return (
      on?.has(c.points.find(objectKey(a.id))) === true && on.has(c.points.find(objectKey(b.id)))
    );
  }
}

export function refers(e: Expr | undefined, s: Subject): boolean {
  return e?.kind === 'ref' && e.id === s.id;
}

/** Same named objects, up to order. The callers supply distinct vertices. */
export function uses(args: readonly Expr[], ...points: Subject[]): boolean {
  return args.length === points.length && points.every((x) => args.some((e) => refers(e, x)));
}

type Triple = readonly [Subject, Subject, Subject];

export class Triangle {
  readonly vertices: Triple;
  readonly cycles: readonly Triple[];

  constructor(
    readonly ids: BaseTriangle,
    readonly defs: Definitions,
  ) {
    const [a, b, c] = [subject(ids[0]), subject(ids[1]), subject(ids[2])];
    this.vertices = [a, b, c];
    this.cycles = [this.vertices, [b, c, a], [c, a, b]];
  }

  role(role: PointRole, vertex?: Subject): Subject | undefined {
    return this.defs.role(this.ids, role, vertex);
  }

  apart(a: Subject, b: Subject): boolean {
    return this.defs.env.knowledge.closure.apart(objectKey(a.id), objectKey(b.id));
  }

  /** Only finite vertices safely off the opposite line. Flat or band-ambiguous triangles fail. */
  proper(a: Subject, b: Subject, c: Subject): boolean {
    const { values, ctx } = this.defs.env.screen;
    const p = values.get(a.id),
      q = values.get(b.id),
      r = values.get(c.id);
    if (p?.kind !== 'point' || q?.kind !== 'point' || r?.kind !== 'point') return false;
    const cross = (p.x - q.x) * (r.y - q.y) - (p.y - q.y) * (r.x - q.x);
    return (
      Number.isFinite(cross) &&
      Math.abs(cross) > bandThreshold('area', ctx) &&
      this.apart(a, b) &&
      this.apart(a, c) &&
      this.apart(b, c)
    );
  }

  /** Keep one representative of coincident points when stating an n-ary incidence. */
  distinct(points: readonly (Subject | undefined)[]): Subject[] {
    const kept: Subject[] = [];
    for (const p of points) if (p && kept.every((q) => this.apart(p, q))) kept.push(p);
    return kept;
  }
}
