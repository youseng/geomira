# ADR-0325 • Keep classroom handouts, images and imported intersections faithful

## Context

Editing a question and a hidden answer together moved the split through the answer.
A PNG of the question could also carry the complete construction. An extra space
after `\frac` turned a half into `/12` in an exported text box. A GeoGebra secant
lost one of its two intersections after a drag through tangency.

## Decision

- Extend [ADR-0318](0318-handout-layout.md) to cover hidden and omitted fragments
  within a Markdown part. Use the same unchanged prefix and suffix for privacy
  checks and mapping the split. If a rewrite spans a visible fragment boundary
  in a partly excluded part, hide the part for review. Also hold insertions
  directly at the start of a visible fragment after a possible hidden prefix.
  Preserve the original Markdown and the layout's undo and save behavior.
- Keep [ADR-0014](0014-export.md)'s default PNG construction metadata. Offer
  **Image only** to omit it for this export. Preserve the pixels and pHYs
  resolution. The ordinary copy embeds the drawing after stripping view
  notes, without write-up or handout data.
- In [text boxes](0085-text-boxes.md), skip spaces before mandatory arguments
  and scripts. In TeX output, check repeated scripts across spaces, including
  after primes. Keep the conservative command and argument checks. Report
  plain text formulas by box in SVG and PNG, and when TikZ or Asymptote
  falls back to plain text. Keep typeset handout boxes separate from the SVG.
- When the [GeoGebra importer](0317-geogebra-import.md) can identify a shared
  point B by construction, use `other(B)` and `near(B)` for the two roots.
  If the distance comparison in `near(B)` is ambiguous, compute the first
  root from its sibling with a second `other` selector. Keep this alternative
  in `otherwise` so the shared endpoint stays on a ray or segment even when
  the other root moves outside its range. Use signed selectors
  when no shared point is known. Among candidates within the import tolerance,
  prefer the point closest to the saved coordinates. A distant point can make
  that tolerance wider than the gap between intersections.
  If a pair was saved at tangency, give the outputs complementary selectors
  in file order. Check each selector against its own saved point as usual.
  The import report names the coincident points so the user can check their
  order after dragging.

## Consequences and alternatives

The teacher may need to re-enable a question after editing across a split.
Guessing where to end it can disclose the answer. Dropping PNG metadata from
every download would remove an existing way to recover the drawing. Rendering
arbitrary formula source as raw TeX could break compilation. Fixed coordinates
for an imported root would stop tracking its inputs as the figure moves.
