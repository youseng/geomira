# ADR-0101 · Construction icons and a stable tool palette

## Context

The two angle bisectors were hard to distinguish. Adding a recent tool above the
palette shifted the other buttons. A second click on Midpoint could choose
Intersection, and on a phone the selected tool could leave the screen. Choosing
whether to include a write-up had a different targeting problem. The checkbox
filled the width of the Share dialog, so a tap on empty space could toggle it.

## Decision

Give every tool, including Trace, a symbol on the same 24-unit SVG grid. Draw
the givens with the theme's text colour and the result or action in blue. Use
light ink and a lighter blue in dark mode. Both bisectors start from the same
angle. The external one shows the extension of a side and the perpendicular
direction to the internal bisector. Reuse the symbols in search, Quick, tool
cards and selection suggestions. Keep the text labels and keyboard shortcuts.

Measure a directly chosen button before changing tools. During layout, scroll
only the palette by the change in that button's position. The phone strip keeps
both toolbars in one row even in a short workspace. The card opened by holding
or right-clicking a tool offers **Show quick bar** when Quick has items. Focus
the matching item if present, otherwise the first one.

Search recognises phrases such as “tangent at a point” and “trace locus”. The
**Arc midpoint** recipe starts with the perpendicular bisector of a chord.
Intersect it with the circle and choose the point on the desired arc.

In **Share .geo file**, limit the checkbox target to its control and caption.
Keep the default unchecked, provide a 44-pixel-high label and explicitly say
whether the download includes the write-up.

## Consequences

New tool IDs need a symbol in the typed registry. Quick can be above or to the
left of the visible buttons, reachable by scrolling or from the tool card.
Browser tests check actual pointer and touch locations, the colours in both
themes, the angle directions and the write-up in downloaded files. These UI
changes leave the construction format and the saved list of pins intact.

## Alternatives

Permanently reserving room for Quick costs several rows on a small screen.
Scrolling the entire page to a tool can move the canvas. A single colour for
the active tool hides which part of the diagram the tool constructs.
