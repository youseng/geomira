/**
 * What a "such that" point leaves behind when it is removed (ADR-0273). The language builds
 * such a point from private helpers that come BEFORE it (branches, highlighted regions), so a
 * cascade to dependents never reaches them: they stayed in the document, unlisted, and their
 * names refused the same point entered again.
 */
import type { DocObject, Document } from '../document';
import { refsOf, type Expr } from '../expr';

interface Path {
  readonly id: number;
  readonly mode: string;
  readonly family: string;
  /** No solution has ever been seen on this branch: the panel does not list its member. */
  readonly unbound: boolean;
}

function pathOf(o: DocObject): Path | undefined {
  if (o.def.kind !== 'call' || o.def.tool !== 'condition_path') return undefined;
  const text = o.def.args[0];
  if (text?.kind !== 'str') return undefined;
  const [, mode, , family] = text.value.split('/');
  if (!mode || !family) return undefined;
  return { id: o.id, mode, family, unbound: text.value.endsWith('/unbound') };
}

/** The objects something that stays still refers to (managed images follow their sources). */
function usedBySurvivors(doc: Document, gone: ReadonlySet<number>): Set<number> {
  const used = new Set<number>();
  const add = (args: readonly Expr[]) => {
    const ids = args.flatMap((a) => refsOf(a));
    if (!ids.some((id) => gone.has(id))) for (const id of ids) used.add(id);
  };
  for (const o of doc.objects) if (!gone.has(o.id) && o.managedBy === undefined) add([o.def]);
  for (const c of doc.claims) add(c.args);
  for (const a of doc.assumptions) add(a.args);
  for (const l of doc.layers) if (l.rule !== undefined) used.add(l.rule.transform.id);
  return used;
}

/**
 * The helpers that lose their purpose when the objects `gone` are removed: the branch of every
 * removed solution, and, with the last solution ever seen, the unseen ones and the family's
 * regions. Degenerate cases: no "such that" point is removed → none; a helper that a surviving
 * object, claim, assumption or layer rule refers to stays; a shown locus stays (it is listed).
 */
export function releasedHelpers(doc: Document, gone: ReadonlySet<number>): number[] {
  const paths = new Map<number, Path>();
  const members: { readonly id: number; readonly path: Path }[] = [];
  for (const o of doc.objects) {
    const p = pathOf(o);
    if (p !== undefined) paths.set(o.id, p);
    if (o.def.kind !== 'call' || o.def.tool !== 'condition_member') continue;
    const arg = o.def.args[0];
    const path = arg?.kind === 'ref' ? paths.get(arg.id) : undefined;
    if (path !== undefined) members.push({ id: o.id, path });
  }
  const touched = new Set(members.filter((m) => gone.has(m.id)).map((m) => m.path.family));
  if (touched.size === 0) return [];

  const used = usedBySurvivors(doc, gone);
  const stays = (m: { readonly id: number; readonly path: Path }) =>
    !gone.has(m.id) && (!m.path.unbound || used.has(m.id));
  const alive = new Set(members.filter(stays).map((m) => m.path.family));
  const released = new Set<number>();
  const free = (family: string) => touched.has(family) && !alive.has(family);
  for (const m of members) if (!gone.has(m.id) && free(m.path.family)) released.add(m.id);

  const leaving = new Set([...gone, ...released]);
  const needed = usedBySurvivors(doc, leaving);
  const feeding = new Map(members.map((m) => [m.path.id, m.id]));
  for (const p of paths.values()) {
    if (gone.has(p.id) || needed.has(p.id)) continue;
    const member = feeding.get(p.id);
    const orphan = member === undefined ? p.mode === 'region' && free(p.family) : true;
    if (orphan && touched.has(p.family)) released.add(p.id);
  }
  return [...released];
}

/** The style of a renamed object: the family name a first solution shows is not kept. */
export function renamedStyle(doc: Document, o: DocObject): DocObject['style'] {
  if (o.style.label === undefined || o.def.kind !== 'call' || o.def.tool !== 'condition_member')
    return o.style;
  const arg = o.def.args[0];
  const helper = arg?.kind === 'ref' ? doc.objects.find((x) => x.id === arg.id) : undefined;
  if (helper === undefined || pathOf(helper)?.family !== o.style.label) return o.style;
  const style = { ...o.style };
  delete style.label;
  return style;
}
