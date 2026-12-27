@version 2
@writeup "## RMM 2020 P1\n\nLet $ABC$ be a triangle with a right angle at $C$. Let $I$ be the incentre of triangle $ABC$, and let $D$ be the foot of the altitude from $C$ to $AB$. The incircle $\\omega$ of triangle $ABC$ is tangent to sides $BC$, $CA$, and $AB$ at $A_1$, $B_1$, and $C_1$, respectively. Let $E$ and $F$ be the reflections of $C$ in lines $C_1A_1$ and $C_1B_1$, respectively. Let $K$ and $L$ be the reflections of $D$ in lines $C_1A_1$ and $C_1B_1$, respectively.\n\nProve that the circumcircles of triangles $A_1EI$, $B_1FI$, and $C_1KL$ have a common point.\n"
@title "RMM 2020 P1"
# Reflections across two chords of the incircle
# Slide B along the perpendicular to CA at C. Exclude the isosceles limit where the last circle collapses.

C = (0, 0)
A = (5, 1)
B = on(perp(C, line(C, A)), -5/12)
abc = polygon(A, B, C)
I = incenter(A, B, C)
D = foot(C, A, B)
h = segment(C, D) [color=gray, dash=dashed]
A_1 = foot(I, B, C)
B_1 = foot(I, A, C) [label_angle=155]
C_1 = foot(I, A, B) [label_angle=305]
ω = circle(I, C_1) [color=gray, label="ω"]
a = line(C_1, A_1) [color=teal]
b = line(C_1, B_1) [color=blue]
E = reflect(C, a)
F = reflect(C, b)
K = reflect(D, a) [label_angle=70, label_dist=19]
L = reflect(D, b)
u = circumcircle(A_1, E, I) [color=teal]
v = circumcircle(B_1, F, I) [color=blue]
w = circumcircle(C_1, K, L) [color=purple]

X = intersect(u, v, other(I)) [hidden]
claim X on w
