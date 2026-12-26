@version 2
@writeup "## IGO 2020 Intermediate P2\n\nLet $\\triangle ABC$ be an isosceles triangle ($AB = AC$) with its circumcenter $O$. Point $N$ is the midpoint of the segment $BC$ and point $M$ is the reflection of the point $N$ with respect to the side $AC$. Suppose that $T$ is a point so that $ANBT$ is a rectangle. Prove that $\\angle OMT = \\frac{1}{2} \\angle BAC$.\n"
@title "IGO 2020 Intermediate P2"
# A reflection across the leg of an isosceles triangle

B = (-4, 0)
C = (4, 0)
N = midpoint(B, C)
A = on(perp_bisector(B, C), 4/5)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
M = reflect(N, line(A, C))
T = translate(A, N, B)
rect = polygon(A, N, B, T) [color=teal]
nm = segment(N, M) [color=gray, dash=dashed]
om = segment(O, M) [color=purple]
mt = segment(M, T) [color=purple]

claim ∠OMT = ∠BAN
