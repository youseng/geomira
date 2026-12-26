@version 2
@writeup "## IGO 2019 Intermediate P5\n\nLet $ABC$ be a triangle with $\\angle A = 60^\\circ$. Points $E$ and $F$ are the foot of angle bisectors of vertices $B$ and $C$ respectively. Points $P$ and $Q$ are considered such that quadrilaterals $BFPE$ and $CEQF$ are parallelograms. Prove that $\\angle PAQ > 150^\\circ$. (Consider the angle $PAQ$ that does not contain side $AB$ of the triangle.)\n"
@title "IGO 2019 Intermediate P5"
# Parallelograms on the angle bisectors

A = (0, 0)
B = (6, 0)
C = on(ray(A, rotate(B, A, 60)), 2/3)
abc = polygon(A, B, C)
E = intersect(bisector(A, B, C), segment(A, C))
F = intersect(bisector(A, C, B), segment(A, B))
P = translate(F, B, E)
Q = translate(E, C, F)
u = polygon(B, F, P, E) [color=teal]
v = polygon(C, E, Q, F) [color=blue]
ap = segment(A, P) [color=purple]
aq = segment(A, Q) [color=purple]
a = angle(B, A, C) [show, digits=0]
