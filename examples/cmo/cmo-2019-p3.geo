@version 2
@writeup "## CMO 2019 P3\n\nAs shown in the figure, triangle $ABC$ is inscribed in circle $O$, and $AB<AC$. Point $D$ lies on the bisector of $\\angle BAC$ and point $E$ lies on side $BC$ such that $OE\\parallel AD$ and $DE\\perp BC$. Point $K$ lies on the extension of $EB$ beyond $B$ such that $EA=EK$. The circle through $A,K,D$ meets the extension of $BC$ beyond $C$ at $P$, and meets circle $O$ at $A$ and a second point $Q$. Prove that line $PQ$ is tangent to circle $O$.\n"
@title "CMO 2019 P3"
# An angle bisector and two intersecting circumcircles
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=63
# 34th CMO, held in 2018. English translation from Chinese.

A = (-4.6, 4.4)
B = (-4, -2)
C = (4, -2)
O = circumcenter(A, B, C) [label_angle=90]
ω = circumcircle(A, B, C) [color=blue]
abc = polygon(A, B, C)
g = bisector(B, A, C) [hidden]
l = line(B, C) [hidden]
E = intersect(parallel(O, g), l)
D = intersect(g, perp(E, l))
K = intersect(ray(B, reflect(C, B)), circle(E, A), along(+))
u = circumcircle(A, D, K) [color=teal]
P = intersect(l, u, other(K))
Q = intersect(u, ω, other(A))
ad = segment(A, D)
oe = segment(O, E)
de = segment(D, E)
ea = segment(E, A) [color=gray, dash=dashed]
kb = segment(K, B) [color=gray, dash=dashed]
cp = segment(C, P) [color=gray, dash=dashed]
h = mark_right(D, E, C)
m = mark_segment(E, A) [color=gray]
n = mark_segment(E, K) [color=gray]
pq = segment(P, Q) [color=purple, width=2]

claim tangent(PQ, ω)
