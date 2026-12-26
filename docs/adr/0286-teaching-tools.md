# ADR-0286 • Draw, point and compare while presenting

## Context

An instructor can move the figure and try a suggestion on the board (ADR-0283).
The editor’s Draw tool (ADR-0084) records annotations in a file. A mark made during
a discussion belongs only to that discussion. A second surface can have a different
size and camera, and may hold an earlier frame.

## Decision

- **Pen** uses red, blue or green at three logical pixels. Sample in the board’s
  coordinates, keep the release point and store world coordinates. A tap makes a dot.
  Use the same sample limits, clipping and dark colour mapping as Draw. A release
  adds one stroke to the session. Undo drawing and Ctrl+Z remove the last such stroke.
  Saved drawing stays separate, including when visible.
- **Laser** follows a mouse and a pressed finger or stylus. Keep at most 24 samples
  for a 200 ms fading tail and stop requesting frames when only the dot remains.
  Reduced motion shows the dot alone. Publish the world points with their current
  opacities. A frozen audience needs no timer. Releasing a touch or stylus,
  leaving the board with a mouse, or interrupting the tool removes the pointer.
- **Focus** toggles one visible object per tap. Pick on the final display, including
  the measured labels and actual text box bounds. Preserve the selected objects
  and their labels at the authored opacity. Dim the remaining drawing, including ink
  and the comparison, to 20% as a single layer so intersections have the same
  brightness as isolated objects. Keep the question readable.
- **Ghost** uses the positions immediately before the last drag. Project those
  positions through the current view on each surface. Paint thin grey outlines
  behind the live objects and rings at earlier points. Exclude text, fills, labels,
  annotations, claim marks and objects hidden in the current view. Cancelling a
  second drag restores the preceding comparison. Reset discards it.
- Only completed strokes and focus choices reach the session. Discard a pending
  contact on Escape, another touch, lost capture, blur, tool or camera change,
  navigation, blanking and Reset. V, P, L and F select the tools. The board menu
  holds Ghost and, on compact screens, the tools. A new view clears temporary ink,
  focus and the laser. None of these changes go to editor history or storage.

## Consequences

The board can publish a read-only frame including the current pen preview and
laser, without exposing an editor or timers. The projection leaves ordinary
picking, animated geometry, file syntax and exports unchanged. The cross-browser
round trip adds a pen stroke to its check for unchanged storage and editor state.
The keyboard checks gain the three tool bindings and browser-modifier cases.

## Alternatives

Reusing editor strokes as a live scratch pad could expose them to saving and undo.
A bitmap of the previous figure would include labels and possibly an answer from
another view, and would drift away from its points on zoom or resize. A fixed
spotlight would lose the chosen objects when they move.
