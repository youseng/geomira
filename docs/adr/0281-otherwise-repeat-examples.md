# ADR-0281 • Otherwise, repeat, tool files and examples

## Context

The third of the approved stages after ADR-0279 and ADR-0280. A tool should be able to cover its
special cases and to do something several times. The maintainer also asked for ready-made tools
under the name "Examples".

## Decision

1. `otherwise(x, y)` is a construction like any other: it is x while x exists, and y when it does
   not. The two are both points, both numbers, both polygons, or both lines, circles or conics. A
   point at infinity, where parallel lines meet, counts as missing. When neither exists the result
   is undefined, with the reason of y.
2. It chooses by existence only. There is no general "if": a condition on a number or a position
   would let an object jump while its inputs move without a degeneracy, which the quality bar rules
   out.
3. `repeat n … end` inside a command repeats the steps between, for a whole number n from 1. The
   definition always holds the steps written out, so evaluation, claims and exports never meet a
   loop. It only remembers which steps came from one, and the text shows the loop again when those
   steps are still its rounds.
4. In a loop a step may take a name that is in use. `P = midpoint(P, B)` reads the P before it and
   becomes the P after it. Written out, the steps are `P_1`, `P_2` and so on. A result inside a loop
   gives one object for each round. Loops do not nest, and the limit on the steps of a command
   counts them written out.
5. In the form **Repeat** marks a step. Marked steps that stand together are repeated together.
   **If it does not exist…** puts `otherwise` around a step.
6. **Save my tools to a file** writes the saved list as text. **Add tools from a file…** reads the
   tools of such a file or of any saved figure. A tool whose name means something else in the list is
   left out, and the reader is told: neither replaces the other.
7. **Examples** in My tools: the circle of Apollonius, the medial and the orthic triangle, the
   Simson line, the Miquel point of four lines, and nested triangles. They are ordinary commands, so
   they can be changed and taken apart. Each is tested in random figures. They enter the list only
   when they are added.

## Consequences

- `otherwise` joins the registry. The frozen tests `packages/kernel/test/registry.test.ts`,
  `conic-dispatch.test.ts`, `degenerate.test.ts`, `tools.property.test.ts`, `helpers/l3-plans.ts` and
  `packages/editor/test/exports.test.ts` only gain lines for it and for the new public names.
- `repeat` is a word of the language and cannot name a command. It keeps its meaning as a name
  outside commands.
- ADR-0009's grammar gains `repeatStmt`.

## Alternatives

- `repeat` with a number the tool asks for: the number of objects would change while dragging.
- Keeping the loop in the evaluated definition: every reader of a figure would need to know it.
- Putting the examples in everyone's palette: a beginner would meet six more buttons unasked.
