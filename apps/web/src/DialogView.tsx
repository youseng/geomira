import type { Size } from '@geomira/scene/viewport';
import { HandoutDialog } from './HandoutDialog';
import { DebugReportDialog } from './Dialogs';
import { ExportDialog } from './ExportDialog';
import type { Dialog } from './page';
import { ShareDialog } from './ShareDialog';
import type { EditorStore } from './store';
import type { OwnedTool } from '@geomira/editor/tool-library';
import type { ToolShelf } from './my-tools';
import { ToolsDialog } from './ToolsDialog';

/** The page's open dialog: export, share or the debug report. */
export function DialogView(p: {
  dialog: Dialog;
  onClose: () => void;
  store: EditorStore;
  shelf: ToolShelf;
  onUseTool: (tool: OwnedTool) => void;
  size: Size | null;
  onError: (m: string) => void;
}) {
  const { dialog, onClose } = p;
  if (dialog === null) return null;
  if (dialog.kind === 'handout')
    return (
      <HandoutDialog store={p.store} size={p.size} problem={dialog.problem} onClose={onClose} />
    );
  if (dialog.kind === 'export')
    return (
      <ExportDialog
        state={p.store.current()}
        registry={p.store.env.registry}
        size={p.size}
        initialFormat={dialog.format}
        onClose={onClose}
        onError={p.onError}
      />
    );
  if (dialog.kind === 'tools')
    return (
      <ToolsDialog
        store={p.store}
        shelf={p.shelf}
        start={dialog.start}
        onUse={p.onUseTool}
        onClose={onClose}
      />
    );
  if (dialog.kind === 'share')
    return (
      <ShareDialog
        key={p.store.getSnapshot().openCount}
        problem={dialog.problem}
        store={p.store}
        onClose={onClose}
      />
    );
  return <DebugReportDialog text={dialog.text} onClose={onClose} />;
}
