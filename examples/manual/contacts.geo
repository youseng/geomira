@version 1
@title "The polar as a chord of contact"
A = (4, 0)
B = (0, 5/2) [label_angle=45]
C = (-4, 0)
D = (0, -5/2)
E = (12/5, 2)
k = conic(A, B, C, D, E) [color=blue]
P = (7, 4)
U = tangent_point(P, k, orient(+)) [color=teal]
V = tangent_point(P, k, orient(-)) [color=teal]
t = segment(P, U) [color=teal]
v = segment(P, V) [color=teal]
p = polar(P, k) [color=purple]
O = conic_center(k)
claim on(U, p)
claim on(V, p)
