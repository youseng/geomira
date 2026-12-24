import { useMemo } from 'react';
import { chooseTool } from '@geomira/editor/selection-tool';
import type { EditorState } from '@geomira/editor/state';
import { ownedTools, type OwnedTool } from '@geomira/editor/tool-library';
import { useShelf, type ToolShelf } from './my-tools';
import type { Dialog } from './page';
import type { EditorStore } from './store';
import type { ToolsStart } from './ToolsDialog';
import { useLatest } from './use-tool-ui';
import type { Workspace } from './workspace';

/** The own tools of the page (ADR-0280): which there are, using one, and opening their dialog. */
export function useOwnTools(p: {
  readonly store: EditorStore;
  readonly shelf: ToolShelf;
  readonly workspace: Workspace;
  readonly settled: EditorState;
  readonly setDialog: (d: Dialog) => void;
}) {
  const { store, workspace, setDialog } = p;
  const { library } = useShelf(p.shelf);
  const { doc } = p.settled;
  const tools = useMemo(() => ownedTools(doc, library), [doc.commands, library]);
  const use = useLatest(({ def, commands }: OwnedTool) => {
    workspace.setPan(false);
    workspace.dismissGuide();
    const own = { name: def.name, commands, numbers: {} };
    store.run((s, env) => chooseTool(s, 'own', env, undefined, own));
  });
  const open = useLatest((start: ToolsStart) => {
    setDialog({ kind: 'tools', start });
  });
  /** A tool from what is selected, or the dialog's choice when nothing is. */
  const make = useLatest(() => {
    const { selection } = store.current();
    open(selection.length === 0 ? {} : { results: selection });
  });
  const manage = useLatest((name?: string) => {
    open(name === undefined ? {} : { name });
  });
  return { tools, use, open, make, manage };
}
export type OwnTools = ReturnType<typeof useOwnTools>;
