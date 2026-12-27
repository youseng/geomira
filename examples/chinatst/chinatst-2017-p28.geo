@version 2
@writeup "## China TST 2017 P28\n\nGiven a circle with radius $1$ and two points $C,D$ given on it. Given a constant $\\ell$ with $0<\\ell\\le 2$. The moving chord $AB$ of the circle has length $\\ell$ and $ABCD$ is a nondegenerate convex quadrilateral. $AC$ and $BD$ intersect at $P$. Find the loci of the circumcenters of triangles $ABP$ and $BCP$.\n"
@title "China TST 2017 P28"
# Two circumcenters as a chord of fixed length moves
# Source: https://artofproblemsolving.com/community/c6h1430767p8068093
# Test 5, Day 2, Problem 4.

# Enable sweep to drag X on ω. Set ℓ = JX > 0 and use either side of OJ. Then vary only A. Require P strictly inside both diagonals. At the diameter the choices agree.

O = (0, 0) [hidden]
ω = circle(O, 1) [color=gray]
C = on(ω, 306)
D = on(ω, 16)
@layer sweep [visible=false]
J = translate(O, (0,0), (1,0)) [color=gray, layers=sweep]
X = on(ω, 84.90830040880188) [color=purple, layers=sweep]
g = segment(J, X) [color=purple, dash=dashed, layers=sweep]
s = dist(J, X)
A = on(ω, 107)
B = spiral(A, O, J, O, X)
p = polygon(A, B, C, D)
ab = segment(A, B) [width=2, label="ℓ", label_angle=150, label_dist=12]
ac = segment(A, C)
bd = segment(B, D)
P = intersect(ac, bd)
U = circumcenter(A, B, P) [color=blue, label="O_1"]
V = circumcenter(B, C, P) [color=teal, label="O_2"]
u = circle(U, A) [color=blue]
v = circle(V, B) [color=teal]
