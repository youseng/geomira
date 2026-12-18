@version 2
@writeup "## IMO 2020 P1\n\nA point $P$ lies strictly inside a convex quadrilateral $ABCD$. Its angles obey\n\n$$\n\\begin{aligned}\n\\angle PAD:\\angle PBA:\\angle DPA &=1:2:3,\\\\\n\\angle CBP:\\angle BAP:\\angle BPC &=1:2:3.\n\\end{aligned}\n$$\n\nShow that the internal angle bisectors at $D$ in $ADP$ and at $C$ in $PCB$ meet the perpendicular bisector of $AB$ at the same point.\n"
@title "IMO 2020 P1"

A = (-4, 0)
B = (4, 0)
P = (-3/4, 19/4)
α = angle(P, B, A) / 2
β = angle(B, A, P) / 2
D = intersect(rotate(ray(A, P), A, α), rotate(ray(P, A), P, -3 * α))
C = intersect(rotate(ray(B, P), B, -β), rotate(ray(P, B), P, 3 * β))
q = polygon(A, B, C, D)
ap = segment(A, P) [color=gray]
bp = segment(B, P) [color=gray]
cp = segment(C, P) [color=gray]
dp = segment(D, P) [color=gray]
d = bisector(A, D, P) [color=blue]
c = bisector(P, C, B) [color=teal]
m = perp_bisector(A, B) [color=purple]

claim d, c, m concurrent
