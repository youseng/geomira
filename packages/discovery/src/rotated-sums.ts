/** ADR-0184. Compare displacements by exact addition and a common
 * integral power of one named rotation. The current value of the
 * parameter plays no role in these identities. */
import type { Expr } from '@geomira/kernel/expr';
import type { FactData } from './closure-data';
import { mapSource } from './closure-reasons';
import type { ClosureState } from './closure-view';
import { expand, step, type Witness } from './provenance';
import { objectKey, type ImageRecord, type MapRecord } from './terms';

interface Part {
  readonly point: string;
  readonly power: number;
  readonly coefficient: bigint;
}
interface Sum {
  readonly turn: number | undefined;
  readonly work: number;
  readonly parts: readonly Part[];
  readonly source: Witness;
}
interface Shift {
  readonly term: Sum;
  readonly sign: 1n | -1n;
  readonly power: number;
}

function namedTurn(e?: Expr) {
  if (e?.kind === 'ref') return { id: e.id, power: 1 };
  if (e?.kind !== 'call' || e.tool !== 'neg' || e.args.length !== 1) return undefined;
  const arg = e.args[0];
  return arg?.kind === 'ref' ? { id: arg.id, power: -1 } : undefined;
}

/** Total occurrences in a translation or rotation expansion. */
const MAX_WORK = 64;

function combine(terms: readonly Shift[], parameter?: number) {
  let turn = parameter,
    work = 1;
  const parts = new Map<string, Part>();
  for (const { term, sign, power } of terms) {
    if (turn !== undefined && term.turn !== undefined && turn !== term.turn) return undefined;
    turn ??= term.turn;
    work += term.work;
    if (work > MAX_WORK) return undefined;
    for (const p of term.parts) {
      const k = p.power + power;
      const key = String(k) + ':' + p.point;
      const coefficient = (parts.get(key)?.coefficient ?? 0n) + sign * p.coefficient;
      if (coefficient === 0n) parts.delete(key);
      else parts.set(key, { point: p.point, power: k, coefficient });
    }
  }
  const sorted = [...parts.values()].sort((p, q) =>
    p.point === q.point ? p.power - q.power : p.point < q.point ? -1 : 1,
  );
  return { turn, work, parts: sorted };
}

function image(a: Sum, b: Sum, x: Sum, t?: { id: number; power: number }) {
  // Translate X by AB, or rotate X about A, where B = A for a rotation.
  const power = t?.power ?? 0;
  return combine(
    [
      { term: b, sign: 1n, power: 0 },
      { term: x, sign: 1n, power },
      { term: a, sign: -1n, power },
    ],
    t?.id,
  );
}
function offset(a: Sum, b: Sum) {
  return combine([
    { term: b, sign: 1n, power: 0 },
    { term: a, sign: -1n, power: 0 },
  ]);
}

/** Sorting is preserved by a uniform shift of all exponents. Only
 * the first pair proposes a shift. Every coefficient must agree. */
function compare(a: Sum, b: Sum, x: Sum, y: Sum) {
  const p = offset(a, b),
    q = offset(x, y);
  if (!p || !q || p.parts.length !== q.parts.length) return undefined;
  const i = p.parts[0],
    j = q.parts[0];
  if (!i || !j || (p.turn !== undefined && q.turn !== undefined && p.turn !== q.turn))
    return undefined;
  const id = p.turn ?? q.turn;
  if (id === undefined) return undefined;
  const power = j.power - i.power;
  const sign = i.coefficient === j.coefficient ? 1n : -1n;
  for (const [n, r] of p.parts.entries()) {
    const s = q.parts[n];
    if (
      !s ||
      s.point !== r.point ||
      s.power !== r.power + power ||
      s.coefficient !== sign * r.coefficient
    )
      return undefined;
  }
  return { id, power, sign };
}

function relation(kind: string, terms: Sum[]) {
  const [a, b, c, d, e, f] = terms;
  if (!a || !b || !c || !d) return undefined;
  if (kind === 'length' && terms.length === 4) return compare(a, b, c, d);
  if (!e || !f || terms.length !== 6) return undefined;
  if (kind !== 'angle_eq' && kind !== 'dangle') return undefined;
  const p = compare(b, a, e, d),
    q = compare(b, c, e, f);
  return p && q && p.id === q.id && p.power === q.power && p.sign === q.sign ? p : undefined;
}

export class RotatedSums {
  private readonly sums = new Map<string, Sum>();
  private active = false;

  constructor(private readonly c: ClosureState) {
    if (![...c.terms.maps.values()].some((m) => m.rotation && !m.turn)) return;
    for (const entry of c.terms.images) {
      const m = c.terms.maps.get(entry.map);
      if (m?.translation || m?.rotation) this.register(entry, m);
    }
  }

  private point(k: string) {
    const known = this.sums.get(k);
    if (known) return known;
    if (!this.c.terms.checked?.finite(k)) return undefined;
    const source = step('vector(' + k + ')', 'Position vector', [], 0);
    if (!source) return undefined;
    const free: Sum = {
      source,
      work: 1,
      turn: undefined,
      parts: [{ point: k, power: 0, coefficient: 1n }],
    };
    this.sums.set(k, free);
    return free;
  }

  private register({ map, pre, img }: ImageRecord, m: MapRecord) {
    const c = this.c;
    const def = c.terms.terms.get(map)?.expr;
    const t =
      m.rotation && def?.kind === 'call' && def.tool === 'rotate'
        ? namedTurn(def.args[1])
        : undefined;
    const o = m.fixedPoints[0];
    const [u, v] = m.translation ? (m.sends[0] ?? []) : [o, o];
    if (!u || !v || (!m.translation && !t) || !c.terms.checked?.finite(img)) return;
    const x = this.point(pre),
      a = this.point(u),
      b = this.point(v);
    if (!x || !a || !b) return;
    const value = image(a, b, x, t);
    if (!value) return;
    const source = step(
      'vector(' + img + ')',
      t ? 'Apply a signed turn about its center' : 'Add a translation vector',
      [mapSource(c, map), x.source, a.source, b.source],
      0,
    );
    if (!source) return;
    if (t) this.active = true;
    this.sums.set(img, { ...value, source });
  }

  explain({ kind, args }: FactData, goal: string) {
    if (!this.active) return undefined;
    const terms: Sum[] = [];
    for (const [i, a] of args.entries()) {
      if ('lit' in a) {
        if (
          a.lit.num !== 1n ||
          a.lit.den !== 1n ||
          (kind === 'length' ? i !== 4 : kind !== 'dangle' || i !== 0)
        )
          return undefined;
      } else {
        const p = this.point(objectKey(a.id));
        if (!p) return undefined;
        terms.push(p);
      }
    }
    const r = relation(kind, terms);
    if (!r) return undefined;
    const rule =
      'Compare displacement sums after a turn of ' +
      String(r.power) +
      ' × ' +
      objectKey(r.id) +
      (r.sign < 0n ? ' and a half-turn' : '');
    const root = step(
      goal,
      rule,
      terms.map((x) => x.source),
    );
    return root && expand('incidence', root);
  }
}
