# ADR-0275 • Workspace: menus, phone and tablet layouts, selection bar, objects, palette

## Context

After a review of the interface the maintainer asked for eight changes. Two are in
[ADR-0274](0274-claim-mark-colours-and-labels-off-strokes.md). This record holds the other six.
It changes parts of ADR-0074, ADR-0078, ADR-0080, ADR-0081 (header and zoom), ADR-0060 (selection
bar and object rows), ADR-0089 and ADR-0091 (tool card, quick bar, palette).

## Decision

### Menus and header

1. **Restore previous figure** is in the file menu, with the other ways to open a figure.
   **Share** has its own button. On a phone it stays in the Export menu, since the row is full.
   View no longer repeats the zoom and panel actions that have buttons.
2. Zoom out, Zoom in and Fit are at the right end of the strip under the drawing. They are not
   over the drawing, where they would hide points and take clicks (ADR-0074).

### Phone and tablet

3. Up to 760 px the header is one row (two below 350 px). The tool search is a button beside the
   command bar and opens over it. Names of the buttons do not change.
4. On a phone at least 648 px high, the panels are a sheet that rises over the lower part of the
   page, and the page does not scroll. Lower screens keep the scrolling page of ADR-0074.
5. From 761 to 1023 px the page starts with the panels closed. Opening them lasts for the visit
   and does not change the stored choice of wider windows.

### Auto-fit

6. When a new point lands outside the canvas, the figure is fitted, as long as the view is the
   one a new drawing starts with or the one a fit gave. A pan or a zoom makes the view the
   user's until the next Fit. A document with a stored view is never refitted. When Undo or a
   deletion gives the figure from before such a refit, the view from before it comes back.
7. A point is left off screen if showing it would shrink the figure below 1/6 of its size or
   move the view by more than six canvases. A nearly parallel pair of lines should not reduce
   the drawing to a dot.
8. On a phone a fitted figure is fitted again when a panel changes the canvas height. Closing
   the panel gives back the view from before if no object changed.

### Selection bar

9. With the Move tool the bar is beside the selection. It is inside the canvas, never over a
   drawn point, and takes the free place that hides the fewest strokes. Without a free place, on
   a phone, in Pan mode or with another tool, it is in the strip as before. It is hidden during
   a drag.
10. The bar sets the colour and the line style of everything selected, each as one undo step.
    An inherited value is not written again. **Use in…** lists the tools that take the selection
    as their first picks and then wait. It runs the feed of ADR-0064, so it cannot disagree with
    choosing the tool.

### Objects panel

11. A row is one line: a mark with the object's shape and colour, its name, a sign if the Move
    tool can drag it, its definition and the eye. The kind is the mark's accessible name. A
    second line appears only for a reason or a remark (undefined, hidden, image).
12. From eight objects there is a search field. Hovering or focusing a row rings the object and
    the objects its definition names on the canvas.

### Palette

13. **Show names** gives each tool its name beside its icon. The choice is a workspace
    preference. A phone keeps the icons.
14. The quick bar has two headings, **Pinned** and **Recent**.
15. The tool card shows where to click on a small sample figure, in order, and the result. The
    tool itself is run on the sample (`editor/tool-demo.ts`), so the picture cannot differ from
    what the tool does. It plays twice, then stays still. With reduced motion it does not play.
    Tools whose result is not drawn or that need a special position have words only.

## Consequences

- Frozen browser tests that looked for the zoom buttons in the header, Restore in the Export
  menu, or open panels on a tablet follow the new places. No assertion about geometry, storage
  or accessibility was removed. STATUS lists the files.
- The screenshot baselines of the public workspace change.

## Alternatives

- Zoom buttons floating over the drawing: they hide points and block picks.
- A floating bar during construction tools: it would sit where the next pick is made.
- Hand-drawn hints for each tool: they could disagree with the tool after a change.
