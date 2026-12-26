@version 2
@writeup "## IMO 2012 P5\n\nLet $ABC$ be a triangle with $\\angle BCA = 90^\\circ$, and let $D$ be the foot of the altitude from $C$. Let $X$ be a point in the interior of the segment $CD$. Let $K$ be the point on the segment $AX$ such that $BK = BC$. Similarly, let $L$ be the point on the segment $BX$ such that $AL = AC$. Let $M$ be the point of intersection of $AL$ and $BK$.\n\nShow that $MK = ML$.\n"
@title "IMO 2012 P5"
# Two chords and a point on an altitude

A = (-4, 0)
B = (4, 0)
C = on(diameter_circle(A, B), 115)
abc = polygon(A, B, C)
D = foot(C, A, B) [label_angle=270]
X = on(segment(C, D), 2/5)
s_1 = segment(C, D) [color=gray]
s_2 = segment(A, X) [color=gray]
s_3 = segment(B, X) [color=gray]
K = intersect(segment(A, X), circle(B, C), near(A))
L = intersect(segment(B, X), circle(A, C), near(B))
M = intersect(line(A, L), line(B, K))
s_4 = segment(B, K) [color=teal]
s_5 = segment(B, C) [color=teal]
s_6 = segment(A, L) [color=blue]
s_7 = segment(A, C) [color=blue]
r = mark_right(C, D, A)
s = mark_right(A, C, B)

claim MK = ML
