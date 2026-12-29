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
  point B by construction, try both `other(B)` and `near(B)` against the
  saved coordinates before using signed selectors. This lets the two imported
  intersections stay distinct on either side of tangency.

## Consequences and alternatives

The teacher may need to re-enable a question after editing across a split.
Guessing where to end it can disclose the answer. Dropping PNG metadata from
every download would remove an existing way to recover the drawing. Rendering
arbitrary formula source as raw TeX could break compilation. Fixed coordinates
for an imported root would stop tracking its inputs as the figure moves.
