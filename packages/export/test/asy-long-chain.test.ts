import { expect, it } from 'vitest';
import { call, ref } from '@geomira/kernel/expr';
import { frameOf, REGISTRY } from './helpers/figure';
import { planAsy } from '../src/asy-plan';

/** A repeated midpoint with both endpoints on the origin. Only the final point is drawn.
 * Build the evaluated frame directly so the test measures the exporter's stack.
 */
function chain(count: number) {
  const frame = frameOf('@version 1\nA = (0,0) [hidden]\nB = (0,0) [hidden]\nM = midpoint(A,B)\n');
  const [a, b, last] = frame.doc.objects;
  if (!a || !b || !last) throw new Error('Missing midpoint fixture');
  const origin = frame.values.get(a.id);
  if (!origin) throw new Error('Missing origin');
  const values = new Map(frame.values);
  const objects = [a, b];
  let previous = a.id;
  for (let i = 0; i < count; i++) {
    const id = frame.doc.nextId + i;
    objects.push({
      ...a,
      id,
      name: 'P_' + String(i + 1),
      def: call('midpoint', [ref(previous), ref(b.id)]),
    });
    values.set(id, origin);
    previous = id;
  }
  objects.push({ ...last, def: call('midpoint', [ref(previous), ref(b.id)]) });
  return { ...frame, values, doc: { ...frame.doc, objects, nextId: frame.doc.nextId + count } };
}

it('exports the last result of a deep command without recursing down the object graph', () => {
  const f = chain(5000);
  const plan = planAsy(f, REGISTRY, 'standalone');
  expect(plan.decls).toHaveLength(5003);
  expect(plan.decls.at(-1)?.code).toBe('gm_midpoint(P_5000, B)');
  expect(plan.decls.slice(2).every((d) => d.constructive)).toBe(true);
});

it('allocates repeated helper names in the first free slot in each document', () => {
  const graph = frameOf(`@version 1
command disc(U: point, V: point)
  O = midpoint(U,V)
  result w = circle(O,U)
end
O = (0,0) [hidden]
O_2 = (2,2) [hidden]
O_4 = (4,4) [hidden]
A = (1,1)
B = (3,5)
C = (6,1)
k = disc(A,B)
l = disc(B,C)
m = disc(A,C)
`);
  for (const dialect of ['standalone', 'aops'] as const) {
    const plan = planAsy(graph, REGISTRY, dialect);
    expect(plan.decls.filter((d) => d.name.startsWith('O')).map((d) => d.name)).toEqual([
      'O_1',
      'O_3',
      'O_5',
    ]);
  }
});
