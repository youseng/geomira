import type { EditorEnv } from '@geomira/editor/state';
import type { Library } from '@geomira/editor/tool-library';
import type { DraftReading, ToolDraft } from '@geomira/editor/tool-maker';

/** What a part of the form changes. */
export interface MakerPart {
  readonly draft: ToolDraft;
  readonly reading: DraftReading;
  readonly known: Library;
  readonly env: EditorEnv;
  readonly was: string | undefined;
  readonly set: (draft: ToolDraft) => void;
}
