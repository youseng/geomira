# ADR-0091. The palette by task, larger and foldable; notices that float and hide

## Context

The maintainer found the palette hard to use after ADR-0089. Its buttons were 44 × 34 px with 24 px icons, in a 96 px column, with 9 px key text and 9.5 px headings. The groups followed the kind of object built (Points, Lines, Circles, Centers, Transform), so a solver working on a triangle looked in four groups for the circumcenter, the circumcircle, the symmedian and the isogonal conjugate. A notice took a row of the workspace grid, so the canvas shrank and grew each time one appeared or was dismissed, and it stayed until dismissed or answered.

## Decision

1. **Groups by task** (`packages/editor/src/tool-groups.ts`). The palette's groups, in order:

   | Group               | Holds                                                                                                                                                                                                                                            |
   | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
   | Points              | the point tools, Move and the foot                                                                                                                                                                                                               |
   | Lines               | line, segment, ray, parallel, perpendicular, perpendicular bisector, polygon                                                                                                                                                                     |
   | Circles             | the circles and the arc by their defining points, the five-point conic                                                                                                                                                                           |
   | Triangle            | the centres, the four triangle circles, both bisectors, the symmedian, the isogonal conjugate, Kimberling centres                                                                                                                                |
   | Two circles         | radical axis and centre, the two similitude centres, tangents (common tangents included)                                                                                                                                                         |
   | Maps                | every transformation: reflect, rotate, translate, homothety, spiral similarity and its centre, the inversions (√(bc), √(bc/2) and feet inversion included), the projective map, sending a line to infinity, applying a map, layer from transform |
   | Projective Geometry | pole, polar, harmonic conjugates, cross ratios, the line at infinity                                                                                                                                                                             |
   | Marks, Measure      | unchanged                                                                                                                                                                                                                                        |

   The √(bc) inversions are built from a triangle but are maps, and a solver looks for them beside Inversion. Triangle, Two circles and Maps have their own order (`ORDER`), read in the palette's rows of two: each centre beside its circle (O and the circumcircle, I and the incircle, Iₐ and the excircle, N and the nine-point circle), K beside the symmedian, the two bisectors together, a map beside its variant. Other groups keep the tool table's order. Keys, search and the quick bar are unchanged.

2. **A larger palette.** On desktop the buttons are 52 × 46 px with 30 px icons and 26 px centre letters, the key text 10 px, the headings 11 px, and the column 124 px. On a phone the strip's buttons are 48 px with 28 px icons.

3. **Groups fold.** A group's heading is a button with `aria-expanded`. Clicking it folds or opens the group. Folded groups are kept in the workspace preferences (`folded`, validated on read like `pinned`), and every group starts open. A folded group's tools stay reachable by search, the quick bar and their keys. A folded group still shows its active tool, so a tool chosen by key, search or the quick bar is always visible and pressed, without unfolding the group. The headings join the toolbar's single tab stop and its arrow keys, Home and End (SPEC §15).

4. **Notices float.** The notice (refusals, information, errors) is drawn over the top of the canvas, so the workspace keeps its size when one appears or goes. The error banner, the update banner and the recovery panel are critical notices with their own actions. They stay in page flow, as SPEC §15 requires.

5. **Notices hide themselves.** A refusal or an information notice closes after 3 s (`NOTICE_MS`); a longer text gets one more second per 40 characters beyond 80, up to 8 s. The countdown stops while the pointer is over the notice or focus is inside it, and starts again from the full time when they leave. These stay until closed:
   - an error;
   - a notice that lists line and column diagnostics;
   - a recipe's steps (ADR-0089), followed while drawing;
   - a property card's name refusal, persistent under ADR-0070.

   Closing by time is the same as pressing Dismiss. The store's rules for when a notice is answered (ADR-0029) are unchanged.

## Consequences

- Changed frozen tests, all for the new groups:
  - `tool-groups.test.ts`: the labels; Triangle, Two circles and Maps are exempt from table order;
  - `projective-tools.test.ts`: the projective map and sending to infinity left the group; the group follows Maps;
  - `inversion-tools.test.ts` and `inversion-presets-tools.test.ts`: the inversions are in Maps;
  - `common-tangents-tool.test.ts`: the similitude centres are in Two circles;
  - `symmedian-point-tool.test.ts`: the symmedian point sits before the symmedian in Triangle;
  - `flows-centers.spec.ts`: the centres and their circles are found in Triangle;
  - `flows-projective.spec.ts`: the two moved tools are checked in Maps.
  - `centers.test.ts`: the centres and the four triangle circles are in Triangle;
  - `geomdraw-tools-more.test.ts`: the external bisector is in Triangle, the radical axis in Two circles, rotation, translation, homothety and spiral similarity in Maps;
  - `maps-and-v11-tools.test.ts`: the symmedian and isogonal conjugate are in Triangle, the radical centre in Two circles, the spiral centre and applying a map in Maps.
- `tool-search.test.ts` (newer than the run-16c tag, so not frozen): "npc" now lists the nine-point centre before the nine-point circle, because search ties follow palette order.
- `tool-groups-task.test.ts` states every group's contents and the rows of two.
- Screenshots that show the palette or a notice change, and their baselines are taken from the CI render.
- The wider palette leaves a narrower canvas: 836 px instead of 856 px in the 1280 px desktop test window. Each figure is refitted to it, so the desktop canvas screenshots and PNG export goldens change too. The figures themselves are unchanged.
- A browser test that reads a refusal must read it within 3 s of the action. A test that waits longer would need the notice kept, by hovering it.

## Alternatives

- **Keeping groups by object and adding a Triangle group only for centres.** Rejected: the circles and lines of a triangle would still be elsewhere.
- **A rail of groups with pop-out panels.** Rejected for now: it needs two clicks for a tool not used recently, and the folding groups give most of the space back.
- **Hiding every notice after 3 s.** Rejected: errors, diagnostics and persistent refusals would vanish before they are read.
- **Clearing the notice in the store by a timer.** Rejected: the store is shared by tests and by the text panel. Its notice rules are ADR-0029's. Hiding is a view concern, and closing goes through Dismiss's path.
