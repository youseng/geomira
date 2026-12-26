@version 2
@writeup "## IGO 2015 Elementary P4\n\nIn rectangle $ABCD$, the points $M,N,P,Q$ lie on $AB,BC,CD,DA$ respectively such that the area of triangles $AQM,BMN,CNP,DPQ$ are equal. Prove that the quadrilateral $MNPQ$ is parallelogram.\n"
@title "IGO 2015 Elementary P4"
# Four triangles of equal area in a rectangle

A = (-4, 3)
B = (4, 3)
D = on(ray(A, rotate(B, A, -90)), 5/8)
C = translate(D, A, B)
rect = polygon(A, B, C, D)
M = on(segment(A, B), 3/8) [label_angle=100, label_dist=13]
k = ratio(A, M, A, B)
N = homothety(C, B, k) [label_angle=10, label_dist=14]
P = homothety(D, C, k) [label_angle=280, label_dist=13]
Q = homothety(A, D, k) [label_angle=190, label_dist=14]
q = polygon(M, N, P, Q) [color=teal]

claim MN ∥ PQ
claim NP ∥ MQ
