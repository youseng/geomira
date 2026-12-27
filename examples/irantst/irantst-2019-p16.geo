@version 2
@writeup "## Iran TST 2019 P16\n\nThe Euler circle of the acute-angled triangle $ABC$ is reflected with respect to the altitude from $A$ to $BC$ and intersected the circumcircle of the triangle $ABC$ at distinct points $X$ and $Y$ ($X\\ne Y$). Let $H$ be the orthocenter of triangle $ABC$. Prove that $AH$ is the external angle bisector of $\\angle XHY$.\n"
@title "Iran TST 2019 P16"
# Reflecting the Euler circle across an altitude
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Require an acute triangle with AH defined and two distinct circle intersections.

# Test 3, day 2, problem 4.

# 2019 Team Selection Test, p. 16.

B = (-4, 0)
C = (4, 0)
A = (-1.25, 4.75)
abc = polygon(A, B, C)

w = circumcircle(A, B, C) [color=gray]
H = orthocenter(A, B, C)
a = line(A, H) [color=purple]
u = ninepoint_circle(A, B, C) [color=teal, dash=dashed]
v = reflect(u, a) [color=blue]
X = intersect(v, w, orient(+))
Y = intersect(v, w, other(X))
xh = segment(X, H) [color=blue]
yh = segment(Y, H) [color=blue]
D = midpoint(B, C) [hidden]
E = midpoint(C, A) [hidden]
F = midpoint(A, B) [hidden]
N = center(u) [hidden]
R = center(v) [hidden]
