@version 2
@writeup "## Malaysian Squad Selection Test 2023 P6\n\nGiven a cyclic quadrilateral $ABCD$ with circumcenter $O$, let the circle $(AOD)$ intersect the segments $AB$, $AC$, $DB$, $DC$ at $P$, $Q$, $R$, $S$ respectively. Suppose $X$ is the reflection of $D$ about $PQ$ and $Y$ is the reflection of $A$ about $RS$.\n\nProve that the circles $(AOD)$, $(BPX)$, $(CSY)$ meet at a common point.\n"
@title "Malaysian Squad Selection Test 2023 P6"
# Three circles and reflections in two chords
# Source: https://artofproblemsolving.com/community/c6h3143380p28524874

# Day 2, August 27, 2023.

O = (0, 0)
w = circle(O, 4) [color=gray]
A = on(w, 18)
B = on(w, 92)
C = on(w, 226)
D = on(w, 342)
abcd = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
db = segment(D, B) [color=gray]
u = circumcircle(A, O, D) [color=blue]
P = intersect(segment(A, B), u, other(A)) [label_angle=290, label_dist=12]
Q = intersect(ac, u, other(A))
R = intersect(db, u, other(D))
S = intersect(segment(D, C), u, other(D))
pq = segment(P, Q) [color=teal]
rs = segment(R, S) [color=purple]
X = reflect(D, line(P, Q)) [color=teal]
Y = reflect(A, line(R, S)) [color=purple]
v = circumcircle(B, P, X) [color=teal]
z = circumcircle(C, S, Y) [color=purple]

claim on(intersect(u, v, other(P)), z)
