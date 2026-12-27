@version 2
@writeup "## IMO 1984 P5\n\nLet $d$ be the sum of the lengths of all the diagonals of a plane convex polygon with $n$ vertices ($n>3$), and let $p$ be its perimeter. Prove that\n\n$$n-3<\\frac{2d}{p}<\\left[\\frac{n}{2}\\right]\\left[\\frac{n+1}{2}\\right]-2,$$\n\nwhere $[x]$ denotes the greatest integer not exceeding $x$.\n"
@title "IMO 1984 P5"
# Five vertices
# Keep the vertices in convex order. Compare the perimeter and five diagonal lengths in Objects.

A = (-4.1, 0.4)
B = (-1.8, -2.4)
C = (1.8, -2.1)
D = (4.1, -0.4)
E = (2, 2.8)
pentagon = polygon(A, B, C, D, E) [width=2]
ac = segment(A, C) [color=teal]
ad = segment(A, D) [color=teal]
bd = segment(B, D) [color=teal]
be = segment(B, E) [color=teal]
ce = segment(C, E) [color=teal]

p = dist(A, B) + dist(A, E) + dist(B, C) + dist(C, D) + dist(D, E)
d = dist(A, C) + dist(A, D) + dist(B, D) + dist(B, E) + dist(C, E)
value = 2*d/p
lower = 2
upper = 4
