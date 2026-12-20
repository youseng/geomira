# ADR-0179 • Check mirrored data and false substitutions independently

## Context

Independent review of the geometry in seven entries found no false
implications, and identified two gaps in the committed checks.
Multiplying both coordinates by a negative scalar turns the figure by
180° and preserves orientation. Also, testing a theorem's conclusion
alone does not exercise how the conclusion is used as a premise.

## Decision

- Retain all existing tests. In the
  [signed power cases](../../packages/discovery/test/secant-contact.test.ts)
  vary the secant angle and ratio and change one sign independently.
  Test both circles, and same and opposite rays, exactly. Also vary one
  sign in the [parallel through a midpoint](../../packages/discovery/test/midpoint-definitions.test.ts).
- Exercise [nine-point radii](../../packages/discovery/test/ninepoint-auxiliary.test.ts)
  with four local samples each using the mod-p rung. Keep the extra
  midpoint inside the tested expression. Give that same midpoint a
  name in the subsequent closure check.
- Feed the nine-point equations and the [equilateral triangle equations](../../packages/discovery/test/rotation-incidence.test.ts)
  to separate fresh closures. Test single-argument substitutions
  against the claim evaluator. Require that every false variant that was
  evaluated has no supporting deduction.

## Consequences

These are additional property checks. They do not change production
code, the drawing model, the claim language or the benchmark. The
independent review and the finite checks do not warrant a guarantee
for every possible input.

## Alternatives

Reversing the order of the terms in an equality exercises the registry's
symmetries. It does not exercise a change of orientation in the input.
