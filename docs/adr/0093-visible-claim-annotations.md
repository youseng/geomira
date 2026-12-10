# ADR-0093 Visible claim annotations

A claim serves as geometry notation in the public workspace. Each statement derives red marks from the current values of its arguments. Matching arcs and ticks distinguish independent equalities, and reference curves remain visible when another point misses them. Marks are display geometry and carry the identity of their claim. They do not add editable construction objects. Exports reuse their screen paths.

Entering a claim shows the statement with True, False or Undefined for three seconds. The red marks stay visible. Each claim has its own timer and a change of truth value restarts only that timer. Moving points while a result stays the same leaves the timer alone. Opening a saved figure establishes its initial results quietly. The messages overlay the workspace so their appearance never moves a point under the pointer.

A dedicated worker uses the existing three-valued evaluator and keeps one latest pending figure during a drag. The isolated internal build retains its multi-figure tests and discovery controls. This revises the public live-verdict decision in ADR-0065.
