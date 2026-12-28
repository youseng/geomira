# ADR-0323 Keep image stars and share names on coincident geometry

## Context

When the image of C lands on B, [ADR-0305](0305-shared-point-labels.md)
changed the generated star into a prime. The drawing said `B/C′` while
Objects, Text and an image-only view all said `C*`. The same image could
change notation when an unrelated point appeared. A fixed circle could
lose its image name entirely, and two curves exchanged by inversion could
have two labels drawn on top of each other.

## Decision

Join the original parsed label runs with a slash. This supersedes the prime
substitution in ADR-0305. The first and second images retain their stars,
a user’s prime stays a prime and equal captions appear once. Keep the first
drawn label’s style and offset and the existing point index.

Group named geometry across visible drawing layers by the evaluated shape.
A circle can become a line under inversion. Compare complete world geometry
before clipping, checking each new member against the entire group. Use the
scene’s existing coincidence tests for lines and their ranges, circles and
arcs, polygons and marks. Compare conics by their world axes and dimensions,
including the direction a parabola opens. For a trace require matching
samples and gaps. Text and numeric measurements keep their separate readouts.

## Alternatives

Grouping by the construction that created the object would miss inversions
that exchange two figures. Grouping by where labels land on screen would
join intersecting or nearly parallel lines as the user zooms out.

## Consequences

Only the displayed labels change. Original names, object selection, saved
files and the rules for hiding redundant geometry stay intact. Hidden and
unlabelled objects supply no names. The canvas, Present and exporters use
one layout. The old prime expectations and ten export reference files in
`fixture-display` and `reflection-layer` change to the original star suffixes.
