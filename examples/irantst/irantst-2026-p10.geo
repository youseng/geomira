@version 2
@writeup "## Iran TST 2026 P10\n\nLet $ABCD$ be a cyclic quadrilateral with circumcenter $O$. Let $P$ be the intersection of $AC$ and $BD$. Points $X$ and $Y$ are on the plane such that $PX \\parallel AB$ and $PY \\parallel CD$. It is also known that $AC$ bisects $\\angle XCD$ and $BD$ bisects $\\angle ABY$. Prove that $XY \\perp OP$.\n"
@title "Iran TST 2026 P10"
# Two diagonals bisecting angles
# Source: https://artofproblemsolving.com/community/c6h3845466p38333712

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
g = reflect(line(C, D), line(A, C)) [hidden]
h = reflect(line(A, B), line(B, D)) [hidden]
X = intersect(parallel(P, line(A, B)), g)
Y = intersect(parallel(P, line(C, D)), h) [label_angle=200, label_dist=11]
px = segment(P, X) [color=blue]
py = segment(P, Y) [color=teal]
xc = segment(X, C) [color=blue]
by = segment(B, Y) [color=teal]
xy = line(X, Y) [color=purple]
op = line(O, P) [color=purple, dash=dashed]

claim XY perp OP
