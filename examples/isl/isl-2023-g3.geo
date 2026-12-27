@version 2
@writeup "## ISL 2023 G3\n\nLet $ABCD$ be a cyclic quadrilateral with $\\angle BAD<\\angle ADC$. Let $M$ be the midpoint of the arc $CD$ not containing $A$. Suppose there is a point $P$ inside $ABCD$ such that $\\angle ADB=\\angle CPD$ and $\\angle ADP=\\angle PCB$.\n\nProve that lines $AD,PM,BC$ are concurrent.\n"
@title "ISL 2023 G3"
# An interior point and an arc midpoint

O = (0, 0) [hidden]
w = circle(O, 5) [color=blue]
A = on(w, 198)
B = on(w, 342)
C = on(w, 64)
D = on(w, 131)
q = polygon(A, B, C, D)
M = intersect(perp_bisector(C, D), w, opposite_side(A, line(C, D)))
θ = (angle(A, D, C)+angle(D, C, B)+angle(A, D, B)-180)/2
P = intersect(rotate(ray(D, A), D, θ), rotate(ray(C, B), C, -θ))
s_1 = segment(D, P) [color=teal]
s_2 = segment(C, P) [color=teal]
s_3 = segment(B, D) [color=teal]
u = line(A, D) [color=gray]
v = line(B, C) [color=gray]
z = line(P, M) [color=purple]
T = intersect(u, v) [color=purple]

claim AD, PM, BC concurrent
