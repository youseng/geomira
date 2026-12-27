@version 2
@writeup "## IGO 2024 Advanced P2\n\nPoint $P$ lies on the side $CD$ of the cyclic quadrilateral $ABCD$ such that $\\angle CBP = 90^{\\circ}$. Let $K$ be the intersection of $AC,BP$ such that $AK = AP = AD$. $H$ is the projection of $B$ onto the line $AC$. Prove that $\\angle APH = 90^{\\circ}$.\n"
@title "IGO 2024 Advanced P2"
# Three equal lengths from a vertex of a cyclic quadrilateral
# Use 0° < α < 45°. Both endpoints are degenerate.

A = (-3, 3)
B = (4, 3)
α = param(0, 45, 40)
K = rotate(divide(A, B, sqrt(cos(2 * α))), A, -α)
D = reflect(K, perp(A, line(A, B)))
P = intersect(line(B, K), circle(A, K), other(K))
C = intersect(ray(A, K), ray(D, P))
ω = circumcircle(A, B, C) [color=gray]
q = polygon(A, B, C, D)
ac = segment(A, C) [color=teal]
bp = segment(B, P) [color=blue]
ap = segment(A, P) [color=purple]
H = foot(B, A, C)
bh = segment(B, H) [color=gray]
ph = segment(P, H) [color=purple]
r = mark_right(C, B, P)
s = mark_right(B, H, C)
u = mark_segment(A, K)
v = mark_segment(A, P)
w = mark_segment(A, D)

claim AP ⟂ PH
