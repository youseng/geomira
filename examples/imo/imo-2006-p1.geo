@version 2
@writeup "## IMO 2006 P1\n\nLet $ABC$ be a triangle with incentre $I$. A point $P$ in the interior of the triangle satisfies\n\n$$\n\\angle PBA + \\angle PCA = \\angle PBC + \\angle PCB.\n$$\n\nShow that $AP \\geq AI$, and that equality holds if and only if $P = I$.\n"
@title "IMO 2006 P1"
# An interior point and a sum of angles
# Adjust t strictly between −1 and 1. Its full range follows the triangle as the vertices move.

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
# θ and (β+γ)/2−θ must both fit between their corresponding sides.
# The half-width is half the smaller base angle. The sign σ follows reflection.
t = param(-1, 1, -0.54657358236611731)
β = angle(A, B, C)
γ = angle(B, C, A)
α = (β+γ)/2
m = (β+γ-sqrt((β-γ)*(β-γ)))/2
θ = (β+t*m)/2
σ = cos(angle(A, B, rotate(C, B, 90)))/sin(β)
P = intersect(rotate(ray(B, C), B, σ*θ), rotate(ray(C, B), C, σ*(θ-α)))
s_1 = segment(P, B) [color=teal]
s_2 = segment(P, C) [color=teal]
s_3 = segment(A, P) [color=blue]
s_4 = segment(A, I) [color=purple]
