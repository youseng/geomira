@version 2
@writeup "## IGO 2015 Intermediate P4\n\nLet $ABC$ be an equilateral triangle with circumcircle $\\omega$ and circumcenter $O$. Let $P$ be the point on the arc $BC$ (the arc which $A$ doesn’t lie). Tangent to $\\omega$ at $P$ intersects extensions of $AB$ and $AC$ at $K$ and $L$ respectively. Show that $\\angle KOL > 90^\\circ$.\n"
@title "IGO 2015 Intermediate P4"
# A tangent to the circumcircle of an equilateral triangle

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = center(ω)
P = on(ω, 282)
t = tangent(P, ω) [color=teal]
K = intersect(t, line(A, B))
L = intersect(t, line(A, C))
s_1 = segment(B, K)
s_2 = segment(C, L)
s_3 = segment(K, O) [color=purple]
s_4 = segment(L, O) [color=purple]
a = mark_angle(K, O, L) [color=purple]
