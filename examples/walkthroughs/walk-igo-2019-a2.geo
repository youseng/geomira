@version 2
@writeup "## IGO 2019 Advanced P2\n\nIs it true that in any convex $n$-gon with $n > 3$, there exists a vertex and a diagonal passing through this vertex such that the angles of this diagonal with both sides adjacent to this vertex are acute?\n"
@title "IGO 2019 Advanced P2 · Let the longest diagonal decide"
@layer diagonals [visible=false]
@layer original [visible=true]
@layer chosen [visible=false]
@layer compare [visible=false]
@layer example [visible=false]
@layer longer [visible=false]
@layer success [visible=false]
@view read [layers=main,-diagonals,original,-chosen,-compare,-example,-longer,-success] [ask="What would be the advantage of starting with a longest diagonal instead of choosing a vertex first?"] [note="If one of its end angles is at least 90°, the side opposite that angle in a suitable triangle is strictly longer. A longest diagonal tells us that this longer segment must be a side of the polygon."]
@view longest [layers=main,-diagonals,original,chosen,-compare,-example,-longer,-success] [ask="Choose a longest diagonal AD. If neither end works, take a neighbour B with ∠BAD ≥ 90°. How long is BD?"] [note="For the argument, name the offending neighbour B regardless of orientation. The cosine rule gives BD² ≥ AB²+AD² > AD². Use the heptagon to test the argument. The assumption that every choice fails is hypothetical."]
@view side [layers=main,-diagonals,original,chosen,compare,-example,-longer,-success] [ask="BD would exceed AD, so BD must be an edge. Why is the angle at D next to DB already acute?"] [note="Two angles of triangle ABD cannot both be nonacute. Hence ∠ADB is acute. If D also fails, its other neighbour, say G, must satisfy ∠ADG ≥ 90°."]
@view four [layers=main,-diagonals,-original,-chosen,-compare,example,-longer,-success] [ask="Now AG > AD as well. Why does this force a quadrilateral? The new figure illustrates just the two bad angles."] [note="The same length argument forces AG to be an edge. The four required edges AB,BD,DG,GA close up, so there is no other vertex. In this separate quadrilateral the primed letters have the same roles. We still have to check maximality."]
@view other [layers=main,-diagonals,-original,-chosen,-compare,example,longer,-success] [ask="In the quadrilateral, ∠B′A′G′ is larger than the bad angle at A′. What can you say about B′G′?"] [note="Convexity puts A′D′ strictly inside that angle. Therefore ∠B′A′G′ > 90° and B′G′ > A′G′ > A′D′. This contradicts our choice, as B′G′ is a diagonal."]
@view finish [layers=main,-diagonals,original,chosen,-compare,-example,-longer,success] [ask="So some endpoint of a longest diagonal works. Did the proof require a unique longest diagonal? Where was n > 3 used?"] [note="Any maximizer works because the competing lengths were strictly greater, even for a right angle. A triangle has no diagonal. In the heptagon, AD already makes two acute angles at A."]
# A diagonal and the two sides at its endpoint
# This example uses seven sides. Toggle the diagonals from A in Layers.

A = (-5, -1) [layers=original]
B = (-2.2, -3.5) [layers=original]
C = (2.5, -3) [layers=original]
D = (5, 0.9) [layers=original]
E = (3.7, 3) [layers=original]
F = (0.2, 4.3) [layers=original]
G = (-3.4, 3.4) [layers=original]
p = polygon(A, B, C, D, E, F, G) [layers=original]
d_1 = segment(A, C) [color=teal, layers=diagonals]
d_2 = segment(A, D) [color=blue, layers=diagonals]
d_3 = segment(A, E) [color=teal, layers=diagonals]
d_4 = segment(A, F) [color=blue, layers=diagonals]

chosen = segment(A, D) [color=purple, layers=chosen]
bad = mark_angle(B, A, D) [color=purple, layers=chosen]

compare = segment(B, D) [color=orange, layers=compare]
ref = mark_angle(A, D, B) [color=orange, layers=compare]

A' = (-1, 0) [layers=example]
D' = (1, 0) [layers=example]
B' = (-1.8, -3) [layers=example]
G' = (1.8, 3) [layers=example]
quad = polygon(A', B', D', G') [layers=example]
short = segment(A', D') [color=purple, layers=example]
u = mark_angle(B', A', D') [color=purple, layers=example]
v = mark_angle(G', D', A') [color=purple, layers=example]

other = segment(B', G') [color=orange, layers=longer]
edge = segment(A', G') [color=teal, layers=longer]

otherangle = mark_angle(D, A, G) [color=teal, layers=success]
