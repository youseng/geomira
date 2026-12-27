import { memo } from 'react';
import { PenControls } from './DrawTool';
import { ConditionStatus } from './ConditionStatus';
import { ZoomControls } from './ZoomControls';
import type { AppState } from './use-app';
import { useSettled } from './settled';
import { useSelectionBarSpot } from './use-selbar';
import { SelectionBar } from './SelectionBar';
import { StatusLine, ToolHint } from './ToolBar';

/** The bars do not change during a drag: they render the settled state (note F of Run 9a). */
const Hint = memo(ToolHint);
const Status = memo(StatusLine);

/** The strip under the drawing: the tool's controls, the selection and the zoom buttons. */
export function StageFooter({ app }: { app: AppState }) {
  const { page, header, size } = app;
  const { snap, store } = page;
  const settled = useSettled(snap.state);
  const spot = useSelectionBarSpot({
    ...{ state: snap.state, scene: app.shown, size },
    floats: !app.phone && !app.workspace.pan,
  });
  return (
    <div className="stage-footer">
      <div className="footer-row">
        {settled.tool === 'draw' && !app.workspace.pan && (
          <PenControls pen={app.pen} change={app.setPen} />
        )}
        <Hint store={store} state={header.settled} phone={app.phone} />
        <ConditionStatus
          state={snap.state}
          store={store}
          canvas={app.canvasRef.current}
          size={size}
        />
        <SelectionBar
          store={store}
          state={header.settled}
          onProperties={app.style.open}
          build={{
            ...{ suggestions: app.tools.suggestions, onBuild: app.tools.build },
            onPreview: app.tools.preview,
          }}
          onMakeTool={app.own.make}
          use={{ starts: app.tools.starts, onUse: app.choose }}
          spot={spot}
        />
        <Status state={settled} phone={app.phone} />
      </div>
      <ZoomControls onZoom={header.zoom} onFit={header.props.onFit} />
    </div>
  );
}
