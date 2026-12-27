@version 2
@writeup "## IMO 2003 P3\n\nA convex hexagon has the property that for any pair of opposite sides the distance between their midpoints is $\\sqrt{3}/2$ times the sum of their lengths. Show that all the hexagon’s angles are equal.\n"
@title "IMO 2003 P3"
# Equal corner cuts
# Explore this family with 0 < t < 1/2. The main diagram keeps all six vertices free.

A = (-2.5, -3) [label_angle=240]
B = (2.5, -3) [label_angle=300]
t = param(0, 1/2, 4/15)
r = t / (1 - 2 * t)
U = divide(A, B, -r) [hidden]
V = divide(B, A, -r) [hidden]
W = rotate(V, U, 60) [hidden]
C = divide(V, W, t)
D = divide(W, V, t)
E = divide(W, U, t)
F = divide(U, W, t)
hexagon = polygon(A, B, C, D, E, F)
M_1 = midpoint(A, B)
M_2 = midpoint(B, C)
M_3 = midpoint(C, D)
M_4 = midpoint(D, E)
M_5 = midpoint(E, F)
M_6 = midpoint(F, A)
s_1 = segment(M_1, M_4) [color=blue]
s_2 = segment(M_2, M_5) [color=teal]
s_3 = segment(M_3, M_6) [color=purple]

claim ∠FAB = ∠ABC
claim ∠ABC = ∠BCD
claim ∠BCD = ∠CDE
claim ∠CDE = ∠DEF
claim ∠DEF = ∠EFA
