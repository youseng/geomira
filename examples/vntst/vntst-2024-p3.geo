@version 2
@writeup "## Vietnam TST 2024 P3\n\nLet $ABC$ be an acute scalene triangle. Incircle of $ABC$ touches $BC,CA,AB$ at $D,E,F$ respectively. Let $X,Y,Z$ be feet the altitudes of from $A,B,C$ to the sides $BC,CA,AB$ respectively. Let $A',B',C'$ be the reflections of $X,Y,Z$ in $EF,FD,DE$ respectively. Prove that triangles $ABC$ and $A'B'C'$ are similar.\n"
@title "Vietnam TST 2024 P3"
# Reflections of three altitude feet
# Source: https://artofproblemsolving.com/community/c6h3285661p30272916

B = (-4, 0)
C = (4, 0)
A = (-1.75, 4.125)
abc = polygon(A, B, C)

I = incenter(A, B, C)
i = incircle(A, B, C) [color=teal]
D = foot(I, line(B, C))
E = foot(I, line(C, A))
F = foot(I, line(A, B))

def = polygon(D, E, F) [color=teal]
X = foot(A, line(B, C)) [label_angle=225]
Y = foot(B, line(C, A)) [label_angle=60, label_dist=17]
Z = foot(C, line(A, B)) [label_angle=120]
ax = segment(A, X) [color=gray]
by = segment(B, Y) [color=gray]
cz = segment(C, Z) [color=gray]
A' = reflect(X, line(E, F))
B' = reflect(Y, line(F, D))
C' = reflect(Z, line(D, E))
xa = segment(X, A') [color=blue, dash=dashed]
yb = segment(Y, B') [color=blue, dash=dashed]
zc = segment(Z, C') [color=blue, dash=dashed]
image = polygon(A', B', C') [color=purple]

claim angle(A, B, C) = angle(A', B', C')
claim angle(B, C, A) = angle(B', C', A')
