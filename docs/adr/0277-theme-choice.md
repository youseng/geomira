# ADR-0277 • A choice of light or dark

## Context

The page and the canvas follow the device's scheme (ADR-0016 decision 4, ADR-0276). ADR-0276
left out a switch. The maintainer then asked for one: a device is often shared or managed, and
a reader may want a dark canvas in a light system, or the reverse on a projector.

## Decision

1. **View → Settings → Theme** offers System, Light and Dark. System is the default and behaves
   as before. The menu stays open after a choice.
2. The choice is on the page as `<html data-scheme>`, absent for System. System stays a pure
   media query, so the page follows the device without a script. The canvas reads the same
   choice through `useTheme`.
3. It is stored under its own key, `geomira.scheme`, and not in the workspace preferences. Those
   are written whole at every tool use, so a second tab would put an old choice back. Other open
   tabs follow a change at once.
4. A short script in `index.html` and `about.html` sets the attribute before the first paint.
   Otherwise a page would open in the device's colours and change.
5. The dark tokens stand twice in `tokens.css` and in the About page's styles, once for the media
   query and once for the attribute. A test keeps the two equal.
6. Exports, the handout and print stay light with either choice. The rule for Dark is for the
   screen only.

## Consequences

- The choice is not part of the document, the link or the history.
- Without storage the choice lasts for the visit.

## Alternatives

- `light-dark()`: no repeated tokens, but a browser from before 2024 would lose every colour.
- One attribute for all three cases, set by a script: no repeated tokens, but the page would
  change a moment after the device does.
- A button in the header: the row is full on a phone, and the choice is rarely made.
