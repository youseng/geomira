# ADR-0278 • One style for every control, and a top bar in groups

## Context

Each panel and dialog drew its own buttons, fields and lists. The styles had 17 corner radii,
about 27 text sizes and eight control heights. A new button without a class took an old rule for
the side panel: 11.5 px text in a 4 px box. The maintainer saw this in the Write-up panel, where
the **Live | Source** switch was modern and **Download .md** beside it was not, and asked for a
modern, consistent interface and a more organised top bar.

## Decision

1. `controls.css` and `fields.css` give the look of every plain button, field, list, checkbox,
   radio, slider, colour well and disclosure. Their rules use `:where()`, so they are weaker than
   any class. A control needs no class to look right, and a panel states only what differs.
2. Heights, corners and text size are tokens: 32 px, or 28 px in dense rows; 8 px corners, 12 px
   on cards and menus. At 760 px and below both heights are 44 px. A small floating panel sets its
   own `--h`.
3. A button has one of four roles. Plain is the default. `btn-primary` is the one action a
   screen is for. `btn-ghost` is quiet. `btn-danger` turns red under the pointer. `CloseButton`
   closes every card, panel and dialog.
4. A choice between a few options is one segmented control: Live and Source, the export formats
   and sizes, Diagram and Statement. The export choices are still radio buttons for the keyboard
   and assistive technology. A setting that applies at once is a switch.
5. The top bar has five groups, from left to right: the figure and its save state, undo and redo,
   the tool search, what to look at (**ISL Examples**, **View**, panels), and output (**Share**,
   **Export**, more). **Export** is the only filled button. On a phone the order is the same.
6. Section headings are in sentence case at one size.

## Consequences

- The names, roles and keys of the controls do not change. Tab order in the top bar follows the
  new order.
- The five page baselines of the interface change (`main-desktop`, `claims-desktop`, `main-phone`
  and the two of `public-workspace`). They are taken from CI. The first three are frozen files.
  The drawing, its exports and their baselines do not change.
- `controls.spec.ts` reads the look of every control in the panels and dialogs, so a panel that
  brings its own style fails.

## Alternatives

- A component library: a new runtime dependency, which the rules do not allow.
- A class on every button: a new button without it would again look old.
