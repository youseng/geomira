@version 2
@writeup "## China TST 2016 P5\n\nRefer to the diagram below. Let $ABCD$ be a cyclic quadrilateral with center $O$. Let the internal angle bisectors of $\\angle A$ and $\\angle C$ intersect at $I$ and let those of $\\angle B$ and $\\angle D$ intersect at $J$. Now extend $AB$ and $CD$ to intersect $IJ$ at $P$ and $R$ respectively and let $IJ$ intersect $BC$ and $DA$ at $Q$ and $S$ respectively. Let the midpoints of $PR$ and $QS$ be $M$ and $N$ respectively. Given that $O$ does not lie on the line $IJ$, show that $OM$ and $ON$ are perpendicular.\n"
@title "China TST 2016 P5"
# The line through the intersections of opposite angle bisectors
# Source: https://artofproblemsolving.com/community/c6h1212576p6016996
# Test 1, Day 2, Problem 5.

@layer bisectors
O = (0, 0) [label_angle=320, label_dist=21]
ω = circle(O, 5) [color=blue]
A = on(ω, 150)
B = on(ω, 42.4)
C = on(ω, -59.4)
D = on(ω, -125)
p = polygon(A, B, C, D)
I = intersect(bisector(D, A, B), bisector(B, C, D)) [color=teal]
J = intersect(bisector(A, B, C), bisector(C, D, A)) [color=teal]
ai = segment(A, I) [color=gray, layers=bisectors]
ci = segment(C, I) [color=gray, layers=bisectors]
bj = segment(B, J) [color=gray, layers=bisectors]
dj = segment(D, J) [color=gray, layers=bisectors]
g = line(I, J) [hidden]
P = intersect(g, line(A, B))
Q = intersect(g, line(B, C))
R = intersect(g, line(C, D))
S = intersect(g, line(D, A)) [label_angle=240]
bp = segment(B, P) [dash=dashed]
dr = segment(D, R) [dash=dashed]
pr = segment(P, R) [color=teal]
M = midpoint(P, R) [color=purple, label_angle=248]
N = midpoint(Q, S) [color=purple]
om = segment(O, M) [color=purple, width=2]
on = segment(O, N) [color=purple, width=2]

claim OM ⟂ ON
