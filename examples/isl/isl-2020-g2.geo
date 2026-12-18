@version 2
@writeup "## ISL 2020 G2\n\nLet $ABCD$ be a convex quadrilateral. Suppose that $P$ is a point in the interior of $ABCD$ such that $\\angle PAD:\\angle PBA:\\angle DPA$ $=1:2:3$ $=\\angle CBP:\\angle BAP:\\angle BPC$. The internal bisectors of angles $ADP$ and $PCB$ meet at a point $Q$ inside the triangle $ABP$.\n\nProve that $AQ=BQ$.\n"
@title "ISL 2020 G2"
# Two angle ratios inside a quadrilateral

A = (-4, 0)
B = (4, 0)
P = (-3/4, 19/4)
α = angle(P, B, A)/2
β = angle(B, A, P)/2
D = intersect(rotate(ray(A, P), A, α), rotate(ray(P, A), P, -3*α))
C = intersect(rotate(ray(B, P), B, -β), rotate(ray(P, B), P, 3*β))
q = polygon(A, B, C, D)
s_1 = segment(A, P) [color=gray]
s_2 = segment(B, P) [color=gray]
s_3 = segment(C, P) [color=gray]
s_4 = segment(D, P) [color=gray]
Q = intersect(bisector(A, D, P), bisector(P, C, B))
s_5 = segment(D, Q) [color=blue]
s_6 = segment(C, Q) [color=teal]
s_7 = segment(A, Q) [color=purple]
s_8 = segment(B, Q) [color=purple]

claim AQ = BQ
