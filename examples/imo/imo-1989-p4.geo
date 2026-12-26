@version 2
@writeup "## IMO 1989 P4\n\nLet $ABCD$ be a convex quadrilateral such that the sides $AB$, $AD$, $BC$ satisfy $AB=AD+BC$. There exists a point $P$ inside the quadrilateral at a distance $h$ from the line $CD$ such that $AP=h+AD$ and $BP=h+BC$. Show that:\n\n$$\\frac{1}{\\sqrt{h}}\\geq\\frac{1}{\\sqrt{AD}}+\\frac{1}{\\sqrt{BC}}.$$\n"
@title "IMO 1989 P4"
# A point at height h in a convex quadrilateral
# The parameters layer lets you adjust AD with J and the height with U.
# Sliding H between the limiting tangencies keeps both upper vertices on their circles.
# Limit the motion so CD also stays above the two base vertices.

@layer parameters [visible=false]
A = (-4, 0)
B = (4, 0)
J = on(segment(A, B), 3/8) [layers=parameters]
U = on(ray(J, rotate(B, J, 90)), 3/20) [layers=parameters]
a = dist(A, J)
b = dist(B, J)
h = dist(J, U)
P = intersect(circle(A, a + h), circle(B, b + h), orient(+)) [label_angle=25, label_dist=11]
g = circle(P, h) [hidden]
T = reflect(foot(P, line(A, B)), P) [hidden]
V = tangent_point(reflect(J, B), g, orient(-)) [hidden]
W = tangent_point(reflect(J, A), g, orient(+)) [hidden]
guard = arc(V, intersect(g, ray(P, T), near(T)), W) [hidden]
X_1 = tangent_point(g, circle(A, a), near(T)) [hidden]
Y_1 = tangent_point(g, circle(B, b), near(T)) [hidden]
X = otherwise(intersect(guard, ray(P, X_1), near(X_1)), V) [hidden]
Y = otherwise(intersect(guard, ray(P, Y_1), near(Y_1)), W) [hidden]
Z = intersect(g, ray(P, midpoint(X, Y)), near(X)) [hidden]
H = on(arc(X, Z, Y), 40, 3)
l = perp(H, line(P, H)) [hidden]
D = intersect(l, circle(A, a), along(-))
C = intersect(l, circle(B, b), along(+))
quad = polygon(A, B, C, D)
ap = segment(A, P) [color=teal]
bp = segment(B, P) [color=teal]
ph = segment(P, H) [color=blue, label="h", label_angle=165, label_dist=8]
m = mark_right(P, H, C)
