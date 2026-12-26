@version 2
@writeup "## RMM 2025 P5\n\nLet $ABC$ be an acute triangle with $AB< AC$, and let $H$ and $O$ be its orthocentre and circumcentre, respectively. Let $\\Gamma$ be the circumcircle of triangle $BOC$. Circle $\\Gamma$ intersects line $AO$ at points $O$ and $A^{\\prime}$, and $\\Gamma$ intersects the circle of radius $AO$ with centre $A$ at points $O$ and $F$. Prove that the circle which has diameter $AA^{\\prime}$, the circumcircle of triangle $AFH$ and $\\Gamma$ pass through a common point.\n"
@title "RMM 2025 P5"
# A diameter circle and two circumcircles

A = (-3.8, 9.1)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
O = circumcenter(A, B, C)
Γ = circumcircle(B, O, C) [color=blue, label="Γ"]
l = line(A, O) [color=gray]
A' = intersect(Γ, l, other(O))
u = circle(A, O) [color=gray, dash=dashed]
F = intersect(Γ, u, other(O)) [label_angle=65, label_dist=10]
M = midpoint(A, A') [hidden]
v = diameter_circle(A, A') [color=teal]
w = circumcircle(A, F, H) [color=purple]
