@version 2
@writeup "## APMO 2016 P3\n\nLet $AB$ and $AC$ be two distinct rays not lying on the same line, and let $\\omega$ be a circle with center $O$ that is tangent to ray $AC$ at $E$ and ray $AB$ at $F$. Let $R$ be a point on segment $EF$. The line through $O$ parallel to $EF$ intersects line $AB$ at $P$. Let $N$ be the intersection of lines $PR$ and $AC$, and let $M$ be the intersection of line $AB$ and the line through $R$ parallel to $AC$. Prove that line $MN$ is tangent to $\\omega$.\n"
@title "APMO 2016 P3"
# A chord of contact and two parallels

A = (-5, 0)
B = (5, 0)
C = (0, 8)
b = ray(A, B)
c = ray(A, C)
O = on(ray(A, incenter(A, B, C)), 4/5)
s_b = line(A, C) [hidden]
s_c = line(A, B) [hidden]
E = foot(O, s_b)
F = foot(O, s_c)
ω = circle(O, E) [color=blue, label="ω"]
s_1 = segment(E, F) [color=teal]
R = on(segment(E, F), 2/3)
h = parallel(O, line(E, F)) [color=gray]
P = intersect(h, s_c)
g = line(P, R) [color=gray]
N = intersect(g, s_b) [label_angle=200, label_dist=12]
k = parallel(R, s_b) [color=teal, dash=dashed]
M = intersect(k, s_c) [label_angle=335, label_dist=11]
m = line(M, N) [color=purple]

claim tangent(m, ω)
