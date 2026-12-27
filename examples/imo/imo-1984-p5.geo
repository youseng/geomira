@version 2
@writeup "## IMO 1984 P5\n\nLet $d$ be the sum of the lengths of all the diagonals of a plane convex polygon with $n$ vertices ($n>3$), and let $p$ be its perimeter. Prove that\n\n$$n-3<\\frac{2d}{p}<\\left[\\frac{n}{2}\\right]\\left[\\frac{n+1}{2}\\right]-2,$$\n\nwhere $[x]$ denotes the greatest integer not exceeding $x$.\n"
@title "IMO 1984 P5"
# The perimeter and the sum of a polygon’s diagonals
# Keep all vertices in convex order. Compare value = 2d/p with lower and upper in Objects.
# This example uses n = 6 and shows all nine diagonals.

A = (-4.1, 0.4)
B = (-1.8, -2.4)
C = (1.8, -2.1)
D = (4.1, -0.4)
E = (2, 2.8)
F = (-3.35, 2.3)
hexagon = polygon(A, B, C, D, E, F) [width=2]
ac = segment(A, C) [color=teal]
ad = segment(A, D) [color=blue, dash=dashed]
ae = segment(A, E) [color=teal]
bd = segment(B, D) [color=teal]
be = segment(B, E) [color=blue, dash=dashed]
bf = segment(B, F) [color=teal]
ce = segment(C, E) [color=teal]
cf = segment(C, F) [color=blue, dash=dashed]
df = segment(D, F) [color=teal]

p = dist(A, B) + dist(A, F) + dist(B, C) + dist(C, D) + dist(D, E) + dist(E, F)
d = dist(A, C) + dist(A, D) + dist(A, E) + dist(B, D) + dist(B, E) + dist(B, F) + dist(C, E) + dist(C, F) + dist(D, F)
value = 2*d/p
lower = 3
upper = 7
