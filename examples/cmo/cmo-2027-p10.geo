@version 2
@writeup "## CMO 2027 P10\n\nLet $ABC$ be a triangle whose three side lengths are pairwise distinct. Let $(O)$ be the circumcircle of triangle $ABC$. Find the largest positive integer $m$ such that there exist $m$ distinct points $P$ in the plane satisfying both of the following conditions.\n\n(1) $P$ does not lie on $(O)$.\n\n(2) If lines $AP,BP,CP$ meet $(O)$ again at $A',B',C'$, respectively, then triangles $A'B'C'$ and $ABC$ have the same incircle.\n"
@title "CMO 2027 P10"
# Two triangles with the same incircle and circumcircle
# Source: https://nttuan.org/wp-content/uploads/2026/12/cmo2027.day3_.pdf
# 42nd CMO, held in November 2026. Official tie-break, Question 4 (Day 3). English translation of Nguyễn Trung Tuân’s Vietnamese version.

O = (0, 0)
ω = circle(O, 5) [color=blue]
A = on(ω, 104)
B = on(ω, 211)
C = on(ω, 330)
abc = polygon(A, B, C)
I = incenter(A, B, C) [hidden]
u = circle(I, foot(I, B, C)) [color=purple, width=2]
J = intersect(line(O, I), radical_axis(ω, u)) [hidden]
k = circle(J, sqrt(dist(J, O)*dist(J, O) - dist(O, A)*dist(O, A))) [hidden]
P = intersect(k, line(O, I), near(O)) [color=purple]
A' = intersect(line(A, P), ω, other(A)) [color=teal]
B' = intersect(line(B, P), ω, other(B)) [color=teal]
C' = intersect(line(C, P), ω, other(C)) [color=teal]
p = polygon(A', B', C') [color=teal, width=2]
aa = segment(A, A') [dash=dashed, color=gray]
bb = segment(B, B') [dash=dashed, color=gray]
cc = segment(C, C') [dash=dashed, color=gray]
