@version 2
@writeup "## IGO 2025 Advanced P1\n\nGiven an isosceles $ABC$ triangle with $AB=AC$, let points $X$ and $Y$ lie on side $BC$ with $X$ between $B$ and $Y$. We denote the circumcircle of triangle $AYB$ by $\\omega_{1}$. The circle $\\omega_{2}$ passes through points $C$ and $X$ and is tangent to $AC$. The points $M$ and $N$ are the intersections of the two circles $\\omega_{1}$ and $\\omega_{2}$. Prove that $\\angle{AMX} = \\angle{BNX}$.\n"
@title "IGO 2025 Advanced P1"
# A tangent circle and a circumcircle in an isosceles triangle

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 11/16)
abc = polygon(A, B, C)
X = on(segment(B, C), 3/8)
Y = on(segment(B, C), 3/4)
ω_1 = circumcircle(A, Y, B) [color=blue, label="ω_1"]
O = intersect(perp_bisector(C, X), perp(C, line(A, C))) [hidden]
ω_2 = circle(O, C) [color=teal, label="ω_2"]
M = intersect(ω_1, ω_2, near(A)) [label_angle=295, label_dist=12]
N = intersect(ω_1, ω_2, other(M))
am = segment(A, M) [color=blue]
mx = segment(M, X) [color=blue]
bn = segment(B, N) [color=teal]
nx = segment(N, X) [color=teal]

claim ∠AMX = ∠BNX
