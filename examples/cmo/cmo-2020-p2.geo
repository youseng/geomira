@version 2
@writeup "## CMO 2020 P2\n\nAs shown in the figure, in triangle $ABC$, $AB>AC$, and the bisector of $\\angle BAC$ meets side $BC$ at $D$. Point $P$ lies on the extension of segment $DA$ beyond $A$. Line $PQ$ is tangent to the circumcircle of $\\triangle ABD$ at $Q$ ($Q$ and $B$ lie on the same side of line $AD$), and line $PR$ is tangent to the circumcircle of $\\triangle ACD$ at $R$ ($R$ and $C$ lie on the same side of line $AD$). Segments $BR$ and $CQ$ meet at $K$. The line through $K$ parallel to $BC$ meets $QD, AD, RD$ at $E,L,F$, respectively. Prove that $EL=FK$.\n"
@title "CMO 2020 P2"
# Tangents to the circumcircles on either side of a bisector
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=65
# 35th CMO, held in 2019. English translation from Chinese.

# Preserve the tangent sides, P beyond A and the segment intersection K. L may be outside PD.

A = (1.45, 3.4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = intersect(bisector(B, A, C), line(B, C))
P = on(ray(A, reflect(D, A)), 17/20)
pd = line(P, D)
u = circumcircle(A, B, D) [color=blue]
v = circumcircle(A, C, D) [color=teal]
Q = tangent_point(P, u, same_side(B, line(A, D))) [color=blue]
R = tangent_point(P, v, same_side(C, line(A, D))) [color=teal]
pq = segment(P, Q) [color=blue]
pr = segment(P, R) [color=teal]
br = segment(B, R)
cq = segment(C, Q)
K = intersect(br, cq) [label_angle=260]
qd = segment(Q, D) [color=blue]
rd = segment(R, D) [color=teal]
g = parallel(K, line(B, C)) [hidden]
E = intersect(g, qd) [color=purple, label_angle=210]
L = intersect(g, pd) [color=purple, label_angle=119]
F = intersect(g, rd) [color=purple]
ef = segment(E, F) [color=purple, width=2]

claim EL = FK
