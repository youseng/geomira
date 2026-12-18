@version 2
@writeup "## ISL 2014 G5\n\nLet $ABCD$ be a convex quadrilateral with $\\angle B=\\angle D=90^\\circ$. Point $H$ is the foot of the perpendicular from $A$ to $BD$. The points $S$ and $T$ are chosen on the sides $AB$ and $AD$, respectively, in such a way that $H$ lies inside triangle $SCT$ and $\\angle SHC-\\angle BSC=90^\\circ$, $\\angle THC-\\angle DTC=90^\\circ$.\n\nProve that the circumcircle of triangle $SHT$ is tangent to the line $BD$.\n"
@title "ISL 2014 G5"
# Two angle differences in a right-angled quadrilateral

A = (-4, 0)
C = (4, 0)
w = diameter_circle(A, C) [hidden]
B = on(w, 66)
D = on(w, -76)
q = polygon(A, B, C, D)
H = foot(A, B, D)
# S and T are numerical placements. Recheck after dragging.
# Move S such that dist(S, line(A, B)) = 0 and angle(S, H, C) - angle(B, S, C) = 90
S = (-1.72406760355293, 1.47800777985694)
# Move T such that dist(T, line(A, D)) = 0 and angle(T, H, C) - angle(D, T, C) = 90
T = (-1.09178984896863, -2.27214278986174)
s_1 = segment(A, H) [color=gray]
s_2 = segment(B, D) [color=gray]
s_3 = segment(H, C) [color=gray]
s_4 = segment(S, H) [color=gray]
s_5 = segment(T, H) [color=gray]
z = polygon(S, C, T) [color=teal]
u = circumcircle(S, H, T) [color=blue]

claim tangent(u, BD)
