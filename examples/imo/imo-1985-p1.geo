@version 2
@writeup "## IMO 1985 P1\n\nA circle has center on the side $AB$ of the cyclic quadrilateral $ABCD$. The other three sides are tangent to the circle. Prove that $AD+BC=AB$.\n"
@title "IMO 1985 P1"
# A circle centered on one side and tangent to the other three

O = (0, 0)
G = (3, 0) [hidden]
u = circle(O, G) [color=blue]
l = line(O, G) [hidden]
U = on(u, 141) [label=""]
V = on(u, 27) [label=""]
A = intersect(l, tangent(U, u))
B = intersect(l, tangent(V, u))
W = rotate(V, O, 90 - angle(A, O, U)) [label=""]
C = intersect(tangent(V, u), tangent(W, u))
D = intersect(tangent(U, u), tangent(W, u))
quad = polygon(A, B, C, D)
g = circumcircle(A, B, C) [color=teal]

claim AD + BC = AB
