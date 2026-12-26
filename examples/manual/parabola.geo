@version 1
@title "Equal distances to a point and a line"
A = (-5, -2)
B = (5, -2)
l = line(A, B)
F = (0, 2) [color=blue]
q = parabola(F, l) [color=teal]
V = on(q, 1, 0)
P = on(q, 2, 1) [color=orange]
H = foot(P, l)
f = segment(P, F) [color=purple]
g = segment(P, H) [color=purple]
claim PF = PH
claim on(P, q)
