@version 2
@writeup "## IGO 2015 Elementary P4\n\nIn rectangle $ABCD$, the points $M,N,P,Q$ lie on $AB,BC,CD,DA$ respectively such that the area of triangles $AQM,BMN,CNP,DPQ$ are equal. Prove that the quadrilateral $MNPQ$ is parallelogram.\n"
@title "IGO 2015 Elementary P4"
# Independent side points
# Slide M and N. Check that P and Q lie on the sides and all four corner areas agree before comparing the parallels.

A = (-4, 3)
B = (4, 3)
D = on(ray(A, rotate(B, A, -90)), 5/8)
C = translate(D, A, B)
rect = polygon(A, B, C, D)
M = on(segment(A, B), 3/8) [label_angle=100, label_dist=13]
# Trial mode. M and N are independent. Require interior side points.
# The B, C and D corners have equal area. Test the A corner first.
N = on(segment(B, C), 3/8) [label_angle=10, label_dist=14]
t = dist(B, M) * dist(B, N)
P = intersect(segment(C, D), circle(C, t / dist(C, N)), near(D)) [label_angle=280, label_dist=13]
Q = intersect(segment(D, A), circle(D, t / dist(D, P)), near(A)) [label_angle=190, label_dist=14]
q = polygon(M, N, P, Q) [color=teal]
claim AM·AQ = BM·BN
claim MN ∥ PQ
claim NP ∥ MQ
