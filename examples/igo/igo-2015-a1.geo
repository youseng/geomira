@version 2
@writeup "## IGO 2015 Advanced P1\n\nTwo circles $\\omega_1$ and $\\omega_2$ (with centers $O_1$ and $O_2$ respectively) intersect at $A$ and $B$. The point $X$ lies on $\\omega_2$. Let point $Y$ be a point on $\\omega_1$ such that $\\angle XBY = 90^\\circ$. Let $X'$ be the second point of intersection of the line $O_1X$ and $\\omega_2$ and $K$ be the second point of intersection of $X'Y$ and $\\omega_2$. Prove that $X$ is the midpoint of arc $AK$.\n"
@title "IGO 2015 Advanced P1"
# A pair of perpendicular chords and an arc midpoint

O_1 = (-2, 0)
O_2 = (2, 0)
A = (0.5, 2.3)
ω_1 = circle(O_1, A) [color=blue, label="ω_1", label_angle=85, label_dist=11]
ω_2 = circle(O_2, A) [color=teal, label="ω_2", label_angle=230, label_dist=13]
B = intersect(ω_1, ω_2, other(A))
X = on(ω_2, 87)
Y = intersect(perp(B, line(B, X)), ω_1, other(B))
s_1 = segment(X, B)
s_2 = segment(Y, B)
r = mark_right(X, B, Y)
g = line(O_1, X) [color=gray]
X' = intersect(g, ω_2, other(X))
h = line(X', Y) [color=gray]
K = intersect(h, ω_2, other(X'))
s_3 = segment(X, A) [color=purple]
s_4 = segment(X, K) [color=purple]

claim XA = XK
