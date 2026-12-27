@version 2
@writeup "## IGO 2017 Intermediate P1\n\nLet $ABC$ be an acute-angled triangle with $A=60^{\\circ}$. Let $E,F$ be the feet of altitudes through $B,C$ respectively. Prove that $CE-BF=\\frac{3}{2}(AC-AB)$.\n"
@title "IGO 2017 Intermediate P1"
# Two altitudes and a sixty-degree angle
# Use 1/2 < k < 2 to keep both base angles acute.

A = (-1.7, 5)
B = (-4, 0)
k = param(0.5, 2, 1.25)
C = homothety(rotate(B, A, 60), A, k)
abc = polygon(A, B, C)
E = foot(B, A, C)
F = foot(C, A, B)
s_1 = segment(B, E) [color=teal]
s_2 = segment(C, F) [color=purple]
r_1 = mark_right(B, E, C) [color=teal]
r_2 = mark_right(C, F, B) [color=purple]
u = angle(B, A, C) [show, digits=0, label_dist=35]

assume acute(A, B, C)
