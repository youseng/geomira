@version 1
@title "A harmonic range and its pencil"
A = (-4, 0)
B = (2, 0)
r = line(A, B)
C = on(segment(A, B), 3/4) [color=blue]
D = harmonic_conjugate(A, B, C) [color=purple]
P = (-1, 4) [label_angle=12, label_dist=20]
a = line(P, A) [color=gray]
b = line(P, B) [color=gray]
c = line(P, C) [color=blue]
d = harmonic_conjugate(a, b, c) [color=purple]
x = cross_ratio(A, B, C, D)
y = cross_ratio(a, b, c, d)
claim harmonic(A, B; C, D)
claim harmonic(a, b; c, d)
