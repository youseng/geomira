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

/** A recorded fact over term keys (a claim kind's name and its arguments' keys). */
export interface Instance {
  readonly claim: string;
  readonly origin?: string;
  /** True when a projection only uses the infinite carrier of its linear argument. */
  readonly carrierOnly?: boolean;
  readonly args: readonly string[];
}
