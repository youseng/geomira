@version 2
@writeup "## ISL 2019 G3\n\nIn triangle $ABC$, let $A_1$ and $B_1$ be two points on sides $BC$ and $AC$, and let $P$ and $Q$ be two points on segments $AA_1$ and $BB_1$, respectively, so that line $PQ$ is parallel to $AB$. On ray $PB_1$, beyond $B_1$, let $P_1$ be a point so that $\\angle PP_1C=\\angle BAC$. Similarly, on ray $QA_1$, beyond $A_1$, let $Q_1$ be a point so that $\\angle CQ_1Q=\\angle CBA$.\n\nShow that points $P$, $Q$, $P_1$, and $Q_1$ are concyclic.\n"
@title "ISL 2019 G3"
# A parallel segment between cevians

A = (-3, 0)
B = (7/2, 0)
C = (-1/2, 4)
abc = polygon(A, B, C)
A_1 = on(segment(B, C), 11/20)
B_1 = on(segment(A, C), 3/5)
a = segment(A, A_1) [color=gray]
b = segment(B, B_1) [color=gray]
P = on(a, 5/8)
Q = intersect(parallel(P, line(A, B)), b)
pq = segment(P, Q) [color=teal]

u = ray(B_1, reflect(P, B_1)) [hidden]
v = ray(A_1, reflect(Q, A_1)) [hidden]
P_1 on ray u such that angle(P, P_1, C) = angle BAC, closest to B_1
Q_1 on ray v such that angle(C, Q_1, Q) = angle CBA, closest to A_1
pp = segment(P, P_1) [color=blue]
qq = segment(Q, Q_1) [color=blue]
cp = segment(C, P_1) [color=gray]
cq = segment(C, Q_1) [color=gray]

claim P, Q, P_1, Q_1 cyclic
