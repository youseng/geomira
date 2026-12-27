@version 2
@writeup "## CMO 2022 P1\n\nGiven positive numbers $a,b$ and a segment $AB$ of length $a$ in the plane, let $C,D$ be two moving points in this plane such that $ABCD$ is a nondegenerate convex quadrilateral with $BC=CD=b$ and $DA=a$. It is known that there is a circle $I$ tangent to all four sides of $ABCD$. Find the locus of its center $I$.\n"
@title "CMO 2022 P1"
# The center of a circle tangent to a moving quadrilateral
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=69
# 37th CMO, held in 2021. English translation from Chinese.

# Keep the quadrilateral convex. Hold both lengths fixed while studying the locus by moving D.

A = (-3, -2)
B = (2, -2)
b = param(3.5, 6.5, 4)
D = on(circle(A, B), 72)
C = intersect(circle(B, b), circle(D, b), opposite_side(A, line(B, D)))
ab = segment(A, B) [color=blue, width=2, label="a", label_angle=270, label_dist=14]
da = segment(D, A) [color=blue, width=2]
bc = segment(B, C) [color=teal, width=2, label="b", label_angle=352, label_dist=14]
cd = segment(C, D) [color=teal, width=2]
m = mark_segment(A, B) [color=blue]
n = mark_segment(D, A) [color=blue]
p = mark_segment(B, C, 2) [color=teal]
q = mark_segment(C, D, 2) [color=teal]
I = divide(A, C, dist(A, B) / (dist(A, B) + b)) [color=purple]
u = circle(I, foot(I, B, C)) [color=purple]
