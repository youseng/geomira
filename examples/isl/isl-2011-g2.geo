@version 2
@writeup "## ISL 2011 G2\n\nLet $A_1A_2A_3A_4$ be a non-cyclic quadrilateral. Let $O_1$ and $r_1$ be the circumcenter and the circumradius of the triangle $A_2A_3A_4$. Define $O_2$, $O_3$, $O_4$ and $r_2$, $r_3$, $r_4$ in a similar way.\n\nProve that $\\frac{1}{O_1A_1^2-r_1^2}+\\frac{1}{O_2A_2^2-r_2^2}$ $+\\frac{1}{O_3A_3^2-r_3^2}+\\frac{1}{O_4A_4^2-r_4^2}=0$.\n"
@title "ISL 2011 G2"
# Four circumradii and opposite vertices

A_1 = (-4, -2)
A_2 = (3, -2)
A_3 = (5, 2)
A_4 = (-2, 6)
q = polygon(A_1, A_2, A_3, A_4)
w_1 = circumcircle(A_2, A_3, A_4) [color=teal]
O_1 = center(w_1)
s_1 = segment(O_1, A_1) [color=teal, dash=dashed]
w_2 = circumcircle(A_3, A_4, A_1) [color=blue]
O_2 = center(w_2) [label_angle=270]
s_2 = segment(O_2, A_2) [color=blue, dash=dashed]
w_3 = circumcircle(A_4, A_1, A_2) [color=orange]
O_3 = center(w_3) [label_angle=165, label_dist=9]
s_3 = segment(O_3, A_3) [color=orange, dash=dashed]
w_4 = circumcircle(A_1, A_2, A_3) [color=purple]
O_4 = center(w_4)
s_4 = segment(O_4, A_4) [color=purple, dash=dashed]

# Require noncollinear triples and a noncyclic quadrilateral. Inspect the powers and sum in Objects.
p_1 = power(A_1, w_1)
p_2 = power(A_2, w_2)
p_3 = power(A_3, w_3)
p_4 = power(A_4, w_4)
s = 1/p_1 + 1/p_2 + 1/p_3 + 1/p_4
