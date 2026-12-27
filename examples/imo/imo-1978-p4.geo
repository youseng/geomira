@version 2
@writeup "## IMO 1978 P4\n\nIn triangle $ABC$, $AB=AC$. A circle is tangent internally to the circumcircle of triangle $ABC$ and also to sides $AB,AC$ at $P,Q$, respectively. Prove that the midpoint of segment $PQ$ is the center of the incircle of triangle $ABC$.\n"
@title "IMO 1978 P4"
# The midpoint of a chord joining two points of tangency

B = (-4, -2)
C = (4, -2)
A = on(perp_bisector(B, C), 7/8)
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [hidden]
k = circle(O, A) [color=blue]
X = reflect(A, O) [hidden]
T = intersect(line(A, B), tangent(X, k)) [hidden]
J = intersect(segment(A, X), bisector(A, T, X)) [hidden]
P = foot(J, A, B)
Q = foot(J, A, C)
u = circle(J, P) [color=teal, width=2]
pq = segment(P, Q) [color=purple]
I = midpoint(P, Q) [label="", color=purple]
v = incircle(A, B, C) [color=purple, dash=dashed]

claim I = incenter(A, B, C)
