import { keyCap } from '@geomira/editor/tool-groups';
import { toolUI } from '@geomira/editor/tools';
import type { PlacementInfo } from './examples';
import { familyLabel } from './tool-search';
import './placement.css';

const move = toolUI('move_such_that');

/** Keep editor guidance separate from the paper, its Markdown and handouts. */
export function PlacementNote({ problem }: { problem: PlacementInfo }) {
  const { moved, multiple } = problem;
  if (!moved || !move) return null;
  return (
    <div role="note" className="placement-note">
      <strong>{moved + (multiple ? ' were' : ' was')} placed numerically</strong> with{' '}
      {familyLabel(move.id)} → <span>{move.label}</span>{' '}
      <span>
        (key <kbd className="kbd">{keyCap(move.key)}</kbd>)
      </span>
      , so dragging can break the conditions. Use <b>Snap back</b> to restore them or see{' '}
      <b>Text</b> for the {multiple ? 'commands' : 'command'}.
    </div>
  );
}
