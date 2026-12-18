@version 2
@writeup "## ISL 2013 G3\n\nIn a triangle $ABC$, let $D$ and $E$ be the feet of the angle bisectors of angles $A$ and $B$, respectively. A rhombus is inscribed into the quadrilateral $AEDB$ (all vertices of the rhombus lie on different sides of $AEDB$). Let $\\varphi$ be the non-obtuse angle of the rhombus.\n\nProve that $\\varphi\\le\\max\\{\\angle BAC,\\angle ABC\\}$.\n"
@title "ISL 2013 G3"
# A rhombus between angle bisector feet

A = (-4, 0)
B = (4, 0)
C = (-1, 6)
abc = polygon(A, B, C)
D = intersect(bisector(B, A, C), line(B, C))
E = intersect(bisector(A, B, C), line(A, C))
s_1 = segment(A, D) [color=gray, dash=dashed]
s_2 = segment(B, E) [color=gray, dash=dashed]
s_3 = segment(E, D) [color=gray]
P = on(segment(A, E), 3/5)
# Q is placed numerically. Recheck after dragging.
# Move Q such that dist(Q, line(E, D)) = 0 and PQ = QR
Q = (0.0088840229465, 3.18660605884028)
R = intersect(line(D, B), translate(line(A, B), P, Q))
S = translate(P, Q, R)
q = polygon(P, Q, R, S) [color=teal]
