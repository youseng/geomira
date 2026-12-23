/** Workspace preferences are best-effort host UI state, never geometry or save guarantees. */
export interface WorkspacePrefs {
  readonly collapsed: boolean;
  readonly width: number;
  readonly compact: boolean;
  readonly wrapScript: boolean;
  readonly discoveryBeta: boolean;
  readonly guideDismissed: boolean;
  readonly recent: readonly string[];
  /** Tools pinned to the quick bar (ADR-0089), in the order they were pinned. */
  readonly pinned: readonly string[];
  /** The palette groups folded to their heading (ADR-0091). */
  readonly folded: readonly string[];
  /** The palette shows each tool's name beside its icon (ADR-0275). */
  readonly toolNames: boolean;
}
/** The most tools the quick bar keeps pinned, and recent tools remembered. */
export const MAX_PINNED = 8;
export const MAX_RECENT = 5;
/** More than the palette has groups: a longer stored list is cut, not refused. */
export const MAX_FOLDED = 16;
export const DEFAULT_WORKSPACE: WorkspacePrefs = {
  collapsed: false,
  width: 320,
  compact: true,
  wrapScript: true,
  discoveryBeta: false,
  guideDismissed: false,
  recent: [],
  pinned: [],
  folded: [],
  toolNames: false,
};
function strings(
  value: object,
  key: 'recent' | 'pinned' | 'folded',
  max: number,
): readonly string[] {
  const list: unknown = key in value ? Reflect.get(value, key) : undefined;
  if (!Array.isArray(list)) return [];
  return [...new Set(list.filter((id): id is string => typeof id === 'string'))].slice(0, max);
}
/** The list without `id` if it holds it, else with `id` last (the oldest dropped past `max`). */
export function toggled(list: readonly string[], id: string, max: number): readonly string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id].slice(-max);
}
const KEY = 'geomira.workspace.v1';
export function readWorkspace(): WorkspacePrefs {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (typeof value !== 'object' || value === null) return DEFAULT_WORKSPACE;
    return {
      collapsed: 'collapsed' in value && value.collapsed === true,
      width:
        'width' in value && typeof value.width === 'number' && Number.isFinite(value.width)
          ? Math.max(240, Math.min(560, value.width))
          : 320,
      compact: !('compact' in value) || value.compact !== false,
      wrapScript: !('wrapScript' in value) || value.wrapScript !== false,
      discoveryBeta: 'discoveryBeta' in value && value.discoveryBeta === true,
      guideDismissed: 'guideDismissed' in value && value.guideDismissed === true,
      recent: strings(value, 'recent', MAX_RECENT),
      pinned: strings(value, 'pinned', MAX_PINNED),
      folded: strings(value, 'folded', MAX_FOLDED),
      toolNames: 'toolNames' in value && value.toolNames === true,
    };
  } catch {
    return DEFAULT_WORKSPACE;
  }
}
export function writeWorkspace(value: WorkspacePrefs): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* Preference failure does not imply a failed geometry save. Controls still work. */
  }
}
/** Reserve a usable canvas and palette before allowing the sidebar to grow. */
export function panelWidth(width: number, viewport: number): number {
  return Math.max(240, Math.min(width, 560, Math.max(240, viewport - 420)));
}
