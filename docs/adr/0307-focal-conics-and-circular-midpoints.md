# ADR-0307 Focal conics, Focus and circular arc midpoints

## Context

A five-point conic is awkward when an Olympiad problem gives two foci and a point, or a focus and a directrix. The existing `foci` command had no corresponding tool. Searching for an arc midpoint returned instructions for constructing the perpendicular bisector, leaving the reader to choose an intersection.

## Decision

Keep the ordinary conic value and the existing conic consumers. Register three constructors, including their degeneracy descriptions, input symmetries, guarantees and numeric export. Give each a tool in Circles.

- `ellipse(F, G, P)` and `hyperbola(F, G, P)` use a frame at the midpoint of FG. The through point is the anchor, so `on(k, 1, 0)` gives P. Keep the whole hyperbola. Squaring the sum or difference of distances uses a single square root of the product of the two squared distances. Use the difference of squares divided by the sum to avoid subtracting nearly equal distances. The squared cross product gives the small transverse term near the focal axis.
- A through point on the closed focal segment collapses the ellipse. Coincident foci and a distinct P give a circular conic. Equal focal distances, a focus or an exterior focal ray collapse the hyperbola.
- `parabola(F, l)` uses the vertex midway between F and its perpendicular foot on the supporting line of l. This is its anchor. A focus on the directrix or a directrix without direction gives no parabola.
- Preserve the local chart for floating point evaluation. Exact evaluation retains the field's ordinary treatment of unavailable square roots. No tolerance changes.
- **Focus** calls the existing finite-focus candidates. Reuse explicit defining references where available and reuse existing focus constructions on that curve. A two-argument circle has a named center when its first argument is a reference. A three-point circle has no such input. Construct missing foci together, choosing the second relative to the first. The editor records both additions as one undoable action. Searching either spelling finds the tool.
- `arc_midpoint(a)` follows the stored circular arc. The three-point convenience form `arc_midpoint(A, P, B)` uses the arc from A through P to B. For a whole circle use `arc_midpoint(c, A, B)` for the shorter arc, or supply a fourth point on the arc. The normal to chord AB is directed by the selected arc. A diameter requires a witness, endpoints must be distinct and a witness cannot be an endpoint. In the GUI one arc completes the operation. A circle and two endpoints can be picked in any order.

## Alternatives

Constructing five sampled points introduces extra choices and a poor fit near a degenerate conic. Splitting a hyperbola into branches would complicate intersections. An unconditional shorter-arc rule would lose major arcs and leave diameters ambiguous. Keep the two-step recipe under **Both arc midpoints** for users who want to see the auxiliary line. General conic arc length is outside this request.

## Consequences and checks

Existing diagrams need no conversion. The new names are available in search, the command bar, source text, examples and generated references. The manual includes three draggable examples. The export tests check the existing numeric route. The kernel tests include reflection, translation, both branches, reversed arcs, rational inputs, unsupported radicals and collapsed loci. The editor and browser tests exercise picking, focus reuse, search and undo.

Existing test lines change as follows. `packages/editor/test/olympiad-search.test.ts` checks that the new direct tool ranks first and still checks both steps of the renamed recipe. `apps/web/test/manual-snippets.test.ts` keeps the original chord-of-contact example as the fourth block and tests the three new blocks. The registry, property, exact-field, discovery, palette and worked example checks gain cases. The desktop references and mobile manual illustrations also reflect the toolbar change in ADR-0306. Screenshot tolerances and masks stay unchanged.

The frozen server-rendering check in `apps/web/test/design.test.tsx` compared raw key characters with serialized HTML. The less-than, greater-than and ampersand shortcuts use character references there. The test encodes the full expected description before comparing it, and the browser check in `focal-tools.spec.ts` also verifies the actual accessible description after decoding.

The command-bar cursor test in `apps/web/e2e/flows-keyboard.spec.ts`
now checks the exact option name at each prefix. With the cursor at
`mid`, the `midpoint` command is available. Moving the cursor back to
`A` drops that command and offers `arc_midpoint`. A substring check
of the entire list also matched the new Arc midpoint tool description.
