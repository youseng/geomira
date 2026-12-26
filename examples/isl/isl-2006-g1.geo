@version 2
@writeup "## ISL 2006 G1\n\nLet $ABC$ be a triangle with incentre $I$. A point $P$ in the interior of the triangle satisfies $\\angle PBA+\\angle PCA=\\angle PBC+\\angle PCB$.\n\nShow that $AP\\ge AI$ and that equality holds if and only if $P$ coincides with $I$.\n"
@title "ISL 2006 G1"
# An interior point and a sum of angles

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
θ = param(10, 45, 18)
α = (angle(A, B, C)+angle(B, C, A))/2
P = intersect(rotate(ray(B, C), B, θ), rotate(ray(C, B), C, θ-α))
s_1 = segment(P, B) [color=teal]
s_2 = segment(P, C) [color=teal]
s_3 = segment(A, P) [color=blue]
s_4 = segment(A, I) [color=purple]
