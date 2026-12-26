@version 2
@writeup "## Iran TST 2020 P9\n\nGiven a triangle $\\triangle ABC$ with circumcircle $\\Gamma$. Points $E$ and $F$ are the feet of angle bisectors of $B$ and $C$, let $I$ be incenter and $K$ be the intersection point of $AI$ and $EF$. Suppose that $T$ is the midpoint of arc $BAC$. Circle $\\Gamma$ intersects the $A$-median and circumcircle of $\\triangle AEF$ for the second time at $X$ and $S$. Let $S'$ be the reflection of $S$ with respect to $AI$ and $J$ be the second intersection point of circumcircle of $\\triangle AS'K$ and $AX$. Prove that quadrilateral $TJIX$ is cyclic.\n"
@title "Iran TST 2020 P9"
# An arc midpoint and a reflected intersection
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 2, day 1, problem 3.

# 2020 Team Selection Test, p. 15.

B = (-4, 0)
C = (4, 0)
A = (-3.25, 3)
abc = polygon(A, B, C)

w = circumcircle(A, B, C) [color=gray, label="Γ"]
I = incenter(A, B, C) [label_angle=325, label_dist=5]
E = intersect(line(B, I), segment(A, C))
F = intersect(line(C, I), segment(A, B)) [label_angle=285, label_dist=12]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
ef = segment(E, F) [color=gray]
ai = segment(A, I) [color=teal]
K = intersect(line(A, I), ef) [label_angle=155, label_dist=10]
T = intersect(w, perp_bisector(B, C), same_side(A, line(B, C)))
M = midpoint(B, C) [hidden]
X = intersect(w, line(A, M), other(A))
ax = segment(A, X) [color=blue]
u = circumcircle(A, E, F) [color=teal]
S = intersect(u, w, other(A))
S' = reflect(S, line(A, I)) [label_angle=65, label_dist=23]
ss = segment(S, S') [color=gray, dash=dashed]
v = circumcircle(A, S', K) [color=blue]
J = intersect(v, line(A, X), other(A)) [label_angle=180, label_dist=6]
z = circumcircle(T, J, I) [color=purple]

claim X on z
