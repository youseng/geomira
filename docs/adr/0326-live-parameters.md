# ADR-0326 · Adjust free parameters in Objects and Present

## Context

Several lessons ask a teacher to vary a number. Editing a parameter in Text
interrupts the lesson. Some values inside a declared range remove intersections.
For example, in EGMO 2017 P1 at θ = 45°, the line misses both side segments.
Q, R and their midpoint N disappear along with AN and CN on the final view.
The public board removes diagnostics by design (ADR-0283).

## Decision

- Offer a slider and exact field for an unlocked, named `param` with a literal
  third argument. Keep both bound expressions. Interpolate over 1,000 intervals
  using rational arithmetic. Validate typed integers, decimals and fractions
  against the interval and the ordinary evaluator. Keep the construction intact
  when the input is invalid.
- Route the change through the editor's guarded redefinition and live history
  (ADR-0063). One slider gesture takes one Undo. Reset uses the earliest value
  with the same bound expressions in the available history. Reopening or
  replacing the definition establishes a new starting value.
- Add a dedicated action to the disposable Present session. Only parameters
  visible in the current view are eligible. The control resets to the value
  on entering Present. The board's Reset command restores the entire starting
  figure. No action changes the authoring document or its history.
- Inspect unavailable objects before clearing diagnostics. Warn in Layers
  for incomplete views and on the confirmed private screen. An image layer
  automatically includes the inversion center, whose inverse is always at
  infinity. Omit that expected case from the warning count. Still report
  explicitly requested inverses and ambiguous results near the center.
  Keep diagnostics and controls out of the projector frame (ADR-0287).

## Consequences

Current labels, claims and portable files follow editor changes through the
existing evaluation path. A valid parameter can leave other objects undefined.
The author can return to a working value without losing other changes.

## Alternatives

Clamping to the nearest working diagram would hide intentional degeneracies
and change the chosen input as a figure moves. Replacing a computed third
argument with a literal would silently break its dependencies.
