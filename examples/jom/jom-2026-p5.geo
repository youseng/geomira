@version 2
@writeup "## JOM 2026 P5\n\nLet $ABC$ be an acute scalene triangle with orthocenter $H$ and circumcenter $O$. Let $M$ and $N$ denote the midpoints of $BC$ and $AH$ respectively. Lines $MN$ and $AC$ meet at $L$. Suppose $M_c$ and $M_b$ are the midpoints of $AB$ and $AC$.\n\nProve that there exist a point $P$ such that $OP\\parallel BC$ and $\\triangle PM_cB\\sim\\triangle PM_bL$ in that order.\n"
@title "JOM 2026 P5"
# Four midpoints and a parallel through the circumcenter
# Source: https://nghia71.github.io/contests/jom-2026#p5
# Day 1, January 8, 2026. P is the point to find on the dashed line.

A = (-1.75, 7.25)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
O = circumcenter(A, B, C)
ah = segment(A, H) [color=gray]
M = midpoint(B, C)
N = midpoint(A, H)
L = intersect(line(M, N), line(A, C))
ml = segment(M, L) [color=blue]
al = segment(A, L) [color=gray]
M_c = midpoint(A, B)
M_b = midpoint(A, C)
l = parallel(O, line(B, C)) [color=purple, dash=dashed]
