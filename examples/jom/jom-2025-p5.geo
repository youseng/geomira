@version 2
@writeup "## JOM 2025 P5\n\nLet $ABC$ be a scalene triangle and $I$ be its incenter. Suppose the incircle $\\omega$ touches $BC$ at a point $D$, and $N$ lies on $\\omega$ such that $ND$ is a diameter of $\\omega$. Let $X$ and $Y$ be points on lines $AC$ and $AB$ respectively such that $\\angle BIX = \\angle CIY = 90^\\circ$. Let $V$ be the feet of perpendicular from $I$ onto line $XY$. Prove that the points $I$, $V$, $A$, $N$ are concyclic.\n"
@title "JOM 2025 P5"
# A diameter and three perpendiculars through the incenter
# Source: https://artofproblemsolving.com/community/c6h3487823p33838077

A = (-3.5, 5.25)
B = (-4, 0) [label_angle=205, label_dist=8]
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = incircle(A, B, C) [color=teal, label="ω"]
D = foot(I, B, C)
N = reflect(D, I) [label_angle=55, label_dist=14]
nd = segment(N, D) [color=teal]
X = intersect(line(A, C), perp(I, line(B, I)))
Y = intersect(line(A, B), perp(I, line(C, I)))
ax = segment(A, X) [color=gray]
by = segment(B, Y) [color=gray]
bi = segment(B, I) [color=blue]
ci = segment(C, I) [color=blue]
ix = segment(I, X) [color=blue]
iy = segment(I, Y) [color=blue]
x = mark_right(B, I, X) [color=blue]
y = mark_right(C, I, Y) [color=blue]
xy = segment(X, Y)
V = foot(I, X, Y)
iv = segment(I, V) [color=purple]
v = mark_right(I, V, Y) [color=purple]

claim I, V, A, N cyclic
