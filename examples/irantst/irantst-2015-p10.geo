@version 2
@writeup "## Iran TST 2015 P10\n\nLet $ABC$ be an acute-angled triangle. Point $Z$ on the altitude of vertex $A$ and points $X$ and $Y$ on the extensions of the altitudes of vertices $B$ and $C$ are selected such that,\n\n$$\\angle AYB=\\angle BZC=\\angle CXA=90^\\circ.$$\n\nProve that $X$, $Y$ and $Z$ are collinear if and only if the length of the tangent from vertex $A$ to the nine-point circle of the triangle is equal to the sum of the lengths of tangents from vertices $B$ and $C$ to this circle.\n"
@title "Iran TST 2015 P10"
# Right angles on altitudes and three tangent lengths
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Compare the truth values of collinearity and the sum of tangent lengths. Both can become false together.

# Test 2, day 2, problem 4.

# 2015 Team Selection Test, p. 21.

B = (-4, 0)
C = (4, 0)
A = (-2.4, 11.2)
abc = polygon(A, B, C)

# Move a vertex to compare the two conditions.
D = foot(A, line(B, C)) [label=""]
E = foot(B, line(C, A)) [label=""]
F = foot(C, line(A, B)) [label=""]
Z = intersect(segment(A, D), diameter_circle(B, C), near(A))
X = intersect(line(B, E), diameter_circle(C, A), opposite_side(B, line(A, C)))
Y = intersect(line(C, F), diameter_circle(A, B), opposite_side(C, line(A, B)))
ad = segment(A, D) [color=gray]
bx = segment(B, X) [color=gray]
cy = segment(C, Y) [color=gray]
ay = segment(A, Y) [color=gray]
by = segment(B, Y) [color=gray]
bz = segment(B, Z) [color=gray]
cz = segment(C, Z) [color=gray]
cx = segment(C, X) [color=gray]
ax = segment(A, X) [color=gray]
xy = segment(X, Y) [color=purple]
n = ninepoint_circle(A, B, C) [color=blue]
U = tangent_point(A, n, same_side(B, line(A, center(n)))) [label="", color=teal]
V = tangent_point(B, n, same_side(C, line(B, center(n)))) [label="", color=teal]
W = tangent_point(C, n, same_side(A, line(C, center(n)))) [label="", color=teal]
au = segment(A, U) [color=teal]
bv = segment(B, V) [color=teal]
cw = segment(C, W) [color=teal]
N = center(n) [hidden]
