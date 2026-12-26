@version 2
@writeup "## IGO 2022 Elementary P1\n\nFind the angles of the pentagon $ABCDE$ in the figure below.\n"
@title "IGO 2022 Elementary P1"
# A pentagon with two sets of equal lengths

X = (-0.5, 0) [label_angle=25, label_dist=11]
Y = (0.5, 0) [label_angle=155, label_dist=11]
Z = rotate(Y, X, -60) [label_angle=270]
M = midpoint(X, Y) [hidden]
C = translate(reflect(Z, M), X, rotate(Y, X, 90)) [label_angle=90]
B = intersect(circle(X, Y), circle(C, X), other(Y))
D = intersect(circle(Y, X), circle(C, Y), other(X))
A = intersect(circle(X, C), circle(Z, dist(X, C)), opposite_side(Y, line(X, Z)))
E = reflect(A, line(C, Z))
pentagon = polygon(A, B, C, D, E)
xyz = polygon(X, Y, Z) [color=teal]
ax = segment(A, X)
az = segment(A, Z)
bx = segment(B, X) [color=teal]
cx = segment(C, X)
cy = segment(C, Y)
dy = segment(D, Y) [color=teal]
ey = segment(E, Y)
ez = segment(E, Z)
m_1 = mark_segment(A, B)
m_2 = mark_segment(B, C)
m_3 = mark_segment(C, D)
m_4 = mark_segment(D, E)
m_5 = mark_segment(A, X)
m_6 = mark_segment(A, Z)
m_7 = mark_segment(C, X)
m_8 = mark_segment(C, Y)
m_9 = mark_segment(E, Y)
m_10 = mark_segment(E, Z)
n_1 = mark_segment(B, X, 2) [color=teal]
n_2 = mark_segment(X, Y, 2) [color=teal]
n_3 = mark_segment(Y, D, 2) [color=teal]
n_4 = mark_segment(X, Z, 2) [color=teal]
n_5 = mark_segment(Y, Z, 2) [color=teal]
