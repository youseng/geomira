@version 2
@writeup "## IGO 2016 Intermediate P1\n\nIn trapezoid $ABCD$ with $AB \\parallel CD$, $\\omega_1$ and $\\omega_2$ are two circles with diameters $AD$ and $BC$, respectively. Let $X$ and $Y$ be two arbitrary points on $\\omega_1$ and $\\omega_2$, respectively. Show that the length of segment $XY$ is not more than half of the perimeter of $ABCD$.\n"
@title "IGO 2016 Intermediate P1"
# A segment joining points on two diameter circles

A = (-3, 4)
B = (2, 4)
D = (-4, 0)
C = on(parallel(D, line(A, B)), 17/10)
q = polygon(A, B, C, D)
ω_1 = diameter_circle(A, D) [color=blue, label="ω_1"]
ω_2 = diameter_circle(B, C) [color=teal, label="ω_2"]
X = on(ω_1, 157)
Y = on(ω_2, 336)
s = segment(X, Y) [color=purple]
M = midpoint(A, D) [hidden]
N = midpoint(B, C) [hidden]
