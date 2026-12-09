import { useLayoutEffect, useRef } from 'react';
import { toolForm } from '@geomira/editor/tool-form';
import type { Recipe, SearchHit } from '@geomira/editor/tool-search';
import { toolUI, type ToolUI } from '@geomira/editor/tools';
import { ToolIcon } from './icons';
import { toolPlace } from './tool-search';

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

function hitKey(hit: SearchHit): string {
  return hit.kind === 'recipe' ? `recipe-${hit.recipe.id}` : `${hit.tool.id}-${hit.value ?? ''}`;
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
        {s.hits.map((hit, i) => (
          <li
            key={hitKey(hit)}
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
            {hit.kind === 'recipe' ? (
              <RecipeHit recipe={hit.recipe} />
            ) : (
              <ToolHit
                tool={hit.tool}
                {...(hit.value === undefined ? {} : { value: hit.value })}
                {...(hit.also === undefined ? {} : { also: hit.also })}
              />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
