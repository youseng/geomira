@version 2
@writeup "## IGO 2022 Elementary P3\n\nLet $ABCDE$ be a convex pentagon such that $AB = BC = CD$ and $\\angle BDE = \\angle EAC = 30 ^{\\circ}$. Find the possible values of $\\angle BEC$.\n"
@title "IGO 2022 Elementary P3"
# Three consecutive equal sides and two angles of thirty degrees

B = (-2, 0)
C = (2, 0)
A = on(circle(B, C), 145)
D = on(circle(C, B), 25)
E = intersect(rotate(ray(A, C), A, 30), rotate(ray(D, B), D, -30))
pentagon = polygon(A, B, C, D, E)
ac = segment(A, C) [color=teal]
bd = segment(B, D) [color=teal]
be = segment(B, E) [color=purple]
ce = segment(C, E) [color=purple]
u = mark_segment(A, B)
v = mark_segment(B, C)
w = mark_segment(C, D)
a = angle(B, D, E) [show, digits=0]
b = angle(E, A, C) [show, digits=0]
