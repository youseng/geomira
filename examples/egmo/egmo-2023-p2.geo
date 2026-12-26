@version 2
@writeup "## EGMO 2023 P2\n\nWe are given an acute triangle $ABC$. Let $D$ be the point on its circumcircle such that $AD$ is a diameter. Suppose that points $K$ and $L$ lie on segments $AB$ and $AC$, respectively, and that $DK$ and $DL$ are tangent to circle $AKL$.\n\nShow that line $KL$ passes through the orthocentre of $ABC$.\nThe orthocentre of a triangle is the point of intersection of its altitudes.\n"
@title "EGMO 2023 P2"
# A diameter and two tangents from its endpoint

A = (0, 5)
D = (0, -5)
O = midpoint(A, D) [hidden]
Γ = circle(O, A) [color=blue]
J = (0.9, 2.4) [hidden]
ω = circle(J, A) [color=teal]
# Both contact radii are perpendicular to the tangents from D.
m = circle(midpoint(J, D), D) [hidden]
K = intersect(m, ω, orient(+))
L = intersect(m, ω, other(K))
B = intersect(Γ, line(A, K), other(A))
C = intersect(Γ, line(A, L), other(A))
abc = polygon(A, B, C)
H = orthocenter(A, B, C) [label="", color=purple]
g = segment(D, K) [color=teal]
h = segment(D, L) [color=teal]
s = segment(A, D) [color=gray, dash=dashed]
k = line(K, L) [color=purple, dash=dashed]

claim H on k
