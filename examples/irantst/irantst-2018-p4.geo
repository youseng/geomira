@version 2
@writeup "## Iran TST 2018 P4\n\nLet $ABC$ be a triangle with $\\widehat A\\ne 90^\\circ$. Points $E,F$ are the foot of altitudes from $B,C$ to $AC,AB$ respectively. The angle bisector of $\\widehat A$ intersects $EF,BC$ at $M,N$ respectively. Perpendicular lines to $EF$ at $M$ and to $BC$ at $N$ intersect each other at $P$. Prove that $P$ lies on the median of vertex $A$.\n"
@title "Iran TST 2018 P4"
# Two perpendiculars through an angle bisector
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Use the supporting bisector line and require distinct normals. Right A collapses EF and the isosceles case can give coincident normals.

# Test 1, day 2, problem 4.

# 2018 Team Selection Test, p. 13.

B = (-4, 0)
C = (4, 0)
A = (-3, 5)
abc = polygon(A, B, C)

E = foot(B, line(A, C))
F = foot(C, line(A, B))
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
ef = segment(E, F) [color=blue]
N = intersect(bisector(B, A, C), segment(B, C))
an = line(A, N) [color=teal]
M = intersect(line(E, F), an) [label_angle=160, label_dist=10]
P = intersect(perpendicular(M, line(E, F)), perpendicular(N, line(B, C)))
mp = segment(M, P) [color=blue]
np = segment(N, P) [color=blue]
T = midpoint(B, C) [label=""]
at = segment(A, T) [color=purple]

claim APT collinear
