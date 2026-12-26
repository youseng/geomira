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

# m(ABC)
l_1 = otherwise(line(intersect(segment(A, B), circle(A, C), near(B)), intersect(segment(A, B), circle(B, C), near(A))), otherwise(line(intersect(segment(B, C), circle(B, A), near(C)), intersect(segment(B, C), circle(C, A), near(B))), line(C, A))) [hidden]
V_1 = otherwise(homothety(centroid(A, B, C), foot(circumcenter(A, B, C), l_1), 3), A) [hidden]
H_1 = foot(V_1, l_1) [hidden]
m_1 = dist(V_1, H_1)
h_1 = otherwise(segment(V_1, H_1), l_1) [color=purple, width=2]

# m(ABX)
l_2 = otherwise(line(intersect(segment(A, B), circle(A, X), near(B)), intersect(segment(A, B), circle(B, X), near(A))), otherwise(line(intersect(segment(B, X), circle(B, A), near(X)), intersect(segment(B, X), circle(X, A), near(B))), line(X, A))) [hidden]
V_2 = otherwise(homothety(centroid(A, B, X), foot(circumcenter(A, B, X), l_2), 3), A) [hidden]
H_2 = foot(V_2, l_2) [hidden]
m_2 = dist(V_2, H_2)
h_2 = otherwise(segment(V_2, H_2), l_2) [color=blue, width=2]

# m(AXC)
l_3 = otherwise(line(intersect(segment(A, X), circle(A, C), near(X)), intersect(segment(A, X), circle(X, C), near(A))), otherwise(line(intersect(segment(X, C), circle(X, A), near(C)), intersect(segment(X, C), circle(C, A), near(X))), line(C, A))) [hidden]
V_3 = otherwise(homothety(centroid(A, X, C), foot(circumcenter(A, X, C), l_3), 3), A) [hidden]
H_3 = foot(V_3, l_3) [hidden]
m_3 = dist(V_3, H_3)
h_3 = otherwise(segment(V_3, H_3), l_3) [color=teal, width=2]

# m(XBC)
l_4 = otherwise(line(intersect(segment(X, B), circle(X, C), near(B)), intersect(segment(X, B), circle(B, C), near(X))), otherwise(line(intersect(segment(B, C), circle(B, X), near(C)), intersect(segment(B, C), circle(C, X), near(B))), line(C, X))) [hidden]
V_4 = otherwise(homothety(centroid(X, B, C), foot(circumcenter(X, B, C), l_4), 3), X) [hidden]
H_4 = foot(V_4, l_4) [hidden]
m_4 = dist(V_4, H_4)
h_4 = otherwise(segment(V_4, H_4), l_4) [color=red, width=2]
