@version 2
@writeup "## IMO 1992 P4\n\nIn the plane let $C$ be a circle, $L$ a line tangent to the circle $C$, and $M$ a point on $L$. Find the locus of all points $P$ with the following property: there exists two points $Q$, $R$ on $L$ such that $M$ is the midpoint of $QR$ and $C$ is the inscribed circle of triangle $PQR$.\n"
@title "IMO 1992 P4"
# An incircle with a fixed tangent and a fixed side midpoint

# Slide Q along L to vary the triangle with C and M fixed.
O = (0, 1.5)
T = (0, 0) [label=""]
C = circle(O, T) [label="C", color=teal, label_angle=180, label_dist=30]
L = tangent(T, C) [label="L", color=gray, label_angle=345, label_dist=85]
M = on(L, 8/15) [label_angle=315]
D = intersect(L, circle(M, O), along(-)) [hidden]
Q = on(ray(D, reflect(M, D)), 1) [color=blue]
R = reflect(Q, M)
U = reflect(T, line(Q, O)) [label=""]
V = reflect(T, line(R, O)) [label=""]
P = intersect(line(Q, U), line(R, V))
pqr = polygon(P, Q, R)
left = mark_segment(M, Q)
right = mark_segment(M, R)
