@version 2
@writeup "## IMO 1966 P2\n\nLet $a,b,c$ be the lengths of the sides of a triangle, and $\\alpha,\\beta,\\gamma$, respectively, the angles opposite these sides. Prove that if\n\n$$a+b=\\tan\\frac{\\gamma}{2}(a\\tan\\alpha+b\\tan\\beta),$$\n\nthe triangle is isosceles.\n"
@title "IMO 1966 P2"
# A relation between the sides and the opposite angles

A = (-4, -2)
B = (4, -2)
C = on(perp_bisector(A, B), 5/8)
a = segment(B, C) [label="a", label_angle=40]
b = segment(C, A) [label="b", label_angle=140]
c = segment(A, B) [label="c", label_angle=270]
α = mark_angle(B, A, C) [label="α", label_dist=22, color=blue]
β = mark_angle(C, B, A) [label="β", label_dist=22, color=teal]
γ = mark_angle(A, C, B) [label="γ", label_dist=22, color=purple]
