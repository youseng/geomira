# ADR-0300 Read contest notation and repair incomplete calls

## Context

In the command bar, `orthocenter ABC` suggested either a one-point call or
a product. Neither used the given triangle. Intersection, parallel lines and
scaled lengths also required spelling out common contest notation.

## Decision

- A repair reads the full run of point names, including subscripts and primes.
  Spaced points become separate arguments. A bare call needs an assignment,
  so the prompt suggests `H = orthocenter(ABC)`. In a definition, keep the
  existing target. Do not include attributes or comments in an argument.
- The lexer treats `||` as parallel and supports `∩` and `\cap`. Quoted
  strings and comments remain literal. An infix intersection constructs the
  existing two-argument call. The same checks apply to one or two outputs,
  nested expressions and ambiguous roots. Use the full call for selectors.
- A literal followed immediately by exactly two point names, as in `3OG`,
  is a scaled distance. A plain `OG` in a construction is still a line.
  A comparison can use a literal times a distance. It keeps the length
  dimension. The two sides of `2OH = 6OG` divide to the existing length
  claim with exact positive factor 3. The use of a scale in a point
  condition also goes through the existing distance or ratio builder.

## Alternatives

Replacing characters before lexing would corrupt quoted text and diagnostic
columns. Allowing arbitrary implicit products would change the meaning of
point runs, names, suffixes and numeric literals.

## Consequences

The original selectors, type checks and error hints for numeric products
remain. [ADR-0009](0009-grammar.md) and [ADR-0025](0025-geomdraw-notation.md)
carry the updated grammar blocks. The generated reference and examples
use the same grammar as the editor. See [ADR-0301](0301-angle-equations.md)
for ordinary angle equations.
