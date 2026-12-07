# ADR-0086 The line at infinity, the cross ratio and the Projective Geometry group

## Context

The kernel had points at infinity (ADR-0040), projective maps, `send_to_infinity`,
`harmonic_conjugate`, polars and poles, but the toolbar did not group them, there was no cross
ratio, and every construction that ends on the line at infinity returned Undefined ("the line at
infinity is not an object"): the line through two points at infinity, the polar of a centre, the
image of the line sent to infinity, the harmonic conjugate midway between parallels. Olympiad
work needs those as objects that later constructions can use, and a cross ratio that is signed,
ordered and refuses configurations where it is not a real number.

## Decision

1. **The line at infinity is a value**, `{ kind: 'ideal_line' }` (capabilities `iline`, and
   `pline` = a line or it). `line_at_infinity()` builds it; `line(X∞, Y∞)` of two different
   points at infinity, `polar(centre, c)`, the image of the line sent to infinity and the
   harmonic conjugate midway between parallels now return it. A segment or ray sent to infinity
   stays Undefined (only a whole line is an object there). It is never drawn: the scene lists it
   as "the line at infinity" (`unavailable` with `atInfinity`), exports warn with kind
   `infinite`, the Objects panel notes it.
2. **It is usable**: `intersect(ℓ∞, l)` is l's point at infinity; with a parabola the point at
   infinity of its axis; with a hyperbola its two asymptotic directions, singled out by `orient(±)`
   or `other(X∞)` (`near`, `far_from` and the filters judge positions and are refused); circles,
   ellipses, segments and rays → Undefined with the reason. `pole(ℓ∞, k)` is the centre (a
   parabola: its axis' point at infinity); `polar(X∞, k)` is the diameter conjugate to X∞ (an
   asymptote for an asymptotic direction; the line at infinity for a parabola's axis);
   `harmonic_conjugate(a, b, ℓ∞)` of parallels is the midway parallel; `apply(T, ℓ∞)` is its
   image (a line under a non-affine projective map). `other(l, k, P)` on a full line in an
   asymptotic direction now returns that point at infinity (it was Undefined); on a segment or
   ray it stays Undefined. Conic ∩ conic is unchanged (its candidates stay finite points).
3. **`cross_ratio`** (family `measures`, exact): four points `(A, B; C, D) = ((a − c)(b − d)) /
((a − d)(b − c))` in the order given, with directed coordinates on a line or complex
   coordinates on a circle (the imaginary part of N·D̄ decided as a banded sine, dimensionless);
   a point at infinity on the line by the limit (its factors 1); four points at infinity by their
   directions; repeated points, non-collinear-non-concyclic points, two or three points at
   infinity with finite points, a point at infinity off the line → Undefined with the reason.
   Four lines: four distinct concurrent lines (or parallels, concurrent at infinity; ℓ∞ with
   three parallels by the limit) give the pencil's cross ratio, equal to that of any
   transversal; not concurrent (an incidence with the band) → Undefined.
4. **Static kinds stay conservative** (`Signature.certain`): an overload for the line at
   infinity or for two points at infinity matches in the static checks only arguments that are
   certainly of its kinds. `line(E, F)` of two intersections that may be at infinity stays
   statically a line, and `polar(P, c)` too, as an intersection that may be at infinity stays a
   point's construction; the runtime value decides.
5. **Projective Geometry group** in the toolbar, after Transform: Pole, Polar (moved from Points
   and Lines; a point at infinity or the line at infinity picked in the Objects panel; circles or
   conics), Harmonic conjugate (points; lines), Projective map (four source points, then their
   four images in the same order; a source may be its own image), Send line to infinity, Cross
   ratio (points; lines), Line at infinity (built when chosen; chosen again it reuses the object).
   Every letter is taken, so their keys are `! @ # $ % ^ ~`. The Line tool's steps take points at
   infinity from the panel; the Intersection tool takes the line at infinity from the panel.
6. **Names** (`tagged-names.ts`): `cr_ABCD` (order kept: `cr_ABDC`), `cr_abcd` for lines,
   `H_{ABC}`, `h_abc`, `pol_P`, `P_{l}`, `proj_ABCD_EFGH`, `inf_l`, `l_inf`. A tag drops a
   descriptive line prefix (`l_AB` → `AB`), writes a prime as `p`, an image's `*` as `s` and drops
   `_{}`; ungrammatical or longer than 24 → the usual names. Taken names take `_2`, `_3`, … (point
   names `H_{ABC2}`). Existing names are never changed.

## Consequences

Frozen tests whose asserted Undefined became the line at infinity were changed (listed in
docs/STATUS.md): the degenerate tables of `line`, `polar`, `other`, `apply`,
`harmonic_conjugate` and `send_to_infinity`, `proj-images-behaviour` (ℓ itself), `l1-circles`
(the reached reason is now "line at infinity"), `export/undefined-objects` (the centre's polar
is listed as at infinity), and the two editor group tests (Polar and Pole moved). Additive lines
were added to `radical`, `exports`, `registry`, `image-kinds`, `degenerate`, `tools.property`,
`ideal-points` and `l3` helpers. Mutation shard cut of map-ops.ts moved to 96.

## Alternatives

Keeping the line at infinity Undefined and adding only a measurement would leave ℓ∞ ∩ conic,
pole(ℓ∞) and joining points at infinity impossible. Making it a `line` with a flag would let every
line tool take it and silently compute garbage. Returning ideal candidates from conic ∩ conic was
deferred: it changes the branch selection of existing documents.
