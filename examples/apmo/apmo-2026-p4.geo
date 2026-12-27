@version 2
@writeup "## APMO 2026 P4\n\nLet $ABCD$ be a quadrilateral with an incircle $\\omega$ of centre $I$. The diagonals $AC$ and $BD$ intersect at $E$. Let $J$ be the incentre of triangle $ABD$. The extension of the ray $EJ$ intersects $\\omega$ at $P$. Prove that $PI \\perp BD$.\n"
@title "APMO 2026 P4"
# The diagonal intersection and a second incentre
# Show controls in Layers to move the four contacts in cyclic order. Keep all four on the actual sides and E, J, P in order.

@layer controls [visible=false]
I = (0, 0)
ω = circle(I, 3) [color=blue, label="ω"]
T_1 = on(ω, 173) [label="", color=teal, layers=controls]
T_2 = on(ω, 254) [label="", color=teal, layers=controls]
T_3 = on(ω, 328) [label="", color=teal, layers=controls]
T_4 = on(ω, 80) [label="", color=teal, layers=controls]
u = tangent(T_1, ω) [hidden]
v = tangent(T_2, ω) [hidden]
w = tangent(T_3, ω) [hidden]
x = tangent(T_4, ω) [hidden]
A = intersect(x, u)
B = intersect(u, v)
C = intersect(v, w)
D = intersect(w, x)
q = polygon(A, B, C, D)
s_1 = segment(A, C) [color=gray]
s_2 = segment(B, D) [color=teal]
E = intersect(s_1, s_2)
J = incenter(A, B, D)
P = intersect(ray(E, J), ω, far_from(E)) [label_angle=165, label_dist=10]
s_3 = segment(E, P) [color=gray]
s_4 = segment(P, I) [color=purple]

claim PI ⟂ BD
