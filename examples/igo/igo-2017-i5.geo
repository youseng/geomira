@version 2
@writeup "## IGO 2017 Intermediate P5\n\nLet $X,Y$ be two points on the side $BC$ of triangle $ABC$ such that $2XY=BC$. ($X$ is between $B,Y$) Let $AA'$ be the diameter of the circumcircle of triangle $AXY$. Let $P$ be the point where $AX$ meets the perpendicular from $B$ to $BC$, and $Q$ be the point where $AY$ meets the perpendicular from $C$ to $BC$. Prove that the tangent line from $A'$ to the circumcircle of $AXY$ passes through the circumcenter of triangle $APQ$.\n"
@title "IGO 2017 Intermediate P5"
# A diameter and two perpendiculars to the base

A = (1.6, 2.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(B, C) [hidden]
X = on(segment(B, M), 3/5)
Y = translate(X, B, M)
u = circumcircle(A, X, Y) [color=blue]
A' = reflect(A, center(u))
s_1 = segment(A, A') [color=blue]
P = intersect(line(A, X), perp(B, line(B, C)))
Q = intersect(line(A, Y), perp(C, line(B, C)))
s_2 = segment(A, P) [color=gray]
s_3 = segment(A, Q) [color=gray]
s_4 = segment(B, P) [color=gray]
s_5 = segment(C, Q) [color=gray]
r_1 = mark_right(P, B, C)
r_2 = mark_right(B, C, Q)
O = circumcenter(A, P, Q) [label_angle=240, label_dist=13]
v = circumcircle(A, P, Q) [color=teal, dash=dashed]
t = tangent(A', u) [color=purple]

claim O on t
