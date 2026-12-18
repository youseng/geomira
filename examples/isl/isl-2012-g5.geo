@version 2
@writeup "## ISL 2012 G5\n\nLet $ABC$ be a triangle with $\\angle BCA=90^\\circ$, and let $C_0$ be the foot of the altitude from $C$. Choose a point $X$ in the interior of the segment $CC_0$, and let $K,L$ be the points on the segments $AX,BX$ for which $BK=BC$ and $AL=AC$ respectively. Denote by $M$ the intersection of $AL$ and $BK$.\n\nShow that $MK=ML$.\n"
@title "ISL 2012 G5"
# Two chords and a point on an altitude

A = (-4, 0)
B = (4, 0)
C = on(diameter_circle(A, B), 115)
abc = polygon(A, B, C)
C_0 = foot(C, A, B)
X = on(segment(C, C_0), 3/5)
s_1 = segment(C, C_0) [color=gray]
s_2 = segment(A, X) [color=gray]
s_3 = segment(B, X) [color=gray]
K = intersect(segment(A, X), circle(B, C), near(A))
L = intersect(segment(B, X), circle(A, C), near(B))
M = intersect(line(A, L), line(B, K))
s_4 = segment(B, K) [color=teal]
s_5 = segment(B, C) [color=teal]
s_6 = segment(A, L) [color=blue]
s_7 = segment(A, C) [color=blue]

claim MK = ML
