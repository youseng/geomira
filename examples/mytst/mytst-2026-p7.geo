@version 2
@writeup "## Malaysian IMO TST 2026 P7\n\nLet $ABC$ be an acute triangle with $\\angle A<\\angle B<\\angle C$ and circumcenter $O$. Points $X$ and $Y$ lie on segments $AB$ and $AC$ respectively such that\n$$\\angle OXA=\\angle OYA=90^\\circ+\\angle A.$$\nShow that the line $XY$ is perpendicular to the Euler line of triangle $ABC$.\n"
@title "Malaysian IMO TST 2026 P7"
# Two angles at the sides and the Euler line
# Source: https://nghia71.github.io/contests/malaysia-tst-2026#p7
# Day 3, Problem 1.

A = (-0.7, 8.14)
B = (4, 0)
C = (-4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
H = orthocenter(A, B, C) [hidden]
t = 90 - angle(B, A, C)
bx = rotate(parallel(O, line(A, B)), O, -t) [hidden]
cy = rotate(parallel(O, line(A, C)), O, t) [hidden]
X = intersect(segment(A, B), bx) [color=blue]
Y = intersect(segment(A, C), cy) [color=blue, label_angle=207, label_dist=10]
ox = segment(O, X) [color=blue]
oy = segment(O, Y) [color=blue]
mx = mark_angle(O, X, A) [color=blue]
my = mark_angle(O, Y, A) [color=blue]
e = line(O, H) [color=teal]
xy = line(X, Y) [color=purple, width=2]

claim perpendicular(xy, e)
