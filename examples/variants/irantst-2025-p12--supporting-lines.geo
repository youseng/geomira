@version 2
@writeup "## Iran TST 2025 P12\n\nIn a scalene triangle $ABC$, points $X$ and $Y$ lie on $BC$ and $AC$, respectively, such that $BC\\perp XY$. Points $T$ and $Z$ are the reflections of $Y$ and $X$ with respect to the midpoints of sides $AC$ and $BC$, respectively. Point $P$ lies on $ZT$ such that the circumcenter of triangle $XZP$ coincides with the circumcenter of triangle $ABC$. Show that the nine-point circle of triangle $ABC$ passes through the midpoint of segment $XP$.\n"
@title "Iran TST 2025 P12"
# Supporting lines
# Slide X along BC and use the supporting lines for AC and ZT when extensions are allowed.
# Source: https://www.scribd.com/document/1045360268/IRN-Booklet-2025

B = (-4, 0)
C = (4, 0)
A = (-2.25, 2.75) [label_angle=290]
abc = polygon(A, B, C)

X = on(line(B, C), 11/16)
Y = intersect(perpendicular(X, line(B, C)), line(A, C))
xy = segment(X, Y) [color=gray]
L = midpoint(A, B) [hidden]
M = midpoint(A, C) [hidden]
N = midpoint(B, C) [hidden]
T = reflect(Y, M)
Z = reflect(X, N)
zt = line(Z, T) [color=teal]
O = circumcenter(A, B, C) [label="", color=blue]
w = circle(O, A) [color=blue]
u = circle(O, X) [color=teal]
P = intersect(zt, u, other(Z))
xp = segment(X, P) [color=teal]
H = midpoint(X, P) [label="", color=purple]
v = circumcircle(L, M, N) [color=purple]

claim H on v
