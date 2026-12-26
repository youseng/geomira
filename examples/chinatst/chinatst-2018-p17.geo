@version 2
@writeup "## China TST 2018 P17\n\nLet $ABC$ be a triangle with $\\angle BAC > 90 ^{\\circ}$, and let $O$ be its circumcenter and $\\omega$ be its circumcircle. The tangent line of $\\omega$ at $A$ intersects the tangent line of $\\omega$ at $B$ and $C$ respectively at point $P$ and $Q$. Let $D,E$ be the feet of the altitudes from $P,Q$ onto $BC$, respectively. $F,G$ are two points on $\\overline{PQ}$ different from $A$, so that $A,F,B,E$ and $A,G,C,D$ are both concyclic. Let $M$ be the midpoint of $\\overline{DE}$. Prove that $DF,OM,EG$ are concurrent.\n"
@title "China TST 2018 P17"
# Three tangents to the circumcircle of an obtuse triangle
# Source: https://artofproblemsolving.com/community/c6h1615935p10102112
# Test 3, Day 2, Problem 5.

@layer circles
A = (-1, 2.35)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω", label_angle=180, label_dist=8]
g = tangent(A, ω) [hidden]
P = intersect(g, tangent(B, ω))
Q = intersect(g, tangent(C, ω))
pq = segment(P, Q)
bp = segment(B, P)
cq = segment(C, Q)
D = foot(P, B, C)
E = foot(Q, B, C)
pd = segment(P, D) [color=gray, dash=dashed]
qe = segment(Q, E) [color=gray, dash=dashed]
u = circumcircle(A, B, E) [color=teal, dash=dashed, layers=circles]
v = circumcircle(A, C, D) [color=teal, dash=dashed, layers=circles]
F = intersect(g, u, other(A))
G = intersect(g, v, other(A))
M = midpoint(D, E)
X = intersect(line(D, F), line(E, G)) [hidden]
dx = segment(D, X) [color=purple, width=2]
ex = segment(E, X) [color=purple, width=2]
ox = segment(O, X) [color=purple, width=2]

claim concurrent(line(D, F), line(O, M), line(E, G))
