@version 2
@writeup "## IGO 2015 Advanced P4\n\nIn triangle $ABC$, we draw the circle with center $A$ and radius $AB$. This circle intersects $AC$ at two points. Also we draw the circle with center $A$ and radius $AC$ and this circle intersects $AB$ at two points. Denote these four points by $A_1, A_2, A_3, A_4$. Find the points $B_1, B_2, B_3, B_4$ and $C_1, C_2, C_3, C_4$ similarly. Suppose that these $12$ points lie on two circles. Prove that the triangle $ABC$ is isosceles.\n"
@title "IGO 2015 Advanced P4"
# Free triangle
# Slide A and show cuts to separate the shared positions. A nonzero delta rules out a covering by two circles.

@layer construction [visible=false]
@layer cuts [visible=false]
B = (-2, 0)
C = (2, 0)
A = (0, 3.4641016151377544)
abc = polygon(A, B, C)

c_AB = circle(A, B) [color=gray, opacity=0.6, dash=dashed, layers=construction]
c_AC = circle(A, C) [color=gray, opacity=0.6, dash=dashed, layers=construction]
A_1 = intersect(line(A, C), c_AB, along(+)) [color=orange, layers=cuts]
A_2 = intersect(line(A, C), c_AB, along(-))
A_3 = intersect(line(A, B), c_AC, along(+)) [color=orange, layers=cuts]
A_4 = intersect(line(A, B), c_AC, along(-))

c_BC = circle(B, C) [color=gray, opacity=0.6, dash=dashed, layers=construction]
c_BA = circle(B, A) [color=gray, opacity=0.6, dash=dashed, layers=construction]
B_1 = intersect(line(B, A), c_BC, along(+)) [color=orange, layers=cuts]
B_2 = intersect(line(B, A), c_BC, along(-))
B_3 = intersect(line(B, C), c_BA, along(+)) [color=orange, layers=cuts]
B_4 = intersect(line(B, C), c_BA, along(-)) [label_angle=170]

c_CA = circle(C, A) [color=gray, opacity=0.6, dash=dashed, layers=construction]
c_CB = circle(C, B) [color=gray, opacity=0.6, dash=dashed, layers=construction]
C_1 = intersect(line(C, B), c_CA, along(+)) [color=orange, layers=cuts]
C_2 = intersect(line(C, B), c_CA, along(-)) [label_angle=10]
C_3 = intersect(line(C, A), c_CB, along(+)) [color=orange, layers=cuts]
C_4 = intersect(line(C, A), c_CB, along(-))

s_1 = segment(A_2, A) [color=gray]
s_2 = segment(A_4, A) [color=gray]
s_3 = segment(B_2, B) [color=gray]
s_4 = segment(B_4, B) [color=gray]
s_5 = segment(C_2, C) [color=gray]
s_6 = segment(C_4, C) [color=gray]

# The products of signed intercepts on AB and AC at A must agree for a covering.
a = dist(B, C)
b = dist(A, C)
c = dist(A, B)
p = b*b*(a*a-c*c)
q = c*c*(a*a-b*b)
delta = p-q
