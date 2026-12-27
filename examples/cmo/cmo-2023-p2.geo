@version 2
@writeup "## CMO 2023 P2\n\nGiven an equilateral triangle $ABC$ of side length $1$, we call $(\\triangle DEF,\\triangle XYZ)$ a good pair of triangles if $D,E,F$ lie in the interiors of $BC,CA,AB$, respectively, $X,Y,Z$ lie on lines $BC,CA,AB$, respectively, and\n\n$$\\frac{DE}{20}=\\frac{EF}{22}=\\frac{FD}{38}, \\qquad XY\\perp DE,\\quad YZ\\perp EF,\\quad ZX\\perp FD.$$\n\nAs $(\\triangle DEF,\\triangle XYZ)$ ranges over all good pairs of triangles, find all possible values of\n\n$$\\frac{1}{S_{\\triangle DEF}}+\\frac{1}{S_{\\triangle XYZ}}.$$\n"
@title "CMO 2023 P2"
# Two triangles with corresponding sides perpendicular
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=71
# 38th CMO, held in 2022. English translation from Chinese.

# Retain D,E,F inside their sides and use full lines for XYZ.

B = (0, 0)
C = on(circle(B, 1), 12) [label_angle=303]
A = rotate(C, B, 60)
abc = polygon(A, B, C)
D = on(segment(B, C), 69/100) [color=blue]
V = translate(C, B, D) [hidden]
W = intersect(circle(D, 38/20), circle(V, 22/20), same_side(A, line(B, C))) [hidden]
l = spiral(line(A, B), D, W, D, V) [hidden]
E = intersect(l, line(C, A)) [color=blue, label_angle=89]
F = spiral(E, D, V, D, W) [color=blue, label_angle=180]
def = polygon(D, E, F) [color=blue, width=2]
U = rotate(E, D, 90) [hidden]
T = rotate(F, D, 90) [hidden]
H = intersect(line(B, C), parallel(T, line(A, B))) [hidden]
J = intersect(line(B, C), parallel(U, line(A, C))) [hidden]
X = spiral(D, H, J, B, C) [color=teal]
Y = spiral(U, H, J, B, C) [color=teal, label_angle=37]
Z = spiral(T, H, J, B, C) [color=teal]
xyz = polygon(X, Y, Z) [color=teal, width=2]
cx = segment(C, X) [color=gray, dash=dashed]
bz = segment(B, Z) [color=gray, dash=dashed]
