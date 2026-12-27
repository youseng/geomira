@version 2
@writeup "## JBMO 2023 P4\n\nLet $ABC$ be an acute triangle with circumcenter $O$. Let $D$ be the foot of the altitude from $A$ to $BC$ and let $M$ be the midpoint of $OD$. The points $O_{b}$ and $O_{c}$ are the circumcenters of triangles $AOC$ and $AOB$, respectively. If $AO=AD$, prove that the points $A, O_{b}, M$ and $O_{c}$ are concyclic.\n"
@title "JBMO 2023 P4"
# Both altitude positions
# Slide D inside BC, excluding the midpoint. The altitude is determined by AO = AD. Check it before reading the final circle.

B = (-4, 0)
C = (4, 0)
J = midpoint(B, C) [hidden]
D = on(segment(B, C), 0.19671730964023738)
u = dist(J, D) / dist(J, C)
t = (1+u*u+2*sqrt(u*u*u*u-u*u+1))/3
A = rotate(divide(D, translate(D, J, C), sqrt(t)), D, 90)
O = circumcenter(A, B, C)
Γ = circle(O, B) [color=gray]
abc = polygon(A, B, C)
a = segment(A, D) [color=purple]
h = segment(A, O) [color=purple]
d = segment(O, D)
M = midpoint(O, D) [label_angle=90, label_dist=10]
O_b = circumcenter(A, O, C)
O_c = circumcenter(A, O, B)
b = segment(O, C) [color=teal]
c = segment(O, B) [color=teal]

claim AO = AD
claim A, O_b, M, O_c cyclic
