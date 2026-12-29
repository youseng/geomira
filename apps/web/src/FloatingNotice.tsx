import { useEffect, useState } from 'react';
import type { ToolId } from '@geomira/editor/tool-state';
import { toolUI } from '@geomira/editor/tools';
import { suggestedTool } from './recipe-progress';
import { NoticeTimer, noticeLife } from './notice-life';
import { timeout, type Schedule } from './schedule';
import { NoticeLine } from './Stage';
import type { Notice } from './store';
import { useLatest } from './use-tool-ui';

/**
 * The notice over the top of the canvas (ADR-0091): it does not change the workspace's size,
 * and it closes itself (as Dismiss does) when noticeLife says so, unless the pointer is over it
 * or focus is inside it.
 */
export function FloatingNotice(p: {
  readonly notice: Notice | null;
  readonly onClose: () => void;
  readonly schedule?: Schedule;
  readonly choose?: (tool: ToolId) => void;
  readonly tool?: ToolId;
}) {
  const { notice } = p;
  const close = useLatest(p.onClose);
  const [timer] = useState(() => new NoticeTimer(p.schedule ?? timeout, close));
  useEffect(() => {
    if (notice === null) return undefined;
    timer.show(noticeLife(notice));
    return () => {
      timer.stop();
    };
  }, [notice, timer]);
  // Recovery actions stay in page flow in WorkspaceNotices (ADR-0091).
  if (notice === null || notice.originalText !== undefined) return null;
  const next = suggestedTool(notice);
  return (
    <div
      className="notice-float"
      onPointerEnter={() => {
        timer.hold('pointer');
      }}
      onPointerLeave={() => {
        timer.release('pointer');
      }}
      onFocus={() => {
        timer.hold('focus');
      }}
      onBlur={(e) => {
        const to = e.relatedTarget;
        if (!(to instanceof Node && e.currentTarget.contains(to))) timer.release('focus');
      }}
    >
      <NoticeLine
        notice={notice}
        onClose={close}
        action={
          next &&
          p.choose &&
          p.tool !== next && (
            <button
              type="button"
              className="small-tb tb"
              onClick={() => {
                p.choose?.(next);
              }}
            >
              {toolUI(next)?.label ?? next}
            </button>
          )
        }
      />
    </div>
  );
}
