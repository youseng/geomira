@version 2
@writeup "## IGO 2016 Elementary P2\n\nLet $\\omega$ be the circumcircle of triangle $ABC$ with $AC > AB$. Let $X$ be a point on $AC$ and $Y$ be a point on the circle $\\omega$, such that $CX = CY = AB$. (The points $A$ and $Y$ lie on different sides of the line $BC$). The line $XY$ intersects $\\omega$ for the second time in point $P$. Show that $PB = PC$.\n"
@title "IGO 2016 Elementary P2"
# A chord and a segment equal to one side

A = (-3.5, 3.9)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
u = circle(C, dist(A, B)) [hidden]
X = intersect(segment(A, C), u, near(A))
Y = intersect(ω, u, opposite_side(A, line(B, C)))
P = intersect(line(X, Y), ω, other(Y))
s_1 = segment(P, Y) [color=teal]
s_2 = segment(C, Y)
s_3 = segment(P, B) [color=purple]
s_4 = segment(P, C) [color=purple]
t_1 = mark_segment(A, B, 2)
t_2 = mark_segment(C, X, 2)
t_3 = mark_segment(C, Y, 2)

claim PB = PC
