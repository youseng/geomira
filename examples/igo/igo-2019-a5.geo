@version 2
@writeup "## IGO 2019 Advanced P5\n\nLet points $A, B$ and $C$ lie on the parabola $\\Delta$ such that the point $H$, orthocenter of triangle $ABC$, coincides with the focus of parabola $\\Delta$. Prove that by changing the position of points $A, B$ and $C$ on $\\Delta$ so that the orthocenter remain at $H$, inradius of triangle $ABC$ remains unchanged.\n"
@title "IGO 2019 Advanced P5"
# An inscribed triangle with its orthocenter at the focus

# Slide A along the parabola to move the triangle.
V = (0, 0) [hidden]
H = (0, 1) [label_angle=90, label_dist=14]

Δ = parabola(H, perp(reflect(H, V), line(V, H))) [color=blue, label="Δ", label_angle=225, label_dist=10]
A = on(Δ, 10, 1)
l = perp(divide(V, H, 5), line(V, H)) [hidden]
U = foot(reflect(A, line(V, H)), l) [hidden]
m = perp(U, line(A, H)) [hidden]
B = intersect(m, Δ, along(-))
C = intersect(m, Δ, along(+))
abc = polygon(A, B, C)
h_1 = segment(A, foot(A, line(B, C))) [color=gray, dash=dashed]
h_2 = segment(B, foot(B, line(A, C))) [color=gray, dash=dashed]
h_3 = segment(C, foot(C, line(A, B))) [color=gray, dash=dashed]
w = incircle(A, B, C) [color=teal]

# Four samples for checking the distance from the focus and directrix.
@layer samples [visible=false]
L = divide(H, rotate(V, H, -90), 2) [color=orange, layers=samples]
R = reflect(L, H) [color=orange, layers=samples]
S = translate(divide(V, H, 4), H, divide(H, L, 2)) [color=orange, layers=samples]
T = reflect(S, line(V, H)) [color=orange, layers=samples]
