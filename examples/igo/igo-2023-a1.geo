@version 2
@writeup "## IGO 2023 Advanced P1\n\nWe are given an acute triangle $ABC$. The angle bisector of $\\angle BAC$ cuts $BC$ at $P$. Points $D$ and $E$ lie on segments $AB$ and $AC$, respectively, so that $BC \\parallel DE$. Points $K$ and $L$ lie on segments $PD$ and $PE$, respectively, so that points $A$, $D$, $E$, $K$, $L$ are concyclic. Prove that points $B$, $C$, $K$, $L$ are also concyclic.\n"
@title "IGO 2023 Advanced P1"
# A parallel and two secants through a bisector foot

A = (-1, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = intersect(bisector(B, A, C), segment(B, C))
ap = segment(A, P) [color=gray]
D = on(segment(A, B), 47/100)
E = intersect(parallel(D, line(B, C)), segment(A, C))
de = segment(D, E) [color=teal]
pd = segment(P, D) [color=blue]
pe = segment(P, E) [color=blue]
ω = circumcircle(A, D, E) [color=purple]
K = intersect(pd, ω, other(D))
L = intersect(pe, ω, other(E))

claim BCKL cyclic
