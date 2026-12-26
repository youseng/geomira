@version 2
@writeup "## USA TSTST 2023 P1\n\nLet $ABC$ be a triangle with centroid $G$. Points $R$ and $S$ are chosen on rays $GB$ and $GC$, respectively, such that\n\n$$\n\\angle ABS=\\angle ACR=180^\\circ-\\angle BGC.\n$$\n\nProve that $\\angle R A S+\\angle B A C=\\angle B G C$.\n"
@title "USA TSTST 2023 P1"
# Equal angles and two rays from the centroid
# Source: https://web.evanchen.cc/exams/TSTST-2023.pdf

A = (-1.5, 6.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
G = centroid(A, B, C)
θ = 180-angle(B, G, C)
R = intersect(ray(G, B), rotate(line(C, A), C, θ))
S = intersect(ray(G, C), rotate(line(B, A), B, -θ))
gr = segment(G, R) [color=gray]
gc = segment(G, C) [color=gray]
ar = segment(A, R) [color=blue]
as = segment(A, S) [color=blue]
bs = segment(B, S) [color=teal]
cr = segment(C, R) [color=teal]
m = mark_angle(A, B, S) [color=teal]
n = mark_angle(A, C, R) [color=teal]
