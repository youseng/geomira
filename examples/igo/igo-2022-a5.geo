@version 2
@writeup "## IGO 2022 Advanced P5\n\nLet $ABC$ be an acute triangle inscribed in a circle $\\omega$ with center $O$. Points $E$, $F$ lie on its sides $AC$, $AB$, respectively, such that $O$ lies on $EF$ and $BCEF$ is cyclic. Let $R$, $S$ be the intersections of $EF$ with the shorter arcs $AB$, $AC$ of $\\omega$, respectively. Suppose $K$, $L$ are the reflection of $R$ about $C$ and the reflection of $S$ about $B$, respectively. Suppose that points $P$ and $Q$ lie on the lines $BS$ and $RC$, respectively, such that $PK$ and $QL$ are perpendicular to $BC$. Prove that the circle with center $P$ and radius $PK$ is tangent to the circumcircle of $RCE$ if and only if the circle with center $Q$ and radius $QL$ is tangent to the circumcircle of $BFS$.\n"
@title "IGO 2022 Advanced P5"
# Two pairs of circles at opposite ends of a diameter

O = (0, 0) [label_angle=185, label_dist=6]
ω = circle(O, 4) [color=gray, label="ω"]
A = on(ω, 35)
B = on(ω, 165)
C = on(ω, 255) [label_angle=240]
abc = polygon(A, B, C)
m = perp(O, line(A, O)) [hidden]
E = intersect(m, segment(A, C)) [label_angle=15, label_dist=16]
F = intersect(m, segment(A, B)) [label_angle=60, label_dist=11]
R = intersect(m, ω, on_arc(A, B, not C))
S = intersect(m, ω, on_arc(A, C, not B))
rs = segment(R, S)
K = reflect(R, C)
L = reflect(S, B)
bs = line(B, S) [color=gray]
rc = line(R, C) [color=gray]
P = intersect(bs, perp(K, line(B, C)))
Q = intersect(rc, perp(L, line(B, C)))
pk = segment(P, K) [color=blue]
ql = segment(Q, L) [color=teal]
u = circle(P, K) [color=blue]
v = circumcircle(R, C, E) [color=blue, dash=dashed]
w = circle(Q, L) [color=teal]
z = circumcircle(B, F, S) [color=teal, dash=dashed]
# Slide B or C to vary the two pairs of circles.
