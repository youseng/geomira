@version 2
@writeup "## APMO 2020 P1\n\nLet $\\Gamma$ be the circumcircle of $\\triangle ABC$. Let $D$ be a point on the side $BC$. The tangent to $\\Gamma$ at $A$ intersects the parallel line to $BA$ through $D$ at point $E$. The segment $CE$ intersects $\\Gamma$ again at $F$. Suppose $B, D, F, E$ are concyclic. Prove that $AC, BF, DE$ are concurrent.\n"
@title "APMO 2020 P1"
# A tangent and a parallel through the base

B = (-4, 0)
C = (4, 0)
A = on(circle(C, B), 137)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ", label_angle=0, label_dist=8]
D = on(segment(B, C), 2/5)
t = tangent(A, Γ) [color=gray]
u = parallel(D, line(B, A)) [color=teal]
E = intersect(t, u) [label_angle=340, label_dist=11]
s_1 = segment(C, E)
F = intersect(s_1, Γ, other(C))
w = circumcircle(B, D, E) [color=teal, dash=dashed]
g = line(A, C) [color=purple]
h = line(B, F) [color=purple]
T = intersect(h, u)

claim g, h, u concurrent
