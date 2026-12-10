# ADR-0092. Script wrapping and command-bar shorthand

The Text panel wraps long lines by default. **View → Settings → Wrap script lines** stores the choice with the browser's workspace preferences. The native textarea and its syntax highlighting use the same wrap width. Each source line has one number, including when a diagnostic falls on a continuation row.

The command bar accepts unnamed construction calls and short forms such as `line AB`. It resolves aliases, argument types and point names before choosing a free name. Points take the next available capital letter. An angle mark uses its vertices in argument order. A semicolon batch can use a generated name in the next statement and commits as one edit.

`A B C acute` starts with three free vertices in a scalene acute configuration. `A B C right` and `A B C isosceles` use A as the distinguished vertex and put a new vertex on a circle or perpendicular line so the defining equality survives dragging. The command places new triangles near the figure or in the current canvas when empty. Existing vertices serve as anchors. Three existing vertices must already satisfy the requested shape.

The saved figure contains ordinary named definitions and the triangle polygon. Reopening uses the saved coordinates, glider parameters and references, independent of canvas size and naming preferences.
