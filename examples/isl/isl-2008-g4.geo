@version 2
@writeup "## ISL 2008 G4\n\nIn an acute triangle $ABC$ segments $BE$ and $CF$ are altitudes. Two circles passing through the points $A$ and $F$ are tangent to the line $BC$ at the points $P$ and $Q$ so that $B$ lies between $C$ and $Q$.\n\nProve that the lines $PE$ and $QF$ intersect on the circumcircle of triangle $AEF$.\n"
@title "ISL 2008 G4"
# Two circles tangent to the base through an altitude foot

A = (-1.5, 6.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
E = foot(B, C, A)
F = foot(C, A, B)
s_1 = segment(B, E) [color=gray]
s_2 = segment(C, F) [color=gray]
w = circle(B, sqrt(dist(B, A)*dist(B, F))) [hidden]
P = intersect(w, line(B, C), near(C))
Q = intersect(w, line(B, C), other(P))
s_3 = segment(Q, B) [color=gray]
u = circumcircle(A, F, P) [color=blue]
v = circumcircle(A, F, Q) [color=teal]
l = line(P, E) [color=blue]
m = line(Q, F) [color=teal]
g = circumcircle(A, E, F) [color=purple, dash=dashed]

claim on(intersect(PE, QF), g)
