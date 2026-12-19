/** A displayed group is one premise. The library is inserted together before ranking. */
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import type { Value } from '@geomira/kernel/value';
import { termArgs, type FactData } from './closure';
import { givenKey, goalKey } from './provenance';

export interface Snapshot {
  readonly doc: Document;
  readonly registry: Registry;
  readonly kinds: ClaimKinds;
  readonly extra: readonly FactData[];
  readonly values: ReadonlyMap<number, Value<number>> | undefined;
}

function sameClaim(kinds: ClaimKinds, a: FactData, b: FactData | undefined): boolean {
  return (
    b !== undefined &&
    (a === b ||
      (a.key === b.key &&
        a.derivation === b.derivation &&
        a.kind === b.kind &&
        goalKey(kinds, a.kind, termArgs(a.args)) === goalKey(kinds, b.kind, termArgs(b.args))))
  );
}

/** An unrelated document's knowledge, or a removed premise, must never leak into a result. */
export function extendsSnapshot(now: Snapshot, prev: Snapshot): boolean {
  return (
    prev.doc === now.doc &&
    prev.registry === now.registry &&
    prev.kinds === now.kinds &&
    prev.values === now.values &&
    prev.extra.length < now.extra.length &&
    prev.extra.every((f, i) => sameClaim(now.kinds, f, now.extra[i]))
  );
}

/** End of the preceding batch, when a caller did not retain the previous snapshot. */
export function beforeLast(s: Snapshot): number {
  const group = (f: FactData | undefined) =>
    f === undefined
      ? undefined
      : f.derivation?.rule === 'library'
        ? 'library'
        : givenKey(s.kinds, f);
  const key = group(s.extra.at(-1));
  let n = s.extra.length;
  while (n > 0 && group(s.extra[n - 1]) === key) n--;
  return n;
}
