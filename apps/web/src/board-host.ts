import type { ToolInput } from '@geomira/editor/machine';
import type { EditResult } from '@geomira/editor/result';
import type { Notice } from './store';
import type { TextHost } from './text-apply';

/** A drawing surface needs input, edits and feedback. No access to files or persistence. */
export interface BoardHost extends TextHost {
  input(i: ToolInput): EditResult;
  setNotice(notice: Notice | null): void;
}
