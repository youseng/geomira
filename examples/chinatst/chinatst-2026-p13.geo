@version 2
@writeup "## China TST 2026 P13\n\nIn an acute triangle $ABC$ with $AB \\neq AC$, let $D$ be a point on the circumcircle such that $AD \\perp BC$.\n\nPoints $P, Q$ lie inside $\\triangle ABC$ satisfying\n$$\\angle APB = \\angle APC = 180^\\circ - \\angle ACB,$$\n$$\\angle AQB = \\angle AQC = 180^\\circ - \\angle ABC.$$\nProve that $A, P, Q, D$ are concyclic.\n"
@title "China TST 2026 P13"
# Two pairs of equal angles inside an acute triangle
# Source: https://artofproblemsolving.com/community/c6h3802588p37600993
# Test 2, Day 1, Problem 13.

@layer conclusion [visible=false]
A = (2.32, 5.1) [label_angle=120]
B = (-4, -2)
C = (4, -2)
abc = polygon(A, B, C)
ω = circle(A, B, C) [color=gray]
D = intersect(ω, perp(A, line(B, C)), other(A)) [label_angle=232, label_dist=15]
ad = segment(A, D)
m = mark_right(A, foot(A, B, C), C)
u = circle(A, B, reflect(C, line(A, B))) [hidden]
v = circle(A, C, spiral(C, A, B, A, C)) [hidden]
P = intersect(u, v, other(A)) [color=blue, label_angle=147, label_dist=17]
w = circle(A, C, reflect(B, line(A, C))) [hidden]
z = circle(A, B, spiral(B, A, C, A, B)) [hidden]
Q = intersect(w, z, other(A)) [color=teal, label_angle=171, label_dist=24]
ap = segment(A, P) [color=blue]
bp = segment(B, P) [color=blue]
cp = segment(C, P) [color=blue]
aq = segment(A, Q) [color=teal]
bq = segment(B, Q) [color=teal]
cq = segment(C, Q) [color=teal]
m_1 = mark_angle(A, P, B) [color=blue]
m_2 = mark_angle(A, P, C) [color=blue]
m_3 = mark_angle(A, Q, B, 2) [color=teal]
m_4 = mark_angle(A, Q, C, 2) [color=teal]
γ = circle(A, P, Q) [color=purple, dash=dashed, layers=conclusion]

claim APQD cyclic
