@version 2
@writeup "## APMO 2022 P2\n\nLet $ABC$ be a right triangle with $\\angle B=90^{\\circ}$. Point $D$ lies on the line $CB$ such that $B$ is between $D$ and $C$. Let $E$ be the midpoint of $AD$ and let $F$ be the second intersection point of the circumcircle of $\\triangle ACD$ and the circumcircle of $\\triangle BDE$. Prove that as $D$ varies, the line $EF$ passes through a fixed point.\n"
@title "APMO 2022 P2"
# Two circles through an external point on a leg

B = (0, 0)
C = (5, 0)
A = on(line(B, rotate(C, B, 90)), 4/5)
abc = polygon(A, B, C)
D = on(ray(B, reflect(C, B)), 3/5)
s_1 = segment(B, D)
s_2 = segment(A, D)
E = midpoint(A, D)
u = circumcircle(A, C, D) [color=blue]
v = circumcircle(B, D, E) [color=teal]
F = intersect(u, v, other(D))
g = line(E, F) [color=purple]
# Slide D on the extension of CB to follow EF.
