@version 2
@writeup "## APMO 2018 P4\n\nLet $ABC$ be an equilateral triangle. From the vertex $A$ we draw a ray towards the interior of the triangle such that the ray reaches one of the sides of the triangle. When the ray reaches a side, it then bounces off following the law of reflection, that is, if it arrives with a directed angle $\\alpha$, it leaves with a directed angle $180^{\\circ}-\\alpha$. After $n$ bounces, the ray returns to $A$ without ever landing on any of the other two vertices. Find all possible values of $n$.\n"
@title "APMO 2018 P4"
# A returning ray in an equilateral triangle

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
P_1 = homothety(C, B, 1/5)
P_2 = intersect(segment(A, B), line(P_1, reflect(A, line(B, C))))
P_3 = intersect(segment(A, C), line(P_2, reflect(P_1, line(A, B))))
P_4 = intersect(segment(B, C), line(P_3, reflect(P_2, line(A, C))))
P_5 = intersect(segment(A, B), line(P_4, reflect(P_3, line(B, C))))
P_6 = intersect(segment(A, C), line(P_5, reflect(P_4, line(A, B))))
P_7 = intersect(segment(B, C), line(P_6, reflect(P_5, line(A, C))))
s_1 = segment(A, P_1) [color=blue]
s_2 = segment(P_1, P_2) [color=blue]
s_3 = segment(P_2, P_3) [color=blue]
s_4 = segment(P_3, P_4) [color=blue]
s_5 = segment(P_4, P_5) [color=teal]
s_6 = segment(P_5, P_6) [color=teal]
s_7 = segment(P_6, P_7) [color=teal]
s_8 = segment(P_7, A) [color=teal]
# One orbit, with the successive reflections numbered in travel order.
