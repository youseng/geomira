@version 2
@writeup "## IGO 2025 Elementary P2\n\nAn equilateral triangle $ABC$ is given. Points $O_{1}, O_{2}$ lie on the sides $AB,AC$ respectively. It is known that the circle centered at $O_{1}$ and passing through $B$ is externally tangent to the circle centered at $O_{2}$ and passing through $C$ at a point $P$ inside the triangle. Find the angle $\\angle{BPC}$.\n"
@title "IGO 2025 Elementary P2"
# Two externally tangent circles in an equilateral triangle

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
O_1 = on(segment(A, B), 29/50)
U = divide(A, C, 1 + dist(O_1, B) / dist(A, C)) [hidden]
O_2 = intersect(segment(A, C), perp_bisector(O_1, U))
ω_1 = circle(O_1, B) [color=teal]
ω_2 = circle(O_2, C) [color=blue]
P = divide(O_1, O_2, dist(O_1, B) / dist(O_1, O_2))
bp = segment(B, P) [color=purple]
cp = segment(C, P) [color=purple]
p = mark_angle(B, P, C) [color=purple]
