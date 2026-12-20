/** Data exchanged by the positional screen, confirmation and the standard library. */
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import type { Screen } from '@geomira/claims/screen';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import type { Knowledge } from './derive';
import type { BaseTriangle, Fact, Recognition, StandardSource } from './types';

interface PatternEnv {
  readonly doc: Document;
  readonly registry: Registry;
  readonly kinds: ClaimKinds;
  readonly screen: Screen;
  readonly knowledge: Knowledge;
}

export interface RecognitionEnv extends PatternEnv {
  readonly triangleLimit: number;
  /** Number of centre calculations, including unsuccessful ones. */
  readonly centerLimit: number;
  /** Maximum proposals retained after spatial lookup. */
  readonly matchLimit: number;
}

export interface RecognitionReport {
  readonly triangles: readonly BaseTriangle[];
  readonly matches: readonly Recognition[];
  readonly caps: readonly string[];
}

/** Only a definition or a *displayed*, confirmed identification may be a theorem premise. */
export type KnownPoint = Recognition &
  ({ readonly byDefinition: true } | { readonly byDefinition: false; readonly factKey: string });

/** Side lines suggested by a tag. These are search inputs, never premises. */
export type MiquelBase = readonly [string, string, string];

export interface LibraryEnv extends PatternEnv {
  readonly miquelBases?: ReadonlyMap<string, MiquelBase>;
  readonly triangles: readonly BaseTriangle[];
  readonly points: readonly KnownPoint[];
  /** Bound on pattern matches attempted, including those failing hypotheses. */
  readonly patternLimit: number;
  readonly factLimit: number;
}

export interface StandardFact {
  readonly fact: Fact;
  readonly source: StandardSource;
}

export interface LibraryReport {
  readonly facts: readonly StandardFact[];
  readonly caps: readonly string[];
}
