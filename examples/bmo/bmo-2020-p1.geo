@version 2
@writeup "## BMO 2020 P1\n\nLet $ABC$ be an acute triangle with $AB=AC$, let $D$ be the midpoint of the side $AC$, and let $\\gamma$ be the circumcircle of the triangle $ABD$. The tangent of $\\gamma$ at $A$ crosses the line $BC$ at $E$. Let $O$ be the circumcentre of the triangle $ABE$. Prove that the midpoint of the segment $AO$ lies on $\\gamma$.\n"
@title "BMO 2020 P1"
# A tangent and a midpoint in an isosceles triangle

B = (-4, 0)
C = (4, 0)
J = midpoint(B, C) [hidden]
A = on(perp(J, line(J, C)), 43/40)
abc = polygon(A, B, C)
D = midpoint(A, C)
γ = circumcircle(A, B, D) [color=blue, label="γ", label_angle=65, label_dist=20]
K = circumcenter(A, B, D) [hidden]
E = intersect(perp(A, line(A, K)), line(B, C))
t = segment(A, E) [color=teal]
e = segment(C, E)
O = circumcenter(A, B, E)
m = segment(A, O) [color=purple]
M = midpoint(A, O) [label=""]

claim M on γ
