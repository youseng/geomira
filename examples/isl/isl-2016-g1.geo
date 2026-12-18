@version 2
@writeup "## ISL 2016 G1\n\nIn a convex pentagon $ABCDE$, let $F$ be a point on $AC$ such that $\\angle FBC=90^\\circ$. Suppose triangles $ABF$, $ACD$ and $ADE$ are similar isosceles triangles with $\\angle FAB=\\angle FBA=\\angle DAC$ $=\\angle DCA=\\angle EAD=\\angle EDA$. Let $M$ be the midpoint of $CF$. Point $X$ is chosen such that $AMXE$ is a parallelogram.\n\nShow that $BD,EM$ and $FX$ are concurrent.\n"
@title "ISL 2016 G1"
# Three similar isosceles triangles

B = (0, 0)
C = (5, 0)
F = on(perp(B, line(B, C)), 4/5)
A = intersect(line(C, F), circle(F, B), far_from(C))
D = intersect(reflect(line(A, B), line(A, C)), perp_bisector(A, C))
E = intersect(reflect(line(A, C), line(A, D)), perp_bisector(A, D))
q = polygon(A, B, C, D, E)
s_1 = segment(A, C) [color=gray]
s_2 = segment(A, D) [color=gray]
s_3 = segment(B, F) [color=gray]
M = midpoint(C, F)
X = translate(M, A, E)
s_4 = segment(M, X) [color=gray]
s_5 = segment(E, X) [color=gray]
b = line(B, D) [color=blue]
e = line(E, M) [color=teal]
f = line(F, X) [color=purple]

claim BD, EM, FX concurrent
