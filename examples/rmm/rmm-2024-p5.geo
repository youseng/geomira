@version 2
@writeup "## RMM 2024 P5\n\nLet $BC$ be a fixed segment in the plane, and let $A$ be a variable point in the plane not on the line $BC$. Distinct points $X$ and $Y$ are chosen on the rays $\\overrightarrow{CA}$ and $\\overrightarrow{BA}$, respectively, such that $\\angle CBX=\\angle YCB=\\angle BAC$. Assume that the tangents to the circumcircle of $ABC$ at $B$ and $C$ meet line $XY$ at $P$ and $Q$, respectively, such that the points $X, P, Y$, and $Q$ are pairwise distinct and lie on the same side of $BC$. Let $\\Omega_{1}$ be the circle through $X$ and $P$ centred on $BC$. Similarly, let $\\Omega_{2}$ be the circle through $Y$ and $Q$ centred on $BC$. Prove that $\\Omega_{1}$ and $\\Omega_{2}$ intersect at two fixed points as $A$ varies.\n"
@title "RMM 2024 P5"
# Two circles with centres on a fixed line

A = (-2.8, 12.7)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray]
l = line(B, C) [color=gray]
α = angle(B, A, C)
X = intersect(ray(C, A), rotate(ray(B, C), B, α))
Y = intersect(ray(B, A), rotate(ray(C, B), C, -α))
s_1 = segment(B, X) [color=blue]
s_2 = segment(C, Y) [color=teal]
m = line(X, Y)
b = tangent(B, ω) [color=blue, dash=dashed]
c = tangent(C, ω) [color=teal, dash=dashed]
P = intersect(b, m)
Q = intersect(c, m)
U = intersect(l, perp_bisector(X, P)) [label="", width=2]
V = intersect(l, perp_bisector(Y, Q)) [label="", width=2]
Ω_1 = circle(U, X) [color=blue, label="Ω_1", label_angle=0, label_dist=8]
Ω_2 = circle(V, Y) [color=teal, label="Ω_2", label_angle=25, label_dist=19]
J = intersect(Ω_1, Ω_2, orient(+)) [label="", color=purple]
K = intersect(Ω_1, Ω_2, orient(-)) [label="", color=purple]
# Drag A without crossing the fixed line BC.
