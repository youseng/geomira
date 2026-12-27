@version 2
@writeup "## ISL 2024 G8\n\nLet $ABC$ be a triangle with $AB<AC<BC$, and let $D$ be a point in the interior of segment $BC$. Let $E$ be a point on the circumcircle of triangle $ABC$ such that $A$ and $E$ lie on opposite sides of line $BC$ and $\\angle BAD=\\angle EAC$. Let $I$, $I_B$, $I_C$, $J_B$, and $J_C$ be the incentres of triangles $ABC$, $ABD$, $ADC$, $ABE$, and $AEC$, respectively.\n\nProve that $I_B$, $I_C$, $J_B$, and $J_C$ are concyclic if and only if $AI$, $I_BJ_C$, and $J_BI_C$ concur.\n"
@title "ISL 2024 G8"
# Four incentres and an isogonal pair

A = (-1.5, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = on(segment(B, C), 1/5) [label_angle=0, label_dist=10]
w = circumcircle(A, B, C) [color=gray]
I = incenter(A, B, C)
u = line(A, I) [color=purple]
E = intersect(reflect(line(A, D), u), w, other(A))
s_1 = segment(A, D) [color=gray]
s_2 = segment(A, E) [color=gray]
s_3 = segment(B, E) [color=gray]
s_4 = segment(C, E) [color=gray]
I_B = incenter(A, B, D) [color=blue]
I_C = incenter(A, D, C) [color=blue]
J_B = incenter(A, B, E) [color=teal]
J_C = incenter(A, E, C) [color=teal]
v = line(I_B, J_C) [color=purple]
z = line(J_B, I_C) [color=purple]
