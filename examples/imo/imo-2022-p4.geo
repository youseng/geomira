@version 2
@writeup "## IMO 2022 P4\n\nIn a convex pentagon $ABCDE$, the sides $BC$ and $DE$ are equal. An interior point $T$ satisfies $TB=TD$, $TC=TE$ and $\\angle ABT=\\angle TEA$.\n\nOn $AB$, let $P=AB\\cap CD$ and $Q=AB\\cap CT$. The order along this line is $P,B,A,Q$.\n\nOn $AE$, let $R=AE\\cap CD$ and $S=AE\\cap DT$. The order along this line is $R,E,A,S$.\n\nShow that $P,S,Q,R$ belong to one circle.\n"
@title "IMO 2022 P4"

T = (0, 0)
B = (-3, 1)
C = (-2, -3)
D = on(circle(T, B), 306)
E = intersect(circle(T, C), circle(D, dist(B, C)), opposite_side(C, line(T, D)))
α = param(15, 85, 60)
b = rotate(line(B, T), B, α) [color=gray]
e = rotate(line(E, T), E, -α) [color=gray]
A = intersect(b, e)
p = polygon(A, B, C, D, E)
tb = segment(T, B) [color=teal]
te = segment(T, E) [color=teal]
c = line(C, D) [color=gray]
u = line(C, T) [color=blue]
v = line(D, T) [color=blue]
P = intersect(b, c)
Q = intersect(b, u)
R = intersect(e, c)
S = intersect(e, v)

claim PSQR cyclic
