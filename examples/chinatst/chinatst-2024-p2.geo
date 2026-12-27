@version 2
@writeup "## China TST 2024 P2\n\nIn an acute triangle $ABC$, $\\angle A > \\angle B > \\angle C$. Triangles $AC_1B$ and $CB_1A$ are isosceles triangles such that triangles $AC_1B$ and $CB_1A$ are directly similar. Let the lines $BB_1$ and $CC_1$ intersect at $T$. Prove that if all the points mentioned are distinct, then $\\angle ATC$ is not a right angle.\n"
@title "China TST 2024 P2"
# Two directly similar isosceles triangles
# Source: https://pythagoras.eisatopon.gr/p/cnt.2024.1.2
# Day 1, Problem 2.

# Drag C₁ on either half of the perpendicular bisector, keeping the marked equal sides and six distinct points.
A = (-1, 5.3)
B = (-4, 0)
C = (4.2, 0)
abc = polygon(A, B, C)
M = midpoint(A, B) [hidden]
C_1 = on(line(M, rotate(A, M, 90)), 7/10) [color=blue]
B_1 = spiral(C_1, A, B, C, A) [color=teal]
acb = polygon(A, C_1, B) [color=blue]
cba = polygon(C, B_1, A) [color=teal]
u = mark_segment(A, C_1) [color=blue]
v = mark_segment(C_1, B) [color=blue]
w = mark_segment(C, B_1, 2) [color=teal]
x = mark_segment(B_1, A, 2) [color=teal]
T = intersect(line(B, B_1), line(C, C_1)) [color=purple]
bb = segment(B, B_1)
cc = segment(C, C_1)
at = segment(A, T) [color=purple]
α = mark_angle(A, T, C) [color=purple]
