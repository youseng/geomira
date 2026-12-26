@version 2
@writeup "## BMO 2021 P1\n\nLet $ABC$ be a triangle with $AB<AC$. Let $\\omega$ be a circle passing through $B, C$ and assume that $A$ is inside $\\omega$. Suppose $X, Y$ lie on $\\omega$ such that $\\angle BXA=\\angle AYC$. Suppose also that $X$ and $C$ lie on opposite sides of the line $AB$ and that $Y$ and $B$ lie on opposite sides of the line $AC$.\n\nShow that, as $X, Y$ vary on $\\omega$, the line $XY$ passes through a fixed point.\n"
@title "BMO 2021 P1"
# Two moving points with equal angles

A = (-0.6, 2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = on(perp_bisector(B, C), 9/40) [hidden]
ω = circle(O, B) [color=blue, label="ω"]
X = on(ω, 131)
J = intersect(perp_bisector(A, C), rotate(line(A, C), A, 90 - angle(B, X, A))) [hidden]
Y = intersect(ω, circle(J, C), other(C))
x = segment(B, X) [color=teal]
y = segment(C, Y) [color=teal]
a = segment(X, A)
b = segment(Y, A)
l = line(X, Y) [color=purple]
