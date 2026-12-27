@version 2
@writeup "## USA TST 2017 P2\n\nLet $ABC$ be an acute scalene triangle with circumcenter $O$, and let $T$ be on line $BC$ such that $\\angle TAO=90^\\circ$. The circle with diameter $\\overline{AT}$ intersects the circumcircle of $\\triangle BOC$ at two points $A_1$ and $A_2$, where $OA_1<OA_2$. Points $B_1, B_2, C_1, C_2$ are defined analogously.\n\n(a) Prove that $\\overline{AA_1}, \\overline{BB_1}, \\overline{CC_1}$ are concurrent.\n\n(b) Prove that $\\overline{AA_2}, \\overline{BB_2}, \\overline{CC_2}$ are concurrent on the Euler line of triangle $ABC$.\n"
@title "USA TST 2017 P2"
# Two triples of lines from circles on tangent segments
# Both parts use the full lines through the named pairs. A meeting point can lie beyond an endpoint.
# Source: https://web.evanchen.cc/exams/IMO-2017-TST.pdf

@layer atB [visible=false]
@layer atC [visible=false]
A = (-4.625, -3.375)
B = (0, -4)
C = (0, 4)
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [label_angle=65]
H = orthocenter(A, B, C) [hidden]
e = line(O, H) [color=gray, dash=dashed]
T = intersect(line(B, C), perp(A, line(A, O)))
at = segment(A, T) [color=gray]
ao = segment(A, O) [color=gray]
bt = segment(B, T) [color=gray]
w_a = diameter_circle(A, T) [color=gray]
u_a = circumcircle(B, O, C) [color=gray]
A_1 = intersect(w_a, u_a, near(O)) [label_angle=70, label_dist=11]
A_2 = intersect(w_a, u_a, other(A_1)) [label_angle=295, label_dist=13]
U = intersect(line(C, A), perp(B, line(B, O))) [layers=atB]
w_b = diameter_circle(B, U) [color=gray, layers=atB]
u_b = circumcircle(C, O, A) [color=gray, layers=atB]
B_1 = intersect(w_b, u_b, near(O))
B_2 = intersect(w_b, u_b, other(B_1))
V = intersect(line(A, B), perp(C, line(C, O))) [layers=atC]
w_c = diameter_circle(C, V) [color=gray, layers=atC]
u_c = circumcircle(A, O, B) [color=gray, layers=atC]
C_1 = intersect(w_c, u_c, near(O)) [label_angle=345, label_dist=30]
C_2 = intersect(w_c, u_c, other(C_1)) [label_angle=195]
a = line(A, A_1) [color=teal]
b = line(B, B_1) [color=teal]
c = line(C, C_1) [color=teal]
P = intersect(a, b) [hidden]
f = line(A, A_2) [color=purple]
g = line(B, B_2) [color=purple]
h = line(C, C_2) [color=purple]
Q = intersect(f, g) [hidden]

claim AA_1, BB_1, CC_1 concurrent
claim AA_2, BB_2, CC_2, e concurrent
