@version 2
@writeup "## IMO 1993 P4\n\nFor three points $P$, $Q$, $R$ in the plane, we define $m(PQR)$ as the minimum length of the three altitudes of $\\triangle PQR$. (If the points are collinear, we set $m(PQR)=0$.)\n\nProve that for points $A$, $B$, $C$, $X$ in the plane,\n\n$$m(ABC)\\leq m(ABX)+m(AXC)+m(XBC).$$\n"
@title "IMO 1993 P4"
# The shortest altitudes of four triangles
# Each colored altitude follows a longest side of its triangle.
# For three collinear points the line is shown and the length drops to zero.

B = (-4, 0)
C = (4, 0)
A = (-1.1, 5.4)
X = (0.65, 2.1)
abc = polygon(A, B, C)
ax = segment(A, X) [color=gray, dash=dashed]
bx = segment(B, X) [color=gray, dash=dashed]
cx = segment(C, X) [color=gray, dash=dashed]

# For each triple use the first side if both other lengths fit on it.
# Otherwise compare only the second with the third. Its line stays defined
# when the two test points coincide because the midpoint is joined to an endpoint.
# The vertex off the line is the first with a nonzero perpendicular.
# The centroid height is one third of the minimum altitude.

# m(ABC)
l_1 = otherwise(line(A, midpoint(intersect(segment(A, B), circle(A, C), near(B)), intersect(segment(A, B), circle(B, C), near(A)))), otherwise(line(B, intersect(segment(B, C), circle(B, dist(C, A)), near(C))), otherwise(line(C, A), line(A, B)))) [hidden]
V_1 = otherwise(on(line(A, foot(A, l_1)), 0), otherwise(on(line(B, foot(B, l_1)), 0), C)) [hidden]
H_1 = foot(V_1, l_1) [hidden]
m_1 = otherwise(3*dist(centroid(A, B, C), l_1), 0)
h_1 = otherwise(segment(V_1, H_1), l_1) [color=purple, width=2]

# m(ABX)
l_2 = otherwise(line(A, midpoint(intersect(segment(A, B), circle(A, X), near(B)), intersect(segment(A, B), circle(B, X), near(A)))), otherwise(line(B, intersect(segment(B, X), circle(B, dist(X, A)), near(X))), otherwise(line(X, A), line(A, B)))) [hidden]
V_2 = otherwise(on(line(A, foot(A, l_2)), 0), otherwise(on(line(B, foot(B, l_2)), 0), X)) [hidden]
H_2 = foot(V_2, l_2) [hidden]
m_2 = otherwise(3*dist(centroid(A, B, X), l_2), 0)
h_2 = otherwise(segment(V_2, H_2), l_2) [color=blue, width=2]

# m(AXC)
l_3 = otherwise(line(A, midpoint(intersect(segment(A, X), circle(A, C), near(X)), intersect(segment(A, X), circle(X, C), near(A)))), otherwise(line(X, intersect(segment(X, C), circle(X, dist(C, A)), near(C))), otherwise(line(C, A), line(A, X)))) [hidden]
V_3 = otherwise(on(line(A, foot(A, l_3)), 0), otherwise(on(line(X, foot(X, l_3)), 0), C)) [hidden]
H_3 = foot(V_3, l_3) [hidden]
m_3 = otherwise(3*dist(centroid(A, X, C), l_3), 0)
h_3 = otherwise(segment(V_3, H_3), l_3) [color=teal, width=2]

# m(XBC)
l_4 = otherwise(line(X, midpoint(intersect(segment(X, B), circle(X, C), near(B)), intersect(segment(X, B), circle(B, C), near(X)))), otherwise(line(B, intersect(segment(B, C), circle(B, dist(C, X)), near(C))), otherwise(line(C, X), line(X, B)))) [hidden]
V_4 = otherwise(on(line(X, foot(X, l_4)), 0), otherwise(on(line(B, foot(B, l_4)), 0), C)) [hidden]
H_4 = foot(V_4, l_4) [hidden]
m_4 = otherwise(3*dist(centroid(X, B, C), l_4), 0)
h_4 = otherwise(segment(V_4, H_4), l_4) [color=red, width=2]
