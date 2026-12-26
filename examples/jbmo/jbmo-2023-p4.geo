@version 2
@writeup "## JBMO 2023 P4\n\nLet $ABC$ be an acute triangle with circumcenter $O$. Let $D$ be the foot of the altitude from $A$ to $BC$ and let $M$ be the midpoint of $OD$. The points $O_{b}$ and $O_{c}$ are the circumcenters of triangles $AOC$ and $AOB$, respectively. If $AO=AD$, prove that the points $A, O_{b}, M$ and $O_{c}$ are concyclic.\n"
@title "JBMO 2023 P4"
# An altitude as long as the circumradius

B = (-4, 0)
C = (4, 0)
p = perp_bisector(B, C) [hidden]
O = on(p, 1/10)
Γ = circle(O, B) [color=gray]
J = midpoint(B, C) [hidden]
K = intersect(p, circle(J, dist(B, O)), same_side(O, line(B, C))) [hidden]
A = intersect(Γ, parallel(K, line(B, C)), same_side(B, p))
abc = polygon(A, B, C)
D = foot(A, B, C)
a = segment(A, D) [color=purple]
h = segment(A, O) [color=purple]
d = segment(O, D)
M = midpoint(O, D) [label_angle=90, label_dist=10]
O_b = circumcenter(A, O, C)
O_c = circumcenter(A, O, B)
b = segment(O, C) [color=teal]
c = segment(O, B) [color=teal]

claim A, O_b, M, O_c cyclic
