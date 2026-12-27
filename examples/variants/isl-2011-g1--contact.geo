@version 2
@writeup "## ISL 2011 G1\n\nLet $ABC$ be an acute triangle. Let $\\omega$ be a circle whose center $L$ lies on the side $BC$. Suppose that $\\omega$ is tangent to $AB$ at $B'$ and to $AC$ at $C'$. Suppose also that the circumcenter $O$ of the triangle $ABC$ lies on the shorter arc $B'C'$ of $\\omega$.\n\nProve that the circumcircle of $ABC$ and $\\omega$ meet at two points.\n"
@title "ISL 2011 G1"
# Variable contact arc
# Use −1 < t < 1 for both base-angle orders. Keep O on the shorter arc.

B = (-4, 0)
C = (4, 0)
# Here p = sin²(A/2), q = cos²((B-C)/2). The incidence at O gives the quadratic.
# The shorter arc requires p < 1/4. The lower limit p_0 is the isosceles case.
# Vary t strictly between -1 and 1. The sign selects which base angle is larger.
t = param(-1, 1, 0.2719547541008847)
Z = translate(divide(B, C, -3*sqrt(3)), B, rotate(divide(B, C, sqrt(37)), B, 90)) [hidden]
p_0 = 1 - 2*cos(angle(C, B, Z)/3)/sqrt(3)
p = p_0 + (1/4-p_0)*t*t
g_0 = 2*p - 1 + 1/(4*p)
q = (g_0 + sqrt(g_0*g_0 + 4*p*(1-p)))/2
d = 2*sqrt(p*(1-p))
m = t*sqrt(q*(1/4-p_0)*(p*p+p*p_0+p_0*p_0-3*(p+p_0)+2)/(p*(1-g_0+q)))
A = translate(divide(B, C, 1/2-m/d), B, rotate(divide(B, C, (q-p)/d), B, 90))
abc = polygon(A, B, C)
L = intersect(bisector(B, A, C), line(B, C))
B' = foot(L, A, B)
C' = foot(L, A, C)
ω = circle(L, B') [color=teal, label="ω"]
O = circumcenter(A, B, C)
g = circumcircle(A, B, C) [color=blue]
s_1 = segment(L, B') [color=gray]
s_2 = segment(L, C') [color=gray]

claim O on ω
