@version 2
@writeup "## ISL 2013 G3\n\nIn a triangle $ABC$, let $D$ and $E$ be the feet of the angle bisectors of angles $A$ and $B$, respectively. A rhombus is inscribed into the quadrilateral $AEDB$ (all vertices of the rhombus lie on different sides of $AEDB$). Let $\\varphi$ be the non-obtuse angle of the rhombus.\n\nProve that $\\varphi\\le\\max\\{\\angle BAC,\\angle ABC\\}$.\n"
@title "ISL 2013 G3"
# Moving rhombus
# Slide P. Check that all four vertices lie on the open sides and the rhombus is nondegenerate.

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
# In the parallelogram with R on DB and S on AB, Q on ED maps linearly to S on UV.
# The direct similarity ED to UV has inverse image J of P. Thus PS = QJ times UV/ED.
# Require P, Q, R, S on the four open sides and a nondegenerate rhombus.
U = divide(B, A, dist(E, P)/dist(A, C)) [hidden]
V = divide(A, B, dist(A, P)/dist(A, C)) [hidden]
J = spiral(P, U, V, E, D) [hidden]
Q on segment ED such that QP/QJ = UV/ED, closest to D
R = intersect(segment(D, B), translate(line(A, B), P, Q))
S = translate(P, Q, R)
q = polygon(P, Q, R, S) [color=teal]

claim PQ = QR
