@version 2
@writeup "## IGO 2021 Advanced P1\n\nAcute-angled triangle $ABC$ with circumcircle $\\omega$ is given. Let $D$ be the midpoint of $AC$, $E$ be the foot of altitude from $A$ to $BC$, and $F$ be the intersection point of $AB$ and $DE$. Point $H$ lies on the arc $BC$ of $\\omega$ (the one that does not contain $A$) such that $\\angle BHE=\\angle ABC$. Prove that $\\angle BHF=90^\\circ$.\n"
@title "IGO 2021 Advanced P1"
# An equal angle at a point of the opposite arc

B = (-4, 0)
C = (4, 0)
A = (-1.4, 3.8)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
D = midpoint(A, C)
E = foot(A, line(B, C))
ae = segment(A, E) [color=gray]
r = mark_right(A, E, B)
F = intersect(line(A, B), line(D, E))
bf = segment(B, F) [color=gray]
df = segment(D, F) [color=gray]
U = intersect(perp(B, line(A, B)), perp_bisector(B, E)) [hidden]
H = intersect(ω, circle(U, B), other(B))
bh = segment(B, H) [color=teal]
he = segment(H, E) [color=teal]
hf = segment(H, F) [color=purple]
a = mark_angle(B, H, E) [color=teal]
b = mark_angle(A, B, C) [color=teal]

claim ∠BHF = 90°
