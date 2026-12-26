import type { ClaimValue } from '@geomira/claims/eval-claim';
import { checkMove } from '@geomira/editor/move-such-that';
import { evaluationOf, type EditorState } from '@geomira/editor/state';
import type { Document, Meta } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import { parsePortable } from '@geomira/lang/portable';
import { printClaim } from '@geomira/lang/print-claim';
import { CONTEST_EXAMPLES, WALKTHROUGHS } from './examples';

// A downloaded, renamed or shared example can have different object ids and no
// write-up. Its caption and placement notes travel with the geometry. Read the
// conditions and original goals only from the bundled file, never a user comment.
const sources = CONTEST_EXAMPLES.filter((e) => e.moved).map((example) => {
  const { text } = example;
  const caption = /^# (.+)$/mu.exec(text)?.[1] ?? '';
  const commands = [...text.matchAll(/^# (Move \S+ such that (.+))$/gmu)];
  const notes = commands.map((c) => c[1] ?? '');
  const lines = commands.flatMap((c) => (c[2] ?? '').split(/\s+and\s+/iu));
  return { example, caption, notes, lines };
});

// These were the first comments in the two IMO files before the archive
// gained captions. A current caption takes priority, since ISL 2018 G6
// uses the same Move command as IMO 2018 P6 but writes its angles differently.
const earlierCaptions = new Map([
  ['X is a numerical position. After dragging, the angle equalities can change.', 'imo-2018-p6'],
  ['K is a numerical position. After dragging, the last two equalities can change.', 'imo-2026-p2'],
]);

interface Placement {
  example: (typeof CONTEST_EXAMPLES)[number];
  original: Document;
  goals: ReadonlySet<string>;
  lines: readonly string[];
}

const recognised = new WeakMap<Meta, Placement | null>();

// An edited lesson may have lost its title and notes. Its intermediate claims,
// like the goals of the exercise, must still come from a trusted file.
function includeLessonGoals(id: string, registry: Registry, goals: Set<string>) {
  const lesson = WALKTHROUGHS.find((entry) => entry.id === 'walk-' + id && entry.moved);
  if (!lesson) return;
  const { doc } = parsePortable(lesson.text, registry);
  for (const claim of doc.claims) goals.add(printClaim(doc, claim.kind, claim.args));
}

export function recordedPlacement(meta: Meta, registry: Registry) {
  if (!meta.comments?.length) return null;
  const cached = recognised.get(meta);
  if (cached !== undefined) return cached;
  const comments = new Set(meta.comments.flatMap((c) => c.lines.map((line) => line.trim())));
  const earlier = earlierCaptions.get(meta.comments[0]?.lines[0]?.trim() ?? '');
  const matches = (s: (typeof sources)[number]) => s.notes.every((note) => comments.has(note));
  const source =
    sources.find((s) => comments.has(s.caption) && matches(s)) ??
    (earlier && sources.find((s) => s.example.id === earlier && matches(s)));
  if (!source) {
    recognised.set(meta, null);
    return null;
  }
  const { doc } = parsePortable(source.example.text, registry);
  const goals = new Set(doc.claims.map((c) => printClaim(doc, c.kind, c.args)));
  if (comments.has('Guided lesson for ' + source.example.id))
    includeLessonGoals(source.example.id, registry, goals);
  const result = { example: source.example, original: doc, goals, lines: source.lines };
  recognised.set(meta, result);
  return result;
}

export interface PlacementIssue {
  readonly placement: Placement;
  readonly reason: string;
  readonly detail: string;
  readonly goals: ReadonlySet<number>;
  readonly dependencies: ReadonlySet<number>;
}

export function placementIssue(
  doc: Document,
  registry: Registry,
  evaluation?: EditorState['values'],
): PlacementIssue | undefined {
  const saved = recordedPlacement(doc.meta, registry);
  if (!saved) return;
  const values = evaluation ?? evaluationOf(doc, { registry });
  const result = checkMove({ doc, values }, { registry }, saved.lines);
  if (result.failed?.length === 0) return;
  const goals = new Set(
    doc.claims.filter((c) => saved.goals.has(printClaim(doc, c.kind, c.args))).map((c) => c.id),
  );
  return {
    placement: saved,
    reason: result.error ? 'Cannot check the conditions' : 'Conditions no longer hold',
    detail: result.error ?? result.failed.join(' and '),
    goals,
    dependencies: result.dependencies ?? new Set(),
  };
}

/** A failed hypothesis suspends only the matching contest goals. Preserve
 * unrelated claims and the editor's ordinary three-valued colour scheme. */
export function withPlacement(
  values: Map<number, ClaimValue>,
  issue: PlacementIssue | undefined,
): Map<number, ClaimValue> {
  if (!issue?.goals.size) return values;
  const result = new Map(values);
  for (const id of issue.goals)
    result.set(id, { value: 'undefined', status: 'undefined', reason: issue.reason });
  return result;
}
