@version 2
@writeup "## BMO 2017 P2\n\nLet $ABC$ be an acute triangle with $AB<AC$ and let $\\Gamma$ be its circumcircle. Let the tangents to $\\Gamma$ at $B$ and $C$ be $t_{B}$ and $t_{C}$ respectively and let their point of intersection be $L$. The line through $B$ parallel to $AC$ intersects $t_{C}$ at $D$. The line through $C$ parallel to $AB$ intersects $t_{B}$ at $E$. The circumcircle of triangle $BDC$ meets the side $AC$ at $T$ where $T$ lies between $A$ and $C$. The circumcircle of triangle $BEC$ meets the line $AB$ at $S$ where $B$ lies between $A$ and $S$.\nProve that the lines $ST, BC$ and $AL$ are concurrent.\n"
@title "BMO 2017 P2"
# The tangents and two circles through the base

A = (-1.4, 5.2)
B = (-4, 0) [label_angle=155, label_dist=10]
C = (4, 0) [label_angle=45, label_dist=10]
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=gray, label="Γ"]
O = circumcenter(A, B, C) [hidden]
t_B = perp(B, line(B, O)) [color=gray, label="t_B"]
t_C = perp(C, line(C, O)) [color=gray, label="t_C"]
L = intersect(t_B, t_C)
D = intersect(parallel(B, line(A, C)), t_C)
E = intersect(parallel(C, line(A, B)), t_B)
d = segment(B, D)
e = segment(C, E)
u = circumcircle(B, D, C) [color=blue]
v = circumcircle(B, E, C) [color=teal]
T = intersect(u, line(A, C), other(C)) [label_angle=90]
S = intersect(v, line(A, B), other(B))
s = segment(B, S)
t = segment(S, T) [color=purple]
l = segment(A, L) [color=purple]
P = intersect(line(S, T), line(B, C)) [hidden]

claim ST, BC, AL concurrent
