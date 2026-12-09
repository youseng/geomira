# ADR-0089. Finding tools: search by other names, recipes, the tool card, the quick bar, pick guidance, building from the selection, and icons that tell tools apart

## Context

The palette has grown to about ninety tools in nine groups. A solver who knows the object, such as "the Nagel point", "the altitude from A" or "the Lemoine point", often does not know which button builds it. Tool search matched only labels, help text, ids and operations, in palette order. The palette's tooltip was the browser's `title`: one line, shown late, never on touch. Every triangle centre had the same icon (a triangle and a dot) and was told apart only by a 9 px grey corner letter. The symmedian point sat in Lines beside the symmedian line, away from the other centres (ADR-0033).

The figure already holds the information a solver needs to pick the next tool: which objects a tool's next pick takes, and which tools take the current selection (ADR-0064's selection-first input). None of it was shown before a tool was chosen.

## Decision

All the decisions below are data and pure functions in `packages/editor`; `apps/web` only shows them. Choosing through any of them uses the same edits as the palette (`chooseTool`, ADR-0064), so they cannot disagree with it.

1. **Search ranks by how a query names a tool** (`tool-search.ts`). The bands are, in order:
   1. the label itself;
   2. a recipe's title;
   3. another name of the tool, or a Kimberling centre's index or name;
   4. the label's initials;
   5. words that start the label's words;
   6. text inside the label;
   7. text inside another name;
   8. text in the id, operation or help.

   Ties keep palette order. Queries are folded for case, accents, "centre"/"center", hyphens and underscores, and "X(8)"/"x8". Results are capped at `SEARCH_LIMIT` (12). Each result shows its icon, group and key, the name it matched, its help and its text form (`toolForm`: `P = midpoint(A, B)`).

2. **Every tool has at least one other name** (`tool-aliases.ts`), such as `O` and `X(3)` for the circumcenter, `K` and `Lemoine point` for the symmedian point, `altitude` for the foot and the perpendicular, and `mirror` for reflect. A test requires each tool to have one.

3. **Kimberling centres by name** (`kimberling-names.ts`). The names of 37 indices among X(7)–X(187) are copied verbatim from the headings of Clark Kimberling's [Encyclopedia of Triangle Centers](https://faculty.evansville.edu/ck6/encyclopedia/ETC.html) (read 2026-12-09). Choosing one chooses the Kimberling tool with its number filled in (`chooseTool(…, value)`). Any index from 1 to 200 is found as `X(n)` or `xn`. The names of X(1)–X(6) find their own tools (the incenter, the centroid and so on), and `X(3)` finds both the Circumcenter and Kimberling X(3).

4. **Recipes** (`tool-recipes.ts`) are constructions a solver names that are not tools: median, altitude, Euler line, antipode, midline, medial and orthic triangles, Simson line and Miquel point. Each one is a one-sentence definition and the tools that build it, step by step. Choosing a recipe chooses its first tool and keeps its steps in an information notice until it is closed. Recipes are definitions and statements of standard facts only. They are listed in STATUS for the maintainer's review, and a recipe is offered only when every tool of its steps is in the build.

5. **The tool card replaces the title tooltip** (`apps/web/src/tool-card.ts`, `ToolCard.tsx`). It shows the tool's icon, label, key and group, its help, its picks in order (`toolSteps`: from the step prompts, then a repeated pick and the number field) and its text form. It opens in these ways:
   - A mouse resting 450 ms on a palette or quick-bar tool, or keyboard focus landing on one, opens a passing card. It closes when the pointer or focus leaves.
   - A right click, Shift+F10, the context-menu key or a held touch (`LongPress`) opens a kept card. It closes on Escape (focus returns to the tool) or a press elsewhere, and has **Use tool** and **Pin to quick bar** / **Unpin from quick bar**. The click that ends a held touch chooses nothing.

   For screen readers, each palette and quick-bar button is described by its label, help and key through `aria-description`. An attribute, not a hidden element, so the help text adds no text to the page that a search of the page's text would find.

6. **Quick bar.** A toolbar named "Quick bar" sits above the palette's groups, and at the start of the strip on a phone. It shows the pinned tools in the order they were pinned (at most 8), then the recent tools that are not pinned (at most 5, Move left out), in palette order so that a tool keeps its place while it stays recent. Its buttons are named "<label>, pinned" or "<label>, recent". Pins are a workspace preference (`pinned` in `geomira.workspace.v1`), validated on read like `recent`. They are never document state and never in history.

7. **Pick guidance** (`pick-targets.ts`). While a tool's next pick takes a line, circle, conic or polygon side, the canvas rings the objects it may take, fainter than hover. The tables that decide clicks and panel picks decide this too (`pick-kinds.ts`, moved out of `machine.ts` unchanged). Points are never ringed: a point step also takes a click on empty canvas, and rings on every point would hide the figure. Nothing is ringed when every drawn object fits, because then the rings would say nothing.

8. **Build from the selection** (`selection-build.ts`). With Move and a selection, the selection bar offers the tools that build something new and defined from exactly the selected objects, in palette order. A build is offered only if every object it adds is defined; a selection the tool would only partly use is not offered. Up to 8 are shown, the rest behind "+n". Hovering or focusing one previews its result on the canvas. A click builds it as one history entry and keeps Move and the selection. Choosing the tool would give the same result, because both use the same feeding of the selection (`selection-feed.ts`, the code `chooseTool` already ran). The web app computes the list after the new selection is drawn, since running every tool on a large figure takes tens of milliseconds.

9. **Groups.** The symmedian point moves to Centers, right after the excenter. Its key ⇧D and the symmedian line in Lines are unchanged. This supersedes ADR-0033's placement.

10. **Icons.** Each triangle centre draws its own construction faintly with the centre as the accent dot:
    - medians for G;
    - the circumcircle for O;
    - the incircle for I;
    - altitudes for H;
    - the nine-point circle and the midpoints for N;
    - the excircle between the extended sides for Iₐ;
    - symmedians for K;
    - a few faint centres for Kimberling's X.

    Each centre's letter is now 13 px in the text colour. The symmedian point gets the letter K. Coordinates were computed for each triangle, so the figures are exact (`icons-centers.tsx`). The symmedian line shows the dashed median it reflects. The isogonal conjugate shows P and P* on cevians symmetric about the bisector, and the excircle the same cone as Iₐ. The polar's line is the accent (it is the result) and the pole's dot is. The √(bc) map shows the bisector it reflects in, and the √(bc/2) map ticks the halves of the sides. A test requires every tool's icon to differ from every other's.

## Consequences

- `packages/editor` gains these subpaths:
  - `./tool-search`
  - `./tool-form`
  - `./selection-build`
  - `./pick-targets`

  Internal modules: `tool-aliases`, `tool-recipes`, `kimberling-names`, `selection-feed`, `preview-scene` and `pick-kinds`. `chooseTool` takes an optional value. `exports.test.ts` gains the new names (additive).

- Changed frozen tests:
  - `packages/editor/test/symmedian-point-tool.test.ts` asserts the new place (after the excenter in Centers).
  - `apps/web/test/design.test.tsx` asserts the same text in `aria-description` instead of the `title` attribute.
- Full-workspace screenshots that show the palette change with the icons. They are refreshed from CI's renders and listed in STATUS.
- A Kimberling name, an alias or a recipe that is wrong would mislead. The names are verbatim from ETC. The aliases and recipes are listed in STATUS under Uncertain for the maintainer's review.
- The quick bar and suggestion buttons have accessible names that differ from the palette's ("Line, recent", "Build Line"), so page-wide queries for a tool's label still find only its palette button.

## Alternatives

- **Fuzzy matching (edit distance) in search.** Rejected for now. Ranked bands with other names find the cases seen, and stay predictable, so the first result is always the same for the same query.
- **A recipe that builds every step at once.** Rejected. It would need picks in a fixed order the user cannot see. Choosing the first tool and showing the steps keeps the user in control and every step undoable.
- **A separate "Favourites" group in the palette.** Rejected. A new group would change the palette's frozen order and every group's position. The quick bar is a separate toolbar.
- **Renaming Text and Add Text, or moving Move out of Points.** Considered and not done. The labels are used by saved habits, the help and many tests, and search now finds both by "label" and "text box".
- **Suggesting tools that use only part of the selection.** Rejected. The suggestion would not say which objects it ignores. Offering only exact builds keeps "one click builds what you selected" true.
