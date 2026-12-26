import { useMemo, useState } from 'react';
import type { PresentSession } from '@geomira/editor/present';
import type { InkStroke } from '@geomira/kernel/ink';
import type { DisplayItem, DisplayList } from '@geomira/scene/display';
import { TeachingInput, type Preview } from './teaching-input';
import { projectGhost } from './teaching-paint';
import type { LaserPoint } from './laser';
import type { PresentStore } from './store';

export const PENS = [
  { name: 'Red', color: '#c72537' },
  { name: 'Blue', color: '#215dcc' },
  { name: 'Green', color: '#178045' },
] as const;

export interface TeachingMarks {
  readonly ink: readonly InkStroke[];
  readonly focus: readonly number[];
  readonly laser: readonly LaserPoint[];
  readonly ghost: readonly DisplayItem[];
}

const NO_LASER: readonly LaserPoint[] = [];

/** Called beside the board's session subscription. Only completed strokes live in it. */
export function useTeachingTools(store: PresentStore) {
  const [color, choose] = useState<string>(PENS[0].color);
  const [preview, publish] = useState<Preview | null>(null);
  const input = useMemo(() => new TeachingInput(store, publish), [store]);
  const { ink, focus, tool } = store.getSnapshot();
  const stroke = preview?.stroke;
  const shown = useMemo(() => (stroke ? [...ink, stroke] : ink), [ink, stroke]);
  return {
    ink: shown,
    focus,
    laser: preview?.laser ?? NO_LASER,
    tool,
    color,
    choose,
    input,
    warning: preview?.warning,
  };
}
export type TeachingTools = ReturnType<typeof useTeachingTools>;

/** Reproject the comparison on each surface. Only these explicit fields reach the frame.
 * A frozen audience supplies its captured marks and session, including any preview. */
export function useBoardToolsFrame(
  session: PresentSession,
  display: DisplayList,
  { ink, laser, focus }: Pick<TeachingMarks, 'ink' | 'laser' | 'focus'>,
): TeachingMarks {
  const { ghost: before, showGhost, step } = session;
  const ghost = useMemo(
    () => (showGhost && before ? projectGhost(before, step, display.view) : []),
    [before, showGhost, step, display.view],
  );
  return useMemo(() => ({ ink, focus, laser, ghost }), [ink, focus, laser, ghost]);
}
