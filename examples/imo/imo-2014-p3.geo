@version 2
@writeup "## IMO 2014 P3\n\nConvex quadrilateral $ABCD$ has $\\angle ABC = \\angle CDA = 90^\\circ$. Point $H$ is the foot of the perpendicular from $A$ to $BD$. Points $S$ and $T$ lie on sides $AB$ and $AD$, respectively, such that $H$ lies inside triangle $SCT$ and\n\n$$\n\\angle CHS - \\angle CSB = 90^\\circ, \\qquad \\angle THC - \\angle DTC = 90^\\circ.\n$$\n\nProve that line $BD$ is tangent to the circumcircle of triangle $TSH$.\n"
@title "IMO 2014 P3"
# Two angle differences in a right-angled quadrilateral

A = (-4, 0)
C = (4, 0)
w = diameter_circle(A, C) [hidden]
B = on(w, 66)
D = on(w, -76)
q = polygon(A, B, C, D)
H = foot(A, B, D)
b = dist(B, H)
d = dist(D, H)
p = dist(C, H)
v = b * d
k = 2 / (p * p + 2 * v + p * sqrt(p * p + 4 * v))
S = divide(A, B, k * d * d)
T = divide(A, D, k * b * b)
s_1 = segment(A, H) [color=gray]
s_2 = segment(B, D) [color=gray]
s_3 = segment(H, C) [color=gray]
s_4 = segment(S, H) [color=gray]
s_5 = segment(T, H) [color=gray]
z = polygon(S, C, T) [color=teal]
u = circumcircle(S, H, T) [color=blue]
r_1 = mark_right(A, B, C)
r_2 = mark_right(A, D, C)
r_3 = mark_right(A, H, B)

claim tangent(u, BD)
