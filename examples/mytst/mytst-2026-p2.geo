@version 2
@writeup "## Malaysian IMO TST 2026 P2\n\nLet $ABC$ be a triangle with incenter $I$ and $A$-excenter $J$. Let $X$ be a point on $BC$. Define points $P$ and $Q$ such that, in directed angles,\n$$\\measuredangle PAX=\\measuredangle PJA=\\measuredangle XJQ\\quad\\text{and}\\quad\\measuredangle PXA=\\measuredangle PJX=\\measuredangle JXQ.$$\nSuppose the circles $(PIJ)$ and $(QBC)$ intersect at two points $U,V$. Prove that $UVMN$ is cyclic, where $M,N$ are the midpoints of $AB$ and $AC$.\n"
@title "Malaysian IMO TST 2026 P2"
# Two directed-angle conditions and a cyclic quadrilateral
# Source: https://nghia71.github.io/contests/malaysia-tst-2026#p2
# Day 1, Problem 2.

A = (2.18, 5.96)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C) [color=blue]
J = excenter(A, B, C) [color=blue]
X = on(segment(B, C), 0.193) [label_angle=96, label_dist=10]
ax = segment(A, X) [color=gray]
aj = segment(A, J) [color=gray]
xj = segment(X, J) [color=gray]
T = intersect(perp(A, line(A, X)), perp_bisector(A, J)) [hidden]
W = intersect(perp(X, line(A, X)), perp_bisector(X, J)) [hidden]
P = intersect(circle(T, A), circle(W, X), other(J)) [color=blue]
Q = isogonal(P, A, J, X) [color=teal, label_angle=65, label_dist=6]
ap = segment(A, P) [color=blue]
xp = segment(X, P) [color=blue]
jp = segment(J, P) [color=blue]
jq = segment(J, Q) [color=teal]
xq = segment(X, Q) [color=teal]
μ = circle(P, I, J) [color=blue]
ν = circle(Q, B, C) [color=teal]
U = intersect(μ, ν, orient(-)) [color=purple]
V = intersect(μ, ν, other(U)) [color=purple, label_angle=205, label_dist=8]
M = midpoint(A, B) [color=purple]
N = midpoint(A, C) [color=purple]
Γ = circle(U, V, M) [color=purple, dash=dashed]

claim UVMN cyclic
