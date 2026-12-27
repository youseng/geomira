import { actionAvailable } from './available-tools';
/**
 * The page's effects, each small: startup (share link or autosave, SPEC §12), autosave
 * after edits, keyboard shortcuts (from the editor's keymap), fitting the view when a
 * document opens, and internal errors (note D).
 */
import { useCallback, useEffect, useRef, type RefObject } from 'react';
import { keyAction, type KeyAction, type KeyEventLike } from '@geomira/editor/keymap';
import { decodeShare, SHARE_PREFIX } from '@geomira/editor/share';
import { assertNever } from '@geomira/num/assert';
import type { Scene } from '@geomira/scene/types';
import type { Document } from '@geomira/kernel/document';
import type { Size, Viewport } from '@geomira/scene/viewport';
import { sameObjects, type FittedViews } from './fit-new';
import { TABLET_MAX } from './workspace';
import { FIT_MARGIN, viewportFor, WIDE_FIT_MARGIN } from './figure';
import { openingScene, problemForWriteUp } from './examples';
import { watchRecovery } from './watch-recovery';
import { modalOwnsInteraction } from './Modal';
import type { EditorStore, Notice, Snapshot } from './store';

/** The phone layout's breakpoint (phone.css). */
const PHONE = '(max-width: 760px)';

/** The fit margin of the current layout (figure.ts WIDE_FIT_MARGIN). */
export function fitMargin(): number {
  return typeof matchMedia === 'function' && !matchMedia(PHONE).matches
    ? WIDE_FIT_MARGIN
    : FIT_MARGIN;
}

/** Opens the share link of the URL, if any: whether one was opened, and why not. */
function openLink(store: EditorStore, hash: string): { opened: boolean; notice: Notice | null } {
  if (!hash.startsWith(SHARE_PREFIX)) return { opened: false, notice: null };
  const r = decodeShare(hash, store.env.registry);
  if (r.ok) {
    store.openText(r.text, 'link');
    return { opened: true, notice: null };
  }
  const d = r.diagnostics === undefined ? {} : { diagnostics: r.diagnostics };
  return {
    opened: false,
    notice: { tone: 'error', text: `The link could not be opened: ${r.reason}.`, ...d },
  };
}

/**
 * A share link opened while the page runs (hashchange): it replaces the figure, so the test
 * runs of the old figure are forgotten (as when an example opens). The notice, if any.
 */
export function openLaterLink(
  store: EditorStore,
  runs: { clear(): void },
  hash: string,
): Notice | null {
  const l = openLink(store, hash);
  if (l.opened) runs.clear();
  return l.notice;
}

/** Startup: a valid share link, else the autosave, else a new figure; later links too. */
export function useStartup(store: EditorStore, runs: { clear(): void }, onReady: () => void): void {
  useEffect(() => {
    let active = true;
    const initial = store.current();
    const openCount = store.getSnapshot().openCount;
    void store.autosave.initialize().then((text) => {
      if (!active) return;
      // Startup I/O must never replace figure edits, a raw draft or an active composition.
      // Loaded versions remain in Recovery when the current editing session wins.
      if (
        store.writeUpComposing ||
        store.getSnapshot().writeUpRevision > 0 ||
        store.current().doc !== initial.doc ||
        store.current().tool !== initial.tool ||
        store.current().toolState !== initial.toolState ||
        store.textDraft.unappliedText() !== null ||
        store.getSnapshot().openCount !== openCount
      ) {
        onReady();
        return;
      }
      const link = openLink(store, location.hash);
      if (!link.opened) {
        // The store already has a new drawing. Opening it again invalidates a pending
        // file confirmation and remounts the Write-up editor (ADR-0269).
        if (text !== null) store.openText(text, 'autosave');
        if (link.notice !== null) {
          const recovered = store.getSnapshot().notice;
          store.setNotice(
            recovered?.originalText === undefined
              ? link.notice
              : { ...recovered, text: `${link.notice.text} ${recovered.text}` },
          );
        }
      }
      onReady();
    });
    const onHash = () => {
      const hash = location.hash;
      if (hash.startsWith(SHARE_PREFIX))
        store.beforeBrowse(() => {
          const notice = openLaterLink(store, runs, hash);
          if (notice !== null) store.setNotice(notice);
        });
    };
    addEventListener('hashchange', onHash);
    return () => {
      active = false;
      removeEventListener('hashchange', onHash);
    };
  }, [store, runs, onReady]);
}

/**
 * The store registers edits synchronously. Start each unedited session's eligible
 * save here. Remove a superseded share link on edit or explicit file replacement.
 */
export function useAutosave(
  store: EditorStore,
  snap: Snapshot,
  ready: boolean,
  command: RefObject<HTMLInputElement | null>,
): void {
  const edited = store.autosave.wasEdited();
  useEffect(() => {
    if (!ready || store.getSnapshot().openCount !== snap.openCount) return;
    if (!edited)
      store.autosave.schedule(() => {
        store.saveSettled();
      }, 0);
    if ((edited || store.autosave.origin() === 'file') && location.hash.startsWith(SHARE_PREFIX))
      history.replaceState(null, '', location.pathname + location.search);
  }, [store, ready, snap.openCount, edited]);
  useEffect(
    () => watchRecovery(store, window, document, () => command.current?.value ?? ''),
    [store, command],
  );
}

export { flushWhenHidden } from './save-lifecycle';

/**
 * What a key event's target is to the shortcuts: a `field` takes every key (typing); a
 * `control` (button, link, tab, …) takes Enter and Space, which activate it; `other` none.
 */
export type KeyTarget = 'field' | 'control' | 'other';

/** The roles and elements that Enter or Space activate. */
const CONTROLS =
  'button, a[href], summary, [role="button"], [role="tab"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"]';

function keyTarget(target: EventTarget | null): KeyTarget {
  if (!(target instanceof HTMLElement)) return 'other';
  if (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
    return 'field';
  return target.closest(CONTROLS) === null ? 'other' : 'control';
}

/** The shortcut of a key on a target of kind `target`, if it is one (ADR-0028). */
export function shortcutFor(e: KeyEventLike, target: KeyTarget): KeyAction | undefined {
  switch (target) {
    case 'field':
      return undefined;
    case 'control':
      return e.key === 'Enter' || e.key === ' ' ? undefined : keyAction(e);
    case 'other':
      return keyAction(e);
    default:
      return assertNever(target, 'key target');
  }
}

/** Keyboard shortcuts (never while typing in a field, nor Enter or Space on a control). */
export function useShortcuts(perform: (a: KeyAction) => void): void {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || modalOwnsInteraction()) return;
      const a = shortcutFor(
        { key: e.key, ctrl: e.ctrlKey || e.metaKey, shift: e.shiftKey, alt: e.altKey },
        keyTarget(e.target),
      );
      if (a === undefined || !actionAvailable(a)) return;
      e.preventDefault();
      perform(a);
    };
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('keydown', onKey);
    };
  }, [perform]);
}

/**
 * The view for a canvas resized by a panel or rotation (ADR-0275): a new fit, or
 * the view the canvas already had at that size when no object changed since, so opening and
 * closing a panel gives the same view back, even if a layer was hidden in between.
 */
function useResponsiveRefit(views: RefObject<FittedViews>) {
  const seen = useRef<{ objects: Document['objects']; at: Map<string, Viewport> } | null>(null);
  return useCallback(
    (doc: Document, viewport: Viewport, size: Size, fresh: () => Viewport): Viewport => {
      const key = (s: Size) => `${String(s.width)}x${String(s.height)}`;
      if (seen.current === null || !sameObjects(seen.current.objects, doc.objects))
        seen.current = { objects: doc.objects, at: new Map() };
      const { at } = seen.current;
      const from = views.current.sizeOf(viewport);
      if (from !== null) at.set(key(from), viewport);
      return at.get(key(size)) ?? fresh();
    },
    [views],
  );
}

/**
 * Fits the view whenever a document opens or a fit is asked for (store.fits), once the canvas
 * has a size. Small layouts adapt a fitted view to panel changes and rotation.
 */
export function useFitOnOpen(
  store: EditorStore,
  fits: number,
  size: Size | null,
  sceneOf: () => Scene,
  views: RefObject<FittedViews>,
): void {
  const fitted = useRef<{ id: number; view?: Viewport }>({ id: 0 });
  const responsiveView = useResponsiveRefit(views);
  const previousSmall = useRef(false);
  useEffect(() => {
    if (size === null) return;
    const { doc, viewport } = store.current();
    const problem = problemForWriteUp(store.getSnapshot().writeUp);
    const example = problem !== undefined && problem.title === doc.meta.title;
    // Phone panels substantially reduce canvas height. A point edit should not
    // disable the automatic fit. A pan or zoom replaces the viewport and wins.
    // ADR-0275 extends this to every figure whose view still comes from a fit.
    const phone = matchMedia(PHONE).matches;
    const autoFit = example && (!store.autosave.wasEdited() || phone);
    const keep = autoFit && viewport === fitted.current.view;
    const resized = fits === fitted.current.id && !keep;
    // A fitted view follows a rotation out of the tablet layout. Keep deliberate pans and zooms.
    const small = window.innerWidth <= TABLET_MAX;
    const responsive = small || previousSmall.current;
    previousSmall.current = small;
    if (resized && !(responsive && views.current.placed(viewport))) return;
    const scene = autoFit ? openingScene(doc.meta.title, sceneOf()) : sceneOf();
    const fresh = () => viewportFor({ doc, scene }, size, fitMargin());
    const view = resized ? responsiveView(doc, viewport, size, fresh) : fresh();
    fitted.current = { id: fits, view };
    store.apply({ kind: 'viewport', viewport: views.current.add(view, size) });
  }, [store, fits, size, sceneOf, views, responsiveView]);
}

/** Uncaught errors of the page become internal-error messages with the debug report. */
export function useInternalErrors(report: (message: string) => void): void {
  useEffect(() => {
    const onError = (e: ErrorEvent) => {
      report(e.message);
    };
    const onRejection = (e: PromiseRejectionEvent) => {
      report(e.reason instanceof Error ? e.reason.message : String(e.reason));
    };
    addEventListener('error', onError);
    addEventListener('unhandledrejection', onRejection);
    return () => {
      removeEventListener('error', onError);
      removeEventListener('unhandledrejection', onRejection);
    };
  }, [report]);
}
