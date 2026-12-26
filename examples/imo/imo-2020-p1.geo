@version 2
@writeup "## IMO 2020 P1\n\nConsider the convex quadrilateral $ABCD$. The point $P$ is in the interior of $ABCD$. The following ratio equalities hold:\n\n$$\n\\begin{aligned}\n\\angle PAD : \\angle PBA : \\angle DPA &= 1 : 2 : 3 \\\\\n&= \\angle CBP : \\angle BAP : \\angle BPC.\n\\end{aligned}\n$$\n\nProve that the following three lines meet in a point: the internal bisectors of angles $\\angle ADP$ and $\\angle PCB$ and the perpendicular bisector of segment $AB$.\n"
@title "IMO 2020 P1"
# Bisectors in a quadrilateral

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
