@version 2
@writeup "## IMO 2015 P3\n\nIn an acute triangle $ABC$ with $AB>AC$, denote the circumcircle by $\\Gamma$ and the orthocentre by $H$. Drop the altitude from $A$ to $BC$ at $F$, and let $M$ bisect $BC$.\n\nOn $\\Gamma$, take $Q$ so that $\\angle HQA=90^\\circ$ and $K$ so that $\\angle HKQ=90^\\circ$. The five distinct points occur around $\\Gamma$ in the order $A,B,C,K,Q$.\n\nShow that the circle through $K,Q,H$ touches the circle through $F,K,M$.\n"
@title "IMO 2015 P3"

A = (2, 7)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
H = orthocenter(A, B, C)
F = foot(A, B, C)
M = midpoint(B, C)
af = segment(A, F) [color=gray]
Q on circle Γ such that angle HQA = 90, closest to A
K on circle Γ such that angle HKQ = 90, closest to C
aq = segment(A, Q) [color=gray]
qh = segment(Q, H) [color=gray]
qk = segment(Q, K) [color=gray]
kh = segment(K, H) [color=gray]
r = mark_right(H, Q, A)
s = mark_right(H, K, Q)
u = circumcircle(K, Q, H) [color=teal]
v = circumcircle(F, K, M) [color=purple]

claim tangent(u, v)
