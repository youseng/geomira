@version 2
@writeup "## IGO 2022 Elementary P4\n\nLet $AD$ be the internal angle bisector of triangle $ABC$. The incircles of triangles $ABC$ and $ACD$ touch each other externally. Prove that $\\angle ABC > 120^{\\circ}$. (Recall that the incircle of a triangle is a circle inside the triangle that is tangent to its three sides.)\n"
@title "IGO 2022 Elementary P4"
# An internal angle bisector and two externally tangent incircles

# Show the parameters layer and slide U to vary the triangle.
@layer parameters [visible=false]
A = (-4, 0)
C = (4, 0)
U = on(segment(C, divide(C, A, 1/3)), 1/2) [layers=parameters]
V = midpoint(A, U) [hidden]
G = intersect(circle(C, A), perp(U, line(A, C)), along(+)) [hidden]
H = intersect(circle(A, C), perp(V, line(A, C)), along(+)) [hidden]
g = angle(C, G, U)
w = angle(A, H, V)
a = rotate(ray(A, C), A, 2 * (w - g)) [hidden]
c = rotate(ray(C, A), C, -2 * g) [hidden]
B = intersect(a, c)
abc = polygon(A, B, C)
D = intersect(segment(B, C), bisector(B, A, C))
ad = segment(A, D) [color=gray]
u = incircle(A, B, C) [color=blue, width=2]
v = incircle(A, C, D) [color=teal, width=2]
j = mark_angle(B, A, D)
k = mark_angle(D, A, C)
