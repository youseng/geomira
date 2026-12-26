@version 2
@writeup "## IMO 2006 P1\n\nLet $ABC$ be a triangle with incentre $I$. A point $P$ in the interior of the triangle satisfies\n\n$$\n\\angle PBA + \\angle PCA = \\angle PBC + \\angle PCB.\n$$\n\nShow that $AP \\geq AI$, and that equality holds if and only if $P = I$.\n"
@title "IMO 2006 P1"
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
