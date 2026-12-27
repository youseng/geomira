@version 2
@writeup "## CMO 2027 P4\n\nIn quadrilateral $ABCD$, $AD\\parallel BC$, and the diagonals $AC$ and $BD$ intersect at $E$. Suppose there is a point $F$ inside $\\triangle EBC$ such that $F,B,A,E$ are concyclic and $F,C,D,E$ are concyclic. Extend $FE$ beyond $E$ to a point $G$ such that $AG\\parallel BD$. Given that $AE^2=EF\\cdot EG$, find all possible values of $\\frac{AD}{BC}$.\n\nPlease draw on the answer sheet the figure used in your solution.\n"
@title "CMO 2027 P4"
# Parallel base trial
# Slide D on its ray and look for a zero gap between the two products.
# Source: https://competition.chenxi.cloud/pdf/math/2026-cmo.pdf#page=2

A = (-0.8, 4.8)
B = (-4, 0)
C = (4, 0)
D = on(ray(A, translate(A, B, C)), 1/2)
t = ratio(A, D, B, C)
abcd = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
E = intersect(ac, bd)
u = circumcircle(B, A, E) [color=blue]
v = circumcircle(C, D, E) [color=teal]
F = intersect(u, v, other(E))
G = intersect(line(F, E), parallel(A, line(B, D))) [color=purple]
fg = segment(F, G) [color=purple, width=2]
ag = segment(A, G) [color=purple, width=2]
gap = dist(A, E)*dist(A, E)-dist(E, F)*dist(E, G)
