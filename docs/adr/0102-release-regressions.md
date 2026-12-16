# ADR-0102 · Numerical checks, saving and figure layout

## Context

The release review found two geometric contradictions. A computed distance ratio for a midpoint could put the first solution quadrillions of units away. Move could accept a limiting circle through three distinct collinear points. Other examples lost recent work on reload, drew adjacent angle values on top of each other or cropped an edited IMO figure when a phone panel opened.

## Decisions

### Conditional ratios

Use the exact rational comparison whenever the expression carries an exact value. This preserves both branches for a literal such as `1.0000000000000002`, even for rational arithmetic whose floating result rounds to one. A measured ratio within 32 machine epsilons of one gives the perpendicular bisector. The external division point depends on the reciprocal of the deviation from one and is unstable within this interval.

The distance between two nearby points can lose more precision when their coordinates are subtracted. For example, the midpoint of `(7.9, 5.1)` and `(8.3, 5.2)` can give a measured ratio of `0.9999999999999906`. Estimate the absolute error by projecting the coordinate rounding along each measured segment. Propagate this estimate through `ratio` and ordinary arithmetic. Only the unit-ratio decision uses this extra allowance, capped at the kernel's dimensionless zero threshold. The actual measurement is unchanged. Use the measured endpoints even when they are unrelated to the foci of the condition.

Older files sometimes assigned the only admissible segment or ray solution to slot 1. Bind the single linear intersection to the primary name in both numeric and exact evaluation.

### Move

For a circle centred at O through a known point Q, compute the signed power of P as `(P − Q) · (P + Q − 2O)`. Normalize using the local chord and figure scale. Bound the radial divisor when the centre recedes, with a rounding allowance for cancelling products on a rotated chord. A candidate also has to pass the kernel's incidence decision during search and after reconstruction. This extends [ADR-0090](0090-move-such-that.md). A straight line remains available through the existing `cline` construction.

### Second intersection

Check the kernel result for `other` before the interactive tool adds an object. When the third pick fails, preserve the two previous picks and the current undo history. A provisional point created by that click is discarded. Tangency retains its double point and a line paired with a conic may still produce a point at infinity. An explicit Text or command construction keeps the existing behavior, including an undefined point that can become valid after a later edit.

### Saving

Register the save during a committed geometry edit. Start it on the next task, coalescing synchronous commands. Keep a drag as one edit and retain the write-up typing delay. Before a normal reload or navigation, request a browser warning when an edit, imported file or previous session still awaits storage, or when a drag, composition, command or Text draft is unfinished. Flush the pending valid document without executing drafts. Clear the share hash on the first edit or after replacing the link with a file. The transaction boundary in [local persistence](../persistence.md) still governs recovery.

The rename layout test needs a pending save between pointer down and pointer up. With the shorter delay, fast machines can finish writing before the first assertion. Hold the IndexedDB connection callback until pointer up, then release it and check that the status returns to Saved locally. The location and click checks remain unchanged.

### Layout

Reserve fixed label positions first. Move colliding automatic angle values outward along their bisectors in 4 px steps within the 100 px manual placement range. Use the shared display list for drawing, hit testing and export. On phones, keep fitting an IMO example after point edits when the canvas resizes. A manually changed viewport takes priority.

## Limits and alternatives

Windows WebKit applied native Undo and Redo to the command field behind a modal even when the application shortcut handler was inactive. Redo could put the previous command into the background field twice. Intercept native undo and redo on a dialog and its non-editing controls. Keep native text editing in the active dialog. The modal safety suite checks both focus and the command buffer.

The measured ratio interval is a numerical policy. A genuinely distinct measurement inside it can be indistinguishable from roundoff. Exact literals retain their distinction. A blanket radius limit would discard valid circles, including the large tilted example in the Move regression tests.

Only a completed transaction guarantees local recovery. A browser can suppress an unload prompt or terminate the page. Unapplied drafts stay in memory. A densely labelled or cropped view may have no free space within reach, in which case the original offset remains available for manual dragging.
