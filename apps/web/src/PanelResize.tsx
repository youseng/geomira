import type { Workspace } from './workspace';

export function PanelResize({ workspace }: { workspace: Workspace }) {
  const width = workspace.fitPanel(workspace.prefs.width);
  return (
    <div
      className="panel-resizer"
      role="separator"
      aria-label="Resize panels"
      tabIndex={0}
      aria-orientation="vertical"
      aria-valuemin={240}
      aria-valuemax={workspace.fitPanel(560)}
      aria-valuenow={width}
      aria-valuetext={`${String(width)} pixels wide`}
      onKeyDown={(e) => {
        const next =
          e.key === 'ArrowLeft'
            ? width + 20
            : e.key === 'ArrowRight'
              ? width - 20
              : e.key === 'Home'
                ? 240
                : e.key === 'End'
                  ? 560
                  : undefined;
        if (next !== undefined) {
          e.preventDefault();
          workspace.update({ width: workspace.fitPanel(next) });
        }
      }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        e.preventDefault();
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId))
          workspace.update({ width: workspace.fitPanel(workspace.view.width - e.clientX) });
      }}
      onPointerUp={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId))
          e.currentTarget.releasePointerCapture(e.pointerId);
      }}
    />
  );
}
