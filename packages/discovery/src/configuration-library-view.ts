/** ADR-0113. A matcher yields one proposal or one unsuccessful step at a time. */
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
      if (value?.kind === 'circle' && value.arc === null) {
        const k = this.c.circles.find(objectKey(id));
        if (!this.circles.has(k)) this.circles.set(k, id);
      }
    }
    for (const [k, members] of this.c.circleSets)
      for (const p of members) {
        if (++work % 32 === 0) yield undefined;
        if (!this.points.has(p)) continue;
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
