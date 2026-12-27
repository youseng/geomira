@version 2
@writeup "## Iran TST 2015 P18\n\n$H$ is the foot of the altitude of vertex $A$ of triangle $ABC$ and $H'$ is the reflection of $H$ with respect to the midpoint of $BC$. If tangents to the circumcircle of triangle $ABC$ at points $B$ and $C$ intersect each other at $X$ and the perpendicular to $XH'$ at $H'$ intersects lines $AB$ and $AC$ at $Y$ and $Z$, respectively, prove that $\\angle YXB=\\angle ZXC$.\n"
@title "Iran TST 2015 P18"
# A reflected altitude foot and two tangents
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Keep the original ordinary-angle reading separate from the directed reading modulo 180°.

# Test 3, day 2, problem 6.

# 2015 Team Selection Test, p. 22.

B = (-4, 0)
C = (4, 0)
A = (-2, 12.375)
abc = polygon(A, B, C)

H = foot(A, line(B, C))
M = midpoint(B, C) [label=""]
H' = reflect(H, M)
ah = segment(A, H) [color=gray]
w = circumcircle(A, B, C) [color=gray]
X = pole(line(B, C), w)
bx = segment(B, X) [color=blue]
cx = segment(C, X) [color=blue]
xh = segment(X, H') [color=gray, dash=dashed]
l = perp(H', line(X, H')) [color=teal]
Y = intersect(l, line(A, B))
Z = intersect(l, line(A, C))
cz = segment(C, Z)
xy = segment(X, Y) [color=purple]
xz = segment(X, Z) [color=purple]

claim angle(Y, X, B) = angle(Z, X, C)
α = dangle(Y, X, B)
β = dangle(Z, X, C)
g = rotate(line(X, Y), X, β) [hidden]
claim B on g
