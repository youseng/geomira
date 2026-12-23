# ADR-0276 • The canvas follows the dark scheme

## Context

ADR-0016 decision 4 kept the canvas and what floats on it light in both schemes, because the
overlays had been designed on light paper. A bright canvas in a dark page is tiring in a dark
room, and the maintainer asked for a dark one.

## Decision

1. With `prefers-color-scheme: dark` the canvas has near-black paper `#15181b` and light ink
   `#e8e8e4`. It follows a change of the system scheme at once. This replaces the last
   sentence of ADR-0016 decision 4. The overlays use the page's dark tokens.
2. The document keeps its colours as written. The renderer maps each colour for the screen
   (`theme.ts onDark`). A grey is turned over: black is the ink and white is the paper. Any
   other colour keeps its hue and is mixed with white until its contrast with the paper is at
   least 4.5 : 1. Named colours and claim colours (ADR-0274) go through the same map.
3. Swatches, the marks in the Objects panel and the pen show the mapped colour, so they match
   the canvas. The colour picker shows the stored value.
4. A text box with a background keeps its background and text colours. It reads as a sheet of
   paper on the canvas, and mapping only one of the two could make the text unreadable.
5. Exports, the export preview, the handout and print stay light. They are drawn from
   `LIGHT_THEME` and `EXPORT_THEME`, which do not change.

## Consequences

- A figure looks different on two screens with different schemes. The file, the link and every
  export are the same.
- A colour in a form the canvas does not reduce to hex or `rgba()`, such as `color(srgb …)`, is
  drawn as written.

## Alternatives

- Inverting the whole canvas with a CSS filter: it changes hues, so red marks would turn cyan.
- A switch in the app: the rest of the page already follows the system. Added later by
  [ADR-0277](0277-theme-choice.md).
