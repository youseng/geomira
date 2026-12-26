@version 2
@writeup "## IGO 2018 Intermediate P1\n\nThere are three rectangles in the following figure. The lengths of some segments are shown.\nFind the length of the segment $XY$.\n"
@title "IGO 2018 Intermediate P1"
# Two perpendiculars to the diagonal across three rectangles

A = (-5, 5) [label="", width=2]
θ = param(-45, 45, 0)
U = rotate(translate(A, (0, 0), (4, 0)), A, θ) [label="", width=2]
W = homothety(rotate(U, A, -90), A, 1/2) [label="", width=2]
V = translate(U, A, W) [label="", width=2]
R = homothety(V, W, 5/2) [label="", width=2]
T = homothety(A, W, -5/2) [label="", width=2]
S = translate(T, W, R) [label="", width=2]
E = homothety(T, S, 1/5) [label="", width=2]
C = homothety(R, S, -3/5) [label="", width=2]
F = translate(E, S, C) [label="", width=2]
q_1 = polygon(A, U, V, W)
q_2 = polygon(W, R, S, T)
q_3 = polygon(E, S, C, F)
g = segment(A, C) [color=blue]
X = foot(V, A, C)
Y = foot(E, A, C)
s_1 = segment(V, X) [color=teal]
s_2 = segment(E, Y) [color=teal]
r_1 = mark_right(V, X, A) [color=teal]
r_2 = mark_right(E, Y, C) [color=teal]
a = dist(A, U) [show, digits=0]
b = dist(W, A) [show, digits=0]
c = dist(T, W) [show, digits=0]
d = dist(V, R) [show, digits=0]
e = dist(S, C) [show, digits=0]
f = dist(C, F) [show, digits=0]
