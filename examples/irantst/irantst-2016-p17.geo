@version 2
@writeup "## Iran TST 2016 P17\n\nLet $ABC$ be a triangle with altitudes $AD$, $BF$ and $CE$. Let $P$ and $Q$ be two points on line $EF$ such that $EP=DF$ ($E$ is between $P$ and $F$) and $QF=DE$ ($F$ is between $E$ and $Q$). Assuming that the perpendicular bisector of $DQ$ intersects $AB$ at $X$ and the perpendicular bisector of $DP$ intersects $AC$ at $Y$, prove that the midpoint of $BC$ lies on line $XY$.\n"
@title "Iran TST 2016 P17"
# Two extensions of a side of the orthic triangle
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Keep the altitude foot D between B and C for the stated collinearity.

# Test 3, day 2, problem 5.

# 2016 Team Selection Test, p. 15, problem 6.

B = (-4, 0)
C = (4, 0)
A = (-1.75, 6.125)
abc = polygon(A, B, C)

D = foot(A, line(B, C))
F = foot(B, line(A, C))
E = foot(C, line(A, B))
ad = segment(A, D) [color=gray]
bf = segment(B, F) [color=gray]
ce = segment(C, E) [color=gray]
P = divide(E, F, -ratio(D, F, E, F))
Q = divide(F, E, -ratio(D, E, E, F))
pq = segment(P, Q)
dp = segment(D, P) [color=blue, dash=dashed]
dq = segment(D, Q) [color=teal, dash=dashed]
p = perp_bisector(D, P) [color=blue]
q = perp_bisector(D, Q) [color=teal]
X = intersect(q, line(A, B)) [label_angle=195, label_dist=10]
Y = intersect(p, line(A, C))
ay = segment(A, Y)
M = midpoint(B, C) [color=purple, label=""]
xy = line(X, Y) [color=purple]

claim M on xy
