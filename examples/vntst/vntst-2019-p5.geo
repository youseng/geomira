@version 2
@writeup "## Vietnam TST 2019 P5\n\nGiven a scalene triangle $ABC$ inscribed in the circle $(O)$. Let $(I)$ be its incircle and $BI,CI$ cut $AC,AB$ at $E,F$ respectively. A circle passes through $E$ and touches $OB$ at $B$ cuts $(O)$ again at $M$. Similarly, a circle passes through $F$ and touches $OC$ at $C$ cuts $(O)$ again at $N$. $ME,NF$ cut $(O)$ again at $P,Q$. Let $K$ be the intersection of $EF$ and $BC$ and let $PQ$ cuts $BC$ and $EF$ at $G,H$, respectively. Show that the median correspond to $G$ of the triangle $GHK$ is perpendicular to $IO$.\n"
@title "Vietnam TST 2019 P5"
# Two circles tangent to radii and a median
# Source: https://artofproblemsolving.com/community/c6h1812767p12082667

B = (-4, 0) [label_angle=310, label_dist=14]
C = (4, 0)
A = (-10, 10.75)
abc = polygon(A, B, C)

O = circumcenter(A, B, C)
w = circle(O, A) [color=gray]
I = incenter(A, B, C)
i = incircle(A, B, C) [color=gray]
E = intersect(line(B, I), segment(A, C))
F = intersect(line(C, I), segment(A, B))
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
ob = segment(O, B) [color=gray, dash=dashed]
oc = segment(O, C) [color=gray, dash=dashed]
# Show tangent_circles in Layers to inspect the two larger circles.
@layer tangent_circles [visible=false]
U = intersect(perp(B, line(O, B)), perp_bisector(B, E)) [hidden]
V = intersect(perp(C, line(O, C)), perp_bisector(C, F)) [hidden]
u = circle(U, B) [color=blue, layers=tangent_circles]
v = circle(V, C) [color=teal, layers=tangent_circles]
M = intersect(u, w, other(B))
N = intersect(v, w, other(C))
P = intersect(line(M, E), w, other(M))
Q = intersect(line(N, F), w, other(N))
mp = segment(M, P) [color=blue]
nq = segment(N, Q) [color=teal]
K = intersect(line(E, F), line(B, C))
G = intersect(line(P, Q), line(B, C))
H = intersect(line(P, Q), line(E, F)) [label_angle=90, label_dist=12]
kc = segment(K, C)
ke = segment(K, E)
gq = segment(G, Q) [color=gray]
J = midpoint(H, K) [color=purple, label=""]
gj = segment(G, J) [color=purple]
io = line(I, O) [color=purple]

claim GJ perp IO
