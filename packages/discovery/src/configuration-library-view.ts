/** ADR-0113. A matcher yields one proposal or one unsuccessful step at a time. */
import { FloatField } from '@geomira/num/float-field';
import { expressionValue } from '@geomira/kernel/evaluate';
import type { Vec } from '@geomira/kernel/value';
import type { Expr } from '@geomira/kernel/expr';
import { bandThreshold } from '@geomira/num/tolerance';
import type { Closure } from './closure';
import type { LibraryEnv } from './patterns';
import { objectKey } from './terms';
import type { Ticking } from './ticking';
import type { BaseTriangle } from './types';

export interface Proposal {
  readonly kind: string;
  readonly ids: readonly number[];
  readonly triangle?: BaseTriangle;
}

export type Attempts = Generator<Proposal | undefined, void, unknown>;

export interface Configuration {
  readonly name: string;
  readonly reason: string;
  readonly match: (view: ConfigurationView) => Attempts;
}

/** Lookup by construction class. Numeric tests only reject ill-defined configurations. */
export class ConfigurationView {
  readonly c: Closure;
  readonly points = new Map<string, number>();
  readonly lines = new Map<string, number>();
  readonly axes = new Map<string, readonly Expr[]>();
  readonly drawnAt = new Map<number, string[]>();
  readonly circleCenters = new Map<string, Vec<number>>();
  readonly circles = new Map<string, number>();
  readonly circlesAt = new Map<string, string[]>();

  constructor(readonly env: LibraryEnv) {
    this.c = env.knowledge.closure;
  }

  /** Index finite named objects, then the circle incidences (including virtual circles). */
  *index(): Ticking<void> {
    let work = 0;
    for (const { id } of this.env.doc.objects) {
      if (++work % 32 === 0) yield undefined;
      const value = this.env.screen.values.get(id);
      if (value?.kind === 'point' && !this.points.has(this.point(id))) {
        this.points.set(this.point(id), id);
      }
      if (value?.kind === 'line' && value.lo === null && value.hi === null) {
        const k = this.c.lines.find(objectKey(id));
        if (!this.lines.has(k)) this.lines.set(k, id);
      }
      if (value?.kind === 'circle' && value.arc === null) {
        const k = this.c.circles.find(objectKey(id));
        if (!this.circles.has(k)) this.circles.set(k, id);
        this.circleCenters.set(k, value.c);
      }
    }
    for (const { key, expr } of this.c.terms.terms.values()) {
      if (++work % 32 === 0) yield undefined;
      if (expr.kind !== 'call') continue;
      if (expr.tool === 'radical_axis') this.axes.set(key, expr.args);
      if (!this.c.isCircle(key)) continue;
      const circle = this.c.circles.find(key);
      if (this.circleCenters.has(circle)) continue;
      // Inline circles have no object ID. Evaluate one term to check its domain and center.
      yield undefined;
      const { ctx, values } = this.env.screen;
      const value = expressionValue(expr, {
        field: FloatField,
        registry: this.env.registry,
        ctx,
        values,
      });
      if (value.kind === 'circle' && value.arc === null) this.circleCenters.set(circle, value.c);
    }
    for (const [k, members] of this.c.circleSets)
      for (const p of members) {
        if (++work % 32 === 0) yield undefined;
        const point = this.points.get(p);
        if (point === undefined) continue;
        if (this.circleCenters.has(k)) {
          const drawn = this.drawnAt.get(point);
          if (drawn === undefined) this.drawnAt.set(point, [k]);
          else drawn.push(k);
        }
        const list = this.circlesAt.get(p);
        if (list === undefined) this.circlesAt.set(p, [k]);
        else list.push(k);
      }
  }

  point(id: number): string {
    return this.c.points.find(objectKey(id));
  }

  line(a: number, b: number): string | undefined {
    return this.c.lineThrough(objectKey(a), objectKey(b));
  }

  /** Reject coincidences (including aliasing), undefined points and points at infinity. */
  distinct(...ids: number[]): boolean {
    return ids.every(
      (id, i) =>
        this.env.screen.values.get(id)?.kind === 'point' &&
        ids.slice(0, i).every((j) => this.c.apart(objectKey(id), objectKey(j))),
    );
  }

  /** Collinear, ambiguous, missing or overflowing → no triangle. */
  proper(a: number, b: number, d: number): boolean {
    const [p, q, r] = [this.c.at(objectKey(a)), this.c.at(objectKey(b)), this.c.at(objectKey(d))];
    if (p === undefined || q === undefined || r === undefined) return false;
    const cross = (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
    return Number.isFinite(cross) && Math.abs(cross) > bandThreshold('area', this.env.screen.ctx);
  }

  /** Given a proper triple and a fourth point, also name the circle when drawn. */
  *cyclic(triple: BaseTriangle, p: number, triangle?: BaseTriangle): Attempts {
    const base = triangle === undefined ? {} : { triangle };
    yield { kind: 'concyclic', ids: [...triple, p], ...base };
    const [a, b, d] = triple;
    for (const k of this.circlesAt.get(this.point(a)) ?? []) {
      const id = this.circles.get(k);
      const set = this.c.circleSets.get(k);
      yield id !== undefined && set?.has(this.point(b)) === true && set.has(this.point(d))
        ? { kind: 'on', ids: [p, id], ...base }
        : undefined;
    }
  }
}
