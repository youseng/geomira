/** The type of the tool registry, apart from its construction (registry.ts). */
import type { CommandDef } from './document';
import type { Signature, ToolSpec } from './tool';

export type Resolution =
  | { readonly ok: true; readonly tool: ToolSpec; readonly signature: Signature }
  | { readonly ok: false; readonly reason: string };

export interface Registry {
  /** Every tool, in order: the only enumeration of tools. */
  readonly tools: readonly ToolSpec[];
  get(name: string): ToolSpec | undefined;
  /** The first signature of `name` whose capabilities accept the argument kinds. */
  resolve(name: string, args: readonly { readonly kind: string }[]): Resolution;
  /** This registry with the commands of a document (ADR-0279); without them, the built-in one. */
  forDocument(doc: { readonly commands?: readonly CommandDef[] }): Registry;
}
