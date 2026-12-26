@version 2
@writeup "## Iran TST 2019 P3\n\nPoint $P$ lies inside of parallelogram $ABCD$. Perpendicular lines to $PA,PB,PC$ and $PD$ through $A,B,C$ and $D$ construct convex quadrilateral $XYZT$. Prove that the area of $XYZT$ is not less than twice the area of $ABCD$.\n"
@title "Iran TST 2019 P3"
# Four perpendiculars from a parallelogram
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 1, problem 3.

# 2019 Team Selection Test, p. 13.

A = (-4, 0)
B = (4, 0)
D = (-0.5, 7)
C = translate(D, A, B)
P = (0.5, 3)
a = perpendicular(A, line(P, A)) [hidden]
b = perpendicular(B, line(P, B)) [hidden]
c = perpendicular(C, line(P, C)) [hidden]
d = perpendicular(D, line(P, D)) [hidden]
X = intersect(d, a)
Y = intersect(a, b)
Z = intersect(b, c)
T = intersect(c, d)
xyzt = polygon(X, Y, Z, T) [color=blue]
abcd = polygon(A, B, C, D) [color=teal]
pa = segment(P, A) [color=gray, dash=dashed]
pb = segment(P, B) [color=gray, dash=dashed]
pc = segment(P, C) [color=gray, dash=dashed]
pd = segment(P, D) [color=gray, dash=dashed]
