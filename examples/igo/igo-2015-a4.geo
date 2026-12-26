@version 2
@writeup "## IGO 2015 Advanced P4\n\nIn triangle $ABC$, we draw the circle with center $A$ and radius $AB$. This circle intersects $AC$ at two points. Also we draw the circle with center $A$ and radius $AC$ and this circle intersects $AB$ at two points. Denote these four points by $A_1, A_2, A_3, A_4$. Find the points $B_1, B_2, B_3, B_4$ and $C_1, C_2, C_3, C_4$ similarly. Suppose that these $12$ points lie on two circles. Prove that the triangle $ABC$ is isosceles.\n"
@title "IGO 2015 Advanced P4"
# Twelve intersections on the side lines of a triangle

# The shared positions carry all their names.
# Toggle construction in Layers for the circles centered at A, B and C.
@layer construction [visible=false]
B = (-2, 0) [label="B=C_1=A_3", label_angle=150, label_dist=15]
C = (2, 0) [label="C=A_1=B_3", label_angle=30, label_dist=15]
A = rotate(C, B, 60) [label="A=B_1=C_3", label_angle=18, label_dist=17]
abc = polygon(A, B, C)

c_AB = circle(A, B) [color=gray, opacity=0.6, dash=dashed, layers=construction]
c_AC = circle(A, C) [hidden]
A_1 = intersect(line(A, C), c_AB, along(+)) [hidden]
A_2 = intersect(line(A, C), c_AB, along(-))
A_3 = intersect(line(A, B), c_AC, along(+)) [hidden]
A_4 = intersect(line(A, B), c_AC, along(-))

c_BC = circle(B, C) [color=gray, opacity=0.6, dash=dashed, layers=construction]
c_BA = circle(B, A) [hidden]
B_1 = intersect(line(B, A), c_BC, along(+)) [hidden]
B_2 = intersect(line(B, A), c_BC, along(-))
B_3 = intersect(line(B, C), c_BA, along(+)) [hidden]
B_4 = intersect(line(B, C), c_BA, along(-)) [label_angle=170]

c_CA = circle(C, A) [color=gray, opacity=0.6, dash=dashed, layers=construction]
c_CB = circle(C, B) [hidden]
C_1 = intersect(line(C, B), c_CA, along(+)) [hidden]
C_2 = intersect(line(C, B), c_CA, along(-)) [label_angle=10]
C_3 = intersect(line(C, A), c_CB, along(+)) [hidden]
C_4 = intersect(line(C, A), c_CB, along(-))

s_1 = segment(A_2, A) [color=gray]
s_2 = segment(A_4, A) [color=gray]
s_3 = segment(B_2, B) [color=gray]
s_4 = segment(B_4, B) [color=gray]
s_5 = segment(C_2, C) [color=gray]
s_6 = segment(C_4, C) [color=gray]
u = circumcircle(A_1, B_1, C_1) [color=teal]
v = circumcircle(A_2, B_2, C_2) [color=blue]
