import { createContext, useContext, useMemo } from 'react';
import type { EditorState } from '@geomira/editor/state';

/** Project read-only values, never the document submitted to an edit or a test.
 * Source text, selections and the commands to adopt a result use the editor. */
type Draft = Pick<EditorState, 'doc' | 'values'> & { label: string };
export const DraftReadout = createContext<Draft | null>(null);

export function useReadout(state: EditorState) {
  const draft = useContext(DraftReadout);
  return useMemo(
    () => (draft ? { ...state, doc: draft.doc, values: draft.values } : state),
    [state, draft],
  );
}
