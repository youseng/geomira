# ADR-0274 • Claim marks show how the claim stands; labels keep off strokes

## Context

The maintainer asked for both changes after a review of the interface.

- [ADR-0093](0093-visible-claim-annotations.md) draws every claim's marks in
  red, whether the claim holds or not. Red reads as an error, so a figure
  whose claims all hold looked wrong.
- [ADR-0010](0010-scene.md) places an automatic point label by the curves that
  pass through its point. A line passing near the point can still run through
  the text. In the Euler line example the label A sat on that line.

## Decision

1. A mark's colour says how its claim stands in the current figure.
   - Holds, or not judged yet: a neutral accent, first a blue. Every fourth
     claim of a family takes the next of four accents, as before, because
     equal arcs or ticks in one colour would state one equality.
   - Fails: red and dotted. The dots carry the difference without colour.
   - Undefined: grey and dotted.
   - Tick marks are too short to dot. The segment under them is dotted.
2. The accent alone is not a verdict. The Objects panel and the notices still
   say True, False or Undefined.
3. The verdicts come from the worker of ADR-0093. During a drag they trail by
   about a frame. Until the next one arrives, a mark keeps the last verdict of
   the same statement in the same opened document.
4. The colouring is a function of the scene and the verdicts
   (`scene/claim-colour.ts`). `buildScene` itself stays independent of truth.
   Exports and handout diagrams pass the verdicts of their own figure and
   match the canvas.
5. An automatic point label takes the first direction, in the rank order of
   ADR-0010, that is at least 20° from the curves through its point, overlaps
   no earlier label, and has no stroke running under its estimated box. A
   stroke may graze the box by 2 px, since letters do not fill it. If every
   direction is crossed, the rule of note C of Run 8b decides as before.
   Claim marks are not avoided, so adding a claim never moves a label.

## Consequences

The golden export files and the canvas reference images change in label
positions and mark colours only. Tests measure the labels against strokes
sampled without the clipping code, including random segments and circles.

## Alternatives

- Green for a claim that holds. Green and red differ only by hue for many
  readers, and green suggests a general theorem.
- Hiding the marks of a claim that holds. They are the figure's notation.
- Free label angles instead of eight. Labels would creep during a drag.
