@version 2
@writeup "## IGO 2020 Advanced P1\n\nLet $M$, $N$, and $P$ be the midpoints of sides $BC$, $AC$, and $AB$ of triangle $\\triangle ABC$, respectively. $E$ and $F$ are two points on the segment $\\overline{BC}$ so that $\\angle NEC = \\frac{1}{2} \\angle AMB$ and $\\angle PFB = \\frac{1}{2} \\angle AMC$. Prove that $AE=AF$.\n"
@title "IGO 2020 Advanced P1"
# Half angles at the ends of two segments through midpoints

B = (-4, 0)
C = (4, 0)
A = (-0.7, 6.8)
abc = polygon(A, B, C)
M = midpoint(B, C)
N = midpoint(A, C)
P = midpoint(A, B)
am = segment(A, M) [color=teal]
e = rotate(parallel(N, line(B, C)), N, angle(A, M, B)/2) [hidden]
f = rotate(parallel(P, line(B, C)), P, -angle(A, M, C)/2) [hidden]
E = intersect(segment(B, C), e)
F = intersect(segment(B, C), f)
ne = segment(N, E) [color=blue]
pf = segment(P, F) [color=blue]
ae = segment(A, E) [color=purple]
af = segment(A, F) [color=purple]

claim AE = AF
