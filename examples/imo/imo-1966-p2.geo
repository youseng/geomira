@version 2
@writeup "## IMO 1966 P2\n\nLet $a,b,c$ be the lengths of the sides of a triangle, and $\\alpha,\\beta,\\gamma$, respectively, the angles opposite these sides. Prove that if\n\n$$a+b=\\tan\\frac{\\gamma}{2}(a\\tan\\alpha+b\\tan\\beta),$$\n\nthe triangle is isosceles.\n"
@title "IMO 1966 P2"
# A relation between the sides and the opposite angles
# Vary C off AB. Check the tangent equation before comparing sides. Neither base angle may be right.

A = (-4, -2)
B = (4, -2)
# Use a free C and test the hypothesis before reading the side comparison.
# The tangent equation is undefined for a right angle at A or B.
C = (0, 3)
a = segment(B, C) [label="a", label_angle=40]
b = segment(C, A) [label="b", label_angle=140]
c = segment(A, B) [label="c", label_angle=270]
α = mark_angle(B, A, C) [label="α", label_dist=22, color=blue]
β = mark_angle(C, B, A) [label="β", label_dist=22, color=teal]
γ = mark_angle(A, C, B) [label="γ", label_dist=22, color=purple]

x = dist(B,C)
y = dist(C,A)
residual = x+y-tan(angle(A,C,B)/2)*(x*tan(angle(B,A,C))+y*tan(angle(A,B,C)))
# Scaling a signed displacement by the base length tests residual = 0.
claim A = divide(A, B, residual/dist(A,B)) [name=hypothesis]
claim BC = CA [name=equal_sides]
