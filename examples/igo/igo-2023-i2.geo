@version 2
@writeup "## IGO 2023 Intermediate P2\n\nA convex hexagon $ABCDEF$ with an interior point $P$ is given. Assume that $BCEF$ is a square and both $ABP$ and $PCD$ are right isosceles triangles with right angles at $B$ and $C$, respectively. Lines $AF$ and $DE$ intersect at $G$. Prove that $GP$ is perpendicular to $BC$.\n"
@title "IGO 2023 Intermediate P2"
# A square inside a convex hexagon

B = (-3, -3)
C = (3, -3)
E = rotate(B, C, -90)
F = translate(B, C, E)
P = (-1, 0)
A = rotate(P, B, 90)
D = rotate(P, C, -90)
hexagon = polygon(A, B, C, D, E, F)
bf = segment(B, F) [color=gray]
ce = segment(C, E) [color=gray]
ap = segment(A, P) [color=teal]
bp = segment(B, P) [color=teal]
cp = segment(C, P) [color=blue]
dp = segment(D, P) [color=blue]
r = mark_right(A, B, P)
s = mark_right(P, C, D)
G = intersect(line(A, F), line(D, E))
fg = segment(F, G) [color=gray, dash=dashed]
eg = segment(E, G) [color=gray, dash=dashed]
gp = segment(G, P) [color=purple]

claim GP ⟂ BC
