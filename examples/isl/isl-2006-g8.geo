@version 2
@writeup "## ISL 2006 G8\n\nLet $ABCD$ be a convex quadrilateral. A circle passing through the points $A$ and $D$ and a circle passing through the points $B$ and $C$ are externally tangent at a point $P$ inside the quadrilateral. Suppose that $\\angle PAB+\\angle PDC\\le90^\\circ$ and $\\angle PBA+\\angle PCD\\le90^\\circ$.\n\nProve that $AB+CD\\ge BC+AD$.\n"
@title "ISL 2006 G8"
# Two circles touching inside a quadrilateral

U = (-3, 0) [hidden]
V = (2, 0) [hidden]
P = on(segment(U, V), 3/5)
u = circle(U, P) [color=blue]
v = circle(V, P) [color=teal]
A = on(u, 131)
B = on(v, 43)
C = on(v, -54)
D = on(u, 225)
q = polygon(A, B, C, D)
s_1 = segment(A, P) [color=blue]
s_2 = segment(P, D) [color=blue]
s_3 = segment(B, P) [color=teal]
s_4 = segment(C, P) [color=teal]
