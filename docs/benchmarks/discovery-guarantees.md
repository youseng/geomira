# Does a tool already give the result?

When a draft names M as the midpoint of AB, the equality AM = MB adds nothing. This check compares every link in tiers 1 and 2 to the [declared properties of the drawing tools](../../packages/kernel/src/guarantees.ts). It covers a different question from the [direct pattern check](discovery-explanations.md#direct-restatements), which also looks for common consequences that take more than one tool call.

The check found **zero direct repeats in 1,301 links visible when the results open**. Two links in expanded equality lists repeated a tool guarantee. Neither was needed in the title. No placement in a folded list was a direct repeat. The [simulated readings](discovery-readings/README.md) count a much wider range of things a solver might find routine.

<!-- prettier-ignore -->
| Set | Guarantees | Open | Matches | Placement fold | Matches | Class details | Matches |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shortlist 2006–2015 | 2488 | 473 | 0 | 28 | 0 | 376 | 1 |
| Shortlist 2016–2025 | 2981 | 668 | 0 | 37 | 0 | 473 | 1 |
| IMO | 620 | 160 | 0 | 4 | 0 | 82 | 0 |
| All | 6089 | 1301 | 0 | 69 | 0 | 931 | 2 |

In [2014 G1](discovery-readings/isl-2014.md#isl-2014-g1), P is the center of the point reflection sending A to M. The second result brings AP and AQ together. Expand the class to see AP = PM. In [2021 G6](discovery-readings/isl-2021.md#isl-2021-g6), the fifth link in the first class is AB = AT. Both links remain inspectable as part of the complete class.

## What counts

1. Use the [independent reading packet](discovery-solution-protocol.md) and the corresponding visibility file. Work only after discovery has finished. Reparse every statement, checking that the objects are unchanged and the number of claims is right.
2. Visit each definition and nested tool call. For each, take only guarantees shared by all compatible overloads. Replace references to the result, inputs, nested constructions and rational constants. Omit the two carrier-only membership templates for projection and reflection. They do not establish that a point lies within the endpoints of a segment.
3. Compare construction keys and claim keys, including their registered symmetries. Independent free objects have distinct IDs. Omit a template containing an unkeyed inline free input. Count each distinct guarantee once per drawing. Do not chain implications or use coordinates to equate objects.
4. Classify each matched link by its actual display setting. The check covers the first two tiers, including collapsed placements and details. It excludes the separate identification and standard tiers.

A direct syntactic match is a diagnostic. There can be unavailable terms or degenerate calls. This check supplies no rules to the finder. It cannot tell whether two different facts are easy consequences of one geometric argument.

## Reproduction

From the repository root run

```
pnpm discovery:review --all --out report.md --panel panel.json --presentation display.json
```

Save the check below in the same directory as `check-guarantees.ts` and run `pnpm exec tsx check-guarantees.ts panel.json display.json`. The first six checks use a midpoint and a projection with changes of arguments. The numbers after each drawing name are the card and link, starting from one.

```ts
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { claimKindRegistry } from './packages/claims/src/kind-registry';
import { claimKey, type KeyArg } from './packages/claims/src/symmetry';
import { constructionKey } from './packages/kernel/src/construction-key';
import { exprKinds, objectKinds } from './packages/kernel/src/derived';
import type { Document } from './packages/kernel/src/document';
import { call, lit, ref, type Expr } from './packages/kernel/src/expr';
import { FOOT_LINE, REFLECT_IN_LINE, guaranteesFor } from './packages/kernel/src/guarantees';
import { createRegistry } from './packages/kernel/src/registry';
import type { GuaranteeTerm } from './packages/kernel/src/tool';
import { parseRational } from './packages/num/src/rational';
import { readFigure } from './scripts/discovery-benchmark/measure';
import type { Row } from './scripts/discovery-review/review';

const tools = createRegistry();
const kinds = claimKindRegistry();

function indexFor(doc: Document) {
  const types = objectKinds(doc, tools);
  const defs = new Map(doc.objects.map((x) => [x.id, x.def]));
  const keys = new Set<string>();
  function arg(t: Expr): KeyArg | undefined {
    if (t.kind === 'lit') return { lit: t.value };
    const e = t.kind === 'ref' ? defs.get(t.id) : t;
    assert(e);
    const id = constructionKey(e, tools, types);
    if (id !== undefined) return { key: 'def:' + encodeURIComponent(id) };
    return t.kind === 'ref' ? { key: 'id:' + String(t.id) } : undefined;
  }
  function key(kind: string, args: readonly Expr[]) {
    const spec = kinds.get(kind);
    assert(spec);
    const a = args.map(arg);
    return a.every((x): x is KeyArg => x !== undefined) ? claimKey(spec, a) : undefined;
  }
  function visit(e: Expr, result: Expr) {
    if (e.kind !== 'call') return;
    for (const x of e.args) visit(x, x);
    const categories = e.args.map((x) => exprKinds(x, types, tools));
    const args = e.args;
    function term(t: GuaranteeTerm): Expr {
      if (t === 'result') return result;
      if (typeof t === 'number') {
        const a = args[t];
        assert(a);
        return a;
      }
      if ('lit' in t) {
        const q = parseRational(t.lit);
        assert(q.ok);
        return lit(q.value);
      }
      return call(t.tool, t.args.map(term));
    }
    for (const g of guaranteesFor(tools.get(e.tool), categories)) {
      if (g.claim === 'on' && (FOOT_LINE.includes(g) || REFLECT_IN_LINE.includes(g))) continue;
      const k = key(g.claim, g.args.map(term));
      if (k !== undefined) keys.add(k);
    }
  }
  for (const x of doc.objects) visit(x.def, ref(x.id));
  return {
    size: keys.size,
    match(kind: string, args: readonly Expr[]) {
      const k = key(kind, args);
      return k !== undefined && keys.has(k);
    },
  };
}

const r = readFigure(
  'A=(0,0)\nB=(4,0)\nC=(0,3)\nM=midpoint(B,A)\nL=line(B,A)\nH=foot(C,L)\n',
  tools,
);
const control = indexFor(r.doc);
const objects = new Map(r.doc.objects.map((x) => [x.name, x.id]));
function mark(s: string) {
  const id = objects.get(s);
  assert(id !== undefined);
  return ref(id);
}
for (const [a, b] of [
  ['A', 'C'],
  ['C', 'A'],
] as const) {
  const one = lit({ num: 1n, den: 1n });
  assert.equal(control.match('length', [mark(a), mark('M'), mark('B'), mark('M'), one]), a === 'A');
  assert.equal(control.match('collinear', [mark('B'), mark('M'), mark(a)]), a === 'A');
  const normal = call('line', [mark(b), mark('H')]);
  assert.equal(control.match('perpendicular', [normal, mark('L')]), b === 'C');
}

const packets: Row['packet'][] = JSON.parse(readFileSync(process.argv[2] ?? 'panel.json', 'utf8'));
const screens: { figure: string; presentation: Row['presentation'] }[] = JSON.parse(
  readFileSync(process.argv[3] ?? 'display.json', 'utf8'),
);
assert.equal(packets.length, screens.length);
const totals = { keys: 0, open: 0, fold: 0, details: 0, tag: 0 };
const matches = { open: 0, fold: 0, details: 0, tag: 0 };
for (const [i, p] of packets.entries()) {
  const screen = screens[i];
  assert(screen && screen.figure === p.figure && p.units.length === screen.presentation.length);
  const before = readFigure(p.source, tools);
  const extra = p.units
    .flat()
    .map((s) => 'claim ' + s)
    .join('\n');
  const after = readFigure(p.source + '\n' + extra + '\n', tools);
  assert.deepEqual(after.doc.objects, before.doc.objects);
  const pending = after.goals.slice(before.goals.length);
  const index = indexFor(before.doc);
  totals.keys += index.size;
  for (const [row, links] of p.units.entries()) {
    const v = screen.presentation[row];
    assert(v);
    for (const [j, label] of links.entries()) {
      const item = pending.shift();
      assert(item);
      const where = v.placement
        ? 'fold'
        : v.configuration
          ? 'tag'
          : v.focusLinks && !v.focusLinks.includes(j)
            ? 'details'
            : 'open';
      totals[where]++;
      if (index.match(item.kind, item.args)) {
        matches[where]++;
        console.log(p.figure, row + 1, j + 1, where, label);
      }
    }
  }
  assert.equal(pending.length, 0);
}
console.log({ drawings: packets.length, totals, matches });
```

The complete run printed

```text
isl-2014-g1 2 2 details AP = PM
isl-2021-g6 1 5 details AB = AT
{
  drawings: 169,
  totals: { keys: 6089, open: 1301, fold: 69, details: 931, tag: 0 },
  matches: { open: 0, fold: 0, details: 2, tag: 0 }
}
```
