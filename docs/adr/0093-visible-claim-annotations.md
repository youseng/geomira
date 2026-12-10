# ADR-0093 Visible claim annotations

A claim serves as geometry notation in the public workspace. Each statement derives red marks from the current values of its arguments. Matching arcs and ticks distinguish independent equalities, and reference curves remain visible when another point misses them. Marks are display geometry and carry the identity of their claim. They do not add editable construction objects. Exports reuse their screen paths.

The public workspace reserves space under the drawing for each statement and its current-figure result. An empty figure reserves no claim space. A separate worker evaluates current figures with the existing three-valued evaluator. During edits it keeps only the latest pending figure and displays a result only for the document that produced it. The isolated internal build retains its multi-figure tests and discovery controls. This revises the public live-verdict decision in ADR-0065 without activating automated experiments.

The previous proposal placed the verdicts in a separate tab. The user chose immediate visibility while entering commands and dragging.
