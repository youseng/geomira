@version 2
@writeup "## IGO 2024 Intermediate P2\n\nPoints $X,Y$ lie on the side $CD$ of a convex pentagon $ABCDE$ with $X$ between $Y$ and $C$. Suppose that the triangles $\\bigtriangleup XCB, \\bigtriangleup ABX, \\bigtriangleup AXY, \\bigtriangleup AYE, \\bigtriangleup YED$ are all similar (in this exact order). Prove that circumcircles of the triangles $\\bigtriangleup ACD, \\bigtriangleup AXY$ are tangent.\n"
@title "IGO 2024 Intermediate P2"
# Five similar triangles in a convex pentagon

B = (-2.5, 3)
C = (-4, 0)
X = (0, 0)
A = reflect(spiral(X, C, B, B, X), line(B, X))
Y = spiral(X, A, B, A, X)
E = spiral(Y, A, X, A, Y)
D = reflect(spiral(E, A, Y, Y, E), line(Y, E))
pentagon = polygon(A, B, C, D, E)
bx = segment(B, X) [color=gray]
ax = segment(A, X) [color=gray]
ay = segment(A, Y) [color=gray]
ey = segment(E, Y) [color=gray]
u = circumcircle(A, C, D) [color=blue]
v = circumcircle(A, X, Y) [color=teal]

claim tangent(u, v)
