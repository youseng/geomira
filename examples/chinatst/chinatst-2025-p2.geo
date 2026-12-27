@version 2
@writeup "## China TST 2025 P2\n\nLet $ABC$ be a triangle with orthocenter $H$, and let $D$ be the midpoint of $BC$. Let $P$ be an arbitrary point on the nine-point circle of $ABC$. The line through $P$ perpendicular to $AP$ meets $BC$ at $Q$. The line through $A$ perpendicular to $AQ$ meets $PQ$ at $X$. If $M$ is the midpoint of $AQ$, show that $HX\\perp DM$.\n"
@title "China TST 2025 P2"
# A variable point on the nine-point circle
# Source: https://pythagoras.eisatopon.gr/p/cnt.2025.1.2
# Day 1, Problem 2.

# Keep Q finite and distinct from P so that PQ is defined.

A = (1.05, 4.8)
B = (-4, -2)
C = (4, -2)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
D = midpoint(B, C)
ν = ninepoint_circle(A, B, C) [color=blue]
P = on(ν, 334) [color=blue]
ap = segment(A, P)
g = perp(P, line(A, P)) [hidden]
Q = intersect(g, line(B, C))
X = intersect(perp(A, line(A, Q)), g) [color=purple]
ax = segment(A, X) [color=teal]
qx = segment(Q, X) [color=teal]
aq = segment(A, Q)
M = midpoint(A, Q)
hx = segment(H, X) [color=purple, width=2]
dm = segment(D, M) [color=purple, width=2]

claim HX ⟂ DM
