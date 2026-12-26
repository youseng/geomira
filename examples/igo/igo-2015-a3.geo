@version 2
@writeup "## IGO 2015 Advanced P3\n\nLet $H$ be the orthocenter of the triangle $ABC$. Let $l_1$ and $l_2$ be two lines passing through $H$ and perpendicular to each other. $l_1$ intersects $BC$ and extension of $AB$ at $D$ and $Z$ respectively, and $l_2$ intersects $BC$ and extension of $AC$ at $E$ and $X$ respectively. Let $Y$ be a point such that $YD \\parallel AC$ and $YE \\parallel AB$. Prove that $X, Y, Z$ are collinear.\n"
@title "IGO 2015 Advanced P3"
# Two perpendicular lines through the orthocenter

A = (-0.7, 8.9)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
D = on(segment(B, C), 23/100)
l_1 = line(H, D) [color=blue, label="ℓ₁", label_angle=345, label_dist=8]
l_2 = perp(H, l_1) [color=teal, label="ℓ₂"]
Z = intersect(l_1, line(A, B))
E = intersect(l_2, segment(B, C))
X = intersect(l_2, line(A, C))
r = mark_right(D, H, E)
s_1 = segment(B, Z)
s_2 = segment(C, X)
Y = intersect(parallel(D, line(A, C)), parallel(E, line(A, B)))
s_3 = segment(Y, D) [color=gray]
s_4 = segment(Y, E) [color=gray]
s_5 = segment(Z, X) [color=purple]

claim collinear(X, Y, Z)
