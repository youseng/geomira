@version 2
@writeup "## USAMO 2026 P3\n\nLet $ABC$ be an acute scalene triangle with no angle equal to $60^\\circ$. Let $\\omega$ be the circumcircle of $ABC$. Let $\\Delta_B$ be the equilateral triangle with three vertices on $\\omega$, one of which is $B$. Let $\\ell_B$ be the line through the two vertices of $\\Delta_B$ other than $B$. Let $\\Delta_C$ and $\\ell_C$ be defined analogously. Let $Y$ be the intersection of $AC$ and $\\ell_B$, and let $Z$ be the intersection of $AB$ and $\\ell_C$.\n\nLet $N$ be the midpoint of minor arc $BC$ on $\\omega$. Let $\\mathcal{R}$ be the triangle formed by $\\ell_B$, $\\ell_C$, and the tangent to $\\omega$ through $N$. Prove that the circumcircle of $AYZ$ and the incircle of $\\mathcal{R}$ are tangent.\n"
@title "USAMO 2026 P3"
# Two inscribed equilateral triangles and a tangent
# Source: https://web.evanchen.cc/exams/USAMO-2026-notes.pdf#page=2

A = (-3.5, 4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray, label="ω"]
O = center(ω) [hidden]
L = rotate(B, O, 120) [label=""]
M = rotate(B, O, -120) [label=""]
U = rotate(C, O, 120) [label=""]
V = rotate(C, O, -120) [label=""]
bl = segment(B, L) [color=gray, dash=dashed]
bm = segment(B, M) [color=gray, dash=dashed]
cu = segment(C, U) [color=gray, dash=dashed]
cv = segment(C, V) [color=gray, dash=dashed]
l_b = line(L, M) [color=teal, label="ℓ_B", label_angle=42, label_dist=29]
l_c = line(U, V) [color=teal, label="ℓ_C", label_angle=0, label_dist=11]
Y = intersect(line(A, C), l_b) [label_angle=210]
Z = intersect(line(A, B), l_c)
bz = segment(B, Z) [color=gray]
N = intersect(ω, perp_bisector(B, C), opposite_side(A, line(B, C)))
t = tangent(N, ω) [color=teal]
J = intersect(l_b, l_c) [label=""]
K = intersect(l_b, t) [label=""]
T = intersect(l_c, t) [label=""]
I = incenter(J, K, T) [hidden]
w = incircle(J, K, T) [color=blue]
u = circumcircle(A, Y, Z) [color=purple]

claim tangent(u, w)
