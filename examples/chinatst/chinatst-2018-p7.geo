@version 2
@writeup "## China TST 2018 P7\n\nA triangle $ABC$ is fixed in the plane. Let $D,E,F$ be moving points on sides $BC,CA,AB$, respectively, such that $BD=CE$, $CD=BF$. The circle through $B,D,F$ and the circle through $C,D,E$ meet at $D$ and a second point $P$. Prove that there exists a point $Q$ in the plane such that the length of segment $PQ$ is constant.\n"
@title "China TST 2018 P7"
# Two moving circles through a point on the base
# Source: https://www.zyymat.com/wp-content/uploads/2018/05/2018-China-IMO-team-selection-test-part-one.pdf#page=8
# Test 2, Day 1, Problem 1. English translation from Chinese.

A = (-1, 8.25)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = on(segment(B, C), 17/50)
E = divide(C, A, dist(B, D)/dist(C, A)) [color=teal]
F = divide(B, A, dist(C, D)/dist(B, A)) [color=blue]
u = circumcircle(B, D, F) [color=blue]
v = circumcircle(C, D, E) [color=teal]
P = intersect(u, v, other(D)) [color=purple]
m = mark_segment(B, D) [color=teal]
n = mark_segment(C, E) [color=teal]
s = mark_segment(C, D, 2) [color=blue]
t = mark_segment(B, F, 2) [color=blue]
