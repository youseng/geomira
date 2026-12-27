@version 2
@writeup "## EGMO 2017 P1\n\nLet $ABCD$ be a convex quadrilateral with $\\angle DAB=\\angle BCD=90^{\\circ}$ and $\\angle ABC>\\angle CDA$. Let $Q$ and $R$ be points on segments $BC$ and $CD$, respectively, such that line $QR$ intersects lines $AB$ and $AD$ at points $P$ and $S$, respectively. It is given that $PQ=RS$. Let the midpoint of $BD$ be $M$ and the midpoint of $QR$ be $N$. Prove that the points $M, N, A$ and $C$ lie on a circle.\n"
@title "EGMO 2017 P1"
# All transversal directions
# Turn QR. Keep ∠B > ∠D, both side cuts and the order P, Q, R, S. Some directions have no solution.

B = (-5, 0)
D = (5, 0)
M = midpoint(B, D)
ω = circle(M, B) [hidden]
A = on(ω, 151)
C = on(ω, 271)
q = polygon(A, B, C, D)
d = segment(B, D) [color=gray]
# A line in direction u cuts equal end segments when its two chord midpoints agree.
# Search over all directions. All four intersections and their order are still required.
θ = param(-90, 90, 15)
u = rotate(line(B, D), B, θ) [hidden]
a = reflect(parallel(A, u), line(A, B)) [hidden]
c = reflect(parallel(C, u), line(C, B)) [hidden]
J = intersect(a, c) [hidden]
l = parallel(J, u) [hidden]
P = intersect(l, line(A, B))
Q = intersect(l, segment(B, C))
R = intersect(l, segment(C, D))
S = intersect(l, line(A, D))
N = midpoint(Q, R)
s = segment(P, S) [color=blue]
v = segment(B, P) [color=gray, dash=dashed]
w = segment(D, S) [color=gray, dash=dashed]

claim MNAC cyclic
