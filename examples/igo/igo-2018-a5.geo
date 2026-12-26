@version 2
@writeup "## IGO 2018 Advanced P5\n\n$ABCD$ is a cyclic quadrilateral. A circle passing through $A,B$ is tangent to segment $CD$ at point $E$. Another circle passing through $C,D$ is tangent to $AB$ at point $F$. Point $G$ is the intersection point of $AE,DF$, and point $H$ is the intersection point of $BE$, $CF$. Prove that the incenters of triangles $AGF$, $BHF$, $CHE$, $DGE$ lie on a circle.\n"
@title "IGO 2018 Advanced P5"
# Four incenters from two tangent circles

O = (0, 0) [hidden]
ω = circle(O, 4) [color=gray, dash=dashed]
A = on(ω, 123)
B = on(ω, 19)
C = on(ω, 306)
D = on(ω, 220)
q = polygon(A, B, C, D)
# The contact ratios use distances to the opposite sides, even for parallel sides.
a = sqrt(dist(A, foot(A, C, D)))
b = sqrt(dist(B, foot(B, C, D)))
c = sqrt(dist(C, foot(C, A, B)))
d = sqrt(dist(D, foot(D, A, B)))
E = homothety(D, C, c / (c + d))
F = homothety(B, A, a / (a + b))
u = circumcircle(A, B, E) [color=blue]
v = circumcircle(C, D, F) [color=teal]
s_1 = segment(A, E)
s_2 = segment(D, F)
s_3 = segment(B, E)
s_4 = segment(C, F)
G = intersect(s_1, s_2)
H = intersect(s_3, s_4)
I_1 = incenter(A, G, F) [color=purple, label_angle=300, label_dist=14]
I_2 = incenter(B, H, F) [color=purple, label_angle=211, label_dist=15]
I_3 = incenter(C, H, E) [color=purple, label_angle=91, label_dist=14]
I_4 = incenter(D, G, E) [color=purple]

claim concyclic(I_1, I_2, I_3, I_4)
