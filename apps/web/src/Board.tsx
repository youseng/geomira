import { DEFAULT_PEN, useDrawGesture, type Pen } from './DrawTool';
import { logicalPoint, clientPoint } from './surface-coordinates';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
  type PointerEvent as ReactPointerEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { toolPreview } from '@geomira/editor/preview';
import type { ToolState } from '@geomira/editor/tool-state';
import { layout, type DisplayList } from '@geomira/scene/display';
import { hitTest } from '@geomira/scene/hit';
import type { Scene, Undrawable } from '@geomira/scene/types';
import { toWorld, type Size, type Vec2, type Viewport } from '@geomira/scene/viewport';
import { around, type Box } from './card-place';
import {
  ESTIMATED_METRICS,
  Gestures,
  pressedObject,
  type BoxHost,
  type Hold,
  type LabelMetrics,
  type Press,
} from './gestures';
import { selectBox } from './box-select';
import { timeout } from './long-press';
import { useTheme } from './theme';
import { drawDisplay, drawPreview, LIGHT_THEME, measuredWidth, type UiState } from './render';
import type { EditorStore } from './store';
import { useSurface, useWheelZoom } from './surface';
import { TextBoxes, type Typing } from './TextBoxes';

export interface BoardProps {
  readonly pan?: boolean;
  readonly pen?: Pen;
  readonly canvasRef: RefObject<HTMLCanvasElement | null>;
  readonly store: EditorStore;
  readonly scene: Scene;
  readonly viewport: Viewport;
  readonly hover: number | null;
  readonly selection: readonly number[];
  /** The objects of a hovered discovery fact, ringed (ADR-0035). */
  readonly highlight: readonly number[];
  /** The active tool's state: the live preview follows it (ADR-0024). */
  readonly toolState: ToolState;
  /** The objects the next pick may take, faintly ringed (pick guidance, ADR-0089). */
  readonly targets?: ReadonlySet<number>;
  /** What a hovered "build from the selection" tool would build, drawn as a preview. */
  readonly ghost?: Scene | null;
  readonly onSize: (s: Size) => void;
  /** The curves of the current display that cannot be placed at its zoom (ADR-0023). */
  readonly onUndrawable: (u: readonly Undrawable[]) => void;
  /** Opens the style card of an object next to `anchor` (viewport px; ADR-0029). */
  readonly onStyle: (id: number, anchor: Box) => void;
}

/** The anchor around a pressed spot: the hit radius's square (the card goes beside it). */
const ANCHOR_PX = 10;

/**
 * The label face (an @font-face of local fonts) loads on first use; a canvas does not redraw
 * by itself when it arrives, so the board draws again once it has loaded (Run 9b).
 */
function useLabelFace(): number {
  const [loaded, setLoaded] = useState(0);
  useEffect(() => {
    let live = true;
    document.fonts.load(`${String(LIGHT_THEME.fontSize)}px ${LIGHT_THEME.fontFamily}`).then(
      () => {
        if (live) setLoaded((n) => n + 1);
      },
      () => undefined,
    );
    return () => {
      live = false;
    };
  }, []);
  return loaded;
}

/** The display list of the scene in the view; reports its undrawable curves (ADR-0023). */
function useDisplay(
  scene: Scene,
  viewport: Viewport,
  size: Size | null,
  onUndrawable: (u: readonly Undrawable[]) => void,
): DisplayList | null {
  const display = useMemo(
    () => (size === null ? null : layout(scene, { viewport, size })),
    [scene, viewport, size],
  );
  useEffect(() => {
    if (display !== null) onUndrawable(display.undrawable);
  }, [display, onUndrawable]);
  return display;
}

/**
 * The live preview of the active tool at the cursor (ADR-0024), laid out in the view; null
 * when the tool previews nothing there or the cursor is off the canvas.
 */
function usePreview(
  store: EditorStore,
  display: DisplayList | null,
  cursor: Vec2 | null,
  toolState: ToolState,
): DisplayList | null {
  return useMemo(() => {
    if (display === null || cursor === null) return null;
    const s = store.current();
    if (s.tool === 'move' || s.toolState !== toolState) return null;
    const world = toWorld(display.view, cursor);
    const scene = toolPreview(s, hitTest(display, cursor), world, store.env);
    return scene === null ? null : layout(scene, display.view);
  }, [store, display, cursor, toolState]);
}

/**
 * The drawing surface: the display list of the scene in the editor's viewport, drawn by the
 * canvas renderer (HiDPI) with hover and selection halos. Pointer input goes through
 * gestures.ts (tools, drags, pan, pinch); the wheel zooms about the cursor (surface.ts). The viewport is
 * also written to data attributes, so end-to-end tests can aim at world coordinates.
 */
/**
 * Draws each frame: the display list with hover and selection halos, then the active tool's
 * preview at the cursor; returns the cursor and its setter for the pointer handlers.
 */
function useFrame(props: BoardProps, display: DisplayList | null) {
  const { canvasRef, store, hover, selection, toolState, highlight, targets, ghost } = props;
  const selected = useMemo(() => new Set(selection), [selection]);
  const ringed = useMemo(() => new Set(highlight), [highlight]);
  const fonts = useLabelFace();
  const theme = useTheme();
  const [cursor, setCursor] = useState<Vec2 | null>(null);
  const tool = usePreview(store, display, cursor, toolState);
  const built = useMemo(
    () =>
      ghost === undefined || ghost === null || display === null
        ? null
        : layout(ghost, display.view),
    [ghost, display],
  );
  const preview = tool ?? built;
  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (display === null || ctx === null || ctx === undefined) return;
    const ui: UiState = {
      hover,
      selection: selected,
      highlight: ringed,
      ...(targets === undefined ? {} : { targets }),
    };
    const canvas = canvasRef.current;
    if (canvas === null) return;
    const scale = {
      x: canvas.width / display.view.size.width,
      y: canvas.height / display.view.size.height,
    };
    // Text boxes are the overlay's (TextBoxes.tsx, ADR-0085).
    drawDisplay(ctx, display, ui, theme, scale, 'dom');
    if (preview !== null) drawPreview(ctx, preview, theme, scale);
  }, [canvasRef, display, hover, selected, ringed, targets, fonts, preview, theme]);
  return { cursor, setCursor };
}

/**
 * How the canvas measures label runs (the renderer's own measure, ADR-0049), so a press is
 * on a label exactly where it is drawn; the scene's estimate without a 2D context.
 */
function labelMetrics(canvas: HTMLCanvasElement | null): LabelMetrics {
  const ctx = canvas?.getContext('2d');
  return ctx === null || ctx === undefined
    ? ESTIMATED_METRICS
    : { width: measuredWidth(ctx, LIGHT_THEME), px: LIGHT_THEME.fontSize };
}

/**
 * The pointer gestures, with the long press of touch (ADR-0029): it opens the style card of
 * the object under the finger (or of the label under it, ADR-0049), as a right-click does.
 */
interface DrawnBox {
  readonly a: Vec2;
  readonly b: Vec2;
}

function useGestures(props: BoardProps, setBox: (box: DrawnBox | null) => void): Gestures {
  const { store, canvasRef } = props;
  const sceneRef = useRef(props.scene);
  sceneRef.current = props.scene;
  const onStyle = useRef(props.onStyle);
  onStyle.current = props.onStyle;
  return useMemo(() => {
    const metrics = () => labelMetrics(canvasRef.current);
    const hold: Hold = {
      schedule: timeout,
      onHold: (q, display) => {
        const id = pressedObject(display, q, metrics());
        const r = canvasRef.current?.getBoundingClientRect();
        if (id !== undefined && r !== undefined) {
          const at = clientPoint(q, r, display.view.size);
          onStyle.current(id, around(at.x, at.y, ANCHOR_PX));
        }
      },
    };
    const scene = () => sceneRef.current;
    const box: BoxHost = {
      change: setBox,
      done: (a, b, display, extend) => {
        selectBox(store, scene(), display.view, a, b, extend);
      },
    };
    return new Gestures(store, hold, metrics, box);
  }, [store, canvasRef, setBox]);
}

interface ClientPoint {
  readonly clientX: number;
  readonly clientY: number;
}

/** A pointer event's place on the canvas, in CSS px from its corner. */
function localOf(canvas: HTMLCanvasElement | null, e: ClientPoint, size: Size): Vec2 | null {
  const r = canvas?.getBoundingClientRect();
  return r === undefined ? null : logicalPoint({ x: e.clientX, y: e.clientY }, r, size);
}

/** Whether Shift, Ctrl or Cmd is held. */
function extending(e: { shiftKey: boolean; ctrlKey: boolean; metaKey: boolean }): boolean {
  return e.shiftKey || e.ctrlKey || e.metaKey;
}

/**
 * Which press a pointer event makes (ADR-0062): the left button, another one, or a finger.
 * After a mouse's right press (Board's rightPress) its release opens the card, not contextmenu.
 */
function pressOf(e: { pointerType: string; button: number }): Press {
  if (e.pointerType !== 'mouse') return 'plain';
  return e.button === 0 ? 'left' : 'right';
}

/** The selection box while it is drawn (ADR-0062), over the canvas. */
function BoxOverlay({ box }: { box: DrawnBox | null }) {
  if (box === null) return null;
  const style = {
    left: Math.min(box.a.x, box.b.x),
    top: Math.min(box.a.y, box.b.y),
    width: Math.abs(box.a.x - box.b.x),
    height: Math.abs(box.a.y - box.b.y),
  };
  return <div className="selbox" style={style} aria-hidden="true" />;
}

/** DOM pointer orchestration over the same logical display used to paint the canvas. */
function pointerEvents(
  props: BoardProps,
  display: DisplayList | null,
  gestures: Gestures,
  cursor: Vec2 | null,
  setCursor: (p: Vec2 | null) => void,
  rightPress: RefObject<boolean>,
  typing: TypingState,
) {
  const { canvasRef, store, onStyle } = props;
  const local = (e: ClientPoint) =>
    display === null ? null : localOf(canvasRef.current, e, display.view.size);
  return {
    onPointerDown: (e: ReactPointerEvent<HTMLCanvasElement>) => {
      const at = local(e);
      if (display === null || at === null) return;
      // Add Text (ADR-0085): a press moves the draft box there, keeping its focus.
      if (typing.value?.kind === 'draft') {
        e.preventDefault();
        typing.set({ kind: 'draft', at });
        return;
      }
      const press = props.pan === true ? 'pan' : pressOf(e);
      rightPress.current = press === 'right';
      // Leave a focused field first, so its blur (the text panel applies its draft) comes
      // before the press starts a drag, which would refuse the text (Run 10 audit).
      const focused = document.activeElement;
      if (focused instanceof HTMLElement && focused !== e.currentTarget) focused.blur();
      e.currentTarget.setPointerCapture(e.pointerId);
      gestures.down(e.pointerId, at, display, e.pointerType !== 'mouse', press);
    },
    onContextMenu: (e: ReactMouseEvent<HTMLCanvasElement>) => {
      // No browser menu on the canvas; on an object or its label, its style card (ADR-0029).
      e.preventDefault();
      // A mouse's right press opens the card itself when released (gestures.ts, ADR-0062).
      const at = local(e);
      if (display === null || rightPress.current || at === null) return;
      const id = pressedObject(display, at, labelMetrics(canvasRef.current));
      if (id === undefined) return;
      gestures.endPress();
      onStyle(id, around(e.clientX, e.clientY, ANCHOR_PX));
    },
    onPointerMove: (e: ReactPointerEvent<HTMLCanvasElement>) => {
      const at = local(e);
      if (display === null || at === null) return;
      gestures.move(e.pointerId, at, display);
      // The preview follows a mouse while a construction tool is active (not a drag's frames).
      const tooling =
        props.pan !== true && e.pointerType === 'mouse' && store.current().tool !== 'move';
      if (tooling || cursor !== null) setCursor(tooling ? at : null);
    },
    onPointerUp: (e: ReactPointerEvent<HTMLCanvasElement>) => {
      // Shift or Ctrl (Cmd): the click or the box adds to the selection (ADR-0060, ADR-0062).
      const at = local(e);
      if (display !== null && at !== null) gestures.up(e.pointerId, at, display, extending(e));
    },
    onPointerCancel: (e: ReactPointerEvent<HTMLCanvasElement>) => {
      gestures.cancel(e.pointerId);
    },
    onPointerLeave: () => {
      gestures.leave();
      setCursor(null);
    },
  };
}

interface TypingState {
  readonly value: Typing | null;
  readonly set: (t: Typing | null) => void;
}

/**
 * The text box being typed (ADR-0085): choosing Add Text opens a draft near the centre of the
 * view at once; another tool closes a draft that made nothing.
 */
function useTyping(store: EditorStore, size: Size | null): TypingState {
  const [value, set] = useState<Typing | null>(null);
  const [seen, setSeen] = useState<{ tool: string; size: Size | null } | null>(null);
  const tool = store.current().tool;
  // Adjusted while rendering, so the draft opens (and takes the focus) in the commit that
  // chooses the tool: a key typed at once goes into it.
  if (seen?.tool !== tool || seen.size !== size) {
    setSeen({ tool, size });
    if (tool === 'text_box' && size !== null && value === null)
      set({ kind: 'draft', at: { x: size.width / 2 - 80, y: size.height / 2 - 20 } });
    else if (tool !== 'text_box' && value?.kind === 'draft') set(null);
  }
  return { value, set };
}

export function Board(props: BoardProps) {
  const { canvasRef, scene, viewport, onSize, onUndrawable } = props;
  const [box, setBox] = useState<DrawnBox | null>(null);
  const gestures = useGestures(props, setBox);
  const rightPress = useRef(false);
  const size = useSurface(canvasRef, onSize);
  useWheelZoom(canvasRef, props.store, size);
  const display = useDisplay(scene, viewport, size, onUndrawable);
  const { cursor, setCursor } = useFrame(props, display);
  const drawing = props.store.current().tool === 'draw' && props.pan !== true;
  const ink = useDrawGesture(
    props.store,
    display?.problem === null ? display.view : null,
    props.pen ?? DEFAULT_PEN,
    drawing,
  );
  const typing = useTyping(props.store, size);
  const events = pointerEvents(props, display, gestures, cursor, setCursor, rightPress, typing);
  const rect =
    box === null || size === null ? undefined : canvasRef.current?.getBoundingClientRect();
  const overlay =
    box === null || size === null || rect === undefined
      ? box
      : {
          a: { x: (box.a.x * rect.width) / size.width, y: (box.a.y * rect.height) / size.height },
          b: { x: (box.b.x * rect.width) / size.width, y: (box.b.y * rect.height) / size.height },
        };
  return (
    <>
      <BoxOverlay box={overlay} />
      <canvas
        ref={canvasRef}
        className="board"
        aria-label="Geometry canvas"
        // Focusable from code only: the focus returns here after an example is chosen.
        tabIndex={-1}
        data-cx={viewport.cx}
        data-cy={viewport.cy}
        data-zoom={viewport.zoom}
        {...(drawing ? ink.events : events)}
      />
      {ink.overlay}
      <TextBoxes
        store={props.store}
        display={display}
        canvas={canvasRef.current}
        selection={props.selection}
        typing={typing.value}
        onTyping={typing.set}
        onStyle={props.onStyle}
      />
    </>
  );
}
