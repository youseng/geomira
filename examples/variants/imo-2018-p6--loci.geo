@version 2
@writeup "## IMO 2018 P6\n\nA convex quadrilateral $ABCD$ satisfies $AB\\cdot CD = BC\\cdot DA$. Point $X$ lies inside $ABCD$ so that\n\n$$\n\\angle XAB = \\angle XCD \\quad\\text{and}\\quad \\angle XBC = \\angle XDA.\n$$\n\nProve that $\\angle BXA + \\angle DXC = 180^\\circ$.\n"
@title "IMO 2018 P6"
# Two angle loci
# Keep ABCD convex and X strictly inside. Check both angle pairs before testing their sum.

A = (-2, 4)
B = (-4, 0)
C = (2, -1)
g = circle(A, 11/2) [hidden]
# The two fixed distances are DA = radius(g) and CD = DA times BC/AB.
# Choose D across AC from B, including when AB = BC.
D = intersect(g, circle(C, radius(g)*dist(B, C)/dist(A, B)), opposite_side(B, line(A, C)))
q = polygon(A, B, C, D)
# Both equal-angle conditions are enforced by the circle loci for X.
# If a pair of opposite sides is parallel use the corresponding diagonal.
# Keep ABCD convex, with X strictly inside.
u = otherwise(circumcircle(A, C, intersect(line(A, B), line(C, D))), line(A, C)) [hidden]
v = otherwise(circumcircle(B, D, intersect(line(B, C), line(D, A))), line(B, D)) [hidden]
# Test opposite pairs separately in case the other root lies exactly on two boundary lines.
# Still require X strictly inside the convex quadrilateral.
X = otherwise(intersect(u, v, same_side(C, line(A, B)), same_side(A, line(C, D))), intersect(u, v, same_side(D, line(B, C)), same_side(B, line(D, A))))
ax = segment(A, X) [color=blue]
bx = segment(B, X) [color=teal]
cx = segment(C, X) [color=blue]
dx = segment(D, X) [color=teal]

claim ∠XAB = ∠XCD
claim ∠XBC = ∠XDA
claim ∠BXA + ∠DXC = 180°
