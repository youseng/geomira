# ADR-0273 • Fixes from the check before the public release

## Context

A search for faults the suites do not cover found these, each reproduced
before it was changed.

- A label `\constructor` read the symbol table through its prototype. The
  layout then threw while the canvas was drawn. Only the side panel had an
  error boundary, so a share link of 97 characters opened a blank page. The
  style word `@constructor` made the parser throw in the same way.
- `plainMath` read the content of `\sqrt` twice at every level. A link of
  about 200 characters could occupy the page for minutes. Thousands of
  nested groups overflowed the stack.
- Removing a point satisfying a condition ([ADR-0087](0087-point-satisfying-a-condition.md))
  left its private helpers. The Objects panel does not list them, and their
  names refused the same point entered again.
- Renaming the first solution left the family name as its label.
- `X_200`, the example in the README, was drawn as X with a subscript 2
  followed by 00. [ADR-0010](0010-scene.md) decision 9 says that the label
  grammar covers every name of SPEC §11.2, which allows several digits.
- A formula such as `x^\ldots` was written to TeX as typed and did not
  compile. A dashed polygon named `i` met the loop variable of the
  Asymptote export.
- `tangent(k, w, …)` and `tangent_point(k, w, …)` with a conic close to a
  parabola as `k` could give a line that touches neither curve, or no line.
  [ADR-0045](0045-common-tangents-and-similitude-centres.md) decision 5 centres the dual figure at
  a focus of `k`, and the first focus was always taken. Near a parabola that
  one can be very far from the figure, where the computation loses its
  digits. About one random conic in a thousand was affected, and 107 of 400
  conics made from points near a parabola.

## Decision

- Tables keyed by typed words are read with `Object.hasOwn`.
- `plainMath` reads each group once. Groups nested deeper than 100 levels
  are kept as written, and such a formula is exported as text.
- `dependents` also returns the helpers released by a removal
  (`condition/release.ts`): the branch of each removed solution and, once no
  solution that was ever seen remains, the unseen ones and the regions. A
  helper that something else refers to stays. A locus requested with
  **Show locus** stays, because it is listed and can be removed itself.
- Renaming a solution whose label is the family name drops that label.
- In a label, `_` followed by digits takes all of them as the subscript.
  Letters, braces and `^` are unchanged.
- As a bare script, a command that TeX expands to several tokens is not
  accepted as TeX. Each accepted symbol was compiled with pdflatex.
- The Asymptote loop over the edges of a polygon named `i` counts with
  `gm_i`. Every other export is unchanged.
- The dual figure of the common tangents is centred at the focus nearest to
  the curve: its known point, or the vertex that conic ∩ conic uses when it
  has none. This amends ADR-0045 decision 5. Every line was compared with an
  independent scan over all directions, in both orders of the curves.
- The canvas has its own error boundary. It draws again at the next
  document, so correcting the text or opening another figure recovers.

## Consequences

A saved figure with a label such as `A_12` is now drawn with the subscript 12. Write `A_{1}2` for the previous reading. The file format is unchanged.
Undo restores a removed point with its helpers, in one step.

The boundary covers errors in layout and drawing. An error while the scene
is built from the document still stops the page.

## Alternatives

Reading names and typed labels with two grammars would keep `A_12` typed as
a label unchanged, but the same text would then be drawn in two ways.
Checking each common tangent afterwards would turn a wrong line into an
Undefined one but would not find the missing line.
Choosing free helper names would let the point be entered again but would
leave unlisted objects in the file.
