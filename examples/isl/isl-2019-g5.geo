@version 2
@writeup "## ISL 2019 G5\n\nLet $ABCDE$ be a convex pentagon with $CD=DE$ and $\\angle EDC\\ne2\\cdot\\angle ADB$. Suppose that a point $P$ is located in the interior of the pentagon such that $AP=AE$ and $BP=BC$.\n\nProve that $P$ lies on the diagonal $CE$ if and only if $\\operatorname{area}(BCD)+\\operatorname{area}(ADE)$ $=\\operatorname{area}(ABD)+\\operatorname{area}(ABP)$.\n"
@title "ISL 2019 G5"
# A pentagon and four triangle areas

A = (-4, 0)
B = (4, 0)
C = (5, 4)
E = (-5, 5)
D = on(perp_bisector(C, E), -1/3)
q = polygon(A, B, C, D, E)
P = intersect(circle(A, E), circle(B, C), same_side(C, line(A, B)))
s_1 = segment(A, P) [color=blue]
s_2 = segment(A, E) [color=blue]
s_3 = segment(B, P) [color=teal]
s_4 = segment(B, C) [color=teal]
s_5 = segment(C, E) [color=purple]
s_6 = segment(A, D) [color=gray, dash=dashed]
s_7 = segment(B, D) [color=gray, dash=dashed]
