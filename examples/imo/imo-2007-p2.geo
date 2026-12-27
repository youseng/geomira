@version 2
@writeup "## IMO 2007 P2\n\nConsider five points $A$, $B$, $C$, $D$ and $E$ such that $ABCD$ is a parallelogram and $BCED$ is a cyclic quadrilateral. Let $\\ell$ be a line passing through $A$. Suppose that $\\ell$ intersects the interior of the segment $DC$ at $F$ and intersects line $BC$ at $G$. Suppose also that $EF = EG = EC$. Prove that $\\ell$ is the bisector of angle $DAB$.\n"
@title "IMO 2007 P2"
# A transversal of a parallelogram and a cyclic quadrilateral
# Keep BCED cyclic in that order and F strictly between D and C. Check G on the same line.

A = (0, 0)
B = (8, 0)
D = (1.5, 4)
C = translate(D, A, B)
q = polygon(A, B, C, D)
w = circumcircle(B, C, D) [color=blue]
# For the cyclic order B,C,E,D choose the arc midpoint on the C side of BD.
# Require F interior to DC, with BCED in convex order.
E = arc_midpoint(w, B, D, C)
F = intersect(segment(D, C), circle(E, C), other(C))
G = intersect(line(B, C), circle(E, C), other(C))
l = line(A, F) [color=teal, label="ℓ", label_angle=300, label_dist=17]
s_1 = segment(C, G) [color=gray]
s_2 = segment(E, D) [color=gray]
s_3 = segment(E, C) [color=gray]
s_4 = segment(E, F) [color=purple]
s_5 = segment(E, G) [color=purple]

claim G on l
claim F on bisector(D, A, B)
