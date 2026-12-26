@version 2
@writeup "## IGO 2020 Advanced P2\n\nLet $\\triangle ABC$ be an acute-angled triangle with its incenter $I$. Suppose that $N$ is the midpoint of the arc $\\widehat{BAC}$ of the circumcircle of triangle $\\triangle ABC$, and $P$ is a point such that $ABPC$ is a parallelogram. Let $Q$ be the reflection of $A$ over $N$, and $R$ the projection of $A$ on $\\overline{QI}$. Show that the line $\\overline{AI}$ is tangent to the circumcircle of triangle $\\triangle PQR$.\n"
@title "IGO 2020 Advanced P2"
# An arc midpoint and the reflected vertex

B = (-4, 0)
C = (4, 0)
A = (-3, 7)
abc = polygon(A, B, C)
I = incenter(A, B, C)
Γ = circumcircle(A, B, C) [color=blue]
N = intersect(Γ, perp_bisector(B, C), same_side(A, line(B, C)))
P = translate(B, A, C) [label_angle=260]
bp = segment(B, P)
pc = segment(P, C)
Q = reflect(A, N)
aq = segment(A, Q) [color=gray, dash=dashed]
qi = line(Q, I) [color=gray]
R = foot(A, qi)
ar = segment(A, R) [color=teal]
right = mark_right(A, R, Q)
w = circumcircle(P, Q, R) [color=teal]
ai = line(A, I) [color=purple]

claim tangent(ai, w)
