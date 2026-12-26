@version 2
@writeup "## China TST 2015 P13\n\n$\\triangle{ABC}$ is isosceles with $AB = AC >BC$. Let $D$ be a point in its interior such that $DA = DB+DC$. Suppose that the perpendicular bisector of $AB$ meets the external angle bisector of $\\angle{ADB}$ at $P$, and let $Q$ be the intersection of the perpendicular bisector of $AC$ and the external angle bisector of $\\angle{ADC}$. Prove that $B,C,P,Q$ are concyclic.\n"
@title "China TST 2015 P13"
# Two external bisectors in an isosceles triangle
# Source: https://artofproblemsolving.com/community/c6h1069936p4648812
# Test 3, Day 1, Problem 1.

@layer bisectors
B = (-4, 0)
C = (4, 0)
D = (0.95, 1.1)
A = intersect(perp_bisector(B, C), circle(D, dist(D, B) + dist(D, C)), same_side(D, line(B, C)))
abc = polygon(A, B, C)
da = segment(D, A)
db = segment(D, B)
dc = segment(D, C)
p = perp(D, bisector(A, D, B)) [hidden]
q = perp(D, bisector(A, D, C)) [hidden]
P = intersect(p, perp_bisector(A, B)) [color=blue, label_angle=90]
Q = intersect(q, perp_bisector(A, C)) [color=teal]
dp = segment(D, P) [color=blue, width=2]
dq = segment(D, Q) [color=teal, width=2]
m = segment(P, midpoint(A, B)) [color=blue, dash=dashed, layers=bisectors]
n = segment(Q, midpoint(A, C)) [color=teal, dash=dashed, layers=bisectors]
a = mark_segment(A, B)
b = mark_segment(A, C)

claim BCPQ cyclic
