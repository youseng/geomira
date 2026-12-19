/** Claim data shared by the closure and its premise and witness tables. */
import type { ScreenArg } from '@geomira/claims/screen';
import type { Rational } from '@geomira/num/rational';
import type { Derivation } from './types';

/** A fact about the figure's objects (a candidate, or a reported finding). */
export interface FactData {
  readonly kind: string;
  readonly args: readonly ScreenArg[];
  readonly key?: string;
  readonly derivation?: Derivation;
}

/** An argument of a fact over terms: a term key, or an exact literal. */
export type TermArg = { readonly key: string } | { readonly lit: Rational };
