import { insertCompletion } from './native-completion';
import { ToolSearch } from './ToolSearch';
import { DiscoverySetting, WorkspaceActions } from './WorkspaceActions';
import type {} from '@geomira/scene/types';
import type {} from '@geomira/scene/viewport';
import { Header } from './Header';
import type { AppState } from './use-app';
import { DocumentFiles } from './DocumentFiles';
import { PersistencePanel } from './PersistencePanel';

/** The tool search: in the header, or beside a phone's command bar (ADR-0275). */
export function ToolFinder({ app }: { app: AppState }) {
  return (
    <section className="toolbar-search" aria-label="Workspace">
      <ToolSearch
        inputRef={app.searchRef}
        onChoose={app.choose}
        onRecipe={app.tools.chooseRecipe}
        onCommand={(command) => {
          const input = app.commandRef.current;
          if (!input) return;
          if (input.value.trim()) {
            input.focus();
            app.page.store.setNotice({
              tone: 'info',
              text: 'Finish your current command first. Then enter ' + command + '.',
              transient: true,
            });
          } else insertCompletion(input, 0, input.value.length, command);
        }}
        onDiscover={app.discover}
        recent={app.workspace.prefs.recent}
        own={app.own.tools}
        onOwn={app.own.use}
      />
    </section>
  );
}

export function PageHeader({
  app,
  recoveryHost,
}: {
  app: AppState;
  recoveryHost: HTMLElement | null;
}) {
  return (
    <Header
      {...app.header.props}
      panels={{
        expanded: app.panels.expanded,
        toggle: () => {
          if (app.panels.expanded) app.panels.close();
          else app.panels.showTab(app.panels.tab);
        },
      }}
      search={app.phone ? null : <ToolFinder app={app} />}
      discoverySetting={<DiscoverySetting workspace={app.workspace} />}
      workspaceActions={(close) => (
        <WorkspaceActions
          workspace={app.workspace}
          close={close}
          hidePanels={app.panels.close}
          showPanels={() => {
            app.panels.showTab(app.panels.tab);
          }}
        />
      )}
      documents={<DocumentFiles store={app.page.store} restore={app.header.restore} />}
      persistence={
        <PersistencePanel
          outlet={recoveryHost}
          store={app.page.store}
          onRestore={() => {
            app.page.runs.clear();
          }}
        />
      }
    />
  );
}
