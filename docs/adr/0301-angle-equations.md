# ADR-0301 Compare scaled ordinary angles with degree offsets

## Context

The incenter identity `∠BIC = 90° + ∠BAC/2` relates two ordinary
angles. A directed angle modulo 180° would also accept 270° in place of 90°.
A single ordinary angle sum or difference cannot encode the factor 1/2.

## Decision

Allow up to two terms per side, with two ordinary angles in all. Terms are
degree offsets or angles with nonzero rational coefficients and divisors.
Normalize with exact arithmetic to `α = k·β + θ°`. Each angle uses three
points. Keep the previous representations of simple angle equalities, sums,
differences and fixed angles.

Register `angle_linear(A, B, C, D, E, F, k, θ)`. The angle at B equals
k times the angle at E plus θ degrees. Read each angle in [0°, 180°] using
the dot product and absolute cross product. Require all four arms to have
distinct endpoints. Never evaluate atan2 at (0, 0). The floating residual
is the absolute difference in radians with no wrapping or change to the
noise floor. Exact evaluation uses the field's degree atan2 where available
and reports inexact otherwise. The polynomial list is unchanged.

## Alternatives

Squaring or folding the relation can admit a supplementary angle. Evaluating
rounded text or solving for cosine alone can lose the sign or degree offset.

## Consequences

The finder lists this kind among the relations requiring user input. It does
not guess arbitrary factors or offsets. The registry, finder omission list,
first-look scan and notation tests include the new entry. The first look
omits 13 kinds instead of 12, leaving the searched kinds and their budgets
unchanged. All earlier entries remain. The list in [Discovery](../discovery.md)
includes a parseable example.

The internal Claim tool previously assumed a single numeric argument.
It now accepts two for this kind only. One field supplies a nonzero
factor k (default 1/2) and the second supplies a degree offset θ (default
90). Repeated picks allow the triangles to share vertices. Both entries
remain editable through the last pick and retain their values independently.
The registry test still checks one literal at most for every older kind
and requires exactly two and two labelled fields here. Public builds
continue to accept the equation through Text and the command bar.
Noncanonical literals in explicit calls keep their spelling. A new worked
manual example checks the incenter identity alongside a parallel and a
scaled length in the editor.
