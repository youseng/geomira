# GEOMIRA: Specification v1 (plan v3)

## 1. Mission and scope
The tool olympiad geometers open instead of GeoGebra: keyboard-first, text-canonical,
deterministic, honest about degeneracy, with export ready for AoPS posts and handouts.
Users: olympiad students, trainers, problem setters, handout authors.

v1 INCLUDES: construction kernel over several number fields, branch selectors,
similarity transformations, layers including derived layers, views (data model), the
text language (including saved claim and assumption data), measurements,
canvas editor, exports (SVG, PNG, TikZ, Asymptote) compiled in CI, share
links, static site.
v1.1 (Runs 12–13, before Phase 2): single-file offline build, PWA, views UI, long-tail
tools (spiral_center, isogonal, symmedian, pole, radical_center, arc), mutation-testing
gates. Run 14 (ADR-0032): inversion through Möbius maps (`inversion` and the presets of
ADR-0032), the range `outside` flag. Run 17 (ADR-0035, ADR-0036, ADR-0037; before Run 16, Run 15
skipped): discovery: the finder ("what is special?"), special-position hunting, lemma tags,
branch-fix diagnosis. Run 16a (ADR-0040): points at infinity (`IdealPoint`), projective maps
(`projective`, `send_to_infinity`), cross ratios and harmonic quadruples (claims and
`harmonic_conjugate`). Run 16b (ADR-0042): conics (`Conic`, `conic(A, B, C, D, E)`,
`conic_center`, the conic overloads of tangent, polar, pole, the tangents from a point, line ∩
conic and gliders, maps on conics, `conic_to_circle` and `circle_to_centre` for derived layers,
the claims on, tangent and `conconic`). Run 16c (ADR-0043): conic ∩ conic and conic ∩ circle
(up to four candidates, `other(P, Q, R)`), `foci(k)`.
Phase 2 (must not be referenced by v1 code; the extension points in §18 are built and
tested in v1): (inversion and Möbius maps moved to Run 14 by ADR-0032, projective maps to
Run 16a by ADR-0040, conics to Run 16b by ADR-0042), the symbolic
prover (the finder, special-position hunting and branch-fix diagnosis moved to Run 17 by
ADR-0035 and ADR-0036), the problem library,
write-ups, general animation, accounts. Constructed numerical loci and
single-driver sweep playback moved into the public app by ADR-0100. Macros became commands,
part of v1, by ADR-0279.

### Public release boundary (ADR-0065, ADR-0093, ADR-0098, ADR-0111, ADR-0272)

Hosted and single-file builds evaluate claims on the current drawing. They show the marks,
timed notices and results in Objects → Claims described in ADR-0093 and ADR-0098.
Hosted, installed offline and single-file builds offer What is special? (`find`) and
Special positions (`hunt`) as an opt-in beta. Discovery starts off. Both searches
start on demand after the user enables them. A position requires an explicit preview.
Keep the dedicated Claim tool, local/global Test interface, counterexample documents, branch
diagnosis and branch-fix previews internal. Public builds must never dispatch `testClaim` or
`branchFix`, prewarm the search worker or subscribe to internal test results. Discovery may run local
checks within a search. Only explicitly selected internal development and test build modes
enable the other jobs. URL parameters, settings and document data cannot enable them.

`claim` and `assume` remain language/document data, preserved through parsing, printing, edits,
rename, undo, saving, sharing and reopening. ADR-0077 retires the figure randomizer. The internal claim sampler
in ADR-0073 preserves fixed-radius ratios and validates sampled
domains; unresolved retained-engine reactivation gates are in `docs/claims-reactivation.md`.

## 2. Repository and dependency rules
packages/num      tolerance, noise floor, seeded RNG, Field<T>: Float, Rational, ModP
packages/kernel   values, capabilities, document model + invariants, tool registry,
                  field-generic geometry, selectors, transformations, layers, evaluator
packages/claims   claim semantics (3-valued, NDG data, polynomial conditions),
                  hypotheses, samplers, the two-regime tester, verdict rungs, jobs
packages/lang     lexer, parser, printer, diagnostics, migrations, docs generator
packages/scene    viewport, scene builder, clipping, labels, hit-testing
packages/editor   editor core: applyEdit, history, selection, tool state machine, GUI
                  selector choice, autosave policy, share links, debug report (no DOM)
packages/export   SVG, PNG (via scene), TikZ, Asymptote, LaTeX text escaping
packages/discovery the finder, special positions, lemma tags, branch-fix diagnosis (ADR-0035)
apps/web          React UI, canvas renderer, worker host
docs/             SPEC.md, STATUS.md, adr/, language.md (generated),
                  examples-source.md, library-source.md (maintainer), beta-reports/
examples/         *.geo files (maintainer statements + classical theorems)

Allowed imports (dependency-cruiser enforces): num → (none) · kernel → num ·
claims → kernel, num · lang → kernel, claims, num · scene → kernel, num ·
editor → kernel, claims, lang, scene, num, discovery · export → scene, kernel, lang, num ·
discovery → kernel, claims, num (ADR-0035) · apps/web → all. The tool registry is a VALUE
from `createRegistry()`, passed as a parameter, never a singleton; tests may build extended registries.

## 3. Numerics (packages/num)
### 3.1 Tolerances (tolerance.ts is the only file with tolerance literals)
- `ctx.scale`: diameter of the bounding box of free points and explicit radii (≥ 1),
  passed in `EvalContext`, never global.
- `EPS = 1e-9` (relative): construction zero tests (`isZeroLen` vs EPS·scale,
  `isZeroArea` vs EPS·scale², dimensionless otherwise).
- `BAND = 1e-7` (relative): DECISION band for selectors, incidence in `other(P)`, and
  hypotheses. A deciding quantity inside the band → AMBIGUOUS → Undefined. No decision
  ever flips silently.
- Noise floor for float claim evaluation: `floor = max(|r(x + δ_k) − r(x)| over k = 1..3,
  FLOOR_MIN)`, with δ_k three independent random perturbations of all free inputs of
  size 1e-10·scale and `FLOOR_MIN = 1e-14`. TRUE iff residual < 100·floor; FALSE iff
  residual > max(1e4·floor, FALSE_ABS) with `FALSE_ABS = 1e-8` (a residual of 1e-10 is
  never called false, whatever the floor estimate); otherwise AMBIGUOUS. A sample whose floor exceeds `FLOOR_MAX = 1e-6` is ILL-CONDITIONED
  (invalid, not false). The FLOOR_MIN clamp prevents "0 < 100·0" from failing on
  exact-looking float results.
  For a free parameter the unit is its range. At an exact endpoint reflect the
  same perturbation toward the interior. For a step of magnitude below BAND
  limit its magnitude to EPS/2 so the closed endpoint remains unambiguous.
  The original figure is always checked first (ADR-0316).
  A numeric decision requires a representable nominal movement at relevant coordinates.
  When the step rounds away the finder can still use an exact result over Q
  within the usual bit budget. Otherwise report ill-conditioning. A positive numeric circle or pencil
  test also requires agreement across chord pairings or incidence at the intersection
  of the best-separated lines respectively. Withhold the result on disagreement.
  Convexity requires the fan from the first vertex to fit on one open side of the
  first edge. These checks are specified in ADR-0319.
  For floor-only checks a positive numeric result must also have residual ≤ BAND.
  For length and ratio comparisons the two terms must agree to EPS relative
  to their mean (ADR-0319).
- Determinism: bit-identical within one engine; across engines identical up to EPS with
  every discrete decision identical (guaranteed by the bands).
- Conics (ADR-0042) are decided with the same constants on normalised quantities: incidence on
  Q(P)/|∇Q(P)| as a length; the degeneracy of a conic on its semi-latus rectum
  √(|det M|/(a² + 2b² + c²)^{3/2}) as a length; its type on the sign of ac − b², a parabola
  when its centre is at infinity for the figure (the scale over its largest real semi-axis as a
  dimensionless number, ADR-0044); its asymptotic directions on dᵀM₂d over a² + 2b² + c², times
  |d|² (dimensionless).

### 3.2 Seeded RNG (rng.ts)
Explicit seed objects, no global state; every random procedure takes and reports a seed.
Cryptographic randomness is used only where §10.5 says so.

### 3.3 Fields (field.ts, rational.ts, modp.ts)
`interface Field<T> { zero, one, add, sub, mul, div, neg, eq, isZero(x, dim, ctx),
sign(x, dim, ctx) → -1|0|1|'ambiguous'|'none', sqrt(x) → T | Inexact,
sin/cos/atan2 → T | Inexact, fromRational, toNumber }`.
- `FloatField`: tolerance-aware zero/sign; sqrt/trig always succeed.
- `RationalField`: exact BigInt fractions; sign exact; sqrt succeeds only on perfect
  squares, otherwise `Inexact`; trig `Inexact` except exact special values (0°, 90°, …).
- `ModPField` (p = 2^61 − 1): exact; `sign` returns 'none' (no ordering), so any
  sign-based selector or hypothesis is not evaluable mod p; sqrt/trig `Inexact`.
- Discovery uses a separate interval field with 1,536 fractional bits. It rounds bounds
  outwards. A nonzero discrepancy vetoes the finding. Inadequate resolution, excessive
  growth along the construction path and unsupported operations also withhold the finding.
  No interval can turn an undefined or failed local check into a success. This guard leaves
  the drawing, numeric claim evaluator and exact rungs unchanged (ADR-0124, ADR-0129,
  ADR-0158, ADR-0161, ADR-0180, ADR-0200, ADR-0217).
`Inexact` propagates like Undefined but means "not representable in this field".
`withDivisorLog(F)` and `withSqrtLog(F)` record every divisor and every square-root
request (used for NDG conditions and "unsupported" reasons).
Reserved for Phase 2 (documented only): `QuadExt(F, d)` (for example d = 3 for 60°
rotations), `PolyFractionField`, `DegreeBoundField`.

### 3.4 Exactness
Number literals (`2`, `0.1`, `2/3`, `-3/4`) are exact rationals; arithmetic on exact
numbers stays exact. Exactness of a construction is DISCOVERED by running it over
RationalField (no hand-written tags). The generated docs list, for each tool, whether
its exact run can succeed. Known main gap: `rotate(O, θ)` for θ not a multiple of 90°
(60° needs √3), which QuadExt will close.

## 4. Values and capabilities (packages/kernel/value.ts)
Generic over the number type T:
- `Point { kind:'point', x, y }`
- `Line { kind:'line', p, d, lo, hi, chiral, outside? }`: points p + t·d, d ≠ 0 not
  normalised, t ∈ [lo, hi]; with `outside` (ADR-0032), t ≤ lo or t ≥ hi (two rays). `chiral` records how d behaves when the whole figure is mirrored:
  directions from two points (line, segment, ray) and bisectors are achiral; every 90°
  turn of a direction TOGGLES the flag (perp toggles its line's flag; perp_bisector,
  tangent, polar, radical_axis and ext_bisector turn an achiral direction, so they are
  chiral); parallels and transformed images keep their input's flag. Under mirroring,
  "further along d" keeps its meaning on achiral lines and swaps it on chiral ones;
  §7 relies on this, and a test checks the flag against actual mirrored figures.
- `Circle { kind:'circle', c, r2, arc: null | { from, to }, anchor?: Point }`: r2 > 0;
  arc counter-clockwise; `anchor` = a known point on the circle, used by gliders. Every
  circle tool that has one sets it: circle(O,A): A; circle(A,B,C), circumcircle, cline:
  A; diameter_circle(A,B): A; ninepoint_circle(A,B,C): the midpoint of BC; incircle and
  excircle: the touch point on BC; `apply(T, c)` maps the anchor (so circles in derived
  layers keep exact gliders). Only circle(O, r) has none.
- `Num { kind:'number', v, exact? }` · `Polygon { kind:'polygon', pts }`
- `Transform { kind:'transform', t: { type:'similarity', anti, a, b } }` (z ↦ az + b or
  a·z̄ + b) or `t: { type:'mobius', anti, a, b, c, d }` (z ↦ (aẑ + b)/(cẑ + d), ADR-0032), or
  `t: { type:'projective', m }` (a 3×3 matrix on (x, y, 1), never normalised) or
  `t: { type:'composite', maps }` (Möbius and projective factors in order, ADR-0040).
- `IdealPoint { kind:'ideal_point', d, chiral }` (ADR-0040): the point at infinity of the
  direction d (a representative, not normalised); never drawn; the meet of two parallel lines.
- `Conic { kind:'conic', a, b, c, d, e, f, anchor? }` (ADR-0042): the points where
  a·x² + 2b·xy + c·y² + 2d·x + 2e·y + f = 0, in the normal form det M = a² + 2b² + c² (M the
  symmetric 3×3 matrix), so one point set has one value; only non-degenerate real conics; the
  type (ellipse, parabola, hyperbola) is derived, never stored; `anchor` a known point (gliders,
  conic_to_circle). A circle is never a conic: circle tools keep returning circles; a projective
  map's image of a circle or conic is a conic. Float values may additionally retain an immutable
  local polynomial chart `Q(origin + Y)` (ADR-0072) so translation does not discard useful
  precision. Numeric consumers preserve/use this chart; document syntax and the canonical
  six-coefficient exact representation remain unchanged.
- `Undefined { kind:'undefined', reason }` and `Inexact { kind:'inexact', reason }`.
Reserved kinds (documented only): Locus. Capabilities: point; curve
(line | circle); linear; round; number; transform; polygon; and (ADR-0040) ideal, ppoint (a
point or an ideal point), and (ADR-0042) conic, which only declaring overloads take. A kind a tool does not
accept → Undefined("<tool> does not accept <kind>"), so future kinds are safe by default.

## 5. Document model (packages/kernel/document.ts)
Document = { version, objects (construction order), layers, views, claims, assumptions,
viewport, commands, meta }: the ENTIRE state.
Object = { id (never reused), name (unique), def: Expr, style, layers: non-empty set,
managedBy?: rule id }. Expr = Ref | Lit (exact) | Call(tool, Expr[], selectors).
Nested calls are trees; inline subexpressions have NO identity (they cannot be named,
claimed, styled, hit-tested or imaged; only their result object can). Free state lives
only in definitions: `(x, y)`, `on(obj, param)`, `param(min, max, v)`.
Invariants (`assertInvariants` after EVERY edit in tests and dev builds):
I1 names unique and grammatical, managed names reserved; I2 every Ref points to an
EARLIER object; I3 every object has ≥ 1 existing layer; I4 each managed object sits after
both its source and its rule's transform, and matches its rule exactly; I5 claims and
assumptions reference existing objects; I6 ids unique, never reused; I7 views reference
existing layers, have unique names and valid text and framing (ADR-0282); I8 version current; I9 command names unique, their steps refer to inputs and
earlier steps.
A command (ADR-0279) = { name, inputs, steps, results }: a construction the figure names and uses
as a tool. A use is a call; `registry.forDocument(doc)` holds the tools of the figure. Law K1: a
command gives what its steps give, bit for bit, in every field. Law K3 (ADR-0281): `repeat n` gives
the same command as its steps written n times, and prints back as the loop.

## 6. Tools (packages/kernel/tools/*)
### 6.1 ToolSpec
{ id, name, family, signatures (capability tuples, overloads), outputKinds,
  compute<T>(F: Field<T>, args, selectors, ctx) → Value<T>   // the ONLY implementation
  candidates?<T>(F, args, ctx) → Value<T>[]                   // branchable tools
  degenerate: string[] (each a test), export mapping or 'numeric', doc, examples }
Signatures also carry data read elsewhere: `symmetry` (ADR-0029), `guarantees` (the facts a
result has by construction, as claim templates: ADR-0035), `map` and `imageOf` (what a map
does, and which overloads are images: ADR-0039), `radical`, `absolute`, `preserves`.
Nothing outside the registry enumerates tools.

### 6.2 v1 tool set
Points: `(x,y)`/`point(x,y)` · `on(obj[, param])`: line-like (param t, clamped to the
range); circle with an anchor (homogeneous stereographic parameter (u : v) from the
anchor: rational, reaches the anchor at v = 0); `circle(O, r)` without a rational point
(angle parameter) · `param(min,max,v)` · `midpoint` · `divide(A,B,t)` · `intersect(a,b,
selectors)` · `other(a,b,P)` (Vieta / reflection in the line of centres: exact) ·
`foot(P,l)`, `foot(P,A,B)` · `center(c)` · `circumcenter`, `orthocenter`, `centroid`,
`ninepoint_center` · `incenter`, `excenter(A,B,C)` (opposite A) ·
`tangent_point(P,c,selectors)`.
Lines: `line`, `segment`, `ray` · `parallel(P,l)`, `perp(P,l)` · `perp_bisector` ·
`bisector(A,B,C)` (of ∠ABC at B), `ext_bisector` · `tangent(P,c)` (P on c) ·
`tangent_from(P,c,selectors)` · `polar(P,c)` · `radical_axis(c1,c2)`.
Circles: `circle(O,A)`, `circle(O,r)`, `circle(A,B,C)` = `circumcircle` · `cline(A,B,C)`
(a circle, or the line when collinear: the v1 variable-kind tool) · `diameter_circle` ·
`incircle`, `excircle` · `ninepoint_circle`.
Transformations: `reflect(l)`, `reflect(P)`, `rotate(O,θ)`, `homothety(O,k)`,
`translate(A,B)`, `spiral(A,B,C,D)` (A→C, B→D), `compose(T1,T2)` (T2 first),
`inverse(T)`, `apply(T,X)`, and image sugar `reflect(X,·)`, `rotate(X,O,θ)`,
`homothety(X,O,k)`, `translate(X,A,B)`, `spiral(X,A,B,C,D)`.
Measures: `dist`, `dangle(A,B,C)` (directed, mod 180°), `angle(A,B,C)` (undirected),
`ratio(A,B,C,D)`, `area`, `power(P,c)`, `radius(c)`; arithmetic and sqrt/sin/cos/tan
(degrees) on numbers.
Display: `polygon`, `mark_angle`, `mark_right`, `mark_segment`, `text`.
Sugar: `triangle A B C [acute|obtuse_at_A|…]` → three free points (deterministic from a
hash of the line), polygon, `assume` lines. Right angles are constructed, never assumed.
v1.1 tools (Run 13): `spiral_center`, `isogonal`, `symmedian`, `pole`,
`radical_center`, `arc`.
`symmedian_point` (ADR-0033, the Lemoine point). Run 14 (ADR-0032): `inversion(c)`, `inversion(O, k)`, and the presets `sqrt_bc`,
`orthocenter_inversion`, `inversion_fixing`, `inversion_swap`, and (ADR-0034) `feet_inversion`,
`sqrt_bc2` (compositions of the tools above). Run 16a (ADR-0040): `projective(A,B,C,D,A′,B′,C′,D′)`,
`send_to_infinity(l)` (the stated chart of ADR-0040 decision 12), `harmonic_conjugate(A,B,C)` and
`harmonic_conjugate(a,b,c)`; `intersect` of two parallel full lines is their ideal point, and
`line(P, X∞)` is the parallel through P. Run 16c (ADR-0043): `intersect(k1, k2, selectors)` of two
conics or a conic and a circle (up to four candidates; `other(P, Q, R)` gives the fourth exactly),
`foci(k, selectors)` (an ellipse's or hyperbola's two foci, a parabola's focus, a circle's centre).
ADR-0045: `tangent(c1, c2, selectors)` and `tangent_point(c1, c2, selectors)`, the common tangents
of two circles, two conics or a circle and a conic (up to four; the line is the tangent of c1 at
its touch point, which selectors judge), and `exsimilicenter(c1, c2)`, `insimilicenter(c1, c2)`.

ADR-0088 adds `kimberling(A,B,C,n)` for triangle centers X(1) through X(200).

### 6.3 Degenerate behaviour (each item is a test)
Parallel / coincident lines → Undefined; coincident defining points → Undefined;
collinear circumcircle → Undefined (use cline); concentric circles → Undefined; tangency
→ the double point; glider on a degenerate object → Undefined; zero homothety ratio →
Undefined; transform of Undefined → Undefined. Bisector of a straight angle → the
perpendicular at B; of a zero angle → that line; ext_bisector correspondingly.

## 7. Branch selection
Branchable tools produce a candidate list (0–2 values; 0–4 for conic ∩ conic and conic ∩ circle,
ADR-0043, and for common tangents, ADR-0045). Selectors (applied in order):
- Filters: `same_side(Q, l)`, `opposite_side(Q, l)`, `on_arc(B, C, [not] A)`,
  `between(A, B)`, `inside(c)`, `outside(c)`.
- Rankers: `other(P)` (P must lie on both objects within BAND; picks the candidate
  farther from P; both candidates within BAND of P → the double point), `near(P)`,
  `far_from(P)` (the nearest / farthest of any number of candidates; a tie with the runner-up
  within BAND → ambiguous). On conic ∩ conic `other(P, Q, R)` (three distinct common points)
  gives the fourth common point without square roots (ADR-0043).
- Low-level: `along(+)` / `along(−)` (line ∩ curve: the candidate further / less far
  along the line's direction d); `orient(+)` / `orient(−)` (circle ∩ circle: sign of
  cross(c2 − c1, P − c1); tangent choices: sign of cross(O − P, T − P)). Shown with a
  neutral note, never a warning. Common tangents of two circles (ADR-0045) carry both labels:
  `along(−)` the external pair, `along(+)` the internal pair (measured along O₁→O₂, achiral, no
  line argument: reflection-equivariant), `orient(±)` the side of O₁O₂ where the touch point lies.
ORIENTATION DEPENDENCE (exact definition): a selector is orientation-dependent iff it is
`orient(±)`, or `along(±)` on a line with `chiral = true`. All other selectors are
reflection-equivariant. Invariant (law L16): a script with no orientation-dependent
selector can never receive the orientation verdict of §10.5.
Rules: a deciding quantity within BAND → Undefined("ambiguous: …"); zero survivors →
Undefined("no intersection satisfies …"); two survivors → Undefined("ambiguous: add a
selector"); ranker ties within BAND → Undefined. No tool reads previous values. A bare
index (`intersect(a, b, 2)`) and a two-candidate call without selectors are parse errors
with a hint.
GUI choice (packages/editor) when the user clicks a candidate, in this order, taking the
first kind that singles it out (within a kind, the largest decision margin):
`other(P)` for an existing P at the other candidate → `same_side`/`opposite_side`/
`on_arc` with points from the construction → `along(±)` / `orient(±)` → `near(P)` only
for a named point incident (within BAND) with the clicked candidate. With four candidates
(ADR-0043): `other(P, Q, R)` with points at the three others → one filter, else two filters whose
kept candidates meet in the clicked one → `near(P)`; conic ∩ conic has no low-level selector.
Common tangents of two circles (ADR-0045): the tiers for four, then `along(±)` with a
reflection-equivariant selector that separates the pair, then `along(±), orient(±)`.
Local checks of apparent incidence include independent inputs in nested expressions,
sliders and gliders on inline carriers. Check boundary gliders by moving inward from
their clamped position. Rank eligible selectors by motions of the editable
objects. An inline coordinate in a carrier definition has no independent
drag handle (ADR-0319).

### 7.1 Points satisfying a condition

For a distance ratio on the segment joining the foci, the primary name in
the default all-solutions construction follows the internal division even
as the ratio crosses one. The exterior division is outside the segment.
Explicit selectors and branch keys on other carriers keep their usual
meaning (ADR-0321).

If the single representative of a near tangency misses the incidence tolerance on a
support, a conditional point reports ambiguity. When Move such that tests equality,
preserve the original domain and compare without common literal shifts or nonzero
factors. Below unit magnitude the scale is the larger of the two magnitudes, except
for equal zeros or a literal zero target. This also applies to rechecks. The search
can sign the residual for zero distance to a line or for a straight or zero ordinary
angle. Accept the placement using the original domain and target. Snap records
approximate free coordinates and confers no additional hypothesis (ADR-0319).

Construct all intersections of the specified carrier with a distance, distance-ratio, ordinary-angle or incidence locus. Preserve each observed branch across clipping, dragging and serialization. A constrained continuum is drawn and awaits a user-selected position. An omitted carrier creates a named locus with a draggable representative. [ADR-0087](adr/0087-point-satisfying-a-condition.md).

### 7.2 Constructed traces

Use `trace(X, D)` for a point locus or moving line's envelope, and `trace(X, P, c)`
for a free input P following an independent carrier c. A trace stores its recipe,
retains disjoint sampled paths and supports gliders, reverse lookup, playback and
numerical recognition. `trace_fit(k)` constructs the full supporting figure.
An optional shape, as in `trace_fit(k, "line")`, fixes its type for later constructions.
If a new fit has a different shape, the requested figure is undefined.
Only the independent stationary case is exact. See [ADR-0100](adr/0100-constructed-traces.md).

## 8. Transformations, layers, views
### 8.1 Transformations
Similarities in v1; Möbius maps (inversion) from Run 14 (ADR-0032: images of lines and
circles change kind, segments become arcs or rays, the centre's image is Undefined). `apply` maps every kind (ranges and arcs mapped, anti-similarities
reverse arc orientation, the chirality flag is kept). Laws: apply∘inverse = id; compose
associative; apply(compose(S,T)) = apply(S)∘apply(T); incidence preserved.

### 8.2 Layers
Layer = { id, name, visible, locked, opacity, order, rule? }; "main" always exists;
visible iff not hidden and ANY layer visible.
DERIVED LAYER rule = { transform: Ref, source: layer id, suffix: "*" (configurable),
exclude: object ids }. The kernel maintains a managed image `X*` = apply(T, X) for every
object X of the source layer (now and later), except objects styled `[noimage]` and
objects in `exclude`. There is NO closure-based exclusion: under `spiral(A,B,C,D)` the
images of A, B, C, D are wanted, and under √(bc) the images of B and C are the point of the
map. Images may be Undefined (the inversion centre's image exists, Undefined with its
reason). Images that coincide with their sources are hidden by the scene (§13), not
removed from the document. Managed names are reserved: a user object or
pasted text using such a name is an error ("A* is the image of A in layer inv"). Each
managed object is placed after both X and T (I4); adding an object to the source
appends its image; redefining or moving T re-validates. Deleting the rule deletes its
managed objects. Rules may chain; cycles are rejected. Building "in" a derived layer means
adding ordinary objects to it; the preimage of Y is `apply(inverse(T), Y)`.

Before the layer and property controls commit a move, layer removal or image
exclusion, check the actual edit for lost images, dependent objects, claims,
assumptions and rules. Also check for saved views and handout diagrams left
with no layer or exposed to new content. Confirm these changes against the
same drawing and layout. Cancel leaves both untouched (ADR-0318).

### 8.3 Views
Freehand lecture annotations (ADR-0084) belong to the figure. Each ordered stroke stores a colour, a logical-pixel width and sampled world coordinates. It contributes to Fit and exports. Construction tools ignore strokes when picking inputs.

View = { name, layerVisibility, viewport?, frame?, ask?, note? } (ADR-0282).
A saved frame records the canvas width and height in CSS pixels. Both must be finite
and positive, and the view must have a viewport. A question can contain 400 Unicode
code points and a private note 4000. View order determines presentation order. A
missing question carries the previous question forward. An empty question clears it.
A figure without views has one presentation step.

Ordinary applyView preserves the visibility of unlisted layers. Present hides them,
retains a visible object if any of its layers is shown, and keeps hidden dependencies
available for evaluation. No claim marks or diagnostics belong on the board. Saved
strokes start hidden. Explicitly selecting a view distinguishes consecutive rows whose
drawings match, without adding that selection to the file.

### 8.4 Drag-through
Dragging a managed image X* of a free input X sets X := T⁻¹(cursor) (gliders: projected
to their parameter). If T depends on X (X defines the reflecting line or the inversion
centre), X* is NOT draggable (stated rule, tested). Inversion inherits this unchanged.

## 9. Evaluation (packages/kernel/evaluate.ts)
`evaluate(doc, registry, F, ctx)` for any field F: total (never throws), construction
order, pure. `evaluateFrom` (incremental) must equal a full evaluate. The float run draws
the figure; the Rational run is the oracle; the ModP run serves the tester (§10.5).

## 10. Claims engine and document hypotheses (packages/claims)
### 10.1 Claim kinds
collinear · concyclic · concurrent · parallel · perpendicular · on(P, curve) ·
tangent(curve, curve) · equal points · `AB = k·CD` (k exact) · `AB/CD = EF/GH` or
`= number` · directed angles `n∡ABC = ∡DEF` (mod 180°) and `∡(l, m) = θ` · undirected
`angle(A,B,C) = angle(D,E,F)` and linear forms `angle(A,B,C) ± angle(D,E,F) = θ`
(statements like "∠BHC + ∠A = 180°" or "∠A + ∠B = 90°") · (ADR-0040) `cross_ratio(A,B,C,D) = k`
and `harmonic(A,B;C,D)` for four collinear or concyclic points (the complex cross ratio),
`cross_ratio_lines`, `harmonic_lines` for four concurrent lines; collinear accepts points at
infinity · (ADR-0042) on(P, k) and tangent(l, k) with a conic k, and `conconic(A,…,F,…)` (the
points on one conic: one determinant condition per point after the fifth, NDG distinct and no
three collinear). · (ADR-0051) `similar(ABC, DEF)` and `congruent(ABC, DEF)` (A ↔ D, B ↔ E, C ↔ F;
directly or oppositely, by proportional or equal sides) and their orientation forms
`similar_direct`, `similar_opposite`, `congruent_direct`, `congruent_opposite` (NDG: both
triangles proper), `AB·CD = EF·GH` (`length_product`) and `AB + CD = EF` (`length_sum`: the
squared condition with an order item; not polynomial).
Each kind defines, generically over Field<T>: `conditions(values)` (must all be 0),
`ndg(values)` (must all be non-zero: NON-DEGENERACY data), and a float `residual`
(dimensionless, ≥ 0). Directed angles use the complex form: with
z₁ = (C − B)·conj(A − B) and z₂ = (F − E)·conj(D − E), the condition is
Im(z₁ⁿ·conj(z₂)) = 0, NDG z₁ ≠ 0 and z₂ ≠ 0 (for n = 1 this is the cross/dot formula).
Lengths enter as squares. POLYNOMIAL KINDS (the whitelist for the prime-field rung):
collinear, concyclic, concurrent, parallel, perpendicular, on, tangent, equal points,
length and ratio equalities, directed angles, cross ratios and harmonic quadruples, conconic,
similar and congruent triangles (every orientation form), length products (ADR-0051). Undirected
angles, sums of lengths and anything involving order or inequality are NOT polynomial kinds. Kinds also carry their argument symmetries and
optional finder hints (ADR-0035); the kinds are a registry value (`claimKindRegistry`).

### 10.2 Three-valued evaluation
`evalClaim` → true | false | undefined(reason) for the current figure: NDG failure →
undefined("degenerate: …"); otherwise by the rung that applies (§10.5). Current-figure results in both builds use this evaluation and never run a sampler.
Reopening a document recalculates the results quietly (ADR-0093, ADR-0098).

### 10.3 Hypotheses (`assume …`)
Open conditions only, checked with a BAND margin: `acute(A,B,C)`, comparisons of
undirected angles or lengths (`angle(B,A,C) > 90`, `AB < AC`), `scalene(A,B,C)`,
`P inside polygon(…)`, `A, B, C, D in order on l` / `on c` (cyclic, either direction),
`convex(A,B,C,D)`, `AB ≠ AC`. Equality assumptions are parse errors ("construct it").

### 10.4 Samplers
LOCAL (default): random similarity + Gaussian noise σ = 0.02·scale on free points; glider
parameters perturbed locally; no mirroring. It cannot cross configuration boundaries.
GLOBAL: random similarity + σ = 0.3·scale; gliders uniform over their range (circle
gliders uniform in angle, then converted to (u : v)); params uniform; hypotheses enforced;
EXACTLY half the samples mirrored WITHOUT flipping any selector. "In order on" hypotheses
whose points are all gliders on one object are sampled ordered (sorted parameters);
otherwise by rejection, with a retry budget of 50·N and a "hard to satisfy" report below
5% acceptance (never silently testing fewer figures).
For exact rungs, samples are rounded to a coarse rational grid (denominators ≈ 2^10) and
glider parameters to coarse rationals.

Fixed literal radii are construction constants, multiplied by one exact rational common
similarity scale. The sampler preserves their ratios. Invalid sampled inputs (including
unrelated ones) return structured invalid retained jobs before any RNG domain call. Do not repair zero or
negative radii, swap bounds or discard objects. Strict circular order requires distinct
points using the existing BAND margin. Public claim testing remains disabled.

### 10.5 Verdict rungs and verdicts
Per sample, the first rung that applies:
1. EXACT OVER Q: the claim's closure runs over RationalField without `Inexact`, within a
   size budget (BigInt bits per value; exceeding it falls through). Conditions are
   tested for exact zero.
2. EXACT MOD p: the claim kind is a POLYNOMIAL KIND (§10.1), the closure contains no
   sign-based selector and no sqrt/trig, and runs over ModPField (hypotheses play no role:
   an identity does not depend on them). Values
   are drawn uniformly mod p with cryptographic randomness (this rung tests the algebraic
   identity, independent of the figure's configuration). `other(P)` is allowed here
   (Vieta), which is one reason the GUI prefers it.
3. NUMERIC: float evaluation with the noise floor of §3.1.
The verdict states the rungs used ("exact over Q, 200/200").
LOCAL test (default "Test" and the first line shown): HOLDS IN THIS CONFIGURATION
(all valid samples true) · FALSE (all false; "true in the current figure only" when it
holds there) · MIXED (both; with an example and a counterexample document) ·
INCONCLUSIVE (too many undefined/ambiguous/ill-conditioned, with reasons).
GLOBAL test (on demand, and automatically after the local test when the script has
`assume` lines, as a second line from the worker): HOLDS ACROSS THE DECLARED
CONFIGURATION (counts, plus "n samples rejected by hypotheses") · ORIENTATION-DEPENDENT
(the closure contains k orientation-dependent selectors and EVERY failing sample holds when
those selectors are flipped in that sample; the tester flips all k together, then each one
alone (k + 1 evaluations), and when a single flip repairs every failing sample it names
that selector: "line 7's `orient(+)` encodes a side; use `same_side(A, …)`"; samples are classified by this flip test, not
by whether they came from the mirroring step, because large noise can also reverse a
figure's orientation; names the selector and line, and the reflection-equivariant
alternative) · CONFIGURATION-DEPENDENT (some failing sample does not hold even with the
selectors flipped; one example document) ·
INCONCLUSIVE. Global findings are information, never a red badge.
Never the words "proved", "proof", "proven" (CLAUDE.md). Every result carries its seed
and its counterexample documents.

### 10.6 Discovery (packages/discovery)
A search uses the construction and its hypotheses. The stated claims, object names, example
identity and explanatory text give no ranking hints. The current drawing and nearby samples
screen candidates. Every reported link passes the local check and independent numerical
guards, including a check under motion (ADR-0131). A recognized triangle center needs its
own confirmation. A theorem may use that identification only as a displayed premise.
Validate the prerequisites of a construction explanation, including whether a reported
second intersection is distinct (ADR-0189, ADR-0227).

When contacts can merge, look between ordinary single-input samples. Use up to eight
refinements per motion and up to 16 steps on either side of a contact (ADR-0250,
ADR-0251). Test the resulting claim under its hypotheses. A false answer withholds the
link. These extra checks never increase the local tally. Apply the same rule when a
hidden entry is opened.

Order the results as follows (ADR-0107, ADR-0110, ADR-0117, ADR-0215).

1. Relations with no complete derivation from the construction and earlier findings.
2. Longer derivations with cost at least `LONG_DERIVATION_COST` (20). Use the cheapest
   witness found. Definitions are free. Count applications and the costs of their inputs.
   An angle combination counts the absolute integer row coefficients and the costs of
   the premises. Retain the actual rows, dependencies and orientation checks.
   Also show a checked new circle or alignment obtained from an angle condition
   or a combination of angle relations (ADR-0259), even when its derivation is
   short. Include parallelism from a stated or displayed angle equality or a bisector
   combined with another angle rule (ADR-0265). Label the converse with its actual
   cost. Use the standard group when a
   named theorem applies. Immediate angle consequences of known circles stay hidden.
3. Locally checked identifications. Keep the names visible when grouping them.
4. Standard configurations, folded by triangle where possible. Label identifications
   and standard groups **Configuration**. Put the short name beside the tag without a
   theorem description (ADR-0255). Keep the checked statement, evidence and available
   derivation for each member.
5. Construction facts and short consequences. Keep the full index, with its counts,
   filters and reasons. Page six entries at a time. An entry requires individual checking
   before it can be presented as a finding or added to the document (ADR-0114).

Search up to 20,000 candidates and count up to 2,000,000 tuples per kind, with a first
look at 1,000. The default limits are 60 local tests at 200 samples and 50 results.
Use up to 24 base triangles, 5,160 center or point roles and 128 point matches.
Check up to 4,000 patterns and keep up to 64 facts per library scan. Try up to 120 point
pairs and 20,000 checks on temporary constructions. Show the applicable limits, actual
counts and any early stop. Keep the names of skipped kinds visible and group their reasons
under **Not searched** (ADR-0249).

**Special positions** uses up to 4,000 candidates and counts up to 200,000 tuples per kind.
Shortlist up to 24 targets and return at most 12 confirmed positions (ADR-0246).
Recheck the statements on the rounded placement, require the hypotheses and preserve
defined objects. Evidence at a position concerns that placement alone. Its draft is
separate from the document.
Only start either search on an explicit request. Loading, dragging and editing do
not start searches. The app requests a stop at 20 seconds for either job. A partial result can include
completed checks only. Group any relations whose comparisons were interrupted under
**Ranking incomplete** (ADR-0234). Cancellation discards the run.

## 11. Language (packages/lang)
### 11.1 Statements
`name = expr [attrs]` · `claim <claim> [name=…]` · `assume <condition>` ·
`triangle A B C [type]` · `style X <attrs>` (including `[noimage]`; `[show]` and `[digits=N]`
draw a measurement, ADR-0048) · `label X "…"` ·
`@version 1` · `@layer name [visible=false] [locked] [opacity=…]` ·
`@layer inv = image(T, main) [suffix=*] [exclude=X,Y]` · `@view name [layers=…] [viewport=cx,cy,zoom] [frame=w,h] [ask="…"] [note="…"]` ·
`@viewport …` · `# comment`. Expressions: nested calls, names, exact numbers (with ° for
angles), point literals, arithmetic, selectors (`along(+)`, `orient(-)`, …) as trailing
arguments; math functions may start a statement (`k = sqrt(t)`).
Commands (ADR-0279): `command name(A: point, k: number = 2) "…"`, one step per line, `result` before
what it gives, `end`. Used as `c = name(A, B)`, `X, Y = name(A, B)`, or `P = name.P(A, B)` for a step.
`repeat n … end` inside repeats steps; `otherwise(x, y)` is y while x does not exist (ADR-0281).
The SHORT notation (ADR-0061, `printShort`) is what the text panel shows: the same text with a
line or circle argument of point names written as a run (`foot(A, BC)`), a call of exactly three
point names glued (`circumcenter(ABC)`) and the two branches of one call as one statement
(`X, Y = intersect(ω, AB)`, `t, u = tangents(P, ω)`), only where that reads back to the same
definition. Files hold the canonical text. Both forms read back to the same document.
The optional view fields use the existing version and quoting conventions. A document
without these fields keeps its previous byte representation. Also read: `ABC triangle`, and `centre` for `center` in a tool name.
### 11.2 Names and tokens
Points: uppercase Latin letter, then digits or `_` + (digits | one letter | `{alnum+}`),
then primes: `A`, `A1`, `A_1`, `M_a`, `M_{ab}`, `H'`, `A_1''`. A trailing `*` (or
`**`, …) is part of a name ONLY when it immediately follows a point name with no
whitespace; such names are reserved for managed images. Elsewhere `*` is multiplication;
since number names are lowercase, `a*b` and `A*` cannot collide; in claims `A*B*`
tokenises as A*, B*. Everything else starts lowercase or Greek (`\omega` → ω).
`Ma` → error "did you mean M_a?".
### 11.3 Laws
Parse is total (per-line recovery). P1: parse(print(doc)) = doc (up to ids). P2:
print∘parse is idempotent. P3: parseInto keeps ids and styles of persisting names.
Diagnostics carry line, column and a fix hint. S1–S3 (ADR-0061): the short notation reads back
to the same document wherever the canonical one does, printing it is idempotent, and it is
never longer.
### 11.4 Versioning
`@version N` mandatory when printing; migrations with tests; old files load forever.

## 12. Editor core (packages/editor)
State = { doc, values, selection, hover, tool, toolState, history, viewport, activeView? }. Every
change is an edit through `applyEdit` (add, remove with cascade list, rename, redefine,
style, layers, derived layers, views, drag, replaceText, claims, assumptions; viewport
outside history). The selection holds any number of objects: in the Move tool a click with
Shift or Ctrl held adds the clicked object or takes it out, Ctrl+A selects what is drawn, and
the actions on a selection (hide, show, labels, move to a layer, remove) are one batch each
(ADR-0060). The style card applies every change at once, one undo per control (`liveStyle`,
ADR-0063). Objects selected in the Move tool become the picks of the tool chosen next, in
selection order (ADR-0064). Input consumption uses the same sequential machine, including
line-or-two-points slots and partial pairs; automatic finish refusals are reported immediately
with retryable picks (ADR-0071). Tangent/intersection candidate reuse requires construction
facts as well as current geometric coincidence, preserving independent coincident objects.
Apply transformation accepts its full supported shape set, including conics and annotations;
ideal points can be selected in Objects, since they have no canvas hit shape. Image sugar
retains its own narrower input capabilities (ADR-0071). With the mouse, a left drag on empty canvas in the Move tool draws a selection box
(the objects wholly inside it are selected) and the right button pans (ADR-0062). Drags are coalesced (a label drag, ADR-0049, writes its offset), and so is
the text panel's typing session (replaceText with `typing: 'start' | 'continue'`: one history
entry until any other action; ADR-0047); at drag end values are rounded to the FINER of the
power-of-ten grid 10^(⌊log10 scale⌋ − 4) and the power of ten just below 0.1 px at the
current zoom, and stored as exact decimals. GUI tools are data; one state machine runs
them; the GUI selector choice follows §7. Names of what a GUI tool builds: a free
conventional name (ADR-0016), else, for lines, segments, rays, circles and tangents built
from named points, a name from those points (l_AC, s_AC, r_AC, c_ABC, c_O, t_A, l_P; next
free variant `_2`, `_3`, …; grammatical and at most 12 characters), else l, l_1, … / c, c_1,
… (ADR-0050); existing objects are never renamed automatically. Local saving (ADR-0067): transactional revisions identify documents, editing sessions and
base revisions; stale writers preserve both versions as protected conflicts. Examples and
links are not saved until their first edit. Accessible persistent save state acknowledges
only completed transactions; failures retain the figure/pending data with retry and a
canonical `.geo` backup. Inspectable recovery preserves replaced figures when restoring.
History is bounded to ten ordinary revisions per document, 128 revisions and 8 MiB overall;
sole document copies, unresolved conflicts and restore predecessors are protected. Capacity
failure refuses a save instead of evicting protected data. Legacy current/previous slots
migrate together after whole-document validation, retaining originals until commit.
With no valid link or saved document, startup keeps the editor's existing empty drawing.
Recovery completion alone must not reset Write-up mode or invalidate file confirmation
(ADR-0269). A real document change still requires review.
See `docs/persistence.md` for the integration interface and lifecycle/platform limits. Portable documents (ADR-0069):
File offers named New/Open/Save/Save As with canonical `.geo` input/download fallback.
Complete file validation precedes replacement; unapplied drafts and failed recovery require
explicit user choices. Duplicate documents have separate recovery identities. Downloads
acknowledge a request independently of local save state. Checked share offers respect both
existing decoder limits; offline senders link to the configured canonical HTTPS application.
See `docs/document-files.md` for limits, draft behavior and privacy.

GeoGebra Import (ADR-0317) reads local `.ggb` files into ordinary editable 2D
constructions. Present the object count, warnings and skipped objects before
replacement. Preserve dependencies and verify saved geometry, including selector
branches. Skip unsupported dependencies transitively. Never execute embedded code.
Import uses the same recovery and replacement guards as Open. Downloads remain
`.geo` files. The limits and supported cases are in `docs/document-files.md`.
Honor saved checkbox visibility. Keep objects with unsupported show conditions
hidden and report them before import. Hidden objects remain in the editable file.
Automatic point names and angle values avoid covering visible points where
space permits. Prefer an on-screen direction for custom point captions.
If a default line name collides with a point or another name, try the other
compass directions, then offsets along the visible line within 100 px of
the same anchor. Explicit offsets take precedence.
Displayed Write-up formulas take their natural height, with only horizontal overflow
handled by a surrounding box.

Share links encode the public document as `#s=` + lz-string(text). A debug report
includes its text, app version, the last 50 edits and the user agent.

Private notes (ADR-0285) belong in author files, drafts, backups, undo and local
recovery. Use the kernel's `withoutNotes` projection before sharing or exporting,
including embedded PNG text, handouts and both link encoders. Sharing a .geo file
can include the notes only by explicit choice on that occasion. Redact historical
edits in debug reports independently of the current document, including batches
and replaced source. Questions, object labels and comments are public.

Only a completely parsed selected revision can resume its recovery identity.
Partial startup opens a separate working copy, names omitted views and offers
the exact original for download. Never infer identity by matching drawing text.

### 12.1 Present (ADR-0282–0288)
The session keeps the original state by reference and uses a disposable editor for
motion. Only non-label point drags, hover and viewport edits pass from board gestures
to applyEdit. Temporary strokes and focus belong to the session. No presentation
operation writes an authoring revision. Navigation stops at the ends, keeps moved
points and clears temporary marks. Reset restores the starting figure at the current
view. Edits to saved views in the editor use normal history, with one undo entry per
field typing session.

Layers → Views (ADR-0284) previews the presentation's visible layers. Opening a
row can hide unlisted layers on the canvas without changing ordinary applyView.
Ask first inserts the preceding drawing with the answer's question and leaves
the answer to inherit that question. Show from view assigns a selection to an
ordinary layer with the exact visibility pattern, reusing or creating it in
one action. Protect derived layers and their sources. Warn without blocking on
unlisted layers, empty drawings, repeated drawings with the same question and
a movable point constrained to a hidden line or circle.

The board (ADR-0283) starts on the view matching the canvas or the first view.
Keep the editor out of the page DOM and hold the draft timer. With pending text,
offer the last valid figure. Hold incoming links, files and update prompts.
The board fills the window even if full screen ends. Exit blanks the screen
until the author deliberately returns to the board or the editor.

Display the effective question and projected drawing on a single surface. The
board has an independent theme. Scale the entire drawing by
`clamp(min(width / 800, height / 450), 1, 3) × textSize` in CSS pixels and paint
at the destination pixel ratio. Use the inverse map for picking. Preserve the
saved world rectangle, or the centred viewport for legacy views. Views without
a camera share a fit. Place labels against the union of presented objects.
When changing views, fit displaced points down to one third of the original zoom
and offer Fit if necessary. Never reframe a drag. Interpolate display primitives
only. Respect reduced motion and finish on a press.

The Pen, Laser, Focus and Ghost tools (ADR-0286) change only the presentation.
Ink follows world coordinates. The laser is transient. Dim the complete background
once to 20% so overlapping objects stay equally dim. Project the previous geometry
through the current reveal and camera without text, labels or saved drawing.

Projector (ADR-0287) opens a blank window. Wait for confirmation before showing
the public board there or the private panel here. A portal receives only a projected
frame at the destination size and pixel ratio. Keep the document, private notes,
step list and next preview out of the frame. Freeze retains one frame and Unfreeze
publishes the current one. On loss of the original window or document, hide private
content, cancel gestures and require a decision before resuming.

A bundled lesson (ADR-0288) can start a session without opening a replacement
document. For a handout, strip private notes before taking the snapshot. Preserve
the framing and question of each view. Join only adjacent matching pictures and
include their distinct questions in order.

### 12.2 Persistent PDF handouts (ADR-0318)

Top-level lines of three or more consecutive dashes divide the original
Write-up into nonempty sections, including a dash underline parsed as a
Setext heading. Respect code, display math, quote and list boundaries.
Live shows a section break outside the active line. Retain the original
source in Markdown downloads. A printed rule remains available as `***`.

The dialog lists ordered writing, diagram and page break sections. Each
can be inserted, moved, hidden or removed. Breaks advance only between
printable content. Preview and print share the rendered sheets. Inserting
a diagram at the cursor splits the source reference at the original offset.

A saved layout uses the portable version 3 envelope, one `@writeup` JSON
string and one `@handout` JSON object above the same geometry. Without a
layout, preserve version 1 and 2 output exactly. Validate bounded fields,
finite cameras and non-overlapping text references before use. Recover the
drawing and write-up with a warning and the default layout on a bad layout.
Persist changes through normal author saves and recovery, independently of
geometry Undo. Opening the preview is read-only. Reset requires confirmation.

When a geometry Undo or Redo restores a layer, restore the corresponding
diagram choices unless the author changed them. Invalidate cached choices
on section removal, layout reset and document replacement. Refuse a layer
edit that would put the saved layout outside its portable limits.

Reconcile edits against the previous Markdown parts, including moves and
multi-event replacements. Preserve unaffected overrides, omissions, manual
section order and non-writing sections. Discard an override when its
source changes and notify the author. Track existing layers by name across
reloads. Never store private view notes with the layout. Sharing a file needs
explicit write-up consent for the layout. Links, embedded drawing text and
debug reports omit the layout even if it contains the only solution text.

When a source divider splits hidden or omitted text, keep the pieces out
of print. When a change joins that text to visible writing, keep the mixed
section hidden for the author to review. Native text Undo and Redo restore
the corresponding layout across a blur, subject to any newer layout edits.

## 13. Scene and rendering (packages/scene)

When picking on the board, rank competing point hits by distance to the center of
the dot. Keep scene order on ties. A drag may choose a movable point coincident in
world coordinates, giving priority to a single selected movable point (ADR-0319).

values + doc → SceneBuilder → Scene (world-coordinate primitives) → canvas | exporters.
y-up world; flip only in viewport.ts. Hit-testing uses the SAME primitives that are
drawn (law L8). Labels: text grammar, offsets as (angle, pixels). Labels are hit-tested on
the box their runs are drawn in, from the widths the renderer measures (one function places
the runs for drawing and picking); dragging a label in the Move tool writes its offset as ONE
edit, whole degrees and px, at most 100 px from its anchor; a point's dot wins over a label
under it (ADR-0049, amending ADR-0010 decision 13).
Measurements (ADR-0048): a number styled `show` whose definition is `dist`, `angle` or `dangle`
of named objects is drawn as its value (`digits` decimals, default 2; ° for angles): a distance
as a label at the middle of the measured segment, offset to the left of A → B in pixels (no
stroke); an angle as one arc at the vertex with the value outside it. Absent `show`: not drawn
(numbers were never drawn). Other numbers are not drawn and say why; an Undefined one is listed.
Coincident images: the scene does not draw a managed image whose value coincides with its
source within BAND (points on the mirror line or the inversion circle, the mirror line,
the inversion circle) WHILE THE SOURCE IS DRAWN. If the source is hidden (for example an
"image only" view), the image is drawn, so fixed points never disappear. Stateless, no
document change; tested.

When labelled geometric objects coincide across visible drawing layers, join their visible
names in drawing order (ADR-0305, ADR-0323). Keep generated stars and user-supplied
primes. Compare whole shapes, including line ranges, arc endpoints and mark styles.
For sampled traces the paths and gaps must match. Keep the individual targets and offsets.
A fixed image can add its name even when its redundant shape is suppressed. A layer change
or drag recomputes the label. Present and exports use the same placement as the canvas.

The canvas follows the system's dark scheme, or the reader's choice of light or dark (ADR-0276,
ADR-0277): dark paper, light ink, and every colour
of the figure mapped to a contrast of at least 4.5 : 1 with its hue kept. The document's colours
do not change, and exports, handouts and print stay light. Claim marks show how the claim
stands, and automatic labels keep off strokes (ADR-0274).

## 14. Export (packages/export)
SVG · PNG · TikZ (snippet + standalone; six-digit colours) · Asymptote `standalone`
(self-contained helper functions, named pairs, constructive where mapped, numeric
otherwise) and `aops` (`import olympiad;`, only functions verified in the vendored
olympiad.asy source; if its licence does not allow vendoring, aops output is snapshot-
tested and checked by hand in each audit). Shown measurements (ADR-0048) are drawn like any display-list item and label. Escaping table `texText` (ASCII specials,
Greek, ′ ″, ∩ ∪, ∠ ∡, ⟂ ∥, — –, °, ≤ ≥ ≠, →, ℓ with subscripts, √(…)); unknown characters
→ `?` + `% Warning` + UI message. CI (cached TeX Live + Asymptote image) compiles every
example's TikZ and standalone Asymptote and checks Asymptote's `write()` coordinates
against the kernel (≤ 1e-6·scale).
Asymptote planning uses an explicit stack for dependencies across objects. Expanding
commands preserves each helper and the first available name for it (ADR-0319).

## 15. Web app
Touch and panels (ADR-0320). A tap or hold on a fixed point can select it or
open its properties. A drag refusal requires actual movement. Choose among
coincident points using drag eligibility, including locks. Limit the side
panel width using the active palette width and the minimum canvas column.
Preserve a manually positioned viewport on rotation. Resize a fitted view
on phones and tablets to keep the construction visible.

User manual (ADR-0297). Publish static pages in `docs/` with an offline search index.
More actions and Help open the manual alongside the current draft. Generate reference
entries from the public tool and keyboard catalogs, registered functions, numbered
centers and contest examples. Include real interface captures and editable figures.
Link between the manual and the walkthroughs. The single file opens the hosted manual.

Olympiad guide (ADR-0294). Publish `guide.html` with the site. Cover transfer from GeoGebra by construction,
inversion of a layer, branch choices, constraints, traces, tools, claims and teaching.
Use screenshots of the public editor, editable examples and a link into the contest
archive. Keep prose, commands and images available without scripts. The installed site
includes the guide offline. The single file links to the hosted copy.

Controls (ADR-0278): one shared style gives every button, field, list, box and slider its look and
its size, 44 px on a phone; a panel states only what differs. The top bar is in groups: the figure
and its save state, undo and redo, tool search, examples and view, output.
Workspace navigation (ADR-0074): headers wrap at constrained widths, with triangle type
and Settings under More actions when needed. A filtered registry-backed tool search and
recent list choose through the same selection-input machine as the palette. The full
palette is twenty family buttons (ADR-0315): each shows its active or last used tool, opens a menu
of the others beside the palette and keeps its place; a press outside a menu closes it and is not
swallowed. It uses one roving tab stop and orientation-aware arrows/Home/End. Current-tool status
names picked objects and the expected next input. Explicit Pan preserves existing gestures
and wheel zoom; Properties opens the selected object's existing card.
Desktop panels collapse and resize with a reserved canvas width; up to 1023 px the page starts
with them closed. Tool and Zoom controls occupy a constant strip outside the drawable canvas.
With Move the selection bar is beside the selection, never over a drawn point, else in the
strip. A new point off screen refits a view that the user has not chosen (ADR-0275). Critical notices and recovery
actions stay in normal page flow; compact/expanded phone panels preserve at least 120 pixels
each of exposed drawing and visible source. Native focus and page navigation preserve access
to the figure, panel controls, palette and command bar at short heights. The user's own tools
(ADR-0280) are a toolbar of their own beside the palette; the browser keeps them as text, and a
figure carries those it uses. Ready-made ones are offered as examples (ADR-0281). Workspace preferences are separate
best-effort browser state, never geometry history or evidence of a saved document.
First-use guidance cannot replace existing geometry or unapplied text. See docs/workspace.md.

The contest browser (ADR-0290, ADR-0291, ADR-0293) opens on the IMO Shortlist. Include the main IMO
plane geometry problems from 1959, keeping the original problem numbers. Include the plane geometry
positions from IGO, APMO, RMM, EGMO, Balkan MO and Junior Balkan MO in both builds.
From 2015 include USAMO, USA TST and TSTST, CMO, China TST, Vietnam TST and Iran TST.
Keep a unique position across multiple sessions and name the round when numbering restarts.
A CMO entry gives the sitting year along with its archive year. A source can be an English
transcription or a translation of a cited original.
The source register in [examples-source.md](examples-source.md) identifies the papers
and exclusions. Search by topic or paper code, and filter by contest, level, year and number.
Preview a question or diagram before opening it. A link to a bundled paper or position follows
the same preview and document recovery rules. Defer navigation while Present is active.
Only an explicit click opens an external paper, using a URL from the bundled index.
The editable document contains the statement and the givens. A diagram for a construction
problem provides inputs to work with. Explain numerical placements and mark sources that
contain solutions.

A problem with multiple constructions (ADR-0316) has one catalogue entry and a
Construction selector in its preview. Switching choices changes the preview and its
placement instructions, preserves the question and source, and leaves the working
document untouched until open. Reopening the browser starts with the standard diagram.
Every choice must be a complete portable drawing, including any generated for a
particular number of sides or objects. A size menu enumerates examples only.
A guided lesson is tied to the problem and keeps its own teaching sequence.

Property cards (ADR-0070) commit a valid pending name before close/switch, including
Escape; invalid or locked drafts leave a persistent refusal. Fields follow undo/redo and
external document changes while preserving local partial input. Object visibility controls
use the scene's inherited style. Show writes `hidden=false` only to override inherited
hiding; otherwise it removes `hidden`. Layer visibility and opacity remain separate.

Modal dialogs (ADR-0068): Export, Share and Debug report share a native modal boundary.
Focus enters the named dialog; Tab stays among its visible enabled controls (or the dialog
itself when empty). The background is inert to pointer, keyboard and assistive navigation.
Editor shortcuts do not dispatch while a modal is open; native field editing and browser
shortcuts remain available. Escape closes only the topmost dialog without cancelling pending
canvas picks. Closing restores the invoker, an underlying dialog or the geometry canvas.
Future file dialogs must use the same policy.

Panels: Text (two-way, in the short notation, ADR-0061; per-line diagnostics; applies as you type after a 500 ms pause, never
over a figure changed meanwhile, ADR-0047), Objects (by layer, Undefined/Inexact
reasons; first the Measurements: every number with its definition and value as shown, ADR-0048;
each row is one line with an eye that hides or shows its object, ADR-0060, ADR-0275), Layers (shown, active, locked;
a new layer, a layer's name and "move the selection here" from the panel, ADR-0060), Help.
Style is edited in the object card. Objects includes the current claim results (ADR-0098).
For contest examples with documented numerical Move placements, check the recorded
conditions. While any condition fails, explain the missing premise and suspend the
matching contest goals. Snap back restores the relevant inputs in one validated,
undoable edit (ADR-0296).
View → Settings → Discovery (beta) controls both searches (ADR-0272). The local
workspace remembers an explicit opt-in when storage permits. A fresh or older workspace
defaults to off. Documents and URLs cannot change the preference. Turning it off cancels
the searches and clears search results, highlights and the position preview. Claims in
the document, their current verdicts and the editing history stay intact. While off,
omit discovery from the panels, palette and tool search. Standalone discovery commands
direct the user to Settings without dispatching a job.

When enabled, Objects → Claims exposes discovery even before the first claim. The palette,
tool search and standalone commands `find`, `discover` and `hunt` reach the same actions
(ADR-0111). Display progress, cancellation, limits and stale status. Present unexplained
findings, longer derivations and angle converses, tested identifications, folded standard groups and inspectable
short consequences in order (ADR-0110, ADR-0114). Each checked statement offers evidence,
a reason, highlighting and one undoable edit. Bind searches, follow-up actions and positions
to the original construction, claims, assumptions and request (ADR-0106).

Viewing a special position or branch fix projects that draft's values, claim
colours and measurements together. Explicit Fit frames the preview. Its
verdicts cannot colour another preview or the original figure. Closing the
view restores the original readout. Tests and edits still target the source
document until the author adopts the result (ADR-0322).

The separate Claims panel with local/global tests and counterexample documents remains internal (ADR-0065). While objects are selected a selection bar offers what can be done to all of
them in one click (ADR-0060), with colour, line style and the tools they start (ADR-0275). Command bar with registry autocomplete (several statements separated by `;` are one edit,
ADR-0061); shortcuts and help
generated from data; mobile (390×664) pan, pinch, drag and panels work. Views UI: v1.1.
(ADR-0051, internal builds only per ADR-0065) Every claim kind is reachable from the Claim tool (a line parameter takes a line,
segment or ray, or two points: `line(A, P)`; a kind's number comes from the tool's field) and
from the header's claim box, which lists the forms it reads, completes the word at the cursor,
and says what it could not read (the word, its column, the form to write); the logic is in
packages/editor (claim-tool.ts, claim-bar.ts).

## 16. Worker job protocol (ADR-0065, ADR-0111)
The public worker accepts the cancellable, time-sliceable `find` and `hunt` generators in
packages/discovery (ADR-0035). The host, fallback and worker receiver each enforce the
build boundary. Explicit internal builds also accept `testClaim` in packages/claims
(`local` or `global`, document, claim, seed and sample count) and `branchFix` in
packages/discovery (ADR-0036). The claim tester yields progress after each sample.
Public builds start the search worker only on explicit request with discovery enabled. Without workers the page runs
allowed jobs in slices (ADR-0030, ADR-0037, ADR-0052). The 150-object finder gate
requires every task to stay at or below 150 ms and fewer than 1% above 16 ms.

## 17. Testing laws, gates and budgets
L1 evaluate total; no NaN/±Infinity in Values (fuzzed). L2 determinism; evaluateFrom ≡
evaluate. L3 exact oracle: float vs RationalField for every tool whose exact run
succeeds, on random rational inputs EXCLUDING inputs within BAND of a degeneracy. L4
language laws P1–P3. L5 share links round-trip the public projection and author files
round-trip the complete document (ADR-0285). L6 undo/redo. L7 invariants after
every edit. L8 hit/render consistency. L9 finite scenes. L10 exports parse/compile; Asymptote
coordinates match. L11 continuity: no jumps; through tangency → Undefined. L12 claim
corpora: ≥ 40 true theorems HOLD (local) for 20 seeds with zero flakes (exact rung where
available); ≥ 40 false claims FALSE or MIXED; ≥ 20 degenerate claims never true/false. L13
transforms and derived layers (§8 laws; sync under any edit sequence, including
"redefine T" and "move T"). L14 editor-level model-based fuzzing: ≥ 500 runs per CI,
20,000 nightly. L15 mutation testing: nightly incremental report (num, kernel geometry,
claims); gates num ≥ 80%, others ≥ 75% from v1.1. L16 orientation invariant: random scripts
without orientation-dependent selectors never receive ORIENTATION-DEPENDENT; scripts
whose only failures come from an `orient`/chiral `along` choice always do. L17 rung
whitelist: non-polynomial kinds and closures with sign-based selectors or sqrt never use
the mod-p rung.

Present (ADR-0282) adds five properties. S1 preserves editor identity and leaves storage
untouched. S2 restores point values at the same step. S3 draws only the visible layers
of the current view. S4 preserves visibility, question and points through Next and Back.
S5 round-trips framing and escaped, multilingual questions and notes.

Budgets (measured with Float, Rational and ModP fields all loaded): full evaluate of
500 objects ≤ 5 ms; incremental drag ≤ 2 ms; drag frame ≤ 8 ms at 300 objects; local
test (N = 200, 150 objects) ≤ 1.5 s in the worker; page interactive ≤ 1.5 s.

## 18. Phase 2 extension points (built and tested in v1)
E1 Field<T> with Rational and ModP in v1 → the prover adds PolyFraction, DegreeBound
and QuadExt and reuses the same tool and claim code (guard: L3, L17).
E2 Capability dispatch; kinds safe by default (guard: a test-only kind; ADR-0040: every overload
of every tool with an ideal point in each point position).
E3 Transform union → 'mobius' (built in Run 14, ADR-0032), 'projective' and 'composite' (built in
Run 16a, ADR-0040) (guard: exhaustive switches, §8 laws).
E4 Derived layers, exclusion rules, drag-through (guard: L13, editor tests).
E5 Arcs, cline, chirality flag (guard: tests; inversion maps segments → arcs and needs
   an `outside` range flag: built in Run 14, ADR-0032).
E6 Claim conditions/NDG as field-generic data (guard: L12, L17).
E7 Worker job protocol (guard: job tests).
E8 Locus implemented as the sampled kind `trace` (ADR-0100).
IdealPoint built in Run 16a (ADR-0040: parallel lines meet
in their ideal point; tools that do not declare it give Undefined with a reason, E2); Conic
built in Run 16b (ADR-0042: the capability `conic`; a conic where no overload takes one gives
Undefined "k is a conic: <tool> does not take one", E2, tested in every argument position).
E9 File versioning and migrations. E10 Registry-driven UI and docs.

### Release candidate provenance and gates (ADR-0076)

A public release is the same artifact tested by a same-revision validation graph: full
verification, supported public/internal browser flows and export compilation must all succeed
before the Pages artifact is packaged. Missing, skipped, cancelled or unfinished prerequisites
cannot authorize publication. Only the default branch may publish, and an obsolete source is
refused immediately before deployment. PR validation has no publication credentials.

The stable public `geomira.html` download is copied from the tested public single-file build
and delivered with the website. `release.json` records the full source SHA, run, base and
checksums; deployment consumes those bytes without rebuilding. The source repository does not
carry a separately maintained executable snapshot. Nightly mutation remains a separate policy.

### Source editing assistance (ADR-0075)

The Text panel keeps a native accessible textarea, synchronized line numbers and decorative
lexer highlighting. Registry-based completion and signature help do not execute document
statements. Diagnostics select their source spans. IME input commits only its final composition;
valid text keeps the existing 500 ms apply/coalescing policy and stale-draft protection.
Blur applies valid current text while preserving its formatting; explicit Apply text/Ctrl+Enter
may format it. Construction edits regenerate clean text with an explanation, preserving pending
stale drafts. Command-style semicolon conversion is explicit and does not alter file grammar.
