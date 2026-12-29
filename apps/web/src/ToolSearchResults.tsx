import { useLayoutEffect, useRef } from 'react';
import { toolForm } from '@geomira/editor/tool-form';
import { assertNever } from '@geomira/num/assert';
import { DiscoveryIcon } from './DiscoveryPalette';
import type { DiscoveryAction } from './discovery-commands';
import type { Recipe } from '@geomira/editor/tool-search';
import { toolUI, type ToolUI } from '@geomira/editor/tools';
import { ownUI } from '@geomira/editor/own-tool';
import type { OwnedTool } from '@geomira/editor/tool-library';
import { ToolIcon } from './icons';
import { OwnIcon } from './MyTools';
import { toolPlace, type SearchHit } from './tool-search';

/** A tool hit (ADR-0089): its icon, label, where it sits and its key, the name matched, its text form. */
function ToolHit({ tool, value, also }: { tool: ToolUI; value?: string; also?: string }) {
  const form = toolForm(tool);
  return (
    <>
      <span className="hit-icon" aria-hidden="true">
        <ToolIcon tool={tool.id} />
      </span>
      <span className="hit-body">
        <strong>
          {tool.label}
          {value === undefined ? '' : ` X(${value})`}
        </strong>
        <span className="hit-place">{toolPlace(tool)}</span>
        {also !== undefined && <span className="hit-also">{also}</span>}
        <span className="hit-help">{tool.help}</span>
        {form !== undefined && <code className="hit-form">{form}</code>}
      </span>
    </>
  );
}

/** A recipe hit: its definition and its steps in order, each with its tool and picks. */
function RecipeHit({ recipe }: { recipe: Recipe }) {
  return (
    <>
      <span className="hit-icon hit-recipe" aria-hidden="true">
        ≡
      </span>
      <span className="hit-body">
        <strong>{recipe.title}</strong>
        <span className="hit-place">Recipe · {recipe.steps.length} steps</span>
        <span className="hit-help">{recipe.summary}</span>
        <ol className="hit-steps">
          {recipe.steps.map((step, i) => (
            <li key={i}>
              <b>{toolUI(step.tool)?.label ?? step.tool}</b>: {step.picks}
            </li>
          ))}
        </ol>
      </span>
    </>
  );
}

function DiscoveryHit({ action }: { action: DiscoveryAction }) {
  return (
    <>
      <span className="hit-icon" aria-hidden="true">
        <DiscoveryIcon job={action.id} />
      </span>
      <span className="hit-body">
        <strong>{action.label}</strong>
        <span className="hit-place">Objects → Claims</span>
        <span className="hit-help">{action.help}</span>
        <code className="hit-form">{action.id}</code>
      </span>
    </>
  );
}

function OwnHit({ tool }: { tool: OwnedTool }) {
  const ui = ownUI(tool.def);
  return (
    <>
      <OwnIcon name={tool.def.name} />
      <span className="hit-body">
        <strong>{tool.def.name}</strong>
        <span className="hit-place">My tools</span>
        <span className="hit-help">{ui.help}</span>
        <code className="hit-form">{toolForm(ui)}</code>
      </span>
    </>
  );
}

function hitView(hit: SearchHit) {
  switch (hit.kind) {
    case 'command':
      return {
        key: hit.command,
        content: (
          <>
            <span className="hit-icon" aria-hidden="true">
              <ToolIcon tool="polygon" />
            </span>
            <span className="hit-body">
              <strong>{hit.title}</strong>
              <span className="hit-place">Edit in command bar</span>
              <code className="hit-form">{hit.command}</code>
            </span>
          </>
        ),
      };
    case 'discovery':
      return { key: `discovery-${hit.action.id}`, content: <DiscoveryHit action={hit.action} /> };
    case 'own':
      return { key: `own-${hit.tool.def.name}`, content: <OwnHit tool={hit.tool} /> };
    case 'recipe':
      return { key: `recipe-${hit.recipe.id}`, content: <RecipeHit recipe={hit.recipe} /> };
    case 'tool':
      return { key: `${hit.tool.id}-${hit.value ?? ''}`, content: <ToolHit {...hit} /> };
    default:
      return assertNever(hit, 'search result');
  }
}

/** The result list under the search field: recent tools, or the hits for the query. */
/** What the results list reads from the search box's state (kept here so the two files do not import each other). */
export interface SearchView {
  readonly query: string;
  readonly open: boolean;
  readonly index: number;
  readonly hits: readonly SearchHit[];
  readonly choose: (hit: SearchHit) => void;
}

export function Results({ search: s }: { search: SearchView }) {
  const active = useRef<HTMLLIElement>(null);
  useLayoutEffect(() => {
    active.current?.scrollIntoView({ block: 'nearest' });
  }, [s.index]);
  if (!s.open || (!s.query.trim() && s.hits.length === 0)) return null;
  return (
    <div className="tool-results">
      <div role="status" aria-label="Tool search results">
        {!s.query.trim()
          ? 'Recent tools'
          : s.hits.length === 0
            ? 'No tools match. Try a name such as midpoint or circle.'
            : `${String(s.hits.length)} ${s.hits.length === 1 ? 'match' : 'matches'}`}
      </div>
      <ul
        id="tool-search-list"
        role="listbox"
        aria-label={s.query.trim() ? 'Matching tools' : 'Recent tools'}
      >
        {s.hits.map((hit, i) => {
          const { key, content } = hitView(hit);
          return (
            <li
              key={key}
              ref={i === s.index ? active : undefined}
              id={`tool-result-${String(i)}`}
              role="option"
              aria-selected={i === s.index}
              onMouseDown={(e) => {
                e.preventDefault();
              }}
              onClick={() => {
                s.choose(hit);
              }}
            >
              {content}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
