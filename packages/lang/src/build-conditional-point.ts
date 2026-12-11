import { FloatField } from '@geomira/num/float-field';
import { fromNumber } from '@geomira/num/rational';
import { evalContextFor } from '@geomira/kernel/context';
import { evaluate, evaluateFrom } from '@geomira/kernel/evaluate';
import { call, lit, ref, type Expr } from '@geomira/kernel/expr';
import type { Style } from '@geomira/kernel/document';
import type { Value } from '@geomira/kernel/value';
import { member, dragMember } from '@geomira/kernel/condition';
import { distance, positionLiteral, sharedAngleHost, trackOf } from '@geomira/kernel/condition';
import { expression } from './build-defs';
import { addDefinition } from './build-objects';
import { wholeLine, type State } from './build-state';
import { error } from './diagnostic';
import type { PointCondition } from './ast';

const num = (v: number) => lit(fromNumber(v));
const str = (value: string): Expr => ({ kind: 'str', value });
const regionStyle: Style = { dash: 'dashed', color: '#157a75', width: 3, label: '', noimage: true };
const internal: Style = { hidden: true, noimage: true };

function carrierKind(h: Value<number> | undefined) {
  return h?.kind === 'circle'
    ? 'circle'
    : h?.kind === 'line'
      ? h.lo === null && h.hi === null
        ? 'line'
        : h.lo !== null && h.hi !== null
          ? 'segment'
          : 'ray'
      : undefined;
}
function probeDocument(st: State) {
  const ctx = evalContextFor(st.doc);
  const evaluation = evaluate(st.doc, st.registry, FloatField, ctx.ok ? ctx.ctx : { scale: 1 });
  const val = (e: Expr) => {
    const obj = { id: st.doc.nextId, name: 'probe', style: {}, layers: ['main'], def: e };
    return evaluateFrom(
      evaluation,
      { ...st.doc, objects: [...st.doc.objects, obj] },
      st.registry,
      FloatField,
      evaluation.ctx,
      [obj.id],
    ).values.get(obj.id);
  };
  return { evaluation, val };
}
function validInputs(
  st: State,
  s: PointCondition,
  h: Value<number> | undefined,
  type: ReturnType<typeof carrierKind>,
  val: ReturnType<typeof probeDocument>['val'],
  points: Expr[],
  k: Expr,
) {
  if (s.host && !type && h && !['undefined', 'inexact'].includes(h.kind)) {
    st.diags.push(
      error(
        s.target.span,
        'Expected a segment, ray, line or circle.',
        'Use a curve as the location.',
      ),
    );
    return false;
  }
  if (
    points.some((e) => {
      const v = val(e);
      return v && !['point', 'undefined', 'inexact'].includes(v.kind);
    }) ||
    !['number', 'undefined', 'inexact'].includes(val(k)?.kind ?? '')
  ) {
    st.diags.push(
      error(
        s.target.span,
        'Invalid point or numerical reference in the condition.',
        'Use points for the vertices and a number for the measurement.',
      ),
    );
    return false;
  }
  if (s.hostKind && type && type !== s.hostKind) {
    st.diags.push(
      error(
        s.target.span,
        'The named object is a ' + type + ', not a ' + s.hostKind + '.',
        'Use its actual type.',
      ),
    );
    return false;
  }
  return true;
}
function inputs(st: State, s: PointCondition) {
  const pts = [
    s.a,
    s.b,
    s.k,
    s.third ?? s.a,
    s.filter?.[0] ?? s.a,
    s.filter?.[1] ?? s.a,
    s.anchor ?? s.a,
  ];
  const [a, b, k, third, f, g, anchor] = pts.map((x) => expression(st, x));
  const host = s.host ? expression(st, s.host) : str('plane');
  if (!a || !b || !k || !third || !f || !g || !anchor || !host) return undefined;
  const { evaluation, val } = probeDocument(st);
  const h = val(host),
    type = carrierKind(h);
  if (!validInputs(st, s, h, type, val, [a, b, third, f, g, anchor], k)) return undefined;
  const build = (mode: string, key: number, pending = false, primary?: boolean) =>
    call('condition_path', [
      str(
        [
          s.condition,
          mode,
          s.filter ? 'less' : 'all',
          s.target.name,
          ...(primary === undefined ? [] : [primary ? 'primary' : 'secondary']),
          ...(pending ? ['unbound'] : []),
        ].join('/'),
      ),
      a,
      b,
      k,
      host,
      num(key),
      third,
      f,
      g,
      anchor,
    ]);
  if (s.condition === 'shared-angle') {
    const probe = val(build('all', -1));
    if (probe?.kind === 'undefined' && probe.reason === sharedAngleHost) {
      st.diags.push(
        error(
          s.target.span,
          sharedAngleHost,
          'For angle APB = angle APC, use line BC, ray BC or segment BC.',
        ),
      );
      return undefined;
    }
  }
  return { build, val, evaluation, type };
}
function nice(
  track: Value<number> | undefined,
  values: ReadonlyMap<number, Value<number>>,
  st: State,
  scale: number,
  focal = false,
): number {
  if (track?.kind !== 'line' && track?.kind !== 'circle') return 0.37;
  const vp = st.doc.viewport ?? { cx: 0, cy: 0, zoom: 50 };
  const pos = { x: vp.cx, y: vp.cy };
  const existing = [...values.values()].filter((p) => p.kind === 'point');
  let best = 0.37,
    score = -Infinity;
  const samples = [0.37, 0.63, 0.22, 0.78, 0.12, 0.88, -0.37, 1.37];
  if (focal) {
    const center = dragMember(track, pos, { scale }, true);
    if (typeof center === 'number') samples.unshift(center);
  }
  if (track.kind === 'line' && (track.lo === null || track.hi === null)) {
    const center = dragMember(track, pos, { scale }),
      step = 50 / (vp.zoom * Math.hypot(track.d.x, track.d.y));
    if (typeof center === 'number')
      samples.push(center, center + step, center - step, center + 2 * step);
  }
  for (const t of samples) {
    const p = member(track, t, { scale }, focal);
    if (typeof p === 'string' || p.kind !== 'point') continue;
    const gap = existing.reduce((m, v) => Math.min(m, distance(p, v)), scale);
    const rank = Math.min(gap, scale / 3) - distance(p, pos) / 4;
    if (rank > score) {
      best = t;
      score = rank;
    }
  }
  return best;
}
function writer(st: State, s: PointCondition) {
  return (name: string, def: Expr, style: Style = {}) => {
    const pending = st.styles.get(name);
    if (pending) pending.used = true;
    return addDefinition(st, {
      name,
      def,
      style: { ...style, ...pending?.style },
      layers: ['main'],
      span: s.target.span,
    });
  };
}
type Recipe = NonNullable<ReturnType<typeof inputs>>;
function addLoci(
  s: PointCondition,
  { type, build }: Recipe,
  add: ReturnType<typeof writer>,
  two: boolean,
) {
  const base = helperName(s.target.name);
  // At most six endpoints partition one coincident circular support (the carrier,
  // the angle arc, and a strict distance comparison). Unused regions never draw.
  if (s.host && s.mode === 'all') {
    const max =
      s.condition === 'shared-angle'
        ? 8
        : type === 'segment' || type === 'ray' || type === 'line'
          ? two
            ? 4
            : 2
          : (two ? 2 : 1) * (s.filter ? 6 : 3);
    for (let i = 0; i < max; i++)
      add('region_' + base + '_' + String(i + 1), build('region', i), regionStyle);
  }
  const pieces = s.condition === 'shared-angle' ? 8 : two ? 2 : 1;
  if (s.show)
    for (let i = 0; i < pieces; i++)
      add('locus_' + base + (pieces > 1 ? '_' + String(i + 1) : ''), build('locus', i));
}
function helperName(name: string) {
  return name.replaceAll("'", '_prime').replaceAll('{', '_sub_').replaceAll('}', '_end');
}
function orderedSlots(
  s: PointCondition,
  { type, build, val }: Recipe,
  count: number,
  single: boolean,
) {
  const keys = Array.from({ length: count }, (_, i) =>
    single ? -1 : s.condition === 'vertex' && type && type !== 'circle' ? i * 2 : i,
  );
  const slots = keys.map((key) => {
    const def = build(s.mode, key);
    return { key, def, v: val(def) };
  });
  const seen = new Set<string>();
  const ordered = slots
    .map((slot) => {
      const v = slot.v;
      const key =
        v?.kind === 'point'
          ? [v.x, v.y].join(',')
          : v?.kind === 'circle' || v?.kind === 'line'
            ? 'continuum'
            : undefined;
      const assigned = key !== undefined && !seen.has(key);
      if (key !== undefined) seen.add(key);
      return { ...slot, assigned };
    })
    .sort((a, b) => Number(b.assigned) - Number(a.assigned));
  const unique = seen.size < 2;
  return { ordered, unique };
}
export function buildConditionalPoint(
  st: State,
  s: PointCondition,
  line: number,
): number | undefined {
  st.line = line;
  const data = inputs(st, s);
  if (!data) return undefined;
  const { build, evaluation, type } = data,
    base = s.target.name;
  const two = s.condition === 'angle' || s.condition === 'vertex';
  const single = s.mode !== 'all' || !s.host || s.condition === 'shared-angle';
  const lineOnly = ['equal', 'parallel', 'perpendicular', 'collinear'].includes(s.condition);
  const count = single
    ? 1
    : s.condition === 'vertex' && type && type !== 'circle'
      ? 2
      : lineOnly && type && type !== 'circle'
        ? 1
        : two
          ? 4
          : 2;
  const add = writer(st, s);
  const suffix = (n: number) =>
    /^[A-Z]$/u.test(base)
      ? base + '_' + String(n)
      : base.charAt(0) + '_{' + base.slice(1).replace(/[^A-Za-z0-9]/gu, '') + String(n) + '}';
  return wholeLine(st, [base], line, () => {
    addLoci(s, data, add, two);
    const { ordered, unique } = orderedSlots(s, data, count, single);
    let firstId: number | undefined;
    for (const [i, slot] of ordered.entries()) {
      const name = count === 1 ? base : suffix(i + 1);
      const path = add(
        'branch_' + helperName(name),
        build(s.mode, slot.key, count > 1 && !slot.assigned, i === 0),
        internal,
      );
      if (path === undefined) return undefined;
      const track = trackOf(slot.v);
      const focal =
        !s.host && track?.kind === 'circle' && track.ratio?.nearUnit === true && !track.arc;
      const placement = s.host
        ? str('choose')
        : positionLiteral(nice(slot.v, evaluation.values, st, evaluation.ctx.scale, focal));
      const id = add(
        name,
        call('condition_member', [ref(path), placement, ...(focal ? [str('ratio')] : [])]),
        count > 1 && i === 0 && unique ? { label: base } : {},
      );
      if (id === undefined) return undefined;
      if (i === 0) firstId = id;
    }
    if (count > 1 && firstId !== undefined) add(base, ref(firstId), internal);
    return firstId;
  });
}
