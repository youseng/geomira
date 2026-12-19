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

function group(s: Snapshot, f: FactData | undefined): string | undefined {
  return f === undefined || f.derivation?.rule === 'library' ? undefined : givenKey(s.kinds, f);
}

/** End of the preceding batch, when a caller did not retain the previous snapshot. */
export function beforeLast(s: Snapshot): number {
  const key = group(s, s.extra.at(-1));
  let n = s.extra.length;
  while (n > 0 && group(s, s.extra[n - 1]) === key) n--;
  return n;
}

/** The finder supplies prior snapshots in bounded jobs. Cap synchronous standalone rebuilds. */
const MAX_FRESH_GROUPS = 64;

export function freshPrefix(s: Snapshot): number {
  if (s.extra.length <= MAX_FRESH_GROUPS) return s.extra.length;
  let n = 0;
  for (let count = 0; n < s.extra.length && count < MAX_FRESH_GROUPS; ++count) {
    const key = group(s, s.extra[n]);
    do n++;
    while (n < s.extra.length && group(s, s.extra[n]) === key);
  }
  return n;
}
