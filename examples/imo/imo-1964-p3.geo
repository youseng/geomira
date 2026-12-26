@version 2
@writeup "## IMO 1964 P3\n\nA circle is inscribed in triangle $ABC$ with sides $a,b,c$. Tangents to the circle parallel to the sides of the triangle are constructed. Each of these tangents cuts off a triangle from $\\triangle ABC$. In each of these triangles, a circle is inscribed. Find the sum of the areas of all four inscribed circles (in terms of $a,b,c$).\n"
@title "IMO 1964 P3"
# Four incircles and tangents parallel to the sides

A = (-1, 4.5)
B = (-5, -2.5)
C = (5, -2.5)
a = segment(B, C) [label="a", label_angle=270]
b = segment(C, A) [label="b", label_angle=48]
c = segment(A, B) [label="c", label_angle=150]
I = incenter(A, B, C) [hidden]
u = incircle(A, B, C) [color=blue, width=2]
l_a = reflect(line(B, C), I) [hidden]
l_b = reflect(line(C, A), I) [hidden]
l_c = reflect(line(A, B), I) [hidden]
D = intersect(c, l_a) [hidden]
E = intersect(b, l_a) [hidden]
F = intersect(c, l_b) [hidden]
G = intersect(a, l_b) [hidden]
J = intersect(a, l_c) [hidden]
K = intersect(b, l_c) [hidden]
s_1 = segment(D, E) [color=gray]
s_2 = segment(F, G) [color=gray]
s_3 = segment(J, K) [color=gray]
u_1 = incircle(A, D, E) [color=teal, width=2]
u_2 = incircle(B, F, G) [color=teal, width=2]
u_3 = incircle(C, J, K) [color=teal, width=2]
