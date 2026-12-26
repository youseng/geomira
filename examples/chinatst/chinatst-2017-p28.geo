@version 2
@writeup "## China TST 2017 P28\n\nGiven a circle with radius $1$ and two points $C,D$ given on it. Given a constant $\\ell$ with $0<\\ell\\le 2$. The moving chord $AB$ of the circle has length $\\ell$ and $ABCD$ is a nondegenerate convex quadrilateral. $AC$ and $BD$ intersect at $P$. Find the loci of the circumcenters of triangles $ABP$ and $BCP$.\n"
@title "China TST 2017 P28"
# Two circumcenters as a chord of fixed length moves
# Source: https://artofproblemsolving.com/community/c6h1430767p8068093
# Test 5, Day 2, Problem 4.

O = (0, 0) [hidden]
ω = circle(O, 1) [color=gray]
C = on(ω, 306)
D = on(ω, 16)
s = param(0.05, 2, 1.35)
A = on(ω, 107)
B = intersect(ω, circle(A, s), near(rotate(A, O, 90)))
p = polygon(A, B, C, D)
ab = segment(A, B) [width=2, label="ℓ", label_angle=150, label_dist=12]
ac = segment(A, C)
bd = segment(B, D)
P = intersect(ac, bd)
U = circumcenter(A, B, P) [color=blue, label="O_1"]
V = circumcenter(B, C, P) [color=teal, label="O_2"]
u = circle(U, A) [color=blue]
v = circle(V, B) [color=teal]
