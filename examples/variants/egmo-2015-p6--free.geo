@version 2
@writeup "## EGMO 2015 P6\n\nLet $H$ be the orthocentre and $G$ be the centroid of acute-angled triangle $\\triangle ABC$ with $AB \\neq AC$. The line $AG$ intersects the circumcircle of $\\triangle ABC$ at $A$ and $P$. Let $P^{\\prime}$ be the reflection of $P$ in the line $BC$. Prove that $\\angle CAB=60^{\\circ}$ if and only if $HG=GP^{\\prime}$.\n"
@title "EGMO 2015 P6"
# Free apex
# Move A while keeping ABC acute and AB unequal to AC. Compare the angle condition and HG = GP′ for both on-circle and off-circle positions.

B = (-4, 0)
C = (4, 0)
R = rotate(C, B, 60) [hidden]
# R is only a reference for the 60-degree branch. Keep ABC acute, AB unequal to AC.
A = (-1.777, 6.1)
abc = polygon(A, B, C)
J = midpoint(B, C) [hidden]
G = centroid(A, B, C)
H = orthocenter(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
P = intersect(ω, line(A, G), other(A))
P' = reflect(P, line(B, C)) [color=purple]
s = segment(A, P) [color=gray]
h = segment(P, P') [color=gray, dash=dashed]
u = segment(H, G) [color=teal]
v = segment(G, P') [color=teal]
