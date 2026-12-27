import { memo, useMemo } from 'react';
import type { EditorState } from '@geomira/editor/state';
import type { Discover } from './discovery-commands';
import { MyTools } from './MyTools';
import { QuickBar } from './QuickBar';
import type { EditorStore } from './store';
import { Palette } from './Palette';
import { ToolCard } from './ToolCard';
import type { OwnTools } from './use-own-tools';
import type { ToolUiState } from './use-tool-ui';
import { useViewport, type Workspace } from './workspace';

/** The bars do not change during a drag: they render the settled state (note F of Run 9a). */
const Tools = memo(Palette);

/**
 * The palette with the quick bar above it (ADR-0089); both open the tool card. The tool each
 * family's button shows is kept in the workspace preferences (ADR-0315).
 */
export function ToolsView(p: {
  store: EditorStore;
  state: EditorState;
  tools: ToolUiState;
  workspace: Workspace;
  onDiscover: Discover | undefined;
  own: OwnTools;
}) {
  const { store, state, tools } = p;
  const { prefs, toggleNames } = p.workspace;
  const horizontal = useViewport().width <= 760;
  const { quick: items, control, choose } = tools;
  const quick = useMemo(
    () => (
      <QuickBar
        items={items}
        state={state}
        horizontal={horizontal}
        card={control}
        onChoose={choose}
      />
    ),
    [items, state, horizontal, control, choose],
  );
  const { tools: mine, use, make, manage } = p.own;
  const own = useMemo(
    () => (
      <MyTools
        tools={mine}
        state={state}
        horizontal={horizontal}
        onUse={use}
        onMake={make}
        onManage={manage}
      />
    ),
    [mine, state, horizontal, use, make, manage],
  );
  return (
    <Tools
      store={store}
      state={state}
      onChoose={choose}
      card={control}
      quick={quick}
      own={own}
      onDiscover={p.onDiscover}
      used={prefs.used}
      cardHeld={tools.card?.sticky === true}
      names={prefs.toolNames && !horizontal}
      {...(horizontal ? {} : { onNames: toggleNames })}
    />
  );
}

/** The tool card of the palette or the quick bar, if one is open (ADR-0089). */
export function ToolCardView({ tools, workspace }: { tools: ToolUiState; workspace: Workspace }) {
  return (
    <ToolCard
      card={tools.card}
      pinned={workspace.prefs.pinned}
      hasQuick={tools.quick.length > 0}
      onUse={tools.choose}
      onPin={workspace.togglePin}
      onClose={tools.control.close}
    />
  );
}
