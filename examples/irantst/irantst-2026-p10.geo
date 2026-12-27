@version 2
@writeup "## Iran TST 2026 P10\n\nLet $ABCD$ be a cyclic quadrilateral with circumcenter $O$. Let $P$ be the intersection of $AC$ and $BD$. Points $X$ and $Y$ are on the plane such that $PX \\parallel AB$ and $PY \\parallel CD$. It is also known that $AC$ bisects $\\angle XCD$ and $BD$ bisects $\\angle ABY$. Prove that $XY \\perp OP$.\n"
@title "Iran TST 2026 P10"
# Two diagonals bisecting angles
# Source: https://artofproblemsolving.com/community/c6h3845466p38333712

# Keep the vertices in cyclic order, both ordinary angle-bisector checks and P distinct from O.

O = (0, 0)
w = circle(O, 4) [color=gray]
A = on(w, 120)
B = on(w, 163)
C = on(w, 247)
D = on(w, 317)
abcd = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
P = intersect(ac, bd)
X = intersect(parallel(P, line(A, B)), reflect(ray(C, D), line(A, C)))
Y = intersect(parallel(P, line(C, D)), reflect(ray(B, A), line(B, D))) [label_angle=200, label_dist=11]
px = segment(P, X) [color=blue]
py = segment(P, Y) [color=teal]
xc = segment(X, C) [color=blue]
by = segment(B, Y) [color=teal]
xy = line(X, Y) [color=purple]
op = line(O, P) [color=purple, dash=dashed]

claim XY perp OP
