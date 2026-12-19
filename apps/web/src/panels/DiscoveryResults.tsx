/** ADR-0114. Keep the engine's order and identities, folding standard results by base triangle. */
import { memo, useMemo, useState } from 'react';
import { grouped } from '@geomira/discovery/text';
import type { FoundFact } from '@geomira/discovery/types';
import { reportable } from '../discovery-actions';
import { ConfigurationTag, FactCard, type ResultProps } from './DiscoveryFacts';
import { HiddenFacts, HiddenFilter } from './DiscoveryHidden';
import { Inspections, PAGE_SIZE } from './discovery-inspection';
import { identificationText, tierOf, triangleText } from './discovery-text';

interface Row {
  readonly fact: FoundFact;
  readonly consequences?: Inspections;
}

interface Fold {
  readonly title: string;
  readonly names: Set<string>;
  readonly members: Row[];
}

/** Use the original index for inspection, even after adjacent members are folded. */
function group({ store, run, discovery }: ResultProps) {
  const source = { store, run, discovery };
  const construction = new Inspections(source, 'construction');
  const regular: Row[] = [];
  const folds = new Map<string, Fold>();
  let consequences = 0;
  for (const [owner, fact] of run.result.facts.entries()) {
    if (!reportable(run.result, fact)) continue;
    const count = fact.consequences?.count ?? 0;
    consequences += count;
    const row = count ? { fact, consequences: new Inspections(source, owner) } : { fact };
    if (tierOf(fact) !== 4) {
      regular.push(row);
      continue;
    }
    const t = fact.standard?.triangle;
    const name = fact.standard?.name ?? fact.tag?.name;
    const key = t ? [...t].sort((a, b) => a - b).join(',') : (name ?? 'standard');
    const title = t ? 'Standard facts of triangle ' + triangleText(run.doc, t) : 'Standard facts';
    const fold = folds.get(key) ?? { title, names: new Set<string>(), members: [] };
    if (name) fold.names.add(name);
    fold.members.push(row);
    folds.set(key, fold);
  }
  regular.sort((a, b) => tierOf(a.fact) - tierOf(b.fact));
  return { regular, folds, construction, consequences };
}

/** Preserve order and owner indices. Join adjacent placements, unfinished
 * comparisons or readings of the same point. A lone identification stays open. */
function adjacent(rows: Row[]): (Row | Row[])[] {
  const groups: (Row | Row[])[] = [];
  for (const row of rows) {
    const last = groups.at(-1);
    const prior = Array.isArray(last) ? last[0] : last;
    const id = row.fact.identification;
    if (row.fact.rankingIncomplete) {
      if (Array.isArray(last) && prior?.fact.rankingIncomplete) last.push(row);
      else groups.push([row]);
    } else if (row.fact.carrierKnown && tierOf(row.fact) === 1) {
      if (Array.isArray(last) && prior?.fact.carrierKnown) last.push(row);
      else groups.push([row]);
    } else if (id && id.point === prior?.fact.identification?.point) {
      if (Array.isArray(last)) last.push(row);
      else groups.splice(-1, 1, [prior, row]);
    } else groups.push(row);
  }
  return groups;
}

function Member({ row, ...props }: ResultProps & { row: Row }) {
  return (
    <FactCard {...props} fact={row.fact}>
      {row.consequences && <HiddenFacts {...props} book={row.consequences} />}
    </FactCard>
  );
}

/** No nested cards, step lists or inspection work until the group opens. */
function FactGroup({ rows, fold, ...props }: ResultProps & { rows: Row[]; fold?: Fold }) {
  const [open, setOpen] = useState(false);
  const count = rows.length;
  const point = rows[0]?.fact.identification;
  const partial = rows[0]?.fact.rankingIncomplete;
  const kind = fold ? 'standard' : point ? 'point' : partial ? 'partial' : 'range';
  return (
    <li>
      <details
        className={kind + '-facts'}
        onToggle={(e) => {
          if (e.currentTarget === e.target) setOpen(e.currentTarget.open);
        }}
      >
        <summary>
          {fold ? (
            <>
              Tier 4 · {fold.title} ({grouped(count)} {count === 1 ? 'fact' : 'facts'})
              <span className="configuration-names">
                <ConfigurationTag /> {[...fold.names].join(', ')}
              </span>
            </>
          ) : point ? (
            <>
              Tier 3 · Identifications ({grouped(count)}) <ConfigurationTag />
              {rows.map(
                ({ fact }) =>
                  fact.identification && (
                    <span className="configuration-names" key={fact.key}>
                      {identificationText(props.run.doc, fact.identification)}
                    </span>
                  ),
              )}
            </>
          ) : partial ? (
            <>
              Ranking incomplete ({grouped(count)})
              <span className="configuration-names">
                The time limit interrupted ranking. These checked facts may include routine steps.
              </span>
            </>
          ) : (
            <>Tier 1 · Positions on segments, rays and arcs ({grouped(count)})</>
          )}
        </summary>
        {open && (
          <ul className={kind + '-members'}>
            {rows.map((row) => (
              <Member key={row.fact.key} {...props} row={row} />
            ))}
          </ul>
        )}
      </details>
    </li>
  );
}

/** Ignore changes to hover, other searches and drawing styles when rendering the list. */
export const DiscoveryResults = memo(function DiscoveryResults(props: ResultProps) {
  const { regular, folds, construction, consequences } = useMemo(
    () => group(props),
    [props.run, props.store, props.discovery],
  );
  return (
    <>
      {regular.length + folds.size === 0 ? (
        <p className="empty">No fact beyond the construction was confirmed.</p>
      ) : (
        <ul className="fact-list" aria-label="Facts">
          {adjacent(regular).map((row) =>
            Array.isArray(row) ? (
              <FactGroup key={'group ' + (row[0]?.fact.key ?? '')} {...props} rows={row} />
            ) : (
              <Member key={row.fact.key} {...props} row={row} />
            ),
          )}
          {[...folds].map(([key, fold]) => (
            <FactGroup key={key} {...props} fold={fold} rows={fold.members} />
          ))}
        </ul>
      )}
      {consequences + construction.count > 0 && (
        <div className="hidden-overview">
          <div className="fact-tier">Tier 5 · Hidden</div>
          {consequences > 0 && (
            <p>
              {grouped(consequences)} {consequences === 1 ? 'consequence is' : 'consequences are'}{' '}
              listed under the findings above.
            </p>
          )}
          {consequences + construction.count > PAGE_SIZE && <HiddenFilter {...props} />}
          <HiddenFacts {...props} book={construction} construction />
        </div>
      )}
    </>
  );
});
