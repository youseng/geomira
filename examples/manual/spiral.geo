@version 1
@title "A spiral similarity"
A = (-4, 0)
B = (-1, 0)
P = (-3, 2)
C = (2, -1)
D = (4, 2)
t = polygon(A, B, P) [color=blue]
f = spiral(A, B, C, D)
Q = apply(f, P) [color=purple]
u = apply(f, t) [color=purple]
O = spiral_center(A, B, C, D)
p = segment(O, P) [color=gray, dash=dashed]
q = segment(O, Q) [color=gray, dash=dashed]
