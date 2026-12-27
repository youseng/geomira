@version 2
@writeup "## ISL 2007 G4\n\nConsider five points $A$, $B$, $C$, $D$, $E$ such that $ABCD$ is a parallelogram and $BCED$ is a cyclic quadrilateral. Let $\\ell$ be a line passing through $A$, and let $\\ell$ intersect segment $DC$ and line $BC$ at points $F$ and $G$, respectively. Suppose that $EF=EG=EC$.\n\nProve that $\\ell$ is the bisector of angle $DAB$.\n"
@title "ISL 2007 G4"
# A transversal of a parallelogram and a cyclic quadrilateral

A = (0, 0)
B = (8, 0)
D = (1.5, 4)
C = translate(D, A, B)
q = polygon(A, B, C, D)
w = circumcircle(B, C, D) [color=blue]
# F is a numerical placement. Recheck after dragging.
# Move F such that dist(F, line(D, C)) = 0 and E on w
F = (5.77200187265876, 4)
l = line(A, F) [color=teal, label="ℓ", label_angle=90, label_dist=9]
G = intersect(l, line(B, C))
E = circumcenter(F, G, C)
s_1 = segment(C, G) [color=gray]
s_2 = segment(E, D) [color=gray]
s_3 = segment(E, C) [color=gray]
s_4 = segment(E, F) [color=purple]
s_5 = segment(E, G) [color=purple]

claim F on bisector(D, A, B)
