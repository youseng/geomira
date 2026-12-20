/** The same checked statement, evidence and edit in all five tiers (ADR-0114). */
import './discovery-results.css';
import { memo, useEffect, useId, type ReactNode } from 'react';
import type { FindResult } from '@geomira/discovery/types';
import type { EditorState } from '@geomira/editor/state';
import type { Document } from '@geomira/kernel/document';
import { addFact, hasFact, reportable } from '../discovery-actions';
import type { DiscoveryRuns, DoneRun } from '../discovery-runs';
import { MathText } from '../MathText';
import { DerivationView } from './DiscoveryDerivation';
import type { EditorStore } from '../store';
import {
  claimNote,
  factText,
  type Finding,
  foundText,
  identificationText,
  reasonText,
  tierLabel,
  tierOf,
} from './discovery-text';

export { factText, foundText } from './discovery-text';

export function ConfigurationTag() {
  return <span className="configuration-tag">Configuration</span>;
}

export interface DiscoveryProps {
  readonly store: EditorStore;
  readonly state: EditorState;
  readonly discovery: DiscoveryRuns;
}

export interface ResultProps {
  readonly store: EditorStore;
  readonly discovery: DiscoveryRuns;
  readonly run: DoneRun<FindResult>;
  readonly fresh: boolean;
  readonly claims: Document['claims'];
}

interface CardProps extends ResultProps {
  readonly fact: Finding;
  readonly children?: ReactNode;
}

/** One readable statement and the literal text of each claim the button adds. */
function Statement({ doc, fact, label }: { doc: Document; fact: Finding; label: string }) {
  const id = fact.identification;
  const text = id ? identificationText(doc, id) : foundText(doc, fact);
  if (fact.chain && fact.focusLinks && !id && !fact.standard) {
    const indices = new Set(fact.focusLinks);
    const chain = fact.chain.filter((_, i) => indices.has(i));
    if (chain.length && chain.length < fact.chain.length)
      return (
        <>
          <div id={label} className="card-head">
            <MathText text={foundText(doc, { ...fact, chain })} />
          </div>
          <details className="fact-links">
            <summary>All {fact.chain.length} claims</summary>
            <MathText text={text} />
            <div className="fact-claim">
              {fact.chain.map((link) => (
                <code key={link.key}>claim {factText(doc, link)}</code>
              ))}
            </div>
          </details>
        </>
      );
  }
  const separate = id || fact.chain || /[_'*]/u.test(text);
  return (
    <>
      {separate && (
        <div id={label} className={id ? 'card-head fact-reason' : 'card-head'}>
          <MathText text={text} />
        </div>
      )}
      <div
        id={separate ? undefined : label}
        className={separate ? 'fact-claim' : 'card-head fact-claim'}
      >
        {(fact.chain ?? [fact]).map((link) => (
          <code key={link.key}>claim {factText(doc, link)}</code>
        ))}
      </div>
    </>
  );
}

/** ADR-0255. The configuration name itself explains the label. */
function Tier({ fact }: { fact: Finding }) {
  const tier = tierOf(fact);
  const name = fact.standard?.name ?? fact.tag?.name;
  const configuration = tier === 3 || tier === 4 || (tier !== 5 && name !== undefined);
  return (
    <div className="fact-tier">
      Tier {tier} · {tierLabel(fact)}
      {configuration && <ConfigurationTag />}
      {configuration && name && (
        <>
          {' '}
          <strong className="fact-reason">{name}</strong>
        </>
      )}
    </div>
  );
}

function Evidence({ fact, run, fresh }: CardProps) {
  const note = claimNote(run.doc, fact);
  const reason = reasonText(fact, run.result.stopped);
  const current = fact.verdict.current;
  return (
    <>
      {reason && <p className="fact-reason">{reason}</p>}
      {note && <p className="fact-current">{note}</p>}
      <p className={fresh ? 'verdict-line tone-ok' : 'verdict-line muted'}>
        {fresh ? 'holds in this configuration' : 'held in the earlier figure'} ({fact.rungs})
      </p>
      {current?.value === 'true' && !fact.chain && !fact.rungs.startsWith(current.rung + ',') && (
        <p className="fact-current">
          {fresh ? 'Drawing' : 'Earlier drawing'} · {current.rung}
        </p>
      )}
    </>
  );
}

/** Keep nested consequences outside the parent's hover and focus handlers. */
export const FactCard = memo(function FactCard(props: CardProps) {
  const { discovery, fact, fresh, run } = props;
  const label = useId();
  const ring = () => {
    if (fresh && discovery.fresh(run, props.store.current().doc))
      discovery.highlight(fact.objects, run.request);
  };
  const clear = () => {
    if (discovery.getCanvas().highlight === fact.objects) discovery.highlight([], run.request);
  };
  useEffect(() => clear, [discovery, fact, run]);
  if (!reportable(run.result, fact)) return null;
  const added = hasFact(props, fact);
  return (
    <li className="card fact" data-fact={fact.key} data-tier={tierOf(fact)}>
      <div
        className="fact-body"
        role="group"
        aria-labelledby={label}
        tabIndex={fresh && added ? 0 : -1}
        onMouseEnter={ring}
        onMouseLeave={clear}
        onFocus={ring}
        onBlur={clear}
      >
        <Tier fact={fact} />
        <Statement doc={run.doc} fact={fact} label={label} />
        <Evidence {...props} />
        <DerivationView fact={fact} run={run} />
        <button
          type="button"
          aria-describedby={label}
          disabled={!fresh || added}
          onClick={(e) => {
            // Keyboard focus would otherwise fall back to the page when Add disables itself.
            if (e.detail === 0 && e.currentTarget.matches(':focus'))
              e.currentTarget.parentElement?.focus({ preventScroll: true });
            addFact(props, fact);
          }}
        >
          {added ? 'Added' : fact.chain === undefined ? 'Add as claim' : 'Add as claims'}
        </button>
      </div>
      {props.children}
    </li>
  );
});
