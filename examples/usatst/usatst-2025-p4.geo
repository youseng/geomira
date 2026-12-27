@version 2
@writeup "## USA TST 2025 P4\n\nLet $ABC$ be a triangle, and let $X$, $Y$, and $Z$ be collinear points such that $AY=AZ$, $BZ=BX$, and $CX=CY$. Points $X'$, $Y'$, and $Z'$ are the reflections of $X$, $Y$, and $Z$ over $BC$, $CA$, and $AB$, respectively. Prove that if $X'Y'Z'$ is a nondegenerate triangle, then its circumcenter lies on the circumcircle of $ABC$.\n"
@title "USA TST 2025 P4"
# Three collinear points and their reflections across the sides
# Move Y along the full line. Keep X, Y and Z distinct and both triangles nondegenerate.
# Source: https://web.evanchen.cc/exams/IMO-2025-TST.pdf

X = (-4, 0)
Z = (4, 0)
Y = on(line(X, Z), 13/32)
xz = line(X, Z) [color=teal]
A = on(perp_bisector(Y, Z), -22/19)
B = on(perp_bisector(X, Z), -3/16)
C = on(perp_bisector(X, Y), -11/13) [label_angle=295, label_dist=15]
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=gray]
X' = reflect(X, line(B, C))
Y' = reflect(Y, line(C, A))
Z' = reflect(Z, line(A, B))
x = segment(X, X') [color=gray, dash=dashed]
y = segment(Y, Y') [color=gray, dash=dashed]
z = segment(Z, Z') [color=gray, dash=dashed]
t = polygon(X', Y', Z') [color=blue]
u = circumcircle(X', Y', Z') [color=blue]
O = center(u)

claim O on w
