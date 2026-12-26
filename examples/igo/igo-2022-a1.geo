@version 2
@writeup "## IGO 2022 Advanced P1\n\nFour points $A$, $B$, $C$, and $D$ lie on a circle $\\omega$ such that $AB=BC=CD$. The tangent line to $\\omega$ at point $C$ intersects the tangent line to $\\omega$ at point $A$ and the line $AD$ at points $K$ and $L$. The circle $\\omega$ and the circumcircle of triangle $KLA$ intersect again at $M$. Prove that $MA=ML$.\n"
@title "IGO 2022 Advanced P1"
# Three equal chords and two tangents

O = (0, 0) [hidden]
ω = circle(O, 4) [color=blue, label="ω"]
A = on(ω, 60)
B = on(ω, 110)
C = reflect(A, line(O, B))
D = reflect(B, line(O, C))
ab = segment(A, B)
bc = segment(B, C)
cd = segment(C, D)
a = mark_segment(A, B, 2)
b = mark_segment(B, C, 2)
c = mark_segment(C, D, 2)
t = tangent(C, ω)
K = intersect(t, tangent(A, ω))
ak = segment(A, K)
ad = line(A, D)
L = intersect(t, ad) [label_angle=165, label_dist=14]
u = circumcircle(K, L, A) [color=teal]
M = intersect(ω, u, other(A))
ma = segment(M, A) [color=purple]
ml = segment(M, L) [color=purple]

claim MA = ML
