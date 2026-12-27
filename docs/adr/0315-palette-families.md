# ADR-0315 • The palette as twenty family buttons with menus, and a pass over the interface

## Context

The palette had a button for each of 82 public tools, in nine groups that fold
([ADR-0091](0091-palette-by-task.md)). In a 720 px window two groups were in view, and the rest
needed scrolling or folding. The quick bar put up to five recent tools on top
([ADR-0089](0089-toolbar-findability.md)), so the buttons under it moved while a figure was drawn.
The maintainer found the toolbar too crowded and asked for a redesign, then for one consistent look
across the app. ADR-0091 had rejected a rail with pop-out panels because a tool not used recently
took two clicks. With 82 tools, scrolling to a tool costs more than that.

## Decision

### Palette

1. The palette has **20 buttons** in two columns, each for a family of tools
   (`packages/editor/src/tool-families.ts`):

   | Left                        | Right                                     |
   | --------------------------- | ----------------------------------------- |
   | Move                        | Point (2)                                 |
   | Intersection (2)            | Midpoint                                  |
   | Segment, polygon (2)        | Line, ray (2)                             |
   | Perpendicular, parallel (3) | Foot                                      |
   | Angle bisector (3)          | Circle (6)                                |
   | Triangle centers (9)        | Triangle circles (4)                      |
   | Tangent, radical axis (5)   | Transform (10)                            |
   | Inversion (5)               | Conic (5)                                 |
   | Projective (7)              | Conditions (3)                            |
   | Marks and text (6)          | Measure (5, and Claim in internal builds) |

   The tools of nearly every figure keep a button of their own or are the first of a small family.
   Every tool is in exactly one family, and a family lies inside one group of ADR-0091. The groups
   stay as they are and order the long lists: search, the manual, **Use in…** and the tool maker.
   Search and the tool card name the family, since that is where the tool is found.

2. A button shows its family's active tool, else the last one used there, else the first. A click
   starts that tool. The last tools are workspace preferences (`used`, validated on read), set by
   a click, a key, a search or a pin alike.
3. The menu opens when the mouse rests on the button (decision 14), from the arrow along the button's right edge, a second click on the button of the
   active tool, a right click, a held touch, Shift+F10 or the arrow key that points at it. A narrow
   arrow is no target for a finger, so on touch it only marks that there is a menu. The menu lists
   icon, name and key, opens beside the palette (above a phone's strip) and is a `menu` of
   `menuitemradio` rows. Choosing a tool closes it before the next pick. A press outside closes it
   and is not swallowed, so a press on the canvas is still a pick.
4. The kept tool card, with **Pin**, opens from a menu's row as it did from a tool's button. Move,
   Midpoint and Foot have no menu and open it directly.
5. The quick bar holds pinned tools only. Recent tools stay in the empty **Find a tool** field.
   Nothing in the palette moves when a tool is used.
6. The families are first. **My tools** and **Show names** follow them, and on a phone the user's
   tools stay in front. Discovery's two buttons, when on, come last, so turning them on moves nothing.
7. The folding groups and their stored preference are gone. An old preference is ignored.
8. The column stays 124 px wide, so no figure is refitted. At 1366 × 630, what a 1366 × 768 laptop
   leaves under a browser's own bars, the whole palette is in view with nothing pinned and no own
   tools. A phone's strip shows each family's short name over its button.

### The rest of the interface

9. Zoom out, Zoom in and Fit are one segmented control, like the other groups of related buttons.
10. The command line shows the focus around the whole line. The ring no longer touches the text.
11. The panel divider is one line and turns blue under the pointer, instead of a double line.
12. A selected object's whole row is tinted, and rows are 28 px high (44 px on a phone, as before).
13. Links in the page's text use the accent colour and not the browser's blue. **Settings** in the
    View menu is a heading under the rule and no longer breaks it. The first-use card has quieter
    text and even spacing.

### Menus under the mouse

14. Another tool of a family should take one click. The menu therefore opens when the mouse rests
    300 ms on a button, or 120 ms on its arrow, where it is likely meant. The wait starts again
    with every move of 4 px, so a pointer that passes over the palette opens nothing, also on its
    way from the left column to a menu. The menu closes 400 ms after the mouse has left it, its
    button and its card. The times are estimates and are constants in `apps/web/src/menu-hover.ts`.
    - It takes no focus, so typing goes on, and starts no tool.
    - A click on the arrow keeps a menu that the mouse opened instead of closing it.
    - A click that starts the button's tool ends the wait until the mouse comes back.
    - With a menu open, resting on another button goes to its menu.
    - The rows show the tool cards. A button with a menu shows its own only for the keyboard focus.
    - A finger or a pen opens nothing this way. A tap again or a hold stays.

This replaces decisions 1 (as the palette's layout), 2 and 3 of ADR-0091, the recent tools of
ADR-0089 decision on the quick bar and of ADR-0275 decision 14, the scroll anchor of ADR-0101, and
"before the palette" in ADR-0280 on wide screens.

## Consequences

- Tools, keys, help, search order and the file format do not change.
- A tool that is not on its button takes a short wait and one click, or two clicks without the
  mouse resting. The key and the search still take none.
- The menu can cover a figure's left side while the mouse rests on the palette.
- Changed frozen tests keep what they checked about the tools and read it through the menus:
  - `packages/editor/test/exports.test.ts`: the new module's names;
  - `apps/web/test/design.test.tsx`: every tool once, named and described, now in the menus;
  - `apps/web/test/palette-notices.test.tsx`: the fold tests are replaced by the families' tests;
  - `apps/web/test/discovery-commands.test.tsx`: the two searches follow the families;
  - `apps/web/e2e/helpers.ts`: `tool()` opens the menu when the button shows another tool;
  - `flows-findtools`, `palette-workspace`, `workspace-layout`: no recent list, cards from a row;
  - `flows-centers`, `flows-projective`, `flows-design`, `design-mobile`, `discovery-interface`, `placement-notes`:
    the new places and names.
- The desktop and phone baselines of the interface change and are taken from the CI render. The
  drawing, its exports and their baselines do not change.

## Alternatives

- 18 families with midpoint and arc midpoint, the four lines, and perpendicular, parallel, foot and
  bisector each in one button: one row shorter, but the most used tools would share buttons.
- Opening the menu only from the arrow under the mouse: 18 px are hard to stop on.
- Opening it as soon as the mouse is over a button: it would flash on the way to the canvas.
- Opening the menu on every click: it would cover the canvas each time the shown tool is wanted.
- A beginner and an advanced palette: hidden tools are not found.
- Keeping the recent tools: they repeat what the buttons remember, move the others and do not fit.
