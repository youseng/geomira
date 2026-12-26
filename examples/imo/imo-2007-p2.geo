@version 2
@writeup "## IMO 2007 P2\n\nConsider five points $A$, $B$, $C$, $D$ and $E$ such that $ABCD$ is a parallelogram and $BCED$ is a cyclic quadrilateral. Let $\\ell$ be a line passing through $A$. Suppose that $\\ell$ intersects the interior of the segment $DC$ at $F$ and intersects line $BC$ at $G$. Suppose also that $EF = EG = EC$. Prove that $\\ell$ is the bisector of angle $DAB$.\n"
@title "IMO 2007 P2"
# A transversal of a parallelogram and a cyclic quadrilateral

A = (0, 0)
B = (8, 0)
D = (1.5, 4)
C = translate(D, A, B)
q = polygon(A, B, C, D)
w = circumcircle(B, C, D) [color=blue]
F = intersect(segment(D, C), circle(D, A), near(C))
l = line(A, F) [color=teal, label="ℓ", label_angle=300, label_dist=17]
G = intersect(l, line(B, C))
E = circumcenter(F, G, C)
s_1 = segment(C, G) [color=gray]
s_2 = segment(E, D) [color=gray]
s_3 = segment(E, C) [color=gray]
s_4 = segment(E, F) [color=purple]
s_5 = segment(E, G) [color=purple]

claim F on bisector(D, A, B)
