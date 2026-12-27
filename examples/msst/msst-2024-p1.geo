@version 2
@writeup "## Malaysian Squad Selection Test 2024 P1\n\nA cyclic quadrilateral $ABCD$ has diameter $AC$ with circumcircle $\\omega$. Let $K$ be the foot of the perpendicular from $C$ to $BD$, and the tangent to $\\omega$ at $A$ meets $BD$ at $T$. Let the line $AK$ meets $\\omega$ at $X$ and choose a point $Y$ on line $AK$ such that $\\angle TYA=90^{\\circ}$. Prove that $AY=KX$.\n"
@title "Malaysian Squad Selection Test 2024 P1"
# A diameter, a chord and a tangent
# Require both second intersections to be distinct from A.
# Source: https://artofproblemsolving.com/community/c6h3393461p32405965

# Day 1, August 24, 2024.

A = (-4, 0)
C = (4, 0)
w = diameter_circle(A, C) [label="ω", color=blue]
B = on(w, 152) [label_angle=25, label_dist=14]
D = on(w, 233)
abcd = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = line(B, D) [color=gray]
K = foot(C, bd) [label_angle=65, label_dist=8]
ck = segment(C, K) [color=teal]
g = tangent(A, w) [color=blue]
T = intersect(g, bd)
ak = line(A, K) [color=purple]
X = foot(C, ak)
Y = foot(T, ak)
ty = segment(T, Y) [color=teal]

claim AY = KX
