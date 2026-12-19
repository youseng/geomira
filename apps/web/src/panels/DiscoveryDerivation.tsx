/** ADR-0114. Render only requested steps and the displayed facts actually used. */
import { memo, useMemo, useState } from 'react';
import { grouped } from '@geomira/discovery/text';
import type { DerivationStep, FindResult } from '@geomira/discovery/types';
import type { DoneRun } from '../discovery-runs';
import type { Finding } from './discovery-text';
import { TraceText } from './discovery-trace';

interface Props {
  readonly fact: Finding;
  readonly run: DoneRun<FindResult>;
}

const STEP_BATCH = 64;

function Premises({ fact, run, text }: Props & { text: TraceText }) {
  // The legacy hidden list's parents are the whole prefix, not the witness's inputs.
  const used = fact.derivation?.parents ?? fact.standard?.parents;
  if (used?.length)
    return (
      <>
        <p>Uses these findings</p>
        <ul className="derivation-parents">
          {used.map((key) => (
            <li key={key}>{text.show(key)}</li>
          ))}
        </ul>
      </>
    );
  if (used) return <p>From the construction.</p>;
  if ('inspection' in fact && fact.inspection.owner !== 'construction') {
    const owner = run.result.facts[fact.inspection.owner];
    if (owner) return <p>Listed under {text.show(owner.key)}</p>;
  }
  return null;
}

interface StepProps {
  readonly text: TraceText;
  readonly step: DerivationStep;
  readonly index: number;
}

const Step = memo(function Step({ text, step, index }: StepProps) {
  const inputs = text.inputText(step, index);
  return (
    <li>
      <strong>{step.rule}</strong>
      {inputs && <div className="step-inputs">{inputs}</div>}
      <div className="step-output">{text.outputText(step)}</div>
    </li>
  );
});

function Notation({ steps }: { steps: readonly DerivationStep[] }) {
  const uses = (key: RegExp) => steps.some((s) => key.test(s.output));
  return (
    <>
      {uses(/(^|carrier\()on\(/u) && (
        <p className="derivation-key">
          The carrier is the whole line or curve, without range limits.
        </p>
      )}
      {uses(/^orientation\(/u) && (
        <p className="derivation-key">
          For orientation(A, B, C), the shorter turn from BA to BC has sign 1 counterclockwise and
          −1 clockwise. Moving a point can change the sign.
        </p>
      )}
      {uses(/ ≡ /u) && (
        <p className="derivation-key">
          d is direction modulo 180°.
          {uses(/·t:/u) && ' On a circle c, twice t(P, c) is the direction from its center to P.'}
          {uses(/·phi:/u) && ' A similarity sends d to d + φ. An anti-similarity sends d to φ − d.'}
          {uses(/·(alpha|psi):/u) &&
            ' For images X → Y → Z with fixed point P, α = d(XY) − d(PX) and ψ = d(YZ) − d(XZ).'}
        </p>
      )}
    </>
  );
}

export function Replay({ run, fact }: Props) {
  const text = useMemo(() => new TraceText(run.doc, run.result, fact), [run, fact]);
  const [limit, setLimit] = useState(STEP_BATCH);
  const steps = fact.derivation?.steps ?? [];
  const more = Math.min(STEP_BATCH, steps.length - limit);
  return (
    <>
      <Premises run={run} fact={fact} text={text} />
      <Notation steps={steps} />
      {steps.length > 0 && (
        <ol className="derivation-steps">
          {steps.slice(0, limit).map((step, index) => (
            <Step key={index} text={text} step={step} index={index} />
          ))}
        </ol>
      )}
      {more > 0 && (
        <button
          type="button"
          onClick={() => {
            setLimit(limit + more);
          }}
        >
          Show next {grouped(more)} {more === 1 ? 'step' : 'steps'}
        </button>
      )}
    </>
  );
}

export function DerivationView({ fact, run }: Props) {
  const [open, setOpen] = useState(false);
  const count = fact.derivation?.steps.length ?? 0;
  const uses = fact.derivation?.parents.length ?? fact.standard?.parents.length ?? 0;
  const child = 'inspection' in fact && fact.inspection.owner !== 'construction';
  if (!count && !uses && !child) return null;
  return (
    <details
      className="fact-derivation"
      onToggle={(e) => {
        setOpen(e.currentTarget.open);
      }}
    >
      <summary>
        Derivation{count > 0 && ` · ${grouped(count)} ${count === 1 ? 'step' : 'steps'}`}
      </summary>
      {open && <Replay run={run} fact={fact} />}
    </details>
  );
}
