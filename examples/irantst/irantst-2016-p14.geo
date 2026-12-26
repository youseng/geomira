@version 2
@writeup "## Iran TST 2016 P14\n\nPoints $X$ and $Y$ are located on sides $AB$ and $AC$ of triangle $ABC$ ($X,Y\\ne A$) such that the reflection of line $BC$ with respect to $XY$ is tangent to the circumcircle of triangle $AXY$. If $O$ denotes the circumcenter of triangle $ABC$, prove that the circumcircle of triangle $AXY$ is tangent to the circumcircle of triangle $BOC$.\n"
@title "Iran TST 2016 P14"
# A reflected tangent and two circumcircles
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 1, problem 2.

# 2016 Team Selection Test, p. 15, problem 4.

B = (-4, 0)
C = (4, 0)
A = (-5.5, 9)
abc = polygon(A, B, C)

O = circumcenter(A, B, C)
# The slider varies XY while keeping the reflected line tangent.
k = param(1/4, 3/4, 5/12)
Y_1 = divide(A, C, k) [hidden]
U = circumcenter(A, B, Y_1) [hidden]
V = reflect(U, line(B, Y_1)) [hidden]
W = intersect(perp(V, line(B, C)), circle(V, dist(U, A)), opposite_side(A, line(B, C))) [hidden]
T = intersect(line(A, W), line(B, C)) [hidden]
r = dist(A, T) / dist(A, W)
X = homothety(B, A, r)
Y = homothety(Y_1, A, r)
xy = segment(X, Y) [color=teal]
E = reflect(B, line(X, Y)) [hidden]
F = reflect(C, line(X, Y)) [hidden]
l = reflect(line(B, C), line(X, Y)) [color=teal]
u = circumcircle(A, X, Y) [color=blue]
v = circumcircle(B, O, C) [color=purple]
L = foot(circumcenter(A, X, Y), l) [label="", color=teal]

claim tangent(u, v)
