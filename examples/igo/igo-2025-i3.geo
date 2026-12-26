@version 2
@writeup "## IGO 2025 Intermediate P3\n\nTriangle $ABC$ and its circumcircle $\\omega$ are given. Point $T$ is the midpoint of arc $BC$ of circle $\\omega$ (The arc that doesn’t include $A$). Line $BT$ intersects the external angle bisector of angle $BAC$ at point $P$. $H$ is the foot of the perpendicular line from $A$ onto the line tangent to $\\omega$ at $T$ and $M$ is the midpoint of segment $AP$. Prove that $\\angle{AHM}=\\angle{ACP}$.\n"
@title "IGO 2025 Intermediate P3"
# A tangent at the arc midpoint and an external angle bisector

A = (-3, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray, label="ω"]
T = intersect(ω, perp_bisector(B, C), opposite_side(A, line(B, C)))
P = intersect(line(B, T), ext_bisector(B, A, C))
pt = segment(P, T) [color=blue]
ap = segment(A, P) [color=blue]
t = tangent(T, ω) [color=teal]
H = foot(A, t)
M = midpoint(A, P)
ah = segment(A, H) [color=teal]
r = mark_right(A, H, T)
hm = segment(H, M) [color=purple]
cp = segment(C, P) [color=purple]

claim ∠AHM = ∠ACP
